import { getSanityConfig } from "./config";
import {
  ICmsRepository,
  CmsHomepage,
  CmsProperty,
  CmsDestination,
  CmsExperience,
  CmsOffer,
  CmsFaq,
  CmsBlogPost,
  CmsCuratedReview,
  CmsNavigation,
} from "./types";

/**
 * Server-only Sanity CMS Client Repository implementation using standard fetch API.
 * This guarantees zero reliance on external modules if uninstalled, zero client-side leakage,
 * and standard Next.js caching compatibility.
 */
export class SanityCmsRepository implements ICmsRepository {
  private isConfigured: boolean;

  constructor() {
    const { isConfigured } = getSanityConfig();
    this.isConfigured = isConfigured;
  }

  private async fetchSanity<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
    if (!this.isConfigured) return null;

    try {
      const { config } = getSanityConfig();
      const url = new URL(`https://${config.projectId}.api.sanity.io/v${config.apiVersion}/data/query/${config.dataset}`);
      url.searchParams.set("query", query);

      Object.entries(params).forEach(([key, val]) => {
        url.searchParams.set(`$${key}`, JSON.stringify(val));
      });

      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };

      if (config.token) {
        headers["Authorization"] = `Bearer ${config.token}`;
      }

      const res = await fetch(url.toString(), {
        headers,
        next: { revalidate: config.useCdn ? 60 : 0 },
      });

      if (!res.ok) {
        return null;
      }

      const json = await res.json();
      return (json.result as T) ?? null;
    } catch {
      return null;
    }
  }

  async getHomepage(): Promise<CmsHomepage | null> {
    return this.fetchSanity<CmsHomepage>(`*[_type == "homepage"][0]`);
  }

  async getProperties(): Promise<CmsProperty[]> {
    const res = await this.fetchSanity<CmsProperty[]>(`*[_type == "property"]`);
    return res || [];
  }

  async getPropertyBySlug(slug: string): Promise<CmsProperty | null> {
    if (!slug) return null;
    return this.fetchSanity<CmsProperty>(
      `*[_type == "property" && (slug.current == $slug || slugEs.current == $slug)][0]`,
      { slug }
    );
  }

  async getDestinations(): Promise<CmsDestination[]> {
    const res = await this.fetchSanity<CmsDestination[]>(`*[_type == "destination"]`);
    return res || [];
  }

  async getExperiences(): Promise<CmsExperience[]> {
    const res = await this.fetchSanity<CmsExperience[]>(`*[_type == "experience"]`);
    return res || [];
  }

  async getOffers(): Promise<CmsOffer[]> {
    const res = await this.fetchSanity<CmsOffer[]>(`*[_type == "offer" && active == true]`);
    return res || [];
  }

  async getFaqs(): Promise<CmsFaq[]> {
    const res = await this.fetchSanity<CmsFaq[]>(`*[_type == "faq"] | order(order asc)`);
    return res || [];
  }

  async getBlogPosts(): Promise<CmsBlogPost[]> {
    const res = await this.fetchSanity<CmsBlogPost[]>(`*[_type == "blogPost"] | order(publishedAt desc)`);
    return res || [];
  }

  async getBlogPostBySlug(slug: string): Promise<CmsBlogPost | null> {
    if (!slug) return null;
    return this.fetchSanity<CmsBlogPost>(
      `*[_type == "blogPost" && (slug.current == $slug || slugEs.current == $slug)][0]`,
      { slug }
    );
  }

  async getCuratedReviews(): Promise<CmsCuratedReview[]> {
    const res = await this.fetchSanity<CmsCuratedReview[]>(`*[_type == "curatedReview"]`);
    return res || [];
  }

  async getNavigation(): Promise<CmsNavigation | null> {
    return this.fetchSanity<CmsNavigation>(`*[_type == "navigation"][0]`);
  }
}

// Global Singleton Client Factory
export const cmsRepository: ICmsRepository = new SanityCmsRepository();
