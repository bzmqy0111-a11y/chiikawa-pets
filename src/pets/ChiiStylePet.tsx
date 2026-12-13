import { useEffect, useMemo, useRef } from "react";
import { buildKeyboardGeometry, buildPawSvgPath } from "./geometry";
import {
  CHII_MINI_SLOTS,
  PET_THEMES,
  mapChiiMiniKey,
  mapFullKeyId,
  type PetCharKey,
} from "./keymaps";
import { initLive2DModel, type Live2DController } from "./live2d";
import { usePetHooks } from "./usePetHooks";

interface Props {
  charKey: PetCharKey;
  kbMode: "full" | "mini";
  baseExp: string;
  autoExp: boolean;
  showHud: boolean;
}

function SpaceDecor({
  cx,
  cy,
  type,
  color,
}: {
  cx: number;
  cy: number;
  type: "heart" | "star" | "sparkle";
  color: string;
}) {
  if (type === "heart") {
    return (
      <path
        d={`M${cx},${cy + 3.2} C${cx - 4.8},${cy - 0.5} ${cx - 4.5},${cy - 4.2} ${cx},${cy - 1.6} C${cx + 4.5},${cy - 4.2} ${cx + 4.8},${cy - 0.5} ${cx},${cy + 3.2} Z`}
        fill={color}
        opacity={0.78}
      />
    );
  }
  if (type === "star") {
    return (
      <polygon
        points={`${cx},${cy - 3.8} ${cx + 1.2},${cy - 1.1} ${cx + 4.1},${cy - 0.9} ${cx + 1.8},${cy + 0.9} ${cx + 2.5},${cy + 3.7} ${cx},${cy + 2.1} ${cx - 2.5},${cy + 3.7} ${cx - 1.8},${cy + 0.9} ${cx - 4.1},${cy - 0.9} ${cx - 1.2},${cy - 1.1}`}
        fill={color}
        opacity={0.82}
      />
    );
  }
  return (
    <path
      d={`M${cx},${cy - 4.2} L${cx + 1.3},${cy - 1.2} L${cx + 4.4},${cy} L${cx + 1.3},${cy + 1.2} L${cx},${cy + 4.2} L${cx - 1.3},${cy + 1.2} L${cx - 4.4},${cy} L${cx - 1.3},${cy - 1.2} Z`}
      fill={color}
      opacity={0.85}
    />
  );
}

