/**
 * Abertura do site (`components/layout/Intro.tsx`): a janela vazia digita o endereço, a planta
 * do site aparece, vira o primeiro exemplo da vitrine e cai no lugar da janela do hero.
 *
 * Roda em todo carregamento da home, inclusive no refresh (pedido dos fundadores). Quem decide
 * é um script inline no `<head>` (`introScript`), antes do primeiro quadro: ele marca
 * `<html data-intro="1">`, e só então o CSS mostra a camada. Sem JS, para robôs, com movimento
 * reduzido, fora da home ou chegando por âncora, nada é marcado e a página aparece pronta, como
 * o servidor a renderizou.
 */

/** Disparado em `window` quando a abertura termina (ou é pulada). */
export const INTRO_DONE_EVENT = "ps:intro-done";

/**
 * Passado esse tempo desde o carregamento sem o JS assumir, o CSS esconde a camada sozinho
 * (`intro-failsafe` em `globals.css`), e o componente, se acordar depois, não começa mais.
 */
export const INTRO_FAILSAFE_MS = 3500;

export function shouldPlayIntro(env: { reducedMotion: boolean; path: string; hash: string }) {
  return !env.reducedMotion && env.path === "/" && (env.hash === "" || env.hash === "#");
}

/**
 * O script do `<head>`. Autocontido: roda antes de qualquer bundle. Quando a abertura roda, a
 * página começa do topo (sem restaurar a rolagem do refresh), que é onde a janela pousa.
 */
export const introScript = `try{if((${shouldPlayIntro.toString()})({reducedMotion:matchMedia("(prefers-reduced-motion: reduce)").matches,path:location.pathname,hash:location.hash})){document.documentElement.dataset.intro="1";history.scrollRestoration="manual"}}catch(e){}`;
