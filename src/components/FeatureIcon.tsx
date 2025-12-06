import { LucideIcon } from "lucide-react";

interface FeatureIconProps {
  icon: LucideIcon;
  title: string;
}

const FeatureIcon = ({ icon: Icon, title }: FeatureIconProps) => {
  return (
    <div className="flex flex-col items-center text-center space-y-3">
      <div className="w-24 h-24 rounded-full bg-brand-brown flex items-center justify-center">
        <Icon className="w-10 h-10 text-white" />
      </div>
      <p className="text-sm font-medium text-foreground max-w-[120px]">{title}</p>
    </div>
  );
};

export default FeatureIcon;
