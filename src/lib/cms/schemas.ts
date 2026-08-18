// Schema field helper definitions for Sanity CMS

export const localizedString = (name: string, title: string) => ({
  name,
  title,
  type: "object",
  fields: [
    { name: "en", title: "English", type: "string" },
    { name: "es", title: "Spanish (Español)", type: "string" },
  ],
});

export const localizedText = (name: string, title: string) => ({
  name,
  title,
  type: "object",
  fields: [
    { name: "en", title: "English", type: "text" },
    { name: "es", title: "Spanish (Español)", type: "text" },
  ],
});

export const seoMetadataSchema = {
  name: "seoMetadata",
  title: "SEO Metadata",
  type: "object",
  fields: [
    { name: "metaTitle", title: "Meta Title (English)", type: "string" },
    { name: "metaTitleEs", title: "Meta Title (Spanish)", type: "string" },
    { name: "metaDescription", title: "Meta Description (English)", type: "text" },
    { name: "metaDescriptionEs", title: "Meta Description (Spanish)", type: "text" },
    { name: "ogImage", title: "Open Graph Image", type: "image", options: { hotspot: true } },
    {
      name: "keywords",
      title: "Keywords",
      type: "array",
      of: [{ type: "string" }],
    },
  ],
};

export const homepageSchema = {
  name: "homepage",
  title: "Homepage CMS Content",
  type: "document",
  fields: [
    { name: "heroTitle", title: "Hero Title (English)", type: "string" },
    { name: "heroTitleEs", title: "Hero Title (Spanish)", type: "string" },
    { name: "heroSubtitle", title: "Hero Subtitle (English)", type: "text" },
    { name: "heroSubtitleEs", title: "Hero Subtitle (Spanish)", type: "text" },
    { name: "heroImage", title: "Hero Background Image", type: "image", options: { hotspot: true } },
    { name: "featuredSectionTitle", title: "Featured Section Title (English)", type: "string" },
    { name: "featuredSectionTitleEs", title: "Featured Section Title (Spanish)", type: "string" },
    { name: "seo", title: "SEO Metadata", type: "seoMetadata" },
  ],
};

export const propertySchema = {
  name: "property",
  title: "Property CMS Content",
  type: "document",
  fields: [
    { name: "title", title: "Title (English)", type: "string" },
    { name: "titleEs", title: "Title (Spanish)", type: "string" },
    { name: "slug", title: "Slug (English)", type: "slug", options: { source: "title" } },
    { name: "slugEs", title: "Slug (Spanish)", type: "slug", options: { source: "titleEs" } },
    { name: "tagline", title: "Tagline (English)", type: "string" },
    { name: "taglineEs", title: "Tagline (Spanish)", type: "string" },
    { name: "location", title: "Location (English)", type: "string" },
    { name: "locationEs", title: "Location (Spanish)", type: "string" },
    { name: "region", title: "Region", type: "string" },
    { name: "pricePerNight", title: "Price Per Night (USD)", type: "number" },
    { name: "bedrooms", title: "Bedrooms", type: "number" },
    { name: "bathrooms", title: "Bathrooms", type: "number" },
    { name: "maxGuests", title: "Max Guests", type: "number" },
    { name: "description", title: "Description (English)", type: "text" },
    { name: "descriptionEs", title: "Description (Spanish)", type: "text" },
    { name: "heroImage", title: "Hero Image", type: "image", options: { hotspot: true } },
    {
      name: "gallery",
      title: "Gallery Images",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
    },
    {
      name: "amenities",
      title: "Amenities List",
      type: "array",
      of: [{ type: "string" }],
    },
    { name: "featured", title: "Featured Property", type: "boolean" },
  ],
};

export const destinationSchema = {
  name: "destination",
  title: "Destination CMS Content",
  type: "document",
  fields: [
    { name: "name", title: "Name (English)", type: "string" },
    { name: "nameEs", title: "Name (Spanish)", type: "string" },
    { name: "slug", title: "Slug (English)", type: "slug", options: { source: "name" } },
    { name: "slugEs", title: "Slug (Spanish)", type: "slug", options: { source: "nameEs" } },
    { name: "tagline", title: "Tagline (English)", type: "string" },
    { name: "taglineEs", title: "Tagline (Spanish)", type: "string" },
    { name: "description", title: "Description (English)", type: "text" },
    { name: "descriptionEs", title: "Description (Spanish)", type: "text" },
    { name: "image", title: "Cover Image", type: "image", options: { hotspot: true } },
    { name: "vibe", title: "Vibe (English)", type: "string" },
    { name: "vibeEs", title: "Vibe (Spanish)", type: "string" },
  ],
};

