import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { MessageCircle, Facebook, Mail, MapPin, Phone, Navigation, Sparkles } from "lucide-react";
import { useT } from "@/lib/i18n";
import { pageHead } from "@/lib/head";
import { PageHero } from "@/components/site/Layout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { CONTACT, whatsappLink, callLink } from "@/lib/contact";
import { RestaurantInfo } from "@/components/site/RestaurantInfo";
const heroImg = "/images/covers/contact.jpg";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Reach Interzone Vangvieng Resort by WhatsApp, phone, Facebook or email. We speak English, Lao, Thai and Chinese."),
  component: Contact,
});

function Contact() {
  const t = useT();
  const [f, setF] = useState({ name: "", contact: "", message: "" });
  const links = [
    {
      I: MessageCircle,
      label: t("contact.whatsapp"),
      value: CONTACT.whatsappDisplay,
      href: whatsappLink(t("contact.hello")),
      cardClass: "border-emerald-200 bg-emerald-50/80 hover:bg-emerald-100/80",
      iconClass: "bg-emerald-600 text-white",
    },
    {
      I: Phone,
      label: t("contact.call"),
      value: CONTACT.whatsappDisplay,
      href: callLink(),
      cardClass: "border-amber-200 bg-amber-50/80 hover:bg-amber-100/80",
      iconClass: "bg-amber-500 text-white",
    },
    {
      I: Facebook,
      label: t("contact.facebook"),
      value: t("contact.facebook"),
      href: CONTACT.facebookUrl,
      cardClass: "border-sky-200 bg-sky-50/80 hover:bg-sky-100/80",
      iconClass: "bg-sky-600 text-white",
    },
    {
      I: Mail,
      label: t("contact.email"),
      value: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
      cardClass: "border-rose-200 bg-rose-50/80 hover:bg-rose-100/80",
      iconClass: "bg-rose-500 text-white",
    },
    {
      I: MapPin,
      label: t("contact.maps"),
      value: t("contact.place"),
      href: CONTACT.googleMapsUrl,
      cardClass: "border-teal-200 bg-teal-50/80 hover:bg-teal-100/80",
      iconClass: "bg-teal-600 text-white",
    },
    {
      I: Navigation,
      label: t("loc.directions"),
      value: CONTACT.gps,
      href: CONTACT.directionsUrl,
      cardClass: "border-indigo-200 bg-indigo-50/80 hover:bg-indigo-100/80",
      iconClass: "bg-indigo-600 text-white",
    },
  ];
  return (
    <>
      <PageHero title={t("contact.title")} sub={t("contact.sub")} image={heroImg} />
      <section className="bg-gradient-to-b from-amber-50/50 via-background to-teal-50/40">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-gold/20 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-foreground">
              <Sparkles className="h-3.5 w-3.5 text-amber-600" />
              <span>English · ພາສາລາວ · ภาษาไทย · 中文</span>
            </div>
            <h2 className="mt-4 font-serif text-4xl">{t("contact.title")}</h2>
            <p className="mt-2 text-muted-foreground">{t("contact.sub")}</p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {links.map(({ I, label, value, href, cardClass, iconClass }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex h-full items-center gap-3.5 rounded-xl border p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 ${cardClass}`}
                  >
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${iconClass}`}>
                      <I className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground">{label}</p>
                      <p className="truncate text-xs text-muted-foreground">{value}</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-2xl border border-teal-200/80 bg-river-soft/70 p-6">
              <RestaurantInfo />
            </div>
          </div>

          <form
            className="space-y-5 rounded-3xl border-2 border-gold/40 bg-gradient-to-br from-white via-amber-50/40 to-teal-50/40 p-8 shadow-elegant"
            onSubmit={(e) => {
              e.preventDefault();
              if (!f.name || !f.contact || !f.message) return;
              toast.success(t("contact.sent"));
              setF({ name: "", contact: "", message: "" });
            }}
          >
            <div className="border-b border-border pb-4">
              <h3 className="font-serif text-2xl text-foreground">{t("contact.send")}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{t("contact.sub")}</p>
            </div>
            <div>
              <Label htmlFor="c-n" className="text-foreground">{t("book.name")}</Label>
              <Input id="c-n" className="mt-1.5 bg-white" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
            </div>
            <div>
              <Label htmlFor="c-c" className="text-foreground">{t("book.contact")}</Label>
              <Input id="c-c" className="mt-1.5 bg-white" required value={f.contact} onChange={(e) => setF({ ...f, contact: e.target.value })} />
            </div>
            <div>
              <Label htmlFor="c-m" className="text-foreground">{t("contact.message")}</Label>
              <Textarea id="c-m" className="mt-1.5 bg-white" required rows={5} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
            </div>
            <Button variant="gold" type="submit" className="h-11 w-full text-base font-semibold shadow-sm">{t("contact.send")}</Button>
          </form>
        </div>
      </section>
    </>
  );
}
