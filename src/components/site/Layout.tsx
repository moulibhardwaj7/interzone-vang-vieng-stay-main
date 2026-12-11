import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, MessageCircle, Facebook, MapPin, Mail, Phone, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT, useLang, LANGS, type Key } from "@/lib/i18n";
import { CONTACT, whatsappLink, callLink } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { RestaurantInfo } from "@/components/site/RestaurantInfo";

const NAV: { to: "/" | "/rooms" | "/location" | "/policies" | "/tours" | "/contact"; k: Key }[] = [
  { to: "/", k: "nav.home" }, { to: "/rooms", k: "nav.rooms" }, { to: "/location", k: "nav.location" },
  { to: "/tours", k: "nav.tours" }, { to: "/policies", k: "nav.policies" }, { to: "/contact", k: "nav.contact" },
];

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2">
      <img src="/images/logo/interzone-logo.jpg" alt="Interzone Vangvieng Resort" className="h-10 w-auto rounded" />
      <span className={cn("font-serif text-lg leading-tight", light ? "text-background" : "text-foreground")}>
        Interzone <span className="block text-[10px] font-sans uppercase tracking-[0.25em] text-muted-foreground">Vangvieng Resort</span>
      </span>
    </Link>
  );
}

function LangSwitch() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex rounded-full border border-border p-0.5 text-xs font-medium" role="group" aria-label="Language">
      {LANGS.map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
          className={cn("rounded-full px-2.5 py-1 uppercase transition-colors", lang === l ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground")}>{l === "zh" ? "中文" : l === "lo" ? "LA" : l}</button>
      ))}
    </div>
  );
}

export function Header() {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Logo />
        <nav className="hidden items-center gap-4 xl:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="text-sm text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "text-foreground font-medium" }} activeOptions={{ exact: true }}>{t(n.k)}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden sm:block"><LangSwitch /></div>
          <Button asChild variant="ghost" size="icon" className="hidden sm:inline-flex"><a href={CONTACT.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label={t("contact.facebook")} title={t("contact.facebook")}><Facebook className="h-5 w-5" /></a></Button>
          <Button asChild variant="gold" size="sm"><a href={whatsappLink(t("contact.hello"))} target="_blank" rel="noopener noreferrer">{t("nav.book")}</a></Button>
          <button className="xl:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border px-4 py-4 xl:hidden">
          <div className="mb-4 sm:hidden"><LangSwitch /></div>
          <Button asChild variant="ghost" size="icon" className="mb-3 sm:hidden"><a href={CONTACT.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label={t("contact.facebook")} title={t("contact.facebook")}><Facebook /></a></Button>
          <nav className="flex flex-col gap-3">
            {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="text-sm">{t(n.k)}</Link>)}
          </nav>
        </div>
      )}
    </header>
  );
}

export function FloatingBar() {
  const t = useT();
  const msg = t("contact.hello");
  return (
    <div className="floating-contact fixed bottom-5 right-5 z-30">
      <Button asChild size="icon" className="h-12 w-12 rounded-full bg-whatsapp text-primary-foreground shadow-elegant transition-transform duration-200 hover:scale-110 hover:bg-whatsapp motion-reduce:transform-none motion-reduce:transition-none">
        <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer" aria-label={t("contact.whatsapp")} title={t("contact.whatsapp")}><MessageCircle className="h-6 w-6" /></a>
      </Button>
    </div>
  );
}

export function Footer() {
  const t = useT();
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm text-background/70">{t("foot.tag")}</p>
          <div className="mt-6 text-background/80"><RestaurantInfo compact /></div>
          <a href={CONTACT.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm text-gold hover:underline"><MapPin className="h-4 w-4" />{t("foot.maps")}</a>
          <a href={CONTACT.directionsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-2 text-sm text-background/70 hover:text-background hover:underline"><Navigation className="h-4 w-4" />{t("loc.directions")}</a>
        </div>
        <div>
          <h3 className="mb-4 font-serif text-lg">{t("foot.explore")}</h3>
          <ul className="space-y-2 text-sm text-background/70">{NAV.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-background">{t(n.k)}</Link></li>)}</ul>
        </div>
        <div>
          <h3 className="mb-4 font-serif text-lg">{t("foot.reach")}</h3>
          <ul className="space-y-2 text-sm text-background/70">
            <li><a href={whatsappLink(t("contact.hello"))} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-background"><MessageCircle className="h-4 w-4" />{CONTACT.whatsappDisplay}</a></li>
            <li><a href={callLink()} className="flex items-center gap-2 hover:text-background"><Phone className="h-4 w-4" />{t("contact.call")}</a></li>
            <li><a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 hover:text-background"><Mail className="h-4 w-4" />{CONTACT.email}</a></li>
            <li><a href={CONTACT.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-background"><MapPin className="h-4 w-4" />Vang Vieng, Laos</a></li>
          </ul>
          <Button asChild variant="ghost" size="icon" className="mt-4 text-background hover:bg-background/10 hover:text-background"><a href={CONTACT.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label={t("contact.facebook")} title={t("contact.facebook")}><Facebook className="h-5 w-5" /></a></Button>
        </div>
      </div>
      <div className="border-t border-background/10 py-5 text-center text-xs text-background/50">© {new Date().getFullYear()} Interzone Vangvieng Resort. {t("foot.rights")}</div>
    </footer>
  );
}

export function PageHero({ title, sub, image }: { title: string; sub: string; image: string }) {
  return (
    <section className="relative flex h-[42vh] min-h-72 items-end overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-linear-to-t from-foreground/80 to-foreground/10" />
      <div className="relative mx-auto w-full max-w-7xl px-4 pb-10 text-background">
        <h1 className="font-serif text-4xl md:text-6xl">{title}</h1>
        <p className="mt-2 text-background/80">{sub}</p>
      </div>
    </section>
  );
}
