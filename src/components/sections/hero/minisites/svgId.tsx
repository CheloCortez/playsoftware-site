import { createContext, useContext, useId } from "react";

/**
 * O mesmo mini-site aparece mais de uma vez na página (hero, "O que fazemos", projeto
 * confidencial). Se os ids dos degradês SVG se repetirem e a primeira cópia estiver num bloco
 * `display:none` (as versões mobile/desktop de Trabalhos), o navegador não acha a definição e
 * as outras cópias perdem a cor. Por isso cada cópia ganha um prefixo único.
 */
const Prefixo = createContext("");

export function SvgIdScope({ children }: { children: React.ReactNode }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return <Prefixo.Provider value={`m${id}-`}>{children}</Prefixo.Provider>;
}

/** Devolve `sid(nome)`, o id SVG com o prefixo desta cópia do mini-site. */
export function useSvgId() {
  const prefixo = useContext(Prefixo);
  return (nome: string) => `${prefixo}${nome}`;
}
