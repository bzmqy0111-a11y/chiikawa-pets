import { useEffect, useRef, useState, type MutableRefObject } from "react";
import type { Live2DController } from "./live2d";
import { vkLabel } from "./keymaps";

export interface PressedItem {
  vk: number;
  slot: string;
  name: string;
}

export interface PetHookOptions {
  autoExp: boolean;
  baseExp: string;
  expressions: string[];
}

export function usePetHooks(
  live2dRef: MutableRefObject<Live2DController | null>,
  mapKey: (vk: number) => string,
  opts: PetHookOptions,
) {
  const [pressed, setPressed] = useState<PressedItem[]>([]);
  const [hudText, setHudText] = useState<string>("");
  const [hudVisible, setHudVisible] = useState<boolean>(false);

  const screenRef = useRef<{ width: number; height: number }>({
    width: NaN,
    height: NaN,
  });
  const optsRef = useRef(opts);
  optsRef.current = opts;
  const mapKeyRef = useRef(mapKey);
  mapKeyRef.current = mapKey;

  useEffect(() => {
    let alive = true;
    let hudTimer: ReturnType<typeof setTimeout> | null = null;
    let expTimer: ReturnType<typeof setTimeout> | null = null;
    let tapCount = 0;

    (async () => {
      const s = await window.ipcRenderer.invoke("get-screen-size");
      if (alive) screenRef.current = s;
    })();

    const onKey = (_ev: Electron.IpcRendererEvent, m: number, h: number) => {
      if (!alive) return;
      if (m !== 1 && m !== 2) return;
      setPressed((prev) => {
        let next: PressedItem[];
        if (m === 1) {
          const slot = mapKeyRef.current(h);
          next = prev.filter((item) => item.vk !== h);
          next.push({ vk: h, slot, name: vkLabel(h) });
        } else {
          next = prev.filter((item) => item.vk !== h);
        }

        const cur = live2dRef.current;
        if (cur) {
          cur.setParameterValueById("CatParamLeftHandDown", next.length > 0);
        }

        if (m === 1 && next.length > 0) {
          const label = next
            .map((x) => x.name)
            .slice(-3)
            .join(" + ");
          setHudText(label);
          setHudVisible(true);
          if (hudTimer) clearTimeout(hudTimer);
          hudTimer = setTimeout(() => {
            if (alive) setHudVisible(false);
          }, 850);

          const o = optsRef.current;
          if (o.autoExp && o.expressions.length > 1 && o.baseExp === "expression1") {
            tapCount++;
            if (tapCount >= 16 || h === 13 || h === 27) {
              tapCount = 0;
              const pool = o.expressions.slice(1);
              const pick = pool[Math.floor(Math.random() * pool.length)];
              if (cur) cur.setExpression(pick);
              if (expTimer) clearTimeout(expTimer);
              expTimer = setTimeout(() => {
                if (alive && live2dRef.current) {
                  live2dRef.current.setExpression(optsRef.current.baseExp || "expression1");
                }
              }, 2200);
            }
          }
        }
        return next;
      });
    };

    const onMouse = (
      _ev: Electron.IpcRendererEvent,
      m: number,
      x: number,
      y: number,
    ) => {
      if (!alive) return;
      const cur = live2dRef.current;
      const sc = screenRef.current;
      if (!cur || !sc.width || !sc.height) return;
      const nx = x / sc.width;
      const ny = y / sc.height;
      for (const param of [
        "ParamMouseX",
        "ParamMouseY",
        "ParamAngleX",
        "ParamAngleY",
      ]) {
        const { min, max } = cur.getParameterRange(param);
        const ratio = param.endsWith("X") ? nx : ny;
        cur.setParameterValueById(param, max - ratio * (max - min));
      }
      if (m === 2) cur.setParameterValueById("ParamMouseLeftDown", true);
      else if (m === 3) cur.setParameterValueById("ParamMouseLeftDown", false);
      else if (m === 4) cur.setParameterValueById("ParamMouseRightDown", true);
      else if (m === 5) cur.setParameterValueById("ParamMouseRightDown", false);
    };

    window.ipcRenderer.on("global-keyboard-hook-event", onKey);
    window.ipcRenderer.on("global-mouse-hook-event", onMouse);

    return () => {
      alive = false;
      if (hudTimer) clearTimeout(hudTimer);
      if (expTimer) clearTimeout(expTimer);
      window.ipcRenderer.off("global-keyboard-hook-event", onKey);
      window.ipcRenderer.off("global-mouse-hook-event", onMouse);
    };
  }, [live2dRef]);

  return { pressed, hudText, hudVisible };
}
