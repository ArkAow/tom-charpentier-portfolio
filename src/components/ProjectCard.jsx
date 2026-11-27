import { useState } from "react";

const tagStyles = {
  ongoing: "border-emerald-400/30 bg-emerald-500/15 text-emerald-300",
  "video games": "border-violet-400/30 bg-violet-500/15 text-violet-300",
  "study related": "border-sky-400/30 bg-sky-500/15 text-sky-300",
  web: "border-orange-400/30 bg-orange-500/15 text-orange-300",
  mobile: "border-pink-400/30 bg-pink-500/15 text-pink-300",
  tool: "border-amber-400/30 bg-amber-500/15 text-amber-300",
  "open source": "border-teal-400/30 bg-teal-500/15 text-teal-300",
};
const neutralTag = "border-white/20 bg-white/10 text-white/80";

const repoLabel = (url) => {
  try {
    return new URL(url).pathname.replace(/^\/|\/$/g, "");
  } catch {
    return url;
  }
};

const Chevron = ({ dir }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2}
    stroke="currentColor" className="h-5 w-5">
    <path strokeLinecap="round" strokeLinejoin="round" d={dir === "left" ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"} />
  </svg>
);

export default function ProjectCard({ project }) {
  const { title, tags = [], repo, description, images = [] } = project;
  const [current, setCurrent] = useState(0);
  const [failed, setFailed] = useState({});

  const multiple = images.length > 1;
  const showFallback = images.length === 0 || failed[current];
  const go = (delta) => setCurrent((c) => (c + delta + images.length) % images.length);

  const arrow =
    "absolute top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80";

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border-2 border-primary bg-tertiary shadow-lg md:flex-row">

      <div className="relative aspect-[16/10] shrink-0 bg-black/40 md:aspect-auto md:min-h-[22rem] md:w-1/2">
        {showFallback ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-white/10 to-transparent">
            <span className="text-6xl font-bold text-white/20">
              {title.charAt(0)}
            </span>
            <span className="text-sm text-secondary">No preview yet</span>
          </div>
        ) : (
          <img
            key={images[current]}
            src={`res/${(images[current])}`}
            alt={`${title} - screenshot ${current + 1} of ${images.length}`}
            loading="lazy"
            decoding="async"
            onError={() => setFailed((f) => ({ ...f, [current]: true }))}
            className="absolute inset-0 h-full w-full object-cover"/>
        )}

        {multiple && (
          <>
            <button type="button" onClick={() => go(-1)} className={`${arrow} left-2`}>
              <Chevron dir="left" />
            </button>
            <button type="button" onClick={() => go(1)} className={`${arrow} right-2`}>
              <Chevron dir="right" />
            </button>
            <div className="absolute inset-x-0 bottom-1 flex justify-center">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrent(i)}
                  className="p-1.5">
                  <span
                    className={`block h-2 rounded-full transition-all 
                    ${i === current ? "w-5 bg-white" : "w-2 bg-white/50 hover:bg-white/80"}`}/>
                </button>
              ))}
            </div>
          </>
        )}
      </div>


      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6 md:w-1/2">
        <div>
          <h3 className="text-2xl font-bold text-white">{title}</h3>
          {tags.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${tagStyles[tag] ?? neutralTag}`}>
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>

        {repo && (
          <a
            href={repo}
            className="inline-flex w-fit max-w-full items-center gap-2 text-secondary transition-colors hover:text-white">
            <img src="logos/github-logo.svg" alt="" className="h-5 w-5 shrink-0 object-contain" />
            <span className="truncate underline-offset-4 hover:underline">{repoLabel(repo)}</span>
          </a>
        )}

        <p className="whitespace-pre-line text-sm leading-relaxed text-white/80 sm:text-base">{description}</p>
      </div>
    </article>
  );
}