export default function ChiiStylePet({
  charKey,
  kbMode,
  baseExp,
  autoExp,
  showHud,
}: Props) {
  const theme = PET_THEMES[charKey];
  const geom = useMemo(() => buildKeyboardGeometry(theme.quad), [theme.quad]);
  const live2dRef = useRef<Live2DController | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const mapKey = kbMode === "full" ? mapFullKeyId : mapChiiMiniKey;
  const { pressed, hudText, hudVisible } = usePetHooks(live2dRef, mapKey, {
    autoExp,
    baseExp,
    expressions: theme.expressions,
  });

  useEffect(() => {
    let cancelled = false;
    if (canvasRef.current) {
      initLive2DModel(
        canvasRef.current,
        `./${theme.folder}/standard/cat_model/cat.model3.json`,
      )
        .then((ctrl) => {
          if (cancelled) {
            ctrl.destroy();
            return;
          }
          live2dRef.current = ctrl;
          if (baseExp && theme.expressions.includes(baseExp)) {
            ctrl.setExpression(baseExp);
          }
        })
        .catch((err) => console.error("Live2D load error:", err));
    }
    return () => {
      cancelled = true;
      live2dRef.current?.destroy();
      live2dRef.current = null;
    };
  }, [charKey, theme.folder]);

  useEffect(() => {
    const ctrl = live2dRef.current;
    if (ctrl && baseExp) {
      const valid = theme.expressions.includes(baseExp) ? baseExp : "expression1";
      ctrl.setExpression(valid);
    }
  }, [baseExp, charKey, theme.expressions]);

  const activeSet = new Set(pressed.map((p) => p.slot));
  const latestSlot = pressed.length ? pressed[pressed.length - 1].slot : null;
  const activeKeyObj = kbMode === "full" && latestSlot ? geom.byId[latestSlot] : null;
  const paw = activeKeyObj
    ? buildPawSvgPath(theme.shoulder, [activeKeyObj.cx, activeKeyObj.cy + 1.5])
    : null;

  return (
    <>
      <img
        draggable={false}
        src={`./${theme.folder}/standard/${kbMode === "full" ? "Mousebg_full.png" : "Mousebg.png"}`}
        alt=""
      />
      {kbMode === "full" && (
        <svg className="pet-svg" viewBox="0 0 612 354">
          <path
            d={geom.dCaseSide}
            fill={theme.kbCaseSide}
            stroke={theme.kbBorder}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d={geom.dCase}
            fill={theme.kbCase}
            stroke={theme.kbBorder}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {geom.keys.map((k) => {
            const on = activeSet.has(k.id);
            const fs = k.l.length > 2 ? 5.8 : k.l.length === 2 ? 6.8 : 8.0;
            return (
              <g key={k.id}>
                {!on && (
                  <path d={k.dLip} fill={k.m ? theme.keyModSide : theme.keySide} />
                )}
                {on && (
                  <path
                    d={k.dDown}
                    fill="none"
                    stroke={theme.glowColor}
                    strokeWidth="4"
                  />
                )}
                <path
                  d={on ? k.dDown : k.dTop}
                  fill={on ? theme.keyActive : k.m ? theme.keyMod : theme.keyBg}
                  stroke={theme.kbBorder}
                  strokeWidth="1.05"
                  strokeLinejoin="round"
                />
                {k.sp ? (
                  <SpaceDecor
                    cx={k.cx}
                    cy={k.cy + (on ? 2 : 0)}
                    type={theme.spaceIcon}
                    color={on ? theme.keyActiveText : theme.keyActive}
                  />
                ) : (
                  <text
                    x={k.cx}
                    y={k.cy + (on ? 2.0 : 0.2)}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={on ? theme.keyActiveText : theme.keyText}
                    fontSize={fs}
                    fontWeight="800"
                    fontFamily="Segoe UI, Microsoft YaHei UI, sans-serif"
                  >
                    {k.l}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      )}
      <canvas ref={canvasRef} />
      {kbMode === "mini" &&
        CHII_MINI_SLOTS.map((slot) => (
          <img
            key={`kb_${slot}`}
            draggable={false}
            style={{ display: activeSet.has(slot) ? "block" : "none" }}
            src={`./${theme.folder}/standard/keyboard/${slot}`}
            alt=""
          />
        ))}
      {kbMode === "mini" &&
        CHII_MINI_SLOTS.map((slot) => (
          <img
            key={`hd_${slot}`}
            draggable={false}
            style={{ display: latestSlot === slot ? "block" : "none" }}
            src={`./${theme.folder}/standard/hand/${slot}`}
            alt=""
          />
        ))}
      {kbMode === "full" && paw && activeKeyObj && (
        <svg className="pet-svg" viewBox="0 0 612 354">
          <ellipse
            cx={activeKeyObj.cx}
            cy={activeKeyObj.cy + 5.5}
            rx="11"
            ry="4.5"
            fill="rgba(60,30,20,0.16)"
          />
          <path d={paw.closedFill} fill={theme.pawFill} />
          <path
            d={paw.openStroke}
            fill="none"
            stroke={theme.pawStroke}
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {showHud && (
        <div
          className="key-hud"
          style={{
            opacity: hudVisible ? 1 : 0,
            transform: hudVisible
              ? "translateY(0) scale(1)"
              : "translateY(-4px) scale(0.95)",
            background: theme.hudBg,
            border: `1.8px solid ${theme.hudBorder}`,
            color: theme.hudText,
          }}
        >
          {hudText}
        </div>
      )}
    </>
  );
}
