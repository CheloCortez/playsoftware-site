import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { BrowserWindow } from "@/components/ui/BrowserWindow";
import { Logo } from "@/components/layout/Logo";

export default function NotFound() {
  return (
    <main className="bg-hero flex min-h-dvh items-center py-16">
      <div className="container-page flex flex-col items-center text-center">
        <Logo />
        <BrowserWindow address={site.notFound.address} className="mt-10 w-full max-w-xl" bodyClassName="px-6 py-14 md:py-20">
          <p className="font-mono text-6xl font-bold text-accent md:text-7xl">404</p>
          <h1 className="mt-5 text-3xl font-extrabold tracking-[-0.03em] md:text-4xl">{site.notFound.title}</h1>
          <p className="mx-auto mt-3 max-w-sm text-[16px] leading-relaxed text-muted">{site.notFound.subtitle}</p>
          <Button href="/" className="mt-8" icon="arrowRight">
            {site.notFound.cta}
          </Button>
        </BrowserWindow>
      </div>
    </main>
  );
}
