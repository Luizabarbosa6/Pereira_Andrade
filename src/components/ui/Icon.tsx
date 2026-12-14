import { icons, type IconName } from "@/lib/icons";

interface IconProps {
  readonly name: IconName;
  readonly className?: string;
}

/** Ícone decorativo: o texto ao lado carrega o significado. */
export function Icon({ name, className = "h-5 w-5" }: IconProps) {
  const Component = icons[name];
  return <Component aria-hidden="true" className={className} strokeWidth={1.75} />;
}
