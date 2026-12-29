import { memo, useMemo } from 'react';
import type { TFoundEmbed, TFoundMedia } from './types';

const MASONRY_MAX_COLUMNS = 4;

type TEmbedsPlaceholderProps = {
  media: TFoundMedia[];
  embeds: TFoundEmbed[];
};

// mirrors the box of each embed, so the real content replaces it without moving the layout
const EmbedsPlaceholder = memo(
  ({ media, embeds }: TEmbedsPlaceholderProps) => {
    const { visualCount, audioCount } = useMemo(() => {
      const visualCount = media.filter(
        (item) => item.type === 'image' || item.type === 'video'
      ).length;

      return { visualCount, audioCount: media.length - visualCount };
    }, [media]);

    const masonryRows = Math.ceil(visualCount / MASONRY_MAX_COLUMNS);
    const isSingleVisual = visualCount === 1 && audioCount === 0;
    const isSingleVideo = isSingleVisual && media[0].type === 'video';

    return (
      <>
        {isSingleVideo && <div className="h-105" />}

        {isSingleVisual && !isSingleVideo && (
          <div className="flex flex-col gap-1 p-2">
            <div className="h-75" />
            <div className="h-4" />
          </div>
        )}

        {visualCount > 0 && !isSingleVisual && (
          <div className="p-2">
            <div style={{ height: `${masonryRows * 10}rem` }} />
          </div>
        )}

        {Array.from({ length: audioCount }, (_, index) => (
          <div key={`audio-${index}`} className="flex flex-col gap-1 p-2">
            <div className="h-13.5" />
            <div className="h-4" />
          </div>
        ))}

        {embeds.map((embed) => {
          if (embed.type === 'youtube') {
            return (
              <div key={embed.key} className="p-2">
                <div className="aspect-video w-150 max-w-full" />
              </div>
            );
          }

          const hasImage =
            embed.type === 'open_graph' && !!embed.preview.imageUrl;

          return (
            <div key={embed.key} className="p-2">
              <div className={hasImage ? 'h-64' : 'h-28'} />
            </div>
          );
        })}
      </>
    );
  }
);

export { EmbedsPlaceholder };
