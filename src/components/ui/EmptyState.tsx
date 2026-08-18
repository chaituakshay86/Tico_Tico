"use client";

import React from "react";
import Link from "next/link";
import {
  Compass,
  Calendar,
  Bell,
  Tag,
  Search,
  Heart,
  Sparkles,
  ArrowRight,
  FolderOpen,
} from "lucide-react";

export type EmptyStateVariant =
  | "properties"
  | "bookings"
  | "notifications"
  | "offers"
  | "experiences"
  | "search"
  | "favorites"
  | "generic";

interface EmptyStateProps {
  variant?: EmptyStateVariant;
  title?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

const defaultConfigs: Record<
  EmptyStateVariant,
  {
    icon: React.ReactNode;
    title: string;
    description: string;
    actionLabel: string;
    actionHref: string;
  }
> = {
  properties: {
    icon: <Compass className="w-8 h-8 text-[#C89B3C]" />,
    title: "No Luxury Estates Available",
    description:
      "We couldn't find any sanctuaries matching your specified dates or location filters. Adjust your criteria or contact our concierge.",
    actionLabel: "EXPLORE ALL PROPERTIES",
    actionHref: "/properties",
  },
  bookings: {
    icon: <Calendar className="w-8 h-8 text-[#C89B3C]" />,
    title: "No Reservations Found",
    description:
      "You currently have no active or past sanctuary reservations recorded in your TicoTico account.",
    actionLabel: "DISCOVER ESTATES",
    actionHref: "/properties",
  },
  notifications: {
    icon: <Bell className="w-8 h-8 text-[#C89B3C]" />,
    title: "Your Inbox is Clean",
    description:
      "You have no pending notifications or concierge alerts at this moment.",
    actionLabel: "RETURN HOME",
    actionHref: "/",
  },
  offers: {
    icon: <Tag className="w-8 h-8 text-[#C89B3C]" />,
    title: "No Active VIP Offers",
    description:
      "Exclusive seasonal estate privileges are currently fully subscribed. Join our Private Circle to receive early access to new releases.",
    actionLabel: "CONTACT CONCIERGE",
    actionHref: "/contact",
  },
  experiences: {
    icon: <Sparkles className="w-8 h-8 text-[#C89B3C]" />,
    title: "No Curated Excursions Found",
    description:
      "There are no private excursions matching your selected category. Explore our full range of custom Costa Rican itineraries.",
    actionLabel: "VIEW ALL EXPERIENCES",
    actionHref: "/experiences",
  },
  search: {
    icon: <Search className="w-8 h-8 text-[#C89B3C]" />,
    title: "No Search Results Found",
    description:
      "We couldn't find any results matching your search terms. Please try searching for a different destination or property feature.",
    actionLabel: "RESET SEARCH",
    actionHref: "/properties",
  },
  favorites: {
    icon: <Heart className="w-8 h-8 text-[#C89B3C]" />,
    title: "No Saved Sanctuaries",
    description:
      "You haven't saved any private estates to your favorites list yet. Explore our portfolio and save your dream retreats.",
    actionLabel: "BROWSE ESTATES",
    actionHref: "/properties",
  },
  generic: {
    icon: <FolderOpen className="w-8 h-8 text-[#C89B3C]" />,
    title: "No Records Found",
    description:
      "There is currently no information available in this section.",
    actionLabel: "RETURN HOME",
    actionHref: "/",
  },
};

export function EmptyState({
  variant = "generic",
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
  icon,
}: EmptyStateProps) {
  const config = defaultConfigs[variant];

  const displayIcon = icon || config.icon;
  const displayTitle = title || config.title;
  const displayDesc = description || config.description;
  const displayActionLabel = actionLabel || config.actionLabel;
  const displayActionHref = actionHref || config.actionHref;

  return (
    <div className="bg-[#FFFFFF] p-8 sm:p-12 rounded-[28px] border border-[#C89B3C]/20 shadow-sm text-center max-w-xl mx-auto my-8 space-y-6">
      {/* Icon Circle */}
      <div className="w-16 h-16 rounded-2xl bg-[#06352A] border border-[#C89B3C]/40 flex items-center justify-center mx-auto shadow-md">
        {displayIcon}
      </div>

      {/* Content */}
      <div className="space-y-2">
        <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#C89B3C]">
          TICOTICO SANCTUARIES
        </span>
        <h3 className="font-serif text-2xl font-bold text-[#06352A]">
          {displayTitle}
        </h3>
        <p className="text-xs text-[#5F6368] font-light leading-relaxed max-w-md mx-auto">
          {displayDesc}
        </p>
      </div>

      {/* Action */}
      <div className="pt-2">
        {onAction ? (
          <button
            type="button"
            onClick={onAction}
            className="bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] font-bold text-xs uppercase tracking-[0.2em] px-8 py-3.5 rounded-xl transition-all shadow-md inline-flex items-center gap-2 focus:ring-2 focus:ring-[#C89B3C] focus:outline-none"
          >
            <span>{displayActionLabel}</span>
            <ArrowRight className="w-4 h-4 text-[#C89B3C]" />
          </button>
        ) : (
          <Link
            href={displayActionHref}
            className="bg-[#06352A] hover:bg-[#0B4D3B] text-[#FAF8F3] font-bold text-xs uppercase tracking-[0.2em] px-8 py-3.5 rounded-xl transition-all shadow-md inline-flex items-center gap-2 focus:ring-2 focus:ring-[#C89B3C] focus:outline-none"
          >
            <span>{displayActionLabel}</span>
            <ArrowRight className="w-4 h-4 text-[#C89B3C]" />
          </Link>
        )}
      </div>
    </div>
  );
}
