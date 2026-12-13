import { WorksGrid } from "@/components/site/WorksGrid";
import { STATS } from "@/lib/data";
import { Num } from "@/components/ui";

export default function Works() {
  return (
    <main className="max-w-[1120px] mx-auto px-4 pt-10">
      <h1 className="text-[30px] font-semibold m-0">الأعمال</h1>
      <p className="text-muted mt-1 mb-6">
        مختارات من <Num>{STATS.coverages.toLocaleString("en-US")}</Num> تغطية. كل تغطية لها صفحتها ورابطها.
      </p>
      <WorksGrid />
    </main>
  );
}
