import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Foto real dentro de um mini-site. Os arquivos em `public/minisites/` já saem no tamanho certo
 * (WebP), então vão sem otimização: o mesmo endereço serve no hero, no card de "O que fazemos" e
 * no pré-carregamento do Hero, sem baixar a mesma foto duas vezes. É decorativa (o mini-site
 * inteiro é `aria-hidden`), por isso `alt` vazio. `eager` é para a foto grande de cada exemplo,
 * que costuma ser o maior elemento do hero (LCP); as miniaturas ficam com carregamento tardio.
 */
export function Foto({
  src,
  className,
  position,
  eager,
}: {
  src: string;
  className?: string;
  position?: string;
  eager?: boolean;
}) {
  return (
    <Image
      src={src}
      alt=""
      fill
      unoptimized
      draggable={false}
      loading={eager ? "eager" : "lazy"}
      className={cn("object-cover", className)}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
