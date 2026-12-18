import { useEffect, useMemo, useRef, useState } from "react";
import {
  Map,
  ObjectManager,
  Polyline,
  YMaps,
  ZoomControl,
} from "@pbe/react-yandex-maps";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  Clock,
  Compass,
  Maximize2,
  MapPin,
  Minimize2,
  Route as RouteIcon,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  CULTURAL_ROUTES,
  MAP_PLACES,
  type MapPlace,
} from "@/data/siteContent";
import { CATEGORY_LABELS, getMarkerIcon } from "@/lib/markers";
import { TextBlurReveal } from "@/components/effects/TextBlurReveal";
import { ImageCompare } from "@/components/effects/ImageCompare";
import { cn } from "@/lib/utils";

const FILTERS = ["all", "theatre", "historic", "family", "walk", "museum"] as const;
const INITIAL_CENTER: [number, number] = [55.1665, 61.4025];

interface MapSectionProps {
  selectedPlaceId: string;
  onSelectPlace: (id: string) => void;
  activeRouteId: string | null;
  onClearRoute: () => void;
}

/**
 * Section 03 — «Живая карта времени»
 * Scroll-expanded architectural map pavilion with real Yandex Maps, all 7 SVG markers,
 * dual-era "Было / Стало" toggle with GPU wave ripple, ImageCompare slider, Polyline routes, and fullscreen mode.
 */
