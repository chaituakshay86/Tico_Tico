import React from "react";
import { TableRowSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function AccountLoading() {
  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <Skeleton className="w-16 h-16 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="w-48 h-6" />
          <Skeleton className="w-32 h-4" />
        </div>
      </div>

      <div className="bg-[#FFFFFF] p-8 rounded-[24px] border border-[#C89B3C]/20 space-y-4">
        <Skeleton className="w-40 h-6" />
        <TableRowSkeleton />
        <TableRowSkeleton />
        <TableRowSkeleton />
      </div>
    </div>
  );
}
