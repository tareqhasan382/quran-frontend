import { Skeleton } from "@/shared/components/Skeleton";

export default function SurahLoading() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="border-b py-4 flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-4 w-20" />
        </div>
        <Skeleton className="h-10 w-32" />
      </div>

      <div className="space-y-8">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="py-8 space-y-6">
            <div className="flex items-start justify-between gap-8">
              <Skeleton className="w-8 h-8 rounded-full shrink-0" />
              <Skeleton className="h-12 flex-1" />
            </div>
            <Skeleton className="h-4 w-full pl-16" />
            <Skeleton className="h-4 w-2/3 pl-16" />
          </div>
        ))}
      </div>
    </div>
  );
}
