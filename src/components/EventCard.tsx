import { Link } from "react-router-dom";
import { Calendar, MapPin } from "lucide-react";

type Props = {
  title: string; date: string; place: string; image: string; stamp: string;
};

const EventCard = ({ title, date, place, image, stamp }: Props) => (
  <article className="paper-card paper-card-hover overflow-hidden flex flex-col">
    <div className="h-40 overflow-hidden bg-muted">
      <img src={image} alt={title} className="w-full h-full object-cover" loading="lazy" />
    </div>
    <div className="p-4 flex flex-col flex-1">
      <h3 className="font-bold text-primary leading-snug">{title}</h3>
      <div className="mt-2 text-xs text-muted-foreground space-y-1.5">
        <div className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-secondary" /> {date}</div>
        <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-secondary" /> {place}</div>
      </div>
      <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-secondary font-bold border border-dashed border-secondary/60 rounded-md px-2 py-1 self-start">
        <span>✦</span> {stamp}
      </div>
      <Link to="/event-detail" className="btn-green text-sm mt-4 justify-center">
        احجزي الآن
      </Link>
    </div>
  </article>
);
export default EventCard;
