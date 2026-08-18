import React from "react";
import { ExperienceSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function ExperiencesLoading() {
  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-8">
      <div className="space-y-3 text-center max-w-2xl mx-auto">
        <Skeleton className="w-40 h-5 mx-auto rounded-full" />
        <Skeleton className="w-3/4 h-10 mx-auto" />
        <Skeleton className="w-full h-5 mx-auto" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ExperienceSkeleton />
        <ExperienceSkeleton />
        <ExperienceSkeleton />
        <ExperienceSkeleton />
        <ExperienceSkeleton />
        <ExperienceSkeleton />
      </div>
    </div>
  );
}
