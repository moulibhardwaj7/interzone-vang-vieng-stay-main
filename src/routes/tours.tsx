import { createFileRoute } from "@tanstack/react-router";
import { RequestForm } from "@/components/site/RequestForm";
import { Clock, MessageCircle, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/Layout";
import { TransferRates } from "@/components/site/TransferRates";
import { useT, useLang, type Key } from "@/lib/i18n";
import { pageHead } from "@/lib/head";
import { whatsappLink } from "@/lib/contact";
import { FULL_DAY_TOURS, HALF_DAY_TOURS, TOUR_SCHEDULE, tourScheduleText, type Tour } from "@/lib/tours";
import { getTourArt } from "@/lib/tourArt";
import lagoon from "@/assets/lagoon.jpg";

export const Route = createFileRoute("/tours")({
  head: () =>
    pageHead(
      "Vang Vieng Tours",
      "Full-day tours with lunch and half-day adventures from $8: zipline, kayak, rock climbing, caves and Blue Lagoons, plus private transfers at Interzone Vangvieng Resort."
    ),
  component: Tours,
});

function TourPrograms({
  tours,
  category,
  title,
  meal,
  schedule,
}: {
  tours: Tour[];
  category: "full-day" | "half-day";
  title: Key;
  meal: Key;
  schedule: "tour.fullTime" | "tour.halfTime";
}) {
  const t = useT();
  const { lang } = useLang();
  const scheduleText = tourScheduleText(t, lang, schedule === "tour.fullTime");
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 pr-24 md:py-16 xl:pr-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-serif text-3xl md:text-4xl">{t(title)}</h2>
        <p className="flex items-center gap-2 text-sm font-medium text-river">
          <Utensils className="h-4 w-4" />
          {t(meal)}
        </p>
      </div>
      <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
        <Clock className="mt-0.5 h-4 w-4 shrink-0" />
        {scheduleText}
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {tours.map((tour) => {
          const program = tour.activities.map((key) => t(key)).join(" + ");
          const art = getTourArt(category, tour.id);
          const message = `${t("tour.request")} ${t(title)} #${tour.id}: ${program} — $${tour.price} USD. ${scheduleText}. ${t(meal)}.`;
          return (
            <article
              key={tour.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md sm:flex-row"
            >
              <img
                src={art?.src ?? lagoon}
                alt={art?.alt ?? program}
                loading="lazy"
                className="h-40 w-full shrink-0 object-cover sm:h-auto sm:w-36"
              />
              <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {t("tour.no")} {String(tour.id).padStart(2, "0")}
                  </span>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-foreground md:text-base">
                    {program}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="font-serif text-2xl font-semibold text-foreground">${tour.price}</span>
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={whatsappLink(message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t("tour.ask")} ${t(title)} ${tour.id}`}
                    >
                      <MessageCircle />
                      {t("tour.ask")}
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Tours() {
  const t = useT();
  return (
    <>
      <PageHero title={t("tour.title")} sub={t("tour.sub")} image={lagoon} />
      <TourPrograms
        tours={FULL_DAY_TOURS}
        category="full-day"
        title="tour.full"
        meal={TOUR_SCHEDULE.full.lunch ? "tour.lunch" : "tour.noLunch"}
        schedule="tour.fullTime"
      />
      <div className="border-t border-border bg-secondary">
        <TourPrograms
          tours={HALF_DAY_TOURS}
          category="half-day"
          title="tour.half"
          meal={TOUR_SCHEDULE.half.lunch ? "tour.lunch" : "tour.noLunch"}
          schedule="tour.halfTime"
        />
      </div>
      <TransferRates />
      <RequestForm />
    </>
  );
}