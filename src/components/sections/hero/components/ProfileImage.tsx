import { useState } from "react";
import { MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { LoadingImage } from "@/components/common/LoadingImage";
import portrait from "@/assets/richard-morales.webp";

export function ProfileImage({
  image,
  name,
}: {
  image?: string;
  name: string;
}) {
  const { copy } = useLanguage();
  const [failedImage, setFailedImage] = useState<string>();
  const remote = image && image !== failedImage ? image : undefined;

  return (
    <div className="medallion">
      <span className="medallion-orbit" aria-hidden="true" />
      <div className="medallion-bezel">
        <div className="medallion-photo" data-local={!remote || undefined}>
          <LoadingImage
            src={remote || portrait}
            alt={name}
            width="288"
            height="288"
            onError={() => setFailedImage(image)}
          />
        </div>
      </div>
      <span className="medallion-location">
        <MapPin size={14} aria-hidden="true" />
        {copy.hero.location}
      </span>
    </div>
  );
}
