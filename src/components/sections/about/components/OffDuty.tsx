import { BookOpen, Gamepad2, Music } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { MotorbikeIcon } from "./MotorbikeIcon";

const icons = [MotorbikeIcon, Gamepad2, Music, BookOpen];

export function OffDuty() {
  const { copy } = useLanguage();
  return (
    <div className="off-duty panel">
      <div className="off-duty-icons" aria-hidden="true">
        {icons.map((Icon, index) => <span key={index}><Icon size={20}/></span>)}
      </div>
      <h3>{copy.about.offDuty}</h3>
      <p className="body-text">{copy.about.hobbies}</p>
    </div>
  );
}
