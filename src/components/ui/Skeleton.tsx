"use client";

import React from "react";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse bg-[#06352A]/10 dark:bg-[#06352A]/20 rounded-xl ${className}`}
      aria-hidden="true"
    />
  );
}

export function PropertySkeleton() {
  return (
    <div className="bg-[#FFFFFF] rounded-[24px] border border-[#C89B3C]/20 overflow-hidden shadow-sm p-4 space-y-4">
      {/* Image placeholder */}
      <Skeleton className="w-full h-56 rounded-[20px]" />
      {/* Title & Badge */}
      <div className="space-y-2">
        <Skeleton className="w-1/3 h-4" />
        <Skeleton className="w-3/4 h-6" />
      </div>
      {/* Specs */}
      <div className="flex gap-4 pt-2">
        <Skeleton className="w-16 h-4" />
        <Skeleton className="w-16 h-4" />
        <Skeleton className="w-16 h-4" />
      </div>
      {/* Footer / Price */}
      <div className="flex justify-between items-center pt-2 border-t border-[#C89B3C]/10">
        <Skeleton className="w-24 h-6" />
        <Skeleton className="w-28 h-9 rounded-xl" />
      </div>
    </div>
  );
}

export function ExperienceSkeleton() {
  return (
    <div className="bg-[#FFFFFF] rounded-[24px] border border-[#C89B3C]/20 overflow-hidden shadow-sm p-4 space-y-4">
      <Skeleton className="w-full h-48 rounded-[20px]" />
      <Skeleton className="w-1/4 h-4" />
      <Skeleton className="w-2/3 h-6" />
      <Skeleton className="w-full h-12" />
    </div>
  );
}

export function TableRowSkeleton() {
  return (
    <div className="flex items-center gap-4 py-4 border-b border-[#C89B3C]/15">
      <Skeleton className="w-10 h-10 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="w-1/3 h-4" />
        <Skeleton className="w-1/4 h-3" />
      </div>
      <Skeleton className="w-20 h-6 rounded-md" />
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
      <Skeleton className="w-full h-[450px] rounded-[32px]" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-4">
          <Skeleton className="w-1/4 h-4" />
          <Skeleton className="w-3/4 h-10" />
          <Skeleton className="w-full h-32" />
        </div>
        <div className="lg:col-span-4">
          <Skeleton className="w-full h-80 rounded-[24px]" />
        </div>
      </div>
    </div>
  );
}
