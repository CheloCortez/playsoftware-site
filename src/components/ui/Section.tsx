import { cn } from "@/lib/cn";

export function Section({
  id,
  alt = false,
  className,
  labelledBy,
  children,
}: {
  id?: string;
  alt?: boolean;
  className?: string;
  labelledBy?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("py-20 md:py-28 lg:py-36", alt ? "bg-bg-alt" : "bg-bg", className)}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}
