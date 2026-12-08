import { cn } from "@/lib/cn";

/**
 * O motivo visual do site: uma janela de navegador (três bolinhas + barra de endereço).
 * `children` é o "site" mostrado dentro dela. O corpo é um container (`@container`), então o
 * conteúdo pode se dimensionar pela largura da janela com unidades `cqw`.
 */
export function BrowserWindow({
  address,
  className,
  bodyClassName,
  children,
}: {
  address?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border-soft bg-surface shadow-[0_40px_120px_-30px_rgb(0_0_0/0.8)] md:rounded-2xl",
        className,
      )}
    >
      <div className="flex h-8 items-center gap-3 border-b border-border bg-surface-2 px-3 md:h-10 md:px-4">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="size-2.5 rounded-full bg-[#28c840]/80" />
        </div>
        {address ? (
          <div className="mx-auto flex h-5 min-w-0 max-w-[60%] flex-1 items-center justify-center truncate rounded-md bg-bg/60 px-3 font-mono text-[11px] text-muted md:h-6 md:text-xs">
            {address}
          </div>
        ) : null}
        <div className="w-[42px]" aria-hidden="true" />
      </div>
      <div className={cn("@container relative", bodyClassName)}>{children}</div>
    </div>
  );
}
