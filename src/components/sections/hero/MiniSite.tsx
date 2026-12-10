"use client";

import type { MiniSite as MiniSiteData } from "@/content/site";
import { Delivery } from "./minisites/Delivery";
import { Ecommerce } from "./minisites/Ecommerce";
import { Institucional } from "./minisites/Institucional";
import { Loja } from "./minisites/Loja";
import { Plataforma } from "./minisites/Plataforma";
import { Sistema } from "./minisites/Sistema";
import { SvgIdScope } from "./minisites/svgId";

/**
 * Os "sites de cliente" ilustrados dentro da janela do hero. São desenhos em HTML/CSS (marcas
 * fictícias), não capturas. Tudo é medido em `em` sobre uma fonte de 1.6cqw, então o desenho
 * inteiro escala com a largura da janela, como uma captura de tela, do celular ao desktop.
 * Cada um vive em `minisites/<Tipo>.tsx`, com o texto em `src/content/minisites/<tipo>.ts`,
 * e tem a própria paleta, de propósito: são sites de clientes, não da Play Software.
 */
export function MiniSite({ data }: { data: MiniSiteData }) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ fontSize: "1.6cqw" }} aria-hidden="true">
      <SvgIdScope>
        {data.kind === "institucional" ? <Institucional /> : null}
        {data.kind === "delivery" ? <Delivery /> : null}
        {data.kind === "loja" ? <Loja /> : null}
        {data.kind === "ecommerce" ? <Ecommerce /> : null}
        {data.kind === "plataforma" ? <Plataforma /> : null}
        {data.kind === "sistema" ? <Sistema /> : null}
      </SvgIdScope>
    </div>
  );
}
