import type { LucideIcon } from "lucide-react";

interface WeatherDetailCardProps {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
}

const WeatherDetailCard = ({
  title,
  value,
  description,
  icon: Icon,
}: WeatherDetailCardProps) => {
  return (
    <article className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-blue-500/50 transition-colors">
      <div className="flex items-center gap-3 text-slate-400">
        <Icon size={21} className="text-blue-400" />
        <h3 className="text-sm font-medium">{title}</h3>
      </div>

      <p className="text-2xl font-semibold mt-4">{value}</p>

      <p className="text-sm text-slate-500 mt-2">{description}</p>
    </article>
  );
};

export default WeatherDetailCard;
