import museumIcon from "@/assets/markers/Museum.svg";
import theatreIcon from "@/assets/markers/theatre.svg";
import bookIcon from "@/assets/markers/book.svg";
import concertIcon from "@/assets/markers/concert.svg";
import galIcon from "@/assets/markers/gal.svg";
import historicIcon from "@/assets/markers/historic.svg";
import memorialIcon from "@/assets/markers/memorial.svg";

export function getMarkerIcon(category: string): string {
  switch (category) {
    case "theatre":
      return theatreIcon;
    case "museum":
      return museumIcon;
    case "family":
    case "library":
      return bookIcon;
    case "walk":
    case "historic":
      return historicIcon;
    case "park":
    case "memorial":
      return memorialIcon;
    case "concert":
      return concertIcon;
    default:
      return galIcon;
  }
}

export const CATEGORY_LABELS: Record<string, string> = {
  all: "Все точки",
  theatre: "Театр",
  museum: "Музей",
  family: "Семья и дети",
  walk: "Прогулка",
  historic: "Наследие",
  concert: "Сцена",
  other: "Кластер",
};
