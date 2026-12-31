import { BookOpen, Gamepad2, Music } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { reveal } from "@/lib/reveal";
import { MotorbikeIcon } from "./MotorbikeIcon";

export function OffDuty() {
  const { copy } = useLanguage();
  return (
    <div className="off-duty" ref={reveal} data-reveal>
      <h3>{copy.about.offDuty}</h3>
      <p>{copy.about.hobbies}</p>
      <div className="off-duty-icons" aria-hidden="true">
        <MotorbikeIcon size={24} />
        <Gamepad2 size={24} />
        <Music size={24} />
        <BookOpen size={24} />
      </div>
    </div>
  );
}
