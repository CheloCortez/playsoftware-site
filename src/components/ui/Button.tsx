import type { IconName } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

export function Button({
  href,
  variant = "primary",
  icon,
  external = false,
  className,
  onClick,
  children,
}: {
  href: string;
  variant?: "primary" | "secondary";
  icon?: IconName;
  external?: boolean;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-[background-color,border-color,transform] duration-200 active:scale-[0.98]",
        variant === "primary"
          ? "bg-accent text-bg hover:bg-[#3dffbe]"
          : "border border-border-soft bg-transparent text-text hover:border-muted hover:bg-surface",
        className,
      )}
    >
      {children}
      {icon ? (
        <Icon
          name={icon}
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      ) : null}
    </a>
  );
}
