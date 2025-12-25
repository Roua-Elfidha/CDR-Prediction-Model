import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  value: string;
  color: "pink" | "blue" | "lavender" | "teal" | "green";
}

const colorMap = {
  pink: {
    bg: "bg-medical-pink-light",
    text: "text-medical-pink",
    icon: "text-medical-pink",
    border: "border-medical-pink/20",
  },
  blue: {
    bg: "bg-medical-blue-light",
    text: "text-medical-blue",
    icon: "text-medical-blue",
    border: "border-medical-blue/20",
  },
  lavender: {
    bg: "bg-medical-lavender-light",
    text: "text-medical-lavender",
    icon: "text-medical-lavender",
    border: "border-medical-lavender/20",
  },
  teal: {
    bg: "bg-medical-teal-light",
    text: "text-medical-teal",
    icon: "text-medical-teal",
    border: "border-medical-teal/20",
  },
  green: {
    bg: "bg-medical-green-light",
    text: "text-medical-green",
    icon: "text-medical-green",
    border: "border-medical-green/20",
  },
};

const FeatureCard = ({ icon: Icon, title, description, value, color }: FeatureCardProps) => {
  const colors = colorMap[color];

  return (
    <div className={`p-4 rounded-xl bg-card/90 backdrop-blur-sm shadow-card border ${colors.border} hover:shadow-lg hover:scale-[1.02] transition-all duration-300 group`}>
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${colors.bg} group-hover:scale-110 transition-transform duration-300`}>
          <Icon className={`w-4 h-4 ${colors.icon}`} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm text-foreground">{title}</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
          <div className={`text-sm font-medium mt-2 ${colors.text}`}>{value}</div>
        </div>
      </div>
    </div>
  );
};

export default FeatureCard;
