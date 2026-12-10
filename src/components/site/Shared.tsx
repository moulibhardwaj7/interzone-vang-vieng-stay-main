import { Coffee, Wifi, Snowflake, Flame, Bath, Users, BedDouble, Eye, Mic2, Banknote, Landmark, Smartphone, CreditCard, QrCode, Clock, DollarSign, CalendarClock, Baby } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n";
import { whatsappLink } from "@/lib/contact";
import type { Room } from "@/lib/rooms";

export const AMENITIES = [
  { k: "am.breakfast", I: Coffee }, { k: "am.wifi", I: Wifi }, { k: "am.ac", I: Snowflake }, { k: "am.hot", I: Flame }, { k: "am.bath", I: Bath },
] as const;

export function RoomCard({ room, gallery }: { room: Room; gallery?: boolean }) {
  const t = useT();
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-elegant">
      <div className={room.id === "nordic-1" || room.id === "nordic-2" ? "relative aspect-[3/4] overflow-hidden" : "relative aspect-[4/3] overflow-hidden"}>
        <img src={room.images[0]} alt={room.name} loading="lazy" width={1024} height={768} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs">{room.units} {t("room.units")}</span>
      </div>
      {gallery && (
        <div className="grid grid-cols-2 gap-1 px-1 pt-1">
          {room.images.slice(1).concat(room.images[0] ?? []).slice(0, 2).map((src, i) => <img key={i} src={src} alt="" loading="lazy" className="aspect-video w-full rounded object-cover" />)}
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-2xl leading-tight">{room.name}</h3>
        <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
          <li className="flex items-center gap-2"><Users className="h-4 w-4" />{room.adults} {t("room.adults")}</li>
          <li className="flex items-center gap-2"><BedDouble className="h-4 w-4" />{room.beds} {t("room.kingBeds")}</li>
          <li className="flex items-center gap-2"><Eye className="h-4 w-4" />{t(room.view === "river" ? "room.river" : "room.garden")}</li>
          <li className="flex items-center gap-2"><Bath className="h-4 w-4" />{room.bathrooms === 2 ? t("room.twoBath") : t(room.bath === "bathtub" ? "room.bathtub" : "room.shower")}</li>
          {room.karaoke && <li className="flex items-center gap-2"><Mic2 className="h-4 w-4" />{t(room.karaoke === "small" ? "room.karaokeSmall" : "room.karaokeLarge")}</li>}
        </ul>
        {gallery && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {AMENITIES.map(({ k, I }) => <span key={k} className="inline-flex items-center gap-1 rounded-full bg-river-soft px-2.5 py-1 text-xs text-river"><I className="h-3 w-3" />{t(k)}</span>)}
          </div>
        )}
        <div className="mt-auto flex items-end justify-between pt-5">
          <p><span className="font-serif text-3xl">${room.price}</span> <span className="text-sm text-muted-foreground">USD {t("room.night")}</span></p>
          <Button asChild variant="gold"><a href={whatsappLink(`${t("contact.hello")} ${t("book.room")}: ${room.name}`)} target="_blank" rel="noopener noreferrer">{t("room.book")}</a></Button>
        </div>
      </div>
    </article>
  );
}

export function PaymentMethods() {
  const t = useT();
  const items = [
    { k: "pay.cash", I: Banknote }, { k: "pay.bank", I: Landmark }, { k: "pay.bcel", I: Smartphone }, { k: "pay.card", I: CreditCard }, { k: "pay.qr", I: QrCode },
  ] as const;
  return (
    <div>
      <h2 className="font-serif text-3xl">{t("pay.title")}</h2>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {items.map(({ k, I }) => (
          <div key={k} className="flex flex-col items-center gap-2 rounded-xl border border-border p-4 text-center text-sm"><I className="h-6 w-6 text-river" />{t(k)}</div>
        ))}
      </div>
    </div>
  );
}

export function PoliciesBox() {
  const t = useT();
  return (
    <div className="rounded-2xl border border-border p-6 md:p-8">
      <h2 className="font-serif text-3xl">{t("pol.title")}</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Item I={Clock} title={`${t("pol.checkin")} 14:00 · ${t("pol.checkout")} 12:00`} />
        <Item I={DollarSign} title={t("pol.pricing")} text={t("pol.pricingText")} />
        <Item I={CalendarClock} title={t("pol.deposit")} text={t("pol.depositText")} />
        <Item I={Baby} title={t("child.title")} text={t("child.text")} />
      </div>
    </div>
  );
}

function Item({ I, title, text }: { I: typeof Clock; title: string; text?: string }) {
  return (
    <div className="flex gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15 text-foreground"><I className="h-5 w-5" /></span>
      <div><h3 className="font-semibold">{title}</h3>{text && <p className="mt-1 text-sm text-muted-foreground">{text}</p>}</div>
    </div>
  );
}
