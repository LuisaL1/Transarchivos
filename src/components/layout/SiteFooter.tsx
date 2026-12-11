import { Link } from "react-router-dom";
import { Logo } from "@/components/ui/Brand";
import { Bi } from "@/components/ui/Icons";
import { WHATSAPP_LABEL, whatsappUrl } from "@/data/contact";
import { SOCIAL } from "@/data/social";
import { useLang } from "@/i18n";
import { useContent } from "@/i18n/content";
import { useHomeUi } from "@/i18n/home";
import { C } from "@/styles/tokens";

export function SiteFooter() {
  const { lp } = useLang();
  const { services } = useContent();
  const h = useHomeUi();

  return (
    <footer style={{ background: C.indigo }}>
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-4 gap-10 mb-10">
          <div>
            <Logo size="sm" light />
            <p className="mt-4 text-sm leading-relaxed max-w-xs" style={{ color: "rgba(255,255,255,0.72)" }}>{h.footer.text}</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: C.yellow, fontFamily: "Montserrat, sans-serif" }}>{h.footer.services}</p>
            <ul className="space-y-2.5">
              {services.map(s => (
                <li key={s.slug}>
                  <Link to={lp(`/servicios/${s.slug}`)} className="text-sm text-white/75 transition-colors hover:text-amarillo focus-visible:text-amarillo">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: C.yellow, fontFamily: "Montserrat, sans-serif" }}>{h.footer.company}</p>
            <ul className="space-y-2.5">
              {h.footer.links.map(item => (
                <li key={item.label}>
                  <Link to={lp(item.to)} className="text-sm text-white/75 transition-colors hover:text-amarillo focus-visible:text-amarillo">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: C.yellow, fontFamily: "Montserrat, sans-serif" }}>{h.footer.contact}</p>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm" style={{ color: "rgba(255,255,255,0.72)" }}>
                <Bi n="geo-alt-fill" size={14} color={C.yellow} style={{ marginTop: 3, flexShrink: 0 }} />
                {h.footer.address}
              </li>
              <li>
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 text-sm text-white/75 transition-colors hover:text-amarillo focus-visible:text-amarillo">
                  <Bi n="whatsapp" size={14} color={C.yellow} style={{ marginTop: 3, flexShrink: 0 }} />
                  WhatsApp {WHATSAPP_LABEL}
                </a>
              </li>
              <li>
                <a href="mailto:info@transarchivos.com" className="flex items-start gap-2.5 text-sm text-white/75 transition-colors hover:text-amarillo focus-visible:text-amarillo break-all">
                  <Bi n="envelope-fill" size={14} color={C.yellow} style={{ marginTop: 3, flexShrink: 0 }} />
                  info@transarchivos.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="h-px" style={{ background: "rgba(255,255,255,0.12)" }} />

        <div className="pt-6 flex flex-wrap justify-between items-center gap-4">
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.72)" }}>© {new Date().getFullYear()} Transarchivos Ltda. · Bogotá, Colombia</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-white">
            <Link to={lp("/politicas")} className="underline underline-offset-4 hover:text-amarillo">{h.footer.policies}</Link>
            <Link to={lp("/privacidad")} className="underline underline-offset-4 hover:text-amarillo">{h.footer.privacy}</Link>
          </div>
          <div className="flex gap-2">
            {SOCIAL.map(({ n: r, ic, u: url }) => (
              <a key={r} href={url} target="_blank" rel="noreferrer" aria-label={r} title={r} className="flex items-center justify-center transition-all hover:-translate-y-0.5"
                style={{ width: 34, height: 34, borderRadius: 10, background: "rgba(255,255,255,0.1)", textDecoration: "none" }}>
                <Bi n={ic} size={15} color="#fff" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
