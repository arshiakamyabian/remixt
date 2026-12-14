import { notFound } from "next/navigation";
import EmbedPlayer from "@/components/EmbedPlayer";
import { coverUrl, getRemixCard } from "@/lib/models";
import CcAttribution from "@/components/CcAttribution";
import { ccCreditsOfRemix } from "@/lib/sourceTypeStore";

// The page inside the <iframe> other sites embed (the Share menu hands out
// the snippet). Only published remixes; the site's nav bar hides itself here.
export default async function EmbedPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const remix = await getRemixCard(id);
  if (!remix?.published) notFound();
  const ccCredits = await ccCreditsOfRemix(remix.id).catch(() => []);
  return (
    <div className="p-2">
      <EmbedPlayer
        remixId={remix.id}
        title={remix.title}
        artist={remix.artist_name}
        cover={coverUrl(remix.id, remix.cover_key)}
        pageUrl={`/remixes/${remix.id}`}
      />
      <CcAttribution credits={ccCredits} compact />
    </div>
  );
}

export const metadata = { robots: { index: false } };
