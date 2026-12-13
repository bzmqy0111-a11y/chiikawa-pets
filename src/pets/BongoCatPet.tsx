import { useEffect, useRef } from "react";
import { BONGO_FILES, mapBongoKey } from "./keymaps";
import { initLive2DModel, type Live2DController } from "./live2d";
import { usePetHooks } from "./usePetHooks";

interface Props {
  showHud: boolean;
}

export default function BongoCatPet({ showHud }: Props) {
  const live2dRef = useRef<Live2DController | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const { pressed, hudText, hudVisible } = usePetHooks(live2dRef, mapBongoKey, {
    autoExp: false,
    baseExp: "",
    expressions: [],
  });

  useEffect(() => {
    let cancelled = false;
    if (canvasRef.current) {
      initLive2DModel(canvasRef.current, "./BongoCatModels/standard/cat.model3.json")
        .then((ctrl) => {
          if (cancelled) {
            ctrl.destroy();
            return;
          }
          live2dRef.current = ctrl;
        })
        .catch((err) => console.error("Live2D load error:", err));
    }
    return () => {
      cancelled = true;
      live2dRef.current?.destroy();
      live2dRef.current = null;
    };
  }, []);

  const latestSlot = pressed.length ? pressed[pressed.length - 1].slot : null;

  return (
    <>
      <img
        draggable={false}
        src="./BongoCatModels/standard/resources/background.png"
        alt=""
      />
      <canvas ref={canvasRef} />
      {BONGO_FILES.map((file) => (
        <img
          key={file}
          draggable={false}
          style={{ display: latestSlot === file ? "block" : "none" }}
          src={`./BongoCatModels/standard/resources/left-keys/${file}`}
          alt=""
        />
      ))}
      {showHud && (
        <div
          className="key-hud"
          style={{
            opacity: hudVisible ? 1 : 0,
            transform: hudVisible ? "translateY(0)" : "translateY(-4px)",
            background: "rgba(255,255,255,0.92)",
            border: "1.8px solid #555",
            color: "#222",
          }}
        >
          {hudText}
        </div>
      )}
    </>
  );
}
