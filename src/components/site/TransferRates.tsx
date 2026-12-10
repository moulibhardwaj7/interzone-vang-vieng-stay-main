import { Car, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n";
import { whatsappLink } from "@/lib/contact";
import { AIRPORT_TRANSFER, LOCAL_TRANSFER_TIERS, PICKUP_PRICE } from "@/lib/rooms";

export function TransferRates() {
  const t = useT();
  return (
    <section className="border-t border-border bg-river-soft py-12">
      <div className="mx-auto max-w-6xl px-4 pr-24 xl:pr-4">
        <h2 className="flex items-center gap-3 font-serif text-3xl md:text-4xl"><Car className="h-6 w-6 text-river" />{t("transfer.title")}</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="font-semibold">{t("transfer.local")}</h3>
            <ul className="mt-4 divide-y divide-border text-sm">
              <li className="flex justify-between gap-4 py-3"><span>{t("transfer.person")}</span><strong>${PICKUP_PRICE}</strong></li>
              {LOCAL_TRANSFER_TIERS.map((tier) => <li key={tier.maxGuests} className="flex justify-between gap-4 py-3"><span>{tier.maxGuests > 4 ? `${t("transfer.upTo")} ` : ""}{tier.maxGuests} {t("transfer.guests")}</span><strong>${tier.price}</strong></li>)}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">{t("transfer.airport")}</h3>
            <p className="mt-4 font-serif text-4xl">${AIRPORT_TRANSFER.minPrice}–${AIRPORT_TRANSFER.maxPrice}</p>
            <p className="mt-2 text-sm text-muted-foreground">{t("transfer.vehicle")} · {t("transfer.type")} · {AIRPORT_TRANSFER.minGuests}–{AIRPORT_TRANSFER.maxGuests} {t("transfer.guests")}</p>
            <Button asChild variant="outline" className="mt-6 h-auto min-h-9 whitespace-normal text-left"><a href={whatsappLink(t("transfer.request"))} target="_blank" rel="noopener noreferrer"><MessageCircle />{t("transfer.ask")}</a></Button>
          </div>
        </div>
      </div>
    </section>
  );
}