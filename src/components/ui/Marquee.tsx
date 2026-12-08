import { cn } from "@/lib/cn";

/**
 * Faixa de nomes correndo na horizontal (CSS puro). A lista é duplicada para o loop não ter
 * emenda; a cópia é escondida de leitores de tela. Com reduced-motion, fica parada.
 */
export function Marquee({
  items,
  label,
  className,
}: {
  items: readonly string[];
  label: string;
  className?: string;
}) {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-10 pr-10 md:gap-16 md:pr-16"
    >
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-10 whitespace-nowrap text-xl font-semibold tracking-tight text-muted md:gap-16 md:text-3xl"
        >
          {item}
          <span className="text-sm text-accent" aria-hidden="true">
            ▶
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      aria-label={label}
      role="region"
      className={cn(
        "relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]",
        className,
      )}
    >
      <div className="marquee-track flex">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
