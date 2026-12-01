import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import portrait from "@/assets/richard-morales.webp";
import { usePortraitDock } from "./usePortraitDock";

const shapes = [
  "M .47 .025 C .66 -.006 .82 .038 .911 .157 C 1.015 .292 .973 .470 .916 .664 C .862 .855 .751 .981 .544 .979 C .329 .978 .122 .936 .050 .787 C -.019 .644 .063 .482 .103 .317 C .139 .154 .256 .063 .47 .025 Z",
  "M .47 .033 C .66 .003 .868 .072 .948 .228 C 1.006 .373 .908 .532 .908 .677 C .884 .857 .720 .981 .524 .965 C .313 .972 .132 .922 .074 .773 C .006 .622 .031 .460 .083 .300 C .142 .122 .259 .053 .47 .033 Z",
];
// Six cubic arcs match the six segments of the original outline for interpolation.
const circle = "M .5 0 C .679 0 .844 .095 .933 .25 C 1.022 .405 1.022 .595 .933 .75 C .844 .905 .679 1 .5 1 C .321 1 .156 .905 .067 .75 C -.022 .595 -.022 .405 .067 .25 C .156 .095 .321 0 .5 0 Z";

export function ProfileImage({ image, name }: { image?: string; name: string }) {
  const { frame, picture, progress } = usePortraitDock();
  const inView = useInView(frame);
  const { copy } = useLanguage();
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start center", "end start"] });
  const silhouette = useTransform(scrollYProgress, [0, 1], shapes);
  const path = reduceMotion ? shapes[0] : silhouette;
  const mobilePath = useTransform(progress, [0, 1], [shapes[0], circle]);

  return (
    <div className="portrait-art" ref={frame} data-in-view={inView}>
      <svg className="portrait-defs" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="portrait-cut" clipPathUnits="objectBoundingBox"><motion.path className="portrait-wave" d={path}/></clipPath>
          <clipPath id="portrait-mobile-cut" clipPathUnits="objectBoundingBox"><motion.path className="portrait-wave" d={mobilePath}/></clipPath>
        </defs>
      </svg>
      <svg className="portrait-lines" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => {
          const scale = 1.035 + i * .037;
          return <g key={i} transform={`translate(${.5 * (1-scale) + i*.002} ${.5 * (1-scale)}) scale(${scale})`}>
            <motion.path className="portrait-wave contour-line" style={{ animationDelay: `${(i + 1) * .18}s` }}
              d={path} fill="none" stroke="currentColor" strokeWidth="0.8" vectorEffect="non-scaling-stroke"/>
          </g>;
        })}
      </svg>
      <div className="portrait-picture" ref={picture}><div className="portrait-cut">
        <img src={image || portrait} alt={name} width="640" height="1120" decoding="async"
          onError={event => { if (event.currentTarget.getAttribute("src") !== portrait) event.currentTarget.src = portrait; }} />
      </div></div>
      <div className="location-glass"><MapPin size={16} aria-hidden="true"/>{copy.hero.location}</div>
    </div>
  );
}
