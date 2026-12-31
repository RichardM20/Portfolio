import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Footer({ name }: { name?: string }) {
  const { copy } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="wrap colophon">
        <span>
          © {new Date().getFullYear()} {name || "Richard Morales"}
        </span>
        <a href="#inicio">
          {copy.contact.back} <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
