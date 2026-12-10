import { createFileRoute } from "@tanstack/react-router";
import { useT } from "@/lib/i18n";
import { PageHero } from "@/components/site/Layout";
import { PaymentMethods, PoliciesBox } from "@/components/site/Shared";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/contact";
import { pageHead } from "@/lib/head";
import img from "@/assets/room-garden.jpg";

export const Route = createFileRoute("/policies")({
  head: () => pageHead("Policies & Booking", "Check-in 14:00, check-out 12:00. 50% deposit, no cancellation fee and free date changes within one year."),
  component: Policies,
});

function Policies() {
  const t = useT();
  return (
    <>
      <PageHero title={t("pol.title")} sub={t("pol.pricingText")} image={img} />
      <section className="mx-auto max-w-5xl space-y-16 px-4 py-16">
        <PoliciesBox />
        <PaymentMethods />
        <div className="text-center"><Button asChild variant="gold" size="lg"><a href={whatsappLink(t("contact.hello"))} target="_blank" rel="noopener noreferrer">{t("hero.cta")}</a></Button></div>
      </section>
    </>
  );
}
