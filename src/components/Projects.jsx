import { useCallback, useEffect, useRef, useState } from "react";
import ProjectCard from "./ProjectCard";
import { projects } from "../constants";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Chevron = ({ dir }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2}
    stroke="currentColor" className="h-6 w-6">
    <path strokeLinecap="round" strokeLinejoin="round" d={dir === "left" ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"} />
  </svg>
);

export default function Projects() {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const count = projects.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setIndex(Math.round(track.scrollLeft / track.clientWidth));
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = useCallback(
    (i) => {
      const track = trackRef.current;
      if (!track) return;
      const next = (i + count) % count;
      track.scrollTo({
        left: next * track.clientWidth,
        behavior: reducedMotion() ? "auto" : "smooth",
      });
    },
    [count]
  );

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); }
  };

  if (count === 0) return null;

  const navBtn =
    "grid h-11 w-11 place-items-center rounded-full text-white ring-2 ring-white/70 transition-all duration-300 hover:scale-110 hover:ring-white hover:bg-white/10";

  return (
    <section
      id="projects"
      className="relative z-10 w-full bg-primary px-4 pb-8 pt-16 sm:-mt-16 sm:px-10 sm:pt-20">

      <div
        className="pointer-events-none absolute inset-x-0 -top-16 hidden h-16 bg-gradient-to-b from-transparent to-primary sm:block"/>

      <div className="mx-auto w-full max-w-5xl">
        <h2 id="projects-title" className="text-center text-4xl font-bold">My Projects</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-secondary">
          Some things I build on my own time.
        </p>

        <div
          role="region"
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="mt-10 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/60">
          <div
            ref={trackRef}
            className="no-scrollbar flex snap-x snap-mandatory overflow-x-hidden overscroll-x-contain py-2">
            {projects.map((project, i) => (
              <div
                key={project.id}
                role="group"
                className="w-full shrink-0 snap-center snap-always px-1">
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>

        {count > 1 && (
          <div className="mt-6 flex items-center justify-center gap-4">
            <button type="button" onClick={() => goTo(index - 1)} className={navBtn}>
              <Chevron dir="left" />
            </button>
            <div className="flex items-center">
              {projects.map((project, i) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => goTo(i)}
                  className="p-1.5">
                  <span
                    className={`block h-2.5 rounded-full transition-all duration-300 
                    ${i === index ? "w-6 bg-white" : "w-2.5 bg-white/30 hover:bg-white/60"}`}/>
                </button>
              ))}
            </div>
            <button type="button" onClick={() => goTo(index + 1)} className={navBtn}>
              <Chevron dir="right"/>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
