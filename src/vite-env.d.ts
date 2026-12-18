/// <reference types="vite/client" />

declare module "*.svg" {
  const src: string;
  export default src;
}

// Lightweight Yandex Maps API typing for @pbe/react-yandex-maps
declare namespace ymaps {
  interface IEvent {
    get(key: string): unknown;
  }
  interface Map {
    setCenter(center: number[], zoom?: number, options?: Record<string, unknown>): void;
    container: {
      fitToViewport(): void;
    };
  }
}