export function MapSection({
  selectedPlaceId,
  onSelectPlace,
  activeRouteId,
  onClearRoute,
}: MapSectionProps) {
  const reduced = useReducedMotion();
  const pavilionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: pavilionRef,
    offset: ["start end", "start 0.25"],
  });
  const frameScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  const [era, setEra] = useState<"today" | "history">("today");
  const [waveKey, setWaveKey] = useState<number>(0);
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [fullscreen, setFullscreen] = useState(false);

  const [mapInstance, setMapInstance] = useState<ymaps.Map | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [objectManager, setObjectManager] = useState<any>(null);

  const isHistory = era === "history";

  const filteredPlaces = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MAP_PLACES.filter((p) => {
      if (filter !== "all" && p.category !== filter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q) ||
        p.todayDesc.toLowerCase().includes(q) ||
        p.historyDesc.toLowerCase().includes(q)
      );
    });
  }, [filter, search]);

  const selectedPlace: MapPlace = useMemo(
    () =>
      MAP_PLACES.find((p) => p.id === selectedPlaceId) ??
      filteredPlaces[0] ??
      MAP_PLACES[0],
    [selectedPlaceId, filteredPlaces]
  );

  const activeRoute = useMemo(
    () => CULTURAL_ROUTES.find((r) => r.id === activeRouteId) ?? null,
    [activeRouteId]
  );

  const routePolyline = useMemo<[number, number][]>(() => {
    if (!activeRoute) return [];
    const pts: [number, number][] = [];
    for (const stop of activeRoute.stops) {
      const found = MAP_PLACES.find((p) => p.id === stop.placeId);
      if (found) pts.push(found.coords);
    }
    return pts;
  }, [activeRoute]);

  // Pan Yandex Map smoothly when selectedPlace changes
  useEffect(() => {
    if (!mapInstance || !selectedPlace) return;
    mapInstance.setCenter(selectedPlace.coords, 15, { duration: 420 });
  }, [mapInstance, selectedPlace]);

  // Refit map viewport when toggling fullscreen
  useEffect(() => {
    if (!mapInstance) return;
    const t = window.setTimeout(() => mapInstance.container.fitToViewport(), 120);
    return () => window.clearTimeout(t);
  }, [fullscreen, mapInstance]);

  // Escape exits fullscreen
  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen]);

  const features = useMemo(
    () =>
      filteredPlaces.map((place) => {
        const selected = place.id === selectedPlace.id;
        return {
          type: "Feature",
          id: place.id,
          geometry: { type: "Point", coordinates: place.coords },
          properties: { hintContent: place.shortTitle },
          options: {
            iconLayout: "default#image",
            iconImageHref: getMarkerIcon(place.category),
            iconImageSize: selected ? [54, 54] : [44, 44],
            iconImageOffset: selected ? [-27, -54] : [-22, -44],
          },
        };
      }),
    [filteredPlaces, selectedPlace.id]
  );

  useEffect(() => {
    if (!objectManager) return;
    const onClick = (e: ymaps.IEvent) => {
      const id = e.get("objectId");
      if (id) onSelectPlace(String(id));
    };
    objectManager.objects.events.add("click", onClick);
    return () => {
      objectManager.objects.events.remove("click", onClick);
    };
  }, [objectManager, onSelectPlace]);

  const switchEra = (next: "today" | "history") => {
    if (next === era) return;
    setEra(next);
    if (!reduced) setWaveKey(Date.now());
  };

  return (
    <section
      id="map"
      className="relative border-b border-[#D9D4C8] bg-[#F7F5F0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D9D4C8] bg-white px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#2F8F6F] uppercase">
              <Compass className="size-3.5" aria-hidden="true" />
              <span>03 · Интерактивная карта времени</span>
            </div>
            <TextBlurReveal
              text="Исследуйте две эпохи города на одной живой карте"
              as="h2"
              className="font-display text-[clamp(2.1rem,4.6vw,3.8rem)] leading-[1.03] font-semibold tracking-tight text-[#031A29]"
            />
          </div>

          {/* Era Switcher Pill */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="tablist"
              aria-label="Слой времени карты"
              className="inline-flex rounded-full border border-[#D9D4C8] bg-white p-1 shadow-xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={!isHistory}
                onClick={() => switchEra("today")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors",
                  !isHistory
                    ? "bg-[#2F8F6F] text-white"
                    : "text-[#50606C] hover:text-[#031A29]"
                )}
              >
                <Sparkles className="size-3.5" aria-hidden="true" />
                <span>Стало · 2027</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isHistory}
                onClick={() => switchEra("history")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors",
                  isHistory
                    ? "bg-[#B54A35] text-white"
                    : "text-[#50606C] hover:text-[#031A29]"
                )}
              >
                <Clock className="size-3.5" aria-hidden="true" />
                <span>Было · 1903–1990</span>
              </button>
            </div>
          </div>
        </div>

        {/* Scroll-Scaled Architectural Map Pavilion */}
        <motion.div
          ref={pavilionRef}
          style={reduced || fullscreen ? undefined : { scale: frameScale }}
          className={cn(
            "relative overflow-hidden border border-[#D9D4C8] bg-white shadow-[0_32px_80px_-28px_rgba(3,26,41,0.28)] transition-colors duration-300",
            fullscreen
              ? "fixed inset-0 z-[85] rounded-none border-none"
              : "rounded-3xl"
          )}
        >
          {/* Pavilion Top Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECE8DD] bg-[#FAF8F3] px-4 py-3 sm:px-5">
            <div className="flex flex-wrap items-center gap-1.5">
              {FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={cn(
                    "cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                    filter === cat
                      ? "border-[#031A29] bg-[#031A29] text-[#F7F5F0]"
                      : "border-[#D9D4C8] bg-white text-[#031A29] hover:border-[#031A29]/50"
                  )}
                >
                  {CATEGORY_LABELS[cat] || cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {activeRoute && (
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#2F8F6F]/12 px-3 py-1 text-xs font-bold text-[#216C52]">
                  <RouteIcon className="size-3.5" aria-hidden="true" />
                  <span className="max-w-[180px] truncate">{activeRoute.title}</span>
                  <button
                    type="button"
                    onClick={onClearRoute}
                    aria-label="Сбросить линию маршрута"
                    className="ml-1 cursor-pointer rounded-full p-0.5 hover:bg-black/10"
                  >
                    <X className="size-3" />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => setFullscreen((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D9D4C8] bg-white px-3.5 py-1.5 text-xs font-bold text-[#031A29] transition-colors hover:border-[#031A29]"
              >
                {fullscreen ? (
                  <>
                    <Minimize2 className="size-3.5" aria-hidden="true" />
                    <span>Свернуть</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="size-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">На весь экран</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 3-Zone Responsive Grid: Places List | Yandex Map | Landmark Card */}
          <div
            className={cn(
              "grid grid-cols-1 lg:grid-cols-12",
              fullscreen ? "h-[calc(100dvh-57px)]" : "lg:h-[640px]"
            )}
          >
            {/* Left Places List */}
            <div className="order-2 flex flex-col border-t border-[#ECE8DD] bg-[#FFFCF7] lg:order-1 lg:col-span-3 lg:overflow-hidden lg:border-t-0 lg:border-r">
              <div className="border-b border-[#ECE8DD] p-3">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#50606C]"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Поиск точек..."
                    aria-label="Поиск культурных точек"
                    className="w-full rounded-xl border border-[#D9D4C8] bg-white py-2 pr-3 pl-9 text-sm text-[#031A29] placeholder:text-[#50606C] focus:border-[#2F8F6F] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex max-h-[260px] flex-col gap-1.5 overflow-y-auto p-2.5 lg:max-h-none lg:flex-1">
                {filteredPlaces.map((place) => {
                  const active = place.id === selectedPlace.id;
                  return (
                    <button
                      key={place.id}
                      type="button"
                      onClick={() => onSelectPlace(place.id)}
                      className={cn(
                        "flex w-full cursor-pointer items-start gap-2.5 rounded-2xl border p-2.5 text-left transition-colors",
                        active
                          ? isHistory
                            ? "border-[#B54A35] bg-[#FAF4EC]"
                            : "border-[#2F8F6F] bg-[#F2F9F6]"
                          : "border-transparent hover:border-[#D9D4C8] hover:bg-white"
                      )}
                    >
                      <img
                        src={getMarkerIcon(place.category)}
                        alt=""
                        className="mt-0.5 size-7 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[#031A29]">
                          {place.shortTitle}
                        </div>
                        <div className="truncate text-[11px] text-[#50606C]">
                          {place.address}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Center Interactive Yandex Map */}
            <div className="relative order-1 h-[360px] overflow-hidden bg-[#EFECE3] sm:h-[440px] lg:order-2 lg:col-span-5 lg:h-full xl:col-span-6">
              {waveKey > 0 && (
                <div
                  key={waveKey}
                  aria-hidden="true"
                  className="era-wave"
                  style={{
                    background: isHistory
                      ? "radial-gradient(circle, rgba(181,74,53,0.45) 0%, rgba(166,124,82,0.22) 60%, transparent 100%)"
                      : "radial-gradient(circle, rgba(47,143,111,0.42) 0%, rgba(3,26,41,0.16) 60%, transparent 100%)",
                  }}
                />
              )}

              <div
                data-era={era}
                className="map-stage-canvas absolute inset-0 size-full"
              >
                <YMaps query={{ apikey: "", lang: "ru_RU" }}>
                  <Map
                    defaultState={{ center: INITIAL_CENTER, zoom: 14 }}
                    instanceRef={(map) => setMapInstance(map)}
                    width="100%"
                    height="100%"
                    options={{ suppressMapOpenBlock: true }}
                  >
                    <ObjectManager
                      instanceRef={setObjectManager}
                      features={features}
                      options={{
                        clusterize: false,
                        geoObjectOpenBalloonOnClick: false,
                      }}
                      objects={{ preset: "islands#icon" }}
                    />

                    {routePolyline.length >= 2 && (
                      <Polyline
                        geometry={routePolyline}
                        options={{
                          strokeColor: isHistory ? "#B54A35" : "#2F8F6F",
                          strokeWidth: 5,
                          strokeOpacity: 0.9,
                          strokeStyle: "shortdash",
                        }}
                      />
                    )}

                    <ZoomControl options={{ position: { right: 12, top: 16 } }} />
                  </Map>
                </YMaps>
              </div>
            </div>

            {/* Right Selected Landmark Inspector with 21st.dev ImageCompare */}
            <div className="order-3 flex flex-col overflow-y-auto border-t border-[#ECE8DD] bg-white p-5 lg:col-span-4 lg:border-t-0 lg:border-l xl:col-span-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedPlace.id}-${era}`}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-1 flex-col"
                >
                  <span
                    className={cn(
                      "w-fit rounded-full px-3 py-1 font-mono text-[10.5px] font-bold text-white",
                      isHistory ? "bg-[#B54A35]" : "bg-[#2F8F6F]"
                    )}
                  >
                    {isHistory ? selectedPlace.historyBadge : selectedPlace.todayBadge}
                  </span>

                  <h3 className="mt-3 font-display text-2xl leading-tight font-semibold text-[#031A29]">
                    {selectedPlace.title}
                  </h3>

                  <div className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-[#50606C]">
                    <MapPin className="size-3.5 text-[#2F8F6F]" aria-hidden="true" />
                    <span>{selectedPlace.address}</span>
                  </div>

                  {selectedPlace.imageToday && selectedPlace.imageHistory ? (
                    <div className="mt-4">
                      <ImageCompare
                        beforeSrc={selectedPlace.imageHistory}
                        afterSrc={selectedPlace.imageToday}
                        beforeAlt={`${selectedPlace.title} — архив`}
                        afterAlt={`${selectedPlace.title} — 2027`}
                        beforeLabel="Было"
                        afterLabel="Стало · 2027"
                        defaultPosition={isHistory ? 74 : 28}
                      />
                    </div>
                  ) : (
                    <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#ECE8DD] bg-[#F7F5F0] p-4">
                      <div>
                        <div className="font-mono text-[10px] tracking-wider text-[#50606C] uppercase">
                          Координаты
                        </div>
                        <div className="mt-0.5 font-mono text-xs font-bold text-[#031A29]">
                          {selectedPlace.coords[0].toFixed(4)}° N ·{" "}
                          {selectedPlace.coords[1].toFixed(4)}° E
                        </div>
                      </div>
                      <img
                        src={getMarkerIcon(selectedPlace.category)}
                        alt=""
                        className="size-10"
                      />
                    </div>
                  )}

                  <p className="mt-4 text-sm leading-relaxed text-[#031A29]/85">
                    {isHistory ? selectedPlace.historyDesc : selectedPlace.todayDesc}
                  </p>

                  {/* Complementary Era Snippet */}
                  <div className="mt-4 rounded-2xl border border-[#ECE8DD] bg-[#FAF8F3] p-3.5">
                    <div className="font-mono text-[10px] font-bold tracking-[0.1em] text-[#A67C52] uppercase">
                      {isHistory ? "Сегодня · 2027" : "Исторический слой"}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#50606C]">
                      {isHistory ? selectedPlace.todayDesc : selectedPlace.historyDesc}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
