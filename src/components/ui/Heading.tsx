import { cn } from "@/lib/cn";

/**
 * Título de seção. `emphasis` (opcional) sai em verde, logo depois de `text`;
 * `end` (opcional) volta à cor normal depois do destaque ("Quanto custa o *seu* site?").
 */
export function Heading({
  as: Tag = "h2",
  id,
  text,
  emphasis,
  end,
  className,
}: {
  as?: "h1" | "h2";
  id?: string;
  text: string;
  emphasis?: string;
  end?: string;
  className?: string;
}) {
  const size =
    Tag === "h1"
      ? "text-[clamp(2.375rem,5.6vw,4.5rem)]"
      : "text-[clamp(2rem,4.4vw,3.25rem)]";

  return (
    <Tag
      id={id}
      className={cn(
        size,
        "font-extrabold leading-[0.98] tracking-[-0.04em] text-balance",
        className,
      )}
    >
      {text}
      {emphasis ? (
        <>
          {" "}
          <em className="not-italic text-accent">{emphasis}</em>
        </>
      ) : null}
      {end ? ` ${end}` : null}
    </Tag>
  );
}
