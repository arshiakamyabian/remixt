import type { CcCredit } from "@/lib/sourceTypeStore";

// The credit Creative Commons licenses ask for, shown wherever a song
// imported under one plays: the title, the artist, the license (linked)
// and where it came from.
export default function CcAttribution({ credits, compact = false }: { credits: CcCredit[]; compact?: boolean }) {
  if (!credits.length) return null;
  return (
    <div className={compact ? "mt-1 text-[10px] leading-snug text-muted" : "mt-3 rounded-xl border border-border bg-surface px-3 py-2 text-xs text-muted"}>
      {!compact && <p className="mb-1 font-semibold text-foreground">Creative Commons music</p>}
      <ul className="flex flex-col gap-0.5">
        {credits.map((c) => (
          <li key={c.trackId}>
            “{c.title}” by {c.artist}, licensed under{" "}
            <a href={c.licenseUrl} target="_blank" rel="license noopener" className="underline hover:text-foreground">
              {c.license}
            </a>
            {c.sourceUrl && (
              <>
                {" — "}
                <a href={c.sourceUrl} target="_blank" rel="noopener" className="underline hover:text-foreground">
                  source
                </a>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
