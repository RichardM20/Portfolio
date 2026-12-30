import { useEffect, useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { packageUrl } from "@/lib/config/packages";

export function PackageCard({ name, description }: { name: string; description: string }) {
  const { copy } = useLanguage();
  const [copied, setCopied] = useState(false);
  const command = `flutter pub add ${name}`;

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  function copyCommand() {
    navigator.clipboard?.writeText(command).then(() => setCopied(true), () => setCopied(false));
  }

  return (
    <li className="package-card panel">
      <div className="package-head">
        <h4>{name}</h4>
        <a className="icon-control" href={packageUrl(name)} target="_blank" rel="noreferrer" aria-label={`${name} · pub.dev`} title="pub.dev"><ExternalLink size={16} aria-hidden="true"/></a>
      </div>
      <p className="body-text">{description}</p>
      <div className="package-install">
        <code>{command}</code>
        <button className="button secondary" onClick={copyCommand} aria-label={`${copy.openSource.copy}: ${command}`}>
          {copied ? <Check size={16} aria-hidden="true"/> : <Copy size={16} aria-hidden="true"/>}
          <span aria-live="polite">{copied ? copy.openSource.copied : copy.openSource.copy}</span>
        </button>
      </div>
    </li>
  );
}