export const experienceSchema = {
  name: "experience",
  title: "Experience CMS Content",
  type: "document",
  fields: [
    { name: "title", title: "Title (English)", type: "string" },
    { name: "titleEs", title: "Title (Spanish)", type: "string" },
    { name: "category", title: "Category", type: "string" },
    { name: "duration", title: "Duration", type: "string" },
    { name: "location", title: "Location", type: "string" },
    { name: "description", title: "Description (English)", type: "text" },
    { name: "descriptionEs", title: "Description (Spanish)", type: "text" },
    { name: "image", title: "Experience Image", type: "image", options: { hotspot: true } },
    { name: "pricePerPerson", title: "Price Per Person (USD)", type: "number" },
  ],
};

export const offerSchema = {
  name: "offer",
  title: "Offer & Promotion CMS Content",
  type: "document",
  fields: [
    { name: "title", title: "Title (English)", type: "string" },
    { name: "titleEs", title: "Title (Spanish)", type: "string" },
    { name: "discount", title: "Discount Banner", type: "string" },
    { name: "description", title: "Description (English)", type: "text" },
    { name: "descriptionEs", title: "Description (Spanish)", type: "text" },
    { name: "validity", title: "Validity Period (English)", type: "string" },
    { name: "validityEs", title: "Validity Period (Spanish)", type: "string" },
    { name: "code", title: "Promo Code", type: "string" },
    { name: "image", title: "Offer Image", type: "image", options: { hotspot: true } },
    { name: "minNights", title: "Minimum Nights", type: "number" },
    { name: "active", title: "Is Active", type: "boolean" },
  ],
};

export const faqSchema = {
  name: "faq",
  title: "FAQ CMS Content",
  type: "document",
  fields: [
    { name: "question", title: "Question (English)", type: "string" },
    { name: "questionEs", title: "Question (Spanish)", type: "string" },
    { name: "answer", title: "Answer (English)", type: "text" },
    { name: "answerEs", title: "Answer (Spanish)", type: "text" },
    { name: "category", title: "Category", type: "string" },
    { name: "order", title: "Display Order", type: "number" },
  ],
};

export const blogPostSchema = {
  name: "blogPost",
  title: "Blog Post CMS Content",
  type: "document",
  fields: [
    { name: "title", title: "Title (English)", type: "string" },
    { name: "titleEs", title: "Title (Spanish)", type: "string" },
    { name: "slug", title: "Slug (English)", type: "slug", options: { source: "title" } },
    { name: "slugEs", title: "Slug (Spanish)", type: "slug", options: { source: "titleEs" } },
    { name: "excerpt", title: "Excerpt (English)", type: "text" },
    { name: "excerptEs", title: "Excerpt (Spanish)", type: "text" },
    { name: "body", title: "Body Content (English)", type: "text" },
    { name: "bodyEs", title: "Body Content (Spanish)", type: "text" },
    { name: "publishedAt", title: "Published Date", type: "datetime" },
    { name: "authorName", title: "Author Name", type: "string" },
    { name: "mainImage", title: "Main Cover Image", type: "image", options: { hotspot: true } },
    {
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
    },
    { name: "seo", title: "SEO Metadata", type: "seoMetadata" },
  ],
};

export const curatedReviewSchema = {
  name: "curatedReview",
  title: "Curated Guest Review CMS Content",
  type: "document",
  fields: [
    { name: "authorName", title: "Guest Name", type: "string" },
    { name: "location", title: "Guest Location", type: "string" },
    { name: "rating", title: "Rating (1 to 5)", type: "number" },
    { name: "comment", title: "Review Comment (English)", type: "text" },
    { name: "commentEs", title: "Review Comment (Spanish)", type: "text" },
    { name: "propertyName", title: "Associated Property Name", type: "string" },
    { name: "date", title: "Review Date Display", type: "string" },
  ],
};

export const navigationSchema = {
  name: "navigation",
  title: "Navigation CMS Content",
  type: "document",
  fields: [
    {
      name: "headerNav",
      title: "Header Navigation Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", title: "Label (English)", type: "string" },
            { name: "labelEs", title: "Label (Spanish)", type: "string" },
            { name: "path", title: "URL Path", type: "string" },
            { name: "order", title: "Order", type: "number" },
          ],
        },
      ],
    },
    {
      name: "footerNav",
      title: "Footer Navigation Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", title: "Label (English)", type: "string" },
            { name: "labelEs", title: "Label (Spanish)", type: "string" },
            { name: "path", title: "URL Path", type: "string" },
            { name: "order", title: "Order", type: "number" },
          ],
        },
      ],
    },
  ],
};

export const sanitySchemas = [
  seoMetadataSchema,
  homepageSchema,
  propertySchema,
  destinationSchema,
  experienceSchema,
  offerSchema,
  faqSchema,
  blogPostSchema,
  curatedReviewSchema,
  navigationSchema,
];
