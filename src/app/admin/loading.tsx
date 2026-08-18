import React from "react";
import { TableRowSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function AdminLoading() {
  return (
    <div className="min-h-screen bg-[#FAF8F3] pt-28 pb-20 px-6 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <Skeleton className="w-48 h-8" />
        <Skeleton className="w-32 h-10 rounded-xl" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Skeleton className="h-28 rounded-2xl" />
        <Skeleton className="h-28 rounded-2xl" />
        <Skeleton className="h-28 rounded-2xl" />
        <Skeleton className="h-28 rounded-2xl" />
      </div>

      <div className="bg-[#FFFFFF] p-8 rounded-[24px] border border-[#C89B3C]/20 space-y-4">
        <Skeleton className="w-48 h-6" />
        <TableRowSkeleton />
        <TableRowSkeleton />
        <TableRowSkeleton />
        <TableRowSkeleton />
      </div>
    </div>
  );
}
