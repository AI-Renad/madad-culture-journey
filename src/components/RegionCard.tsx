import { Link } from "react-router-dom";
import { MapPin, Stamp } from "lucide-react";
import type { Region } from "@/data/content";
import sealPalm from "@/assets/stamps/seal-palm.png";

const RegionCard = ({ region }: { region: Region }) => (
  <article className="paper-card paper-card-hover overflow-hidden flex flex-col">
    <div className="relative h-44 md:h-48 overflow-hidden bg-muted">
      <img src={region.image} alt={region.name} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" loading="lazy" />
      <div className="absolute top-3 right-3 w-10 h-10 rounded-full bg-paper/90 border border-secondary/50 flex items-center justify-center shadow-soft">
        <img src={sealPalm} alt="" className="w-6 h-6 object-contain" />
      </div>
    </div>
    <div className="p-5 flex flex-col flex-1">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold text-primary">{region.name}</h3>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{region.tagline}</p>
        </div>
        <div className="stamp-frame flex flex-col items-center text-[10px] text-secondary font-bold leading-tight w-16 shrink-0">
          <Stamp className="w-5 h-5 mb-1" />
          <span>{region.name}</span>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {region.experiences} تجارب</span>
        <span className="text-secondary font-bold">{region.stamp}</span>
      </div>
      <Link
        to={region.href ?? "/regions"}
        className="mt-5 btn-green text-sm justify-center"
      >
        استكشفي المنطقة
      </Link>
    </div>
  </article>
);
export default RegionCard;
