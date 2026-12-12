import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { ROOMS, calculateQuote, nightsBetween } from "@/lib/rooms";
import { useT, useLang, type Lang } from "@/lib/i18n";
import { CONTACT, whatsappLink } from "@/lib/contact";
import { supabase } from "@/lib/supabase";

interface Prefill { roomId?: string; checkIn?: string; checkOut?: string; adults?: number }
const Ctx = createContext<{ openBooking: (p?: Prefill) => void }>({ openBooking: () => {} });
export const useBooking = () => useContext(Ctx);

const usd = (n: number) => `$${n.toFixed(n % 1 ? 2 : 0)}`;
const selectCls = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm";

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState<Prefill>({});
  const [key, setKey] = useState(0);
  return (
    <Ctx.Provider value={{ openBooking: (p = {}) => { setPrefill(p); setKey((k) => k + 1); setOpen(true); } }}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
          <BookingForm key={key} prefill={prefill} onDone={() => setOpen(false)} />
        </DialogContent>
      </Dialog>
    </Ctx.Provider>
  );
}

function BookingForm({ prefill, onDone }: { prefill: Prefill; onDone: () => void }) {
  const t = useT();
  const { lang } = useLang();
  const [f, setF] = useState({
    checkIn: prefill.checkIn ?? "", checkOut: prefill.checkOut ?? "",
    roomId: prefill.roomId ?? ROOMS[0]?.id ?? "", adults: prefill.adults ?? 2, children: 0,
    extraBeds: false, pickup: false, name: "", contact: "", lang: lang as Lang,
  });
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((s) => ({ ...s, [k]: v }));
  const room = ROOMS.find((r) => r.id === f.roomId) ?? ROOMS[0];
  if (!room) return null;
  const nights = nightsBetween(f.checkIn, f.checkOut);
  const q = calculateQuote({ roomPrice: room.price, nights, adults: f.adults, children: f.children, extraBeds: f.extraBeds, pickup: f.pickup });
  const valid = nights > 0 && f.name.trim() && f.contact.trim();

  const message = [
    "Booking request – Interzone Vangvieng Resort",
    `Name: ${f.name}`, `Contact: ${f.contact}`, `Room: ${room.name}`,
    `Dates: ${f.checkIn} → ${f.checkOut} (${nights} nights)`,
    `Guests: ${f.adults} adults, ${f.children} children${f.extraBeds ? " (extra bed)" : ""}`,
    `Pickup: ${f.pickup ? "Yes" : "No"}`, `Language: ${f.lang.toUpperCase()}`,
    `Total: ${usd(q.total)} USD · Deposit 50%: ${usd(q.deposit)} USD`,
  ].join("\n");

  const guard = () => { if (!valid) { toast.error(t("book.invalid")); return false; } return true; };

  const saved = useRef(false);
  const saveBooking = () => {
    if (saved.current || !supabase) return;
    saved.current = true;
    const isEmail = f.contact.includes("@");
    const notes = [
      `Contact: ${f.contact}`,
      `Adults: ${f.adults}, Children: ${f.children}`,
      `Extra bed: ${f.extraBeds ? "Yes" : "No"}`,
      `Pickup: ${f.pickup ? "Yes" : "No"}`,
      `Language: ${f.lang.toUpperCase()}`,
      `Quote: ${usd(q.total)} USD, deposit ${usd(q.deposit)} USD`,
    ].join(" | ");
    supabase
      .from("bookings")
      .insert({
        guest_name: f.name.trim(),
        guest_email: isEmail ? f.contact.trim() : "",
        guest_phone: isEmail ? null : f.contact.trim(),
        room_id: room.id,
        check_in: f.checkIn,
        check_out: f.checkOut,
        guests_count: f.adults + f.children,
        notes,
        status: "pending",
      })
      .then(({ error }) => {
        if (error) { console.error("Booking save failed:", error.message); saved.current = false; }
      });
  };

  return (
    <>
      <DialogHeader><DialogTitle className="font-serif text-3xl">{t("book.title")}</DialogTitle></DialogHeader>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><Label htmlFor="b-in">{t("q.checkin")}</Label><Input id="b-in" type="date" value={f.checkIn} onChange={(e) => set("checkIn", e.target.value)} /></div>
        <div><Label htmlFor="b-out">{t("q.checkout")}</Label><Input id="b-out" type="date" min={f.checkIn} value={f.checkOut} onChange={(e) => set("checkOut", e.target.value)} /></div>
        <div className="sm:col-span-2"><Label htmlFor="b-room">{t("book.room")}</Label>
          <select id="b-room" className={selectCls} value={f.roomId} onChange={(e) => set("roomId", e.target.value)}>
            {ROOMS.map((r) => <option key={r.id} value={r.id}>{r.name} — ${r.price}</option>)}
          </select></div>
        <div><Label htmlFor="b-ad">{t("book.adults")}</Label><Input id="b-ad" type="number" min={1} max={room.adults} value={f.adults} onChange={(e) => set("adults", Math.max(1, Number(e.target.value) || 1))} /></div>
        <div><Label htmlFor="b-ch">{t("book.children")}</Label><Input id="b-ch" type="number" min={0} value={f.children} onChange={(e) => set("children", Math.max(0, Number(e.target.value) || 0))} /></div>
        <label className="flex items-center gap-3 text-sm sm:col-span-2"><Switch checked={f.extraBeds} onCheckedChange={(v) => set("extraBeds", v)} />{t("book.extraBed")}</label>
        <label className="flex items-center gap-3 text-sm sm:col-span-2"><Switch checked={f.pickup} onCheckedChange={(v) => set("pickup", v)} />{t("book.pickup")}</label>
        <div><Label htmlFor="b-name">{t("book.name")}</Label><Input id="b-name" value={f.name} onChange={(e) => set("name", e.target.value)} /></div>
        <div><Label htmlFor="b-contact">{t("book.contact")}</Label><Input id="b-contact" value={f.contact} onChange={(e) => set("contact", e.target.value)} /></div>
        <div className="sm:col-span-2"><Label htmlFor="b-lang">{t("book.lang")}</Label>
          <select id="b-lang" className={selectCls} value={f.lang} onChange={(e) => set("lang", e.target.value as Lang)}>
            <option value="en">English</option><option value="lo">ລາວ (Lao)</option><option value="th">ไทย (Thai)</option>
          </select></div>
      </div>
      <div className="rounded-lg bg-river-soft p-4 text-sm" data-testid="quote">
        <Row l={`${t("book.roomTotal")} (${nights} ${t("book.nights")} × $${room.price})`} v={usd(q.room)} />
        {f.extraBeds && <Row l={t("book.extraTotal")} v={usd(q.extraBed)} />}
        {f.pickup && <Row l={t("book.pickupTotal")} v={usd(q.pickup)} />}
        <div className="my-2 border-t border-border" />
        <Row l={t("book.total")} v={`${usd(q.total)} USD`} strong />
        <Row l={t("book.deposit")} v={`${usd(q.deposit)} USD`} strong />
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        <Button asChild variant="gold"><a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" onClick={(e) => { if (!guard()) e.preventDefault(); else { saveBooking(); onDone(); } }}>{t("book.submit")}</a></Button>
        <Button asChild variant="outline"><a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" onClick={(e) => { if (!guard()) e.preventDefault(); else saveBooking(); }}>{t("book.whatsapp")}</a></Button>
        <Button asChild variant="outline"><a href={CONTACT.facebookUrl} target="_blank" rel="noopener noreferrer">{t("book.messenger")}</a></Button>
      </div>
    </>
  );
}

function Row({ l, v, strong }: { l: string; v: string; strong?: boolean }) {
  return <div className={`flex justify-between py-0.5 ${strong ? "font-semibold" : ""}`}><span>{l}</span><span>{v}</span></div>;
}
