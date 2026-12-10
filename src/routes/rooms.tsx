import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Baby, Images, X } from "lucide-react";
import { useT, type Key } from "@/lib/i18n";
import { RoomCard } from "@/components/site/Shared";
import { PageHero } from "@/components/site/Layout";
import { ROOMS } from "@/lib/rooms";
import { pageHead } from "@/lib/head";
import { cn } from "@/lib/utils";
import img from "@/assets/room-nordic.jpg";

export const Route = createFileRoute("/rooms")({
  head: () => pageHead("Rooms & Rates", "Seven room types from $30 USD per night, tax included and fixed year-round, with free breakfast and Wi-Fi."),
  component: Rooms,
});

const FILTERS: { id: "all" | "river" | "garden" | "groups"; k: Key }[] = [
  { id: "all", k: "filter.all" }, { id: "river", k: "filter.river" }, { id: "garden", k: "filter.garden" }, { id: "groups", k: "filter.groups" },
];

const LIBRARY_PHOTOS: { src: string; tag: "stay" | "adventures"; label: string }[] = [
  { src: "/images/IMG_6960.jpg", tag: "stay", label: "Resort & River View 1" },
  { src: "/images/IMG_6962.jpg", tag: "stay", label: "Resort & River View 2" },
  { src: "/images/IMG_6965.jpg", tag: "stay", label: "Garden & Grounds 3" },
  { src: "/images/IMG_6966.jpg", tag: "stay", label: "Garden & Grounds 4" },
  { src: "/images/IMG_6967.jpg", tag: "stay", label: "Riverside Retreat 5" },
  { src: "/images/IMG_6968.jpg", tag: "stay", label: "Riverside Retreat 6" },
  { src: "/images/IMG_6969.jpg", tag: "adventures", label: "Vang Vieng Scenery 7" },
  { src: "/images/IMG_6970.jpg", tag: "adventures", label: "Vang Vieng Scenery 8" },
  { src: "/images/IMG_6971.jpg", tag: "adventures", label: "Outdoor Excursion 9" },
  { src: "/images/IMG_6972.jpg", tag: "adventures", label: "Outdoor Excursion 10" },
  { src: "/images/IMG_6973.jpg", tag: "adventures", label: "Outdoor Excursion 11" },
  { src: "/images/IMG_6974.jpg", tag: "stay", label: "Stay & Surroundings 12" },
  { src: "/images/IMG_6975.jpg", tag: "stay", label: "Stay & Surroundings 13" },
  { src: "/images/IMG_6976.jpg", tag: "adventures", label: "Karst & River View 14" },
  { src: "/images/IMG_6977.jpg", tag: "adventures", label: "Karst & River View 15" },
  { src: "/images/IMG_6978.jpg", tag: "stay", label: "Resort Snapshot 16" },
  { src: "/images/IMG_6979.jpg", tag: "stay", label: "Resort Snapshot 17" },
  { src: "/images/surroundings/1.jpg", tag: "adventures", label: "Vang Vieng Surroundings 1" },
  { src: "/images/surroundings/2.jpg", tag: "adventures", label: "Vang Vieng Surroundings 2" },
  { src: "/images/surroundings/3.jpg", tag: "adventures", label: "Vang Vieng Surroundings 3" },
  { src: "/images/surroundings/4.jpg", tag: "adventures", label: "Vang Vieng Surroundings 4" },
  { src: "/images/surroundings/5.jpg", tag: "adventures", label: "Vang Vieng Surroundings 5" },
  { src: "/images/surroundings/6.jpg", tag: "adventures", label: "Vang Vieng Surroundings 6" },
  { src: "/images/surroundings/7.jpg", tag: "adventures", label: "Vang Vieng Surroundings 7" },
  { src: "/images/surroundings/8.jpg", tag: "adventures", label: "Vang Vieng Surroundings 8" },
  { src: "/images/surroundings/9.jpg", tag: "adventures", label: "Vang Vieng Surroundings 9" },
  { src: "/images/surroundings/10.jpg", tag: "adventures", label: "Vang Vieng Surroundings 10" },
  { src: "/images/surroundings/11.jpg", tag: "adventures", label: "Vang Vieng Surroundings 11" },
  { src: "/images/surroundings/12.jpg", tag: "adventures", label: "Vang Vieng Surroundings 12" },
  { src: "/images/surroundings/13.jpg", tag: "adventures", label: "Vang Vieng Surroundings 13" },
  { src: "/images/surroundings/14.jpg", tag: "adventures", label: "Vang Vieng Surroundings 14" },
  { src: "/images/surroundings/15.jpg", tag: "adventures", label: "Vang Vieng Surroundings 15" },
  { src: "/images/surroundings/16.jpg", tag: "adventures", label: "Vang Vieng Surroundings 16" },
  { src: "/images/surroundings/17.jpg", tag: "adventures", label: "Vang Vieng Surroundings 17" },
];

function Rooms() {
  const t = useT();
  const [f, setF] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [photoTab, setPhotoTab] = useState<"all" | "stay" | "adventures">("all");
  const [activePhoto, setActivePhoto] = useState<{ src: string; label: string } | null>(null);

  const list = ROOMS.filter((r) => f === "all" || (f === "groups" ? r.adults >= 4 : r.view === f));
  const libraryList = LIBRARY_PHOTOS.filter((p) => photoTab === "all" || p.tag === photoTab);

  return (
    <>
      <PageHero title={t("rooms.title")} sub={t("rooms.sub")} image={img} />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((x) => (
            <button key={x.id} onClick={() => setF(x.id)} aria-pressed={f === x.id}
              className={cn("rounded-full border px-4 py-2 text-sm transition-colors", f === x.id ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground")}>{t(x.k)}</button>
          ))}
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_340px]">
          <div>
            <div className="grid gap-6 md:grid-cols-2">
              {list.map((r) => <RoomCard key={r.id} room={r} gallery />)}
            </div>
            <div className="mt-14 flex gap-4 rounded-2xl bg-river-soft p-6">
              <Baby className="h-6 w-6 shrink-0 text-river" />
              <div><h2 className="font-serif text-2xl">{t("child.title")}</h2><p className="mt-1 text-sm text-muted-foreground">{t("child.text")}</p></div>
            </div>
          </div>

          <aside className="rounded-3xl border border-border bg-secondary/70 p-5 shadow-sm lg:sticky lg:top-20">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-river">
              <Images className="h-4 w-4" />
              <span>{t("rooms.photoLibTitle")}</span>
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">{t("rooms.photoLibSub")}</p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {(["all", "stay", "adventures"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setPhotoTab(tab)}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium transition-colors",
                    photoTab === tab ? "bg-foreground text-background" : "bg-background text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab === "all" ? t("rooms.photoAll") : tab === "stay" ? t("rooms.photoStay") : t("rooms.photoAdventures")}
                </button>
              ))}
            </div>

            <div className="mt-4 grid max-h-[680px] grid-cols-2 gap-2.5 overflow-y-auto pr-1">
              {libraryList.map((item) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActivePhoto({ src: item.src, label: item.label })}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-border bg-background text-left focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <img
                    src={item.src}
                    alt={item.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/85 p-4 backdrop-blur-xs"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-stone-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-stone-950/80 text-white hover:bg-stone-950"
            >
              <X className="h-5 w-5" />
            </button>
            <img src={activePhoto.src} alt={activePhoto.label} className="max-h-[82vh] w-full object-contain" />
            <div className="border-t border-white/10 px-4 py-2.5 text-xs text-stone-200">{activePhoto.label}</div>
          </div>
        </div>
      )}
    </>
  );
}
