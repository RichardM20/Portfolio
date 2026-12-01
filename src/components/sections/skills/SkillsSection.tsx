import { useLanguage } from "@/contexts/LanguageContext";

const groups = [
  { key: "mobile", tools: "Flutter, Dart, Riverpod, BLoC" },
  { key: "web", tools: "React, TypeScript, JavaScript, Tailwind CSS, Sass" },
  { key: "backend", tools: "Node.js, Express, PostgreSQL, MongoDB, Firebase, AWS" },
  { key: "tools", tools: "Git, GitHub, Figma, Google Play, App Store" },
] as const;

export function SkillsSection() {
  const { copy } = useLanguage();
  return (
    <div className="stack">
      <h3>{copy.about.stack}</h3>
      <dl>{groups.map(group => <div key={group.key}><dt>{copy.about[group.key]}</dt><dd>{group.tools}</dd></div>)}</dl>
    </div>
  );
}
