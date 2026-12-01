// Part 1 pictures: free Unsplash photos stored in web/public/photos/ (see PHOTO_CREDITS in data/part1.ts).
import { PART1_SCENES, PHOTO_CREDITS, type Part1Scene as SceneId } from "../data/part1";

/** URL of a scene's photo, relative to the site base (works under /<repo>/ on GitHub Pages). */
export const photoSrc = (scene: SceneId) => `${import.meta.env.BASE_URL}photos/${scene}.jpg`;

/** One Part 1 picture, with a small credit line. `alt` is read by screen readers. */
export function Part1Picture({ scene, alt, className = "" }: { scene: SceneId; alt: string; className?: string }) {
  const credit = PHOTO_CREDITS[scene];
  return (
    <figure className={className}>
      <img src={photoSrc(scene)} alt={alt} loading="lazy" className="max-h-[26rem] w-full rounded-xl border border-slate-200 bg-slate-100 object-contain" />
      <figcaption className="mt-1 text-right text-[11px] text-slate-400">
        Ảnh:{" "}
        <a href={credit.url} target="_blank" rel="noreferrer" className="hover:underline">
          {credit.author} / Unsplash
        </a>
      </figcaption>
    </figure>
  );
}

export const sceneIds: SceneId[] = [...PART1_SCENES];
