import { useLanguage } from "@/contexts/LanguageContext";
import { packages } from "@/lib/config/packages";
import { PackageCard } from "./PackageCard";

export function OpenSource() {
  const { copy, language } = useLanguage();
  return (
    <div id="opensource" className="open-source">
      <h3 className="skills-title">{copy.openSource.title}</h3>
      <ul className="package-list">
        {packages.map(item => <PackageCard key={item.name} name={item.name} description={item[language]}/>)}
      </ul>
    </div>
  );
}
