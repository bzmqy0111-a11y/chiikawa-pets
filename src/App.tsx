import { useEffect, useState } from "react";
import ChiiStylePet from "./pets/ChiiStylePet";
import BongoCatPet from "./pets/BongoCatPet";
import type { PetCharKey } from "./pets/keymaps";

type Pets = PetCharKey | "BongoCat";
type KbMode = "full" | "mini";

const App = () => {
  const [pet, setPet] = useState<Pets>("chii");
  const [kbMode, setKbMode] = useState<KbMode>("full");
  const [baseExp, setBaseExp] = useState<string>("expression1");
  const [autoExp, setAutoExp] = useState<boolean>(true);
  const [showHud, setShowHud] = useState<boolean>(true);

  useEffect(() => {
    const onChar = (_e: Electron.IpcRendererEvent, v: Pets) => setPet(v);
    const onKb = (_e: Electron.IpcRendererEvent, v: KbMode) => setKbMode(v);
    const onExp = (_e: Electron.IpcRendererEvent, v: string) => setBaseExp(v);
    const onAuto = (_e: Electron.IpcRendererEvent, v: boolean) => setAutoExp(Boolean(v));
    const onHud = (_e: Electron.IpcRendererEvent, v: boolean) => setShowHud(Boolean(v));

    window.ipcRenderer.on("change-charator", onChar);
    window.ipcRenderer.on("change-kb-mode", onKb);
    window.ipcRenderer.on("change-expression", onExp);
    window.ipcRenderer.on("change-auto-exp", onAuto);
    window.ipcRenderer.on("change-hud", onHud);

    return () => {
      window.ipcRenderer.off("change-charator", onChar);
      window.ipcRenderer.off("change-kb-mode", onKb);
      window.ipcRenderer.off("change-expression", onExp);
      window.ipcRenderer.off("change-auto-exp", onAuto);
      window.ipcRenderer.off("change-hud", onHud);
    };
  }, []);

  if (pet === "chii" || pet === "hachiware" || pet === "usagi") {
    return (
      <ChiiStylePet
        key={pet}
        charKey={pet}
        kbMode={kbMode}
        baseExp={baseExp}
        autoExp={autoExp}
        showHud={showHud}
      />
    );
  }

  return <BongoCatPet key="BongoCat" showHud={showHud} />;
};

export default App;
