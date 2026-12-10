import { Utensils, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n";
import { CONTACT, RESTAURANT_HOURS, callLink, whatsappLink } from "@/lib/contact";

export function RestaurantInfo({ compact = false }: { compact?: boolean }) {
  const t = useT();
  return (
    <div className={compact ? "space-y-3" : "space-y-5"}>
      <h2 className={`flex items-center gap-2 font-serif ${compact ? "text-lg" : "text-3xl"}`}>
        <Utensils className="h-5 w-5 shrink-0 text-gold" />{t("rest.title")}
      </h2>
      <ul className={compact ? "space-y-1 text-sm" : "flex flex-col gap-2 text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-8"}>
        <li>{t("rest.open").replace("{time}", RESTAURANT_HOURS.opens)}</li>
        <li>{t("rest.lastFood").replace("{time}", RESTAURANT_HOURS.lastFoodOrder)}</li>
        <li>{t("rest.lastDrink").replace("{time}", RESTAURANT_HOURS.lastDrinkOrder)}</li>
      </ul>
      <p className="text-sm">{t("rest.order")}</p>
      <div className="flex flex-wrap items-center gap-3">
        <Button asChild variant={compact ? "ghost" : "outline"} className={compact ? "h-auto p-0 text-inherit hover:bg-transparent hover:text-inherit hover:underline" : ""}>
          <a href={callLink()}><Phone />{CONTACT.restaurantOrderDisplay}</a>
        </Button>
        <Button asChild variant="gold" size="sm">
          <a href={whatsappLink(t("rest.orderMsg"))} target="_blank" rel="noopener noreferrer"><MessageCircle />{t("contact.whatsapp")}</a>
        </Button>
      </div>
    </div>
  );
}