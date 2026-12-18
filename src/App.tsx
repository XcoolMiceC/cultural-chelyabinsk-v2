import { useCallback, useState } from "react";
import { MotionConfig } from "motion/react";
import { StickyHeader } from "@/components/StickyHeader";
import { HeroEraAperture } from "@/components/sections/HeroEraAperture";
import { MonographSection } from "@/components/sections/MonographSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { MapSection } from "@/components/sections/MapSection";
import { RoutesSection } from "@/components/sections/RoutesSection";
import { PartnersSection } from "@/components/sections/PartnersSection";

export function App() {
  const [selectedPlaceId, setSelectedPlaceId] = useState("theatre");
  const [activeRouteId, setActiveRouteId] = useState<string | null>(null);

  const handleOpenStopOnMap = useCallback((placeId: string, routeId: string) => {
    setSelectedPlaceId(placeId);
    setActiveRouteId(routeId);
    document.getElementById("map")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh bg-[#F7F5F0] text-[#031A29]">
        <StickyHeader />

        <main>
          {/* Hero: Scroll-driven Aperture transition from Old Chelyabinsk (1903) to New Chelyabinsk (2027) */}
          <HeroEraAperture />

          {/* 01: Монография и тезисы о пространственном развитии города */}
          <MonographSection />

          {/* 02: Проект в лицах (О нас) */}
          <TeamSection />

          {/* 03: Живая интерактивная карта времени */}
          <MapSection
            selectedPlaceId={selectedPlaceId}
            onSelectPlace={setSelectedPlaceId}
            activeRouteId={activeRouteId}
            onClearRoute={() => setActiveRouteId(null)}
          />

          {/* 04: Культурные маршруты с интерактивной нитью пути */}
          <RoutesSection onOpenStopOnMap={handleOpenStopOnMap} />

          {/* 05: О партнёрах и футер */}
          <PartnersSection />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
