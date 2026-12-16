import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Frame, Stage } from "./stage";

// Load the renderer only when the reader approaches this part of the case study.
export function useStage(frame: Frame, inspect?: (i: number) => void) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<Stage | null>(null);
  const latest = useRef(frame);
  const [status, setStatus] = useState<"waiting" | "ready" | "fallback">("waiting");
  useLayoutEffect(() => {
    latest.current = frame;
    stage.current?.update(frame);
  }, [frame]);

  useEffect(() => {
    const node = canvas.current!;
    let active = true;
    function fail() {
      stage.current?.dispose();
      stage.current = null;
      setStatus("fallback");
    }
    const observer = new IntersectionObserver(async entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      try {
        if (!node.getContext("webgl2", { alpha: true, antialias: true })) return fail();
        const { mountStage } = await import("./stage");
        if (!active) return;
        stage.current = mountStage(node, latest.current, inspect);
        setStatus("ready");
      } catch (e) {
        console.warn("Signal Light 3D preview unavailable", e);
        if (active) fail();
      }
    }, { rootMargin: "440px" });
    observer.observe(node);
    node.addEventListener("webglcontextlost", fail);
    return () => {
      active = false;
      observer.disconnect();
      node.removeEventListener("webglcontextlost", fail);
      stage.current?.dispose();
      stage.current = null;
    };
  }, [inspect]);
  return { canvas, stage, status };
}
