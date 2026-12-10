import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Copy, Download, ExternalLink, Bus, Navigation } from "lucide-react";
import { useT, type Key } from "@/lib/i18n";
import { pageHead } from "@/lib/head";
import { PageHero } from "@/components/site/Layout";
import { TransferRates } from "@/components/site/TransferRates";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CONTACT, whatsappLink } from "@/lib/contact";
import { calculatePickup } from "@/lib/rooms";
const img = "/images/covers/location.jpg";

export const Route = createFileRoute("/location")({
  head: () => pageHead("Location & Transfers", "Directions to Interzone Vangvieng Resort, town and train station pickup from $5 per person, group rates and Vientiane airport transfers."),
  component: Location,
});

function downloadDirections(lines: string[]) {
  const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c] ?? c);
  const body = lines.map((l, i) => `<text x="40" y="${130 + i * 34}" font-size="${i === 0 ? 20 : 17}" font-weight="${l.startsWith("—") || i === 0 ? 700 : 400}">${esc(l)}</text>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="${190 + lines.length * 34}"><rect width="100%" height="100%" fill="#fff"/><rect width="100%" height="80" fill="#111"/><text x="40" y="52" fill="#F5B400" font-size="28" font-family="Georgia">Interzone Vangvieng Resort — Directions</text><g font-family="sans-serif" fill="#111">${body}</g></svg>`;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
  a.download = "interzone-directions.svg";
  a.click();
  URL.revokeObjectURL(a.href);
}

function Location() {
  const t = useT();
  const [copied, setCopied] = useState(false);
  const rail: Key[] = ["loc.rail1", "loc.rail2", "loc.rail3", "loc.rail4"];
  const bus: Key[] = ["loc.bus1", "loc.bus2", "loc.bus3", "loc.bus4"];
  const [p, setP] = useState({ ref: "", location: "rail", when: "", pax: 2, phone: "" });
  const locLabel: Record<string, Key> = { rail: "pick.rail", bus: "pick.bus", town: "pick.town" };

  const Steps = ({ items }: { items: Key[] }) => (
    <div>
      <ol className="space-y-4">{items.map((k, i) => <li key={k} className="flex gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold font-semibold">{i + 1}</span><p className="pt-1">{t(k)}</p></li>)}</ol>
      <p className="mt-6 flex items-center gap-2 text-sm font-medium text-river"><Bus className="h-4 w-4" />{t("loc.shuttle")}</p>
    </div>
  );

  return (
    <>
      <PageHero title={t("loc.title")} sub={t("loc.sub")} image={img} />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[1.4fr_1fr]">
        <iframe title="Map" src={CONTACT.mapEmbedUrl} className="h-[420px] w-full rounded-2xl border border-border" loading="lazy" />
        <div className="space-y-5">
          <div className="rounded-2xl border border-border p-5">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">{t("loc.gps")}</p>
            <div className="mt-2 flex items-center justify-between gap-3">
              <code className="min-w-0 truncate text-lg">{CONTACT.gps}</code>
              <Button variant="outline" size="sm" onClick={() => { void navigator.clipboard.writeText(CONTACT.gps); setCopied(true); }}><Copy className="h-4 w-4" />{copied ? t("loc.copied") : t("loc.copy")}</Button>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Button asChild variant="gold"><a href={CONTACT.directionsUrl} target="_blank" rel="noopener noreferrer"><Navigation className="h-4 w-4" />{t("loc.directions")}</a></Button>
            <Button asChild variant="outline"><a href={CONTACT.googleMapsUrl} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4" />{t("loc.openMaps")}</a></Button>
            <Button variant="outline" className="sm:col-span-2" onClick={() => downloadDirections([`GPS: ${CONTACT.gps}`, `Google Maps: ${CONTACT.googleMapsUrl}`, `WhatsApp: ${CONTACT.whatsappDisplay}`, `— ${t("loc.tabRail")}`, ...rail.map((k, i) => `${i + 1}. ${t(k)}`), `— ${t("loc.tabBus")}`, ...bus.map((k, i) => `${i + 1}. ${t(k)}`), t("loc.shuttle")])}><Download className="h-4 w-4" />{t("loc.download")}</Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16">
        <Tabs defaultValue="rail">
          <TabsList><TabsTrigger value="rail">{t("loc.tabRail")}</TabsTrigger><TabsTrigger value="bus">{t("loc.tabBus")}</TabsTrigger></TabsList>
          <TabsContent value="rail" className="pt-6"><Steps items={rail} /></TabsContent>
          <TabsContent value="bus" className="pt-6"><Steps items={bus} /></TabsContent>
        </Tabs>
      </section>

      <TransferRates />
      <section className="bg-secondary py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-serif text-4xl">{t("pick.title")}</h2>
          <p className="mt-2 text-muted-foreground">{t("pick.sub")}</p>
          <form className="mt-8 grid gap-4 sm:grid-cols-2" onSubmit={(e) => {
            e.preventDefault();
            if (!p.ref || !p.when || !p.phone) return;
            const msg = `Pickup request – Interzone\nGuest/Ref: ${p.ref}\nFrom: ${t(locLabel[p.location] ?? "pick.rail")}\nArrival: ${p.when}\nPassengers: ${p.pax}\nTotal: $${calculatePickup(p.pax)} USD\nPhone: ${p.phone}`;
            window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
            toast.success(t("book.sent"));
          }}>
            <div><Label htmlFor="p-ref">{t("pick.ref")}</Label><Input id="p-ref" required value={p.ref} onChange={(e) => setP({ ...p, ref: e.target.value })} /></div>
            <div><Label htmlFor="p-loc">{t("pick.location")}</Label>
              <select id="p-loc" className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm" value={p.location} onChange={(e) => setP({ ...p, location: e.target.value })}>
                <option value="rail">{t("pick.rail")}</option><option value="bus">{t("pick.bus")}</option><option value="town">{t("pick.town")}</option>
              </select></div>
            <div><Label htmlFor="p-when">{t("pick.when")}</Label><Input id="p-when" type="datetime-local" required value={p.when} onChange={(e) => setP({ ...p, when: e.target.value })} /></div>
            <div><Label htmlFor="p-pax">{t("pick.pax")}</Label><Input id="p-pax" type="number" min={1} value={p.pax} onChange={(e) => setP({ ...p, pax: Math.max(1, Number(e.target.value) || 1) })} /></div>
            <div className="sm:col-span-2"><Label htmlFor="p-ph">{t("pick.phone")}</Label><Input id="p-ph" required value={p.phone} onChange={(e) => setP({ ...p, phone: e.target.value })} /></div>
            <div className="flex items-center justify-between rounded-xl bg-background p-4 sm:col-span-2">
              <span>{t("pick.total")}</span>
              <span className="font-serif text-3xl" data-testid="pickup-total">${calculatePickup(p.pax)} USD</span>
            </div>
            <Button variant="gold" type="submit" className="sm:col-span-2">{t("pick.submit")}</Button>
          </form>
        </div>
      </section>
    </>
  );
}
