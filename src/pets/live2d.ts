/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    PIXI: any;
    Live2DModel: any;
  }
}

export interface Live2DController {
  setParameterValueById: (id: string, value: any) => void;
  getParameterRange: (id: string) => { min: number; max: number };
  setExpression: (name: string) => void;
  destroy: () => void;
}

export async function initLive2DModel(
  canvas: HTMLCanvasElement,
  modelPath: string,
): Promise<Live2DController> {
  const app = new window.PIXI.Application({
    view: canvas,
    autoStart: true,
    resizeTo: window,
    backgroundAlpha: 0,
  });

  const model = await window.PIXI.live2d.Live2DModel.from(modelPath);
  app.stage.addChild(model);
  model.anchor.set(0.5);

  const syncLayout = () => {
    const ratio = window.innerWidth / 306;
    model.scale.set(0.5 * ratio);
    model.x = app.renderer.width / 2;
    model.y = app.renderer.height / 2;
  };
  syncLayout();

  const onResize = () => {
    app.resize();
    syncLayout();
  };
  window.addEventListener("resize", onResize);

  return {
    setParameterValueById(id: string, value: any) {
      const core = model.internalModel.coreModel;
      return core?.setParameterValueById(id, value);
    },
    getParameterRange(id: string) {
      const core = model.internalModel.coreModel;
      const idx = core?.getParameterIndex(id);
      const min = core?.getParameterMinimumValue(idx);
      const max = core?.getParameterMaximumValue(idx);
      return { min, max };
    },
    setExpression(name: string) {
      try {
        if (typeof model.expression === "function") {
          model.expression(name);
        }
      } catch {
        // ignore unsupported expression name
      }
    },
    destroy() {
      window.removeEventListener("resize", onResize);
      try {
        app.stage.removeChild(model);
      } catch {
        // ignore
      }
      try {
        model.destroy({ children: true, texture: false, baseTexture: false });
      } catch {
        // ignore
      }
      try {
        app.destroy(false, { children: true, texture: false, baseTexture: false });
      } catch {
        // ignore
      }
    },
  };
}
