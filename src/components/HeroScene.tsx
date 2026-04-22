import { useEffect, useRef, useState } from "react";

const UNICORN_SCRIPT_SRC =
  "https://statics.moonshot.cn/moonshot-ai/vendor/unicornStudio-2.1.4.umd.js";
const HERO_PLACEHOLDER_SRC =
  "https://statics.moonshot.cn/moonshot-ai/assets/static/hero-bg.BO8y2UdV.webp";

type UnicornScene = {
  paused?: boolean;
  destroy?: () => void;
  resize?: () => void;
  refresh?: () => void;
  requestSceneRender?: () => void;
};

type UnicornStudioApi = {
  addScene: (config: {
    projectId: string;
    filePath: string;
    element: HTMLElement;
    dpi: number;
    scale: number;
    fps: number;
    lazyLoad: boolean;
    altText: string;
    ariaLabel: string;
  }) => Promise<UnicornScene>;
};

declare global {
  interface Window {
    UnicornStudio?: UnicornStudioApi;
  }
}

function loadUnicornStudio() {
  return new Promise<UnicornStudioApi>((resolve, reject) => {
    if (window.UnicornStudio) {
      resolve(window.UnicornStudio);
      return;
    }

    const current = document.querySelector<HTMLScriptElement>(
      `script[src="${UNICORN_SCRIPT_SRC}"]`,
    );

    if (current) {
      current.addEventListener("load", () => {
        if (window.UnicornStudio) {
          resolve(window.UnicornStudio);
          return;
        }

        reject(new Error("UnicornStudio loaded without global API"));
      });
      current.addEventListener("error", () => {
        reject(new Error("UnicornStudio script failed to load"));
      });
      return;
    }

    const script = document.createElement("script");
    script.src = UNICORN_SCRIPT_SRC;
    script.async = true;
    script.onload = () => {
      if (window.UnicornStudio) {
        resolve(window.UnicornStudio);
        return;
      }

      reject(new Error("UnicornStudio loaded without global API"));
    };
    script.onerror = () => reject(new Error("UnicornStudio script failed to load"));
    document.head.appendChild(script);
  });
}

function getRenderSettings() {
  const mobile = window.matchMedia("(max-width: 767px)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const lowMemory =
    "deviceMemory" in navigator &&
    typeof navigator.deviceMemory === "number" &&
    navigator.deviceMemory <= 4;
  const lowCpu =
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency <= 4;

  const economyMode = mobile || coarse || lowMemory || lowCpu;

  return {
    scale: economyMode ? 0.4 : 0.5,
    dpi: economyMode ? 1 : 1.5,
    fps: economyMode ? 24 : 30,
  };
}

export function HeroScene() {
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const unicornRef = useRef<UnicornScene | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = sceneRef.current;
    if (!element) {
      return;
    }

    let cancelled = false;
    let resizeObserver: ResizeObserver | null = null;

    const mountScene = async () => {
      const api = await loadUnicornStudio();
      const settings = getRenderSettings();
      const scene = await api.addScene({
        projectId: "hero-scene-data",
        filePath: "/hero-scene-data.json",
        element,
        dpi: settings.dpi,
        scale: settings.scale,
        fps: settings.fps,
        lazyLoad: false,
        altText: "Hero background animation",
        ariaLabel: "Hero background animation",
      });

      if (cancelled) {
        scene.destroy?.();
        return;
      }

      unicornRef.current = scene;
      setReady(true);
      unicornRef.current.paused = false;
      unicornRef.current.requestSceneRender?.();
      unicornRef.current.refresh?.();
      requestAnimationFrame(() => {
        if (!unicornRef.current) {
          return;
        }
        unicornRef.current.paused = false;
        unicornRef.current?.requestSceneRender?.();
        unicornRef.current?.refresh?.();
      });

      resizeObserver = new ResizeObserver(() => {
        unicornRef.current?.resize?.();
        unicornRef.current?.refresh?.();
      });
      resizeObserver.observe(element);
    };

    mountScene().catch((error) => {
      console.error("Hero scene mount failed", error);
    });

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      unicornRef.current?.destroy?.();
      unicornRef.current = null;
    };
  }, []);

  return (
    <div className="hero-scene-wrap" aria-hidden="true">
      <div
        ref={sceneRef}
        className={`hero-scene ${ready ? "is-ready" : ""}`}
        id="unicorn-kzo8d9s6e"
      />
      <img
        className={`hero-scene-placeholder ${ready ? "is-hidden" : ""}`}
        src={HERO_PLACEHOLDER_SRC}
        alt=""
      />
    </div>
  );
}
