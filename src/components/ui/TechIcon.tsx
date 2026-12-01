import { techIcons } from "../../lib/icons";
import type { TechKey } from "../../types/content";

interface TechIconProps {
  tech: TechKey;
  className?: string;
  /** Mostrar el nombre debajo (útil en grillas). */
  showLabel?: boolean;
}

const TechIcon = ({ tech, className = "", showLabel = false }: TechIconProps) => {
  const { Icon, label } = techIcons[tech];
  return (
    <span className="inline-flex flex-col items-center gap-2" title={label}>
      <Icon
        aria-hidden={showLabel}
        aria-label={showLabel ? undefined : label}
        role={showLabel ? undefined : "img"}
        className={className}
      />
      {showLabel && <span className="text-xs text-muted">{label}</span>}
    </span>
  );
};

export default TechIcon;
