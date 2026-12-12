import { Coffee as CoffeeIc, Wifi as WifiIc, Utensils as UtensilsIc, Music as MusicIc, Car as CarIc, Map as MapIc, GraduationCap as SchoolIc, Briefcase as BriefcaseIc, Tent as TentIc, Flame as FlameIc } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Mountain, Leaf, Compass, Heart, Languages, Car, Map } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useT } from "@/lib/i18n";
import { useBooking } from "@/components/site/Booking";
import { RoomCard } from "@/components/site/Shared";
import { RestaurantInfo } from "@/components/site/RestaurantInfo";
import { ROOMS } from "@/lib/rooms";
import { whatsappLink } from "@/lib/contact";
import { pageHead } from "@/lib/head";
import { getTourArtwork } from "@/lib/tourArt";
const hero = "/images/covers/home.jpg";
import lagoon from "@/assets/lagoon.jpg";

export const Route = createFileRoute("/")({
  head: () => pageHead("Peaceful Riverside Sanctuary in Vang Vieng", "Riverside bungalows and Nordic houses with Nam Song River and karst mountain views in Vang Vieng, Laos. Book direct and save."),
  component: Index,
});

function Index() {
  const t = useT();
  const { openBooking } = useBooking();
  const [q, setQ] = useState({ checkIn: "", checkOut: "", adults: 2 });
  const why = [
    { I: Mountain, k: "why.1" }, { I: Leaf, k: "why.2" }, { I: Compass, k: "why.3" }, { I: Heart, k: "why.4" },
  ] as const;
  return (
    <>
      <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden">
        <img src={hero} alt="Interzone resort bungalows by the Nam Song River with karst mountains at sunset" width={1920} height={1088} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-950/60 to-stone-950/25" />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-20 text-white">
          <p className="reveal text-xs font-semibold uppercase tracking-[0.35em] text-gold">{t("hero.eyebrow")}</p>
          <h1 className="reveal mt-4 max-w-3xl font-serif text-5xl leading-[1.05] text-white drop-shadow-sm md:text-7xl">{t("hero.title")}</h1>
          <p className="reveal mt-6 max-w-xl text-lg text-stone-100/90">{t("hero.sub")}</p>
          <Button asChild variant="gold" size="lg" className="reveal mt-8 h-12 px-8 text-base font-semibold"><a href={whatsappLink(t("contact.hello"))} target="_blank" rel="noopener noreferrer">{t("hero.cta")}</a></Button>
          <form className="reveal mt-10 grid max-w-3xl gap-3 rounded-2xl border border-stone-200/80 bg-white/95 p-4 text-foreground shadow-elegant backdrop-blur-xs sm:grid-cols-[1fr_1fr_120px_auto] sm:items-end"
            onSubmit={(e) => { e.preventDefault(); openBooking(q); }}>
            <div><Label htmlFor="h-in" className="text-xs">{t("q.checkin")}</Label><Input id="h-in" type="date" value={q.checkIn} onChange={(e) => setQ({ ...q, checkIn: e.target.value })} /></div>
            <div><Label htmlFor="h-out" className="text-xs">{t("q.checkout")}</Label><Input id="h-out" type="date" min={q.checkIn} value={q.checkOut} onChange={(e) => setQ({ ...q, checkOut: e.target.value })} /></div>
            <div><Label htmlFor="h-g" className="text-xs">{t("q.guests")}</Label><Input id="h-g" type="number" min={1} max={8} value={q.adults} onChange={(e) => setQ({ ...q, adults: Number(e.target.value) || 1 })} /></div>
            <Button type="submit">{t("q.check")}</Button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24">
        <h2 className="text-center font-serif text-4xl md:text-5xl">{t("why.title")}</h2>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {why.map(({ I, k }) => (
            <div key={k} className="text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-river-soft text-river"><I className="h-6 w-6" /></span>
              <h3 className="mt-5 font-serif text-2xl">{t(`${k}.t`)}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t(`${k}.d`)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><h2 className="font-serif text-4xl md:text-5xl">{t("feat.title")}</h2><p className="mt-2 text-muted-foreground">{t("feat.sub")}</p></div>
            <Link to="/rooms" className="text-sm font-medium underline underline-offset-4">{t("feat.all")}</Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ROOMS.filter((r) => ["bungalow-river", "nordic-2", "twin-large"].includes(r.id)).map((r) => <RoomCard key={r.id} room={r} />)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-24">
        <h2 className="text-center font-serif text-4xl md:text-5xl">Our Facilities</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">Everything you need for a comfortable riverside stay.</p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { I: CoffeeIc, t: "Free Breakfast", d: "Start your day with breakfast included in your stay." },
            { I: WifiIc, t: "Free Wi-Fi", d: "Stay connected throughout the resort." },
            { I: UtensilsIc, t: "Restaurant", d: "Enjoy meals at the resort, with views of the river." },
            { I: MusicIc, t: "Karaoke Rooms", d: "Small and large karaoke rooms for groups and parties." },
            { I: CarIc, t: "Pickup & Transfers", d: "Local and airport transfers can be arranged." },
            { I: MapIc, t: "Tours & Activities", d: "River adventures, caves and blue lagoons nearby." },
          ].map(({ I, t: title, d }) => (
            <div key={title} className="flex gap-4 rounded-2xl border border-border p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-river-soft text-river"><I className="h-5 w-5" /></span>
              <div><h3 className="font-serif text-xl">{title}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center font-serif text-4xl md:text-5xl">Groups &amp; Activities</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">Planning something for a larger group? Interzone is a great base for school camps, company outings and more.</p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
             {[
              { img: "/images/groups-activities/school-camps.jpeg", t: "School Camps", d: "Space for students and teachers, with outdoor activities nearby." },
              { img: "/images/groups-activities/company-outings.jpeg", t: "Company Outings", d: "Team trips, with karaoke rooms and room for the whole group." },
              { img: "/images/groups-activities/camping.jpeg", t: "Camping", d: "Camp by the river and enjoy the mountain views." },
              { img: "/images/groups-activities/bbq.jpeg", t: "BBQ", d: "Evening barbecues for groups, friends and families." },
            ].map(({ img, t: title, d }) => (
              <div key={title} className="overflow-hidden rounded-2xl bg-background text-center shadow-sm">
                <img src={img} alt={title} className="h-48 w-full object-cover" loading="lazy" />
                <div className="p-6">
                  <h3 className="font-serif text-2xl">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="gold" size="lg"><a href={whatsappLink("Hello Interzone Vangvieng Resort, I would like to ask about a group booking.")} target="_blank" rel="noopener noreferrer">Ask about group bookings</a></Button>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-24 text-white">
        <img src="/images/IMG_6969.jpg" alt="Vang Vieng outdoor adventure and scenic landscape" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/80 via-stone-950/75 to-stone-950/85" />
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{t("home.ptEyebrow")}</p>
            <h2 className="mt-2 font-serif text-4xl text-white md:text-5xl">{t("home.ptTitle")}</h2>
            <p className="mt-3 text-stone-200/90">{t("home.ptSub")}</p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-stone-950/80 p-8 shadow-xl backdrop-blur-xs">
              <img src="/images/IMG_6970.jpg" alt="" loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20" />
              <div className="relative">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/20 text-gold"><Car className="h-6 w-6" /></span>
                <h3 className="mt-5 font-serif text-2xl text-white">{t("home.pickupTitle")}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-200/90">{t("home.pickupDesc")}</p>
              </div>
              <div className="relative mt-6">
                <Button asChild variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white hover:text-stone-950"><Link to="/location">{t("home.pickupCta")}</Link></Button>
              </div>
            </div>
            <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-gold/40 bg-stone-950/80 p-8 shadow-xl backdrop-blur-xs">
              <img src={getTourArtwork(["tour.climbing", "tour.kayak", "tour.lagoon1"]).src} alt="" loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35" />
              <div className="relative">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold/25 text-gold"></span>
                <h3 className="mt-5 font-serif text-2xl text-white">{t("home.tourTitle")}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-200/90">{t("home.tourDesc")}</p>
              </div>
              <div className="relative mt-6">
                <Button asChild variant="gold" className="font-semibold"><Link to="/tours">{t("home.tourCta")}</Link></Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <RestaurantInfo />
      </section>

      <section className="relative overflow-hidden">
        <img src={lagoon} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-stone-950/75" />
        <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center text-white">
          <Languages className="h-10 w-10 text-gold" />
          <h2 className="mt-5 font-serif text-4xl text-white md:text-5xl">{t("lang.title")}</h2>
          <p className="mt-4 max-w-xl text-stone-200/90">{t("lang.sub")}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
            {["English", "ພາສາລາວ", "ภาษาไทย", "中文"].map((l) => <span key={l} className="rounded-full border border-white/30 bg-stone-950/40 px-4 py-1.5 text-white">{l}</span>)}
          </div>
        </div>
      </section>
    </>
  );
}
