import type { Memory } from '../model/types';

export type MemoryCardProps = {
  memory: Memory;
};

/**
 * Presentational memory card. Shows the photo if present, otherwise a themed
 * gradient placeholder so the gallery looks intentional before real photos
 * are added. Images are lazy-loaded to keep the gallery light on mobile.
 */
export function MemoryCard({ memory }: Readonly<MemoryCardProps>) {
  return (
    <figure className="flex h-full flex-col overflow-hidden rounded-3xl bg-night-800 ring-1 ring-white/10">
      <div className="relative aspect-[4/5] w-full">
        {memory.image ? (
          <img
            src={memory.image}
            alt={memory.alt ?? memory.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blush-500/40 via-night-700 to-night-900"
            aria-hidden="true"
          >
            <span className="text-6xl">{memory.emoji ?? '💖'}</span>
          </div>
        )}
        {memory.date && (
          <span className="absolute left-3 top-3 rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur">
            {memory.date}
          </span>
        )}
      </div>
      <figcaption className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="font-display text-xl text-gold-300">{memory.title}</h3>
        <p className="text-sm leading-relaxed text-white/80">{memory.caption}</p>
      </figcaption>
    </figure>
  );
}
