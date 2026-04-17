import { SurahService } from "@/modules/surah/services/surah.service";
import { SurahCard } from "@/modules/surah/components/SurahCard";

export const revalidate = 3600; // Revalidate every hour (SSG)

export default async function HomePage() {
  const surahs = await SurahService.getSurahs();
 
  return (
    <div className="space-y-8">
      <section className="text-center space-y-4 py-12 bg-primary-900 rounded-3xl text-white px-4">
        <h1 className="text-4xl md:text-5xl font-bold">The Holy Quran</h1>
        <p className="text-primary-100 max-w-2xl mx-auto text-lg">
          Read and study the Quran with translations and search capabilities.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {surahs.map((surah) => (
          <SurahCard key={surah._id} surah={surah} />
        ))}
      </div>
      
      {surahs.length === 0 && (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed">
          <p className="text-slate-500">No surahs found. Please make sure the backend is running.</p>
        </div>
      )}
    </div>
  );
}
