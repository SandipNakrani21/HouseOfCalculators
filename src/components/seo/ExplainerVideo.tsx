import { JsonLd } from "@/components/seo/JsonLd";
import { VIDEOS_UPLOADED, VIDEO_SIZE, explainerVideo } from "@/config/explainer-videos";
import type { LocaleCode } from "@/config/locales";
import { publisherRef } from "@/lib/seo";
import { absoluteUrl } from "@/lib/routes";

const SILENT_NOTE: Record<string, (seconds: number) => string> = {
  de: (s) => `Video ohne Ton, ${s} Sekunden.`,
  fr: (s) => `Vidéo sans son, ${s} secondes.`,
  es: (s) => `Vídeo sin sonido, ${s} segundos.`,
  it: (s) => `Video senza audio, ${s} secondi.`,
  nl: (s) => `Video zonder geluid, ${s} seconden.`,
  pt: (s) => `Vídeo sem som, ${s} segundos.`,
  ru: (s) => `Видео без звука, ${s} ${s % 10 > 1 && s % 10 < 5 ? "секунды" : "секунд"}.`,
  tr: (s) => `Sessiz video, ${s} saniye.`,
  ja: (s) => `音声なしの動画（${s}秒）`,
  zh: (s) => `无声视频，时长${s}秒。`,
};

/** A short silent clip with its text alternative. Nothing but the poster loads until it is played. */
export function ExplainerVideo({ locale, path, className = "" }: { locale: LocaleCode; path: string; className?: string }) {
  const clip = explainerVideo(locale, path);
  if (!clip) return null;
  const src = `/videos/${clip.file}.mp4`;
  const poster = `/videos/${clip.file}.webp`;
  const titleId = `video-${clip.file}`;
  const textId = `${titleId}-text`;
  const note = SILENT_NOTE[locale.slice(0, 2)]?.(clip.seconds) ?? `Silent video, ${clip.seconds} seconds.`;

  return (
    <section data-explainer-video data-print-exclude className={`card p-5 sm:p-7 ${className}`}>
      <figure className="max-w-3xl">
        <video
          controls
          playsInline
          preload="none"
          poster={poster}
          {...VIDEO_SIZE}
          aria-labelledby={titleId}
          aria-describedby={textId}
          className="aspect-video h-auto w-full rounded-md border border-border"
        >
          <source src={src} type="video/mp4" />
        </video>
        <figcaption className="mt-4">
          <span id={titleId} className="block font-semibold text-heading">{clip.title}</span>
          <span id={textId} className="mt-2 block text-sm leading-relaxed text-muted">{clip.description}</span>
          <span className="mt-2 block text-xs text-muted">{note}</span>
        </figcaption>
      </figure>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: clip.title,
          description: clip.description,
          thumbnailUrl: absoluteUrl(poster),
          uploadDate: VIDEOS_UPLOADED,
          duration: `PT${clip.seconds}S`,
          contentUrl: absoluteUrl(src),
          inLanguage: locale,
          publisher: publisherRef(),
        }}
      />
    </section>
  );
}