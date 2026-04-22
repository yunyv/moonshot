import { Alignment, Fit, Layout, Rive } from "@rive-app/canvas";
import { useEffect, useRef, useState } from "react";

type RiveCardProps = {
  src: string;
  title: string;
};

export function RiveCard({ src, title }: RiveCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    let resizeObserver: ResizeObserver | null = null;
    const rive = new Rive({
      src,
      canvas,
      autoplay: true,
      layout: new Layout({ fit: Fit.Cover, alignment: Alignment.Center }),
      onLoad: () => {
        rive.resizeDrawingSurfaceToCanvas();
        setReady(true);
      },
      onLoadError: (error) => {
        console.error(`Rive load failed for ${title}`, error);
      },
    });

    resizeObserver = new ResizeObserver(() => {
      rive.resizeDrawingSurfaceToCanvas();
    });

    resizeObserver.observe(canvas);

    return () => {
      resizeObserver?.disconnect();
      rive.cleanup();
    };
  }, [src, title]);

  return (
    <div className="doodle-media" aria-hidden="true">
      <canvas
        ref={canvasRef}
        className={`doodle-canvas ${ready ? "is-ready" : ""}`}
      />
      <div className="doodle-fallback-word">{title.split(" ")[0]}</div>
    </div>
  );
}
