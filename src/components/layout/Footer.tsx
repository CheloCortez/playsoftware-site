import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/layout/Logo";
import { buildWhatsappLink } from "@/lib/whatsapp";

const titleClass = "font-mono text-xs uppercase tracking-[0.18em] text-muted";
const linkClass =
  "inline-flex min-h-11 items-center gap-2 text-[15px] text-text/80 transition-colors hover:text-accent";

export function Footer() {
  const socials = site.footer.socials.filter((s) => s.url !== "#");

  return (
    <footer className="border-t border-border bg-bg-alt">
      <div className="container-page py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-[15px] leading-relaxed text-muted">{site.brand.tagline}</p>
          </div>

          <nav aria-label={site.a11y.footerNav}>
            <h2 className={titleClass}>{site.footer.navTitle}</h2>
            <ul className="mt-4 flex flex-col">
              {site.footer.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={titleClass}>{site.footer.contactTitle}</h2>
            <ul className="mt-4 flex flex-col">
              <li>
                <a
                  href={buildWhatsappLink(site.contact.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <Icon name="message" className="size-4" />
                  {site.footer.whatsappLabel}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.contact.email}`} className={linkClass}>
                  <Icon name="mail" className="size-4" />
                  {site.contact.email}
                </a>
              </li>
            </ul>

            {socials.length > 0 ? (
              <ul className="mt-4 flex gap-3">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex size-11 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-border-soft hover:text-accent"
                    >
                      <Icon name={social.icon} className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>

        <p className="mt-14 border-t border-border pt-6 text-xs text-muted">
          {site.brand.copyright}
        </p>
      </div>
    </footer>
  );
}
