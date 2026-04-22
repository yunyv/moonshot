import { useEffect, useEffectEvent, useState } from "react";

type CursorState = {
  x: number;
  y: number;
  visible: boolean;
  hovered: boolean;
};

export function useFinePointer() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setEnabled(media.matches);

    sync();
    media.addEventListener("change", sync);

    return () => media.removeEventListener("change", sync);
  }, []);

  return enabled;
}

export function useCustomCursor(enabled: boolean) {
  const [state, setState] = useState<CursorState>({
    x: 0,
    y: 0,
    visible: false,
    hovered: false,
  });

  const handleMove = useEffectEvent((event: MouseEvent) => {
    const nextHovered = Boolean(
      (event.target as HTMLElement | null)?.closest(
        "a,button,textarea,[data-cursor-hover='true']",
      ),
    );

    setState({
      x: event.clientX,
      y: event.clientY,
      visible: true,
      hovered: nextHovered,
    });
  });

  useEffect(() => {
    document.body.classList.toggle("has-custom-cursor", enabled);

    if (!enabled) {
      setState((current) => ({ ...current, visible: false, hovered: false }));
      return;
    }

    const handleLeave = () =>
      setState((current) => ({ ...current, visible: false, hovered: false }));

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, handleMove]);

  return state;
}
