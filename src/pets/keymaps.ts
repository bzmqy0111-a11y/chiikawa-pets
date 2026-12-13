export type PetCharKey = "chii" | "hachiware" | "usagi";

export interface FullKeyDef {
  id: string;
  l: string;
  w: number;
  m: 0 | 1;
  sp?: 1;
}

export interface PetTheme {
  folder: string;
  expressions: string[];
  kbCase: string;
  kbCaseSide: string;
  kbBorder: string;
  keyBg: string;
  keySide: string;
  keyMod: string;
  keyModSide: string;
  keyActive: string;
  keyActiveSide: string;
  keyText: string;
  keyActiveText: string;
  glowColor: string;
  pawFill: string;
  pawStroke: string;
  hudBg: string;
  hudBorder: string;
  hudText: string;
  spaceIcon: "heart" | "star" | "sparkle";
  shoulder: [number, number, number];
  quad: [[number, number], [number, number], [number, number], [number, number]];
}

export const CHII_MINI_SLOTS = [
  "0.png",
  "1.png",
  "2.png",
  "3.png",
  "4.png",
  "5.png",
  "6.png",
  "7.png",
] as const;

const CHII_MINI_MAP: Record<number, string> = {
  32: "0.png", 13: "0.png", 8: "0.png", 46: "0.png", 45: "0.png",
  33: "0.png", 34: "0.png", 35: "0.png", 36: "0.png", 96: "0.png", 110: "0.png",
  160: "1.png", 161: "1.png", 16: "1.png", 162: "1.png", 163: "1.png", 17: "1.png",
  164: "1.png", 165: "1.png", 18: "1.png", 9: "1.png", 20: "1.png", 27: "1.png",
  91: "1.png", 92: "1.png", 93: "1.png",
  81: "7.png", 49: "7.png", 50: "7.png", 192: "7.png", 112: "7.png", 113: "7.png",
  114: "7.png", 115: "7.png", 84: "7.png", 85: "7.png", 80: "7.png", 219: "7.png",
  103: "7.png", 37: "7.png",
  87: "6.png", 51: "6.png", 52: "6.png", 53: "6.png", 54: "6.png", 116: "6.png",
  117: "6.png", 118: "6.png", 119: "6.png", 89: "6.png", 73: "6.png", 221: "6.png",
  104: "6.png", 38: "6.png",
  69: "5.png", 82: "5.png", 55: "5.png", 56: "5.png", 57: "5.png", 48: "5.png",
  189: "5.png", 187: "5.png", 120: "5.png", 121: "5.png", 122: "5.png", 123: "5.png",
  79: "5.png", 220: "5.png", 105: "5.png", 111: "5.png", 106: "5.png",
  65: "2.png", 90: "2.png", 70: "2.png", 72: "2.png", 75: "2.png", 186: "2.png",
  100: "2.png", 97: "2.png", 109: "2.png",
  83: "3.png", 88: "3.png", 71: "3.png", 74: "3.png", 76: "3.png", 222: "3.png",
  188: "3.png", 101: "3.png", 98: "3.png", 40: "3.png",
  68: "4.png", 67: "4.png", 86: "4.png", 66: "4.png", 78: "4.png", 77: "4.png",
  190: "4.png", 191: "4.png", 102: "4.png", 99: "4.png", 107: "4.png", 39: "4.png",
};

export function mapChiiMiniKey(vk: number): string {
  return CHII_MINI_MAP[vk] || CHII_MINI_SLOTS[2 + (Math.abs(Number(vk) || 0) % 6)];
}

// 61-key 60% perspective layout (row 0 = closest to character tummy, row 4 = closest to viewer)
export const FULL_ROWS: FullKeyDef[][] = [
  [
    { id: "RCtrl", l: "Ctrl", w: 1.5, m: 1 },
    { id: "Fn", l: "Fn", w: 1.25, m: 1 },
    { id: "RAlt", l: "Alt", w: 1.25, m: 1 },
    { id: "Space", l: "", w: 6.25, m: 1, sp: 1 },
    { id: "LAlt", l: "Alt", w: 1.25, m: 1 },
    { id: "Win", l: "Win", w: 1.25, m: 1 },
    { id: "LCtrl", l: "Ctrl", w: 2.25, m: 1 },
  ],
  [
    { id: "RShift", l: "Shift", w: 2.5, m: 1 },
    { id: "Slash", l: "/", w: 1, m: 0 },
    { id: "Dot", l: ".", w: 1, m: 0 },
    { id: "Comma", l: ",", w: 1, m: 0 },
    { id: "M", l: "M", w: 1, m: 0 },
    { id: "N", l: "N", w: 1, m: 0 },
    { id: "B", l: "B", w: 1, m: 0 },
    { id: "V", l: "V", w: 1, m: 0 },
    { id: "C", l: "C", w: 1, m: 0 },
    { id: "X", l: "X", w: 1, m: 0 },
    { id: "Z", l: "Z", w: 1, m: 0 },
    { id: "LShift", l: "Shift", w: 2.5, m: 1 },
  ],
  [
    { id: "Enter", l: "Enter", w: 2.25, m: 1 },
    { id: "Quote", l: "'", w: 1, m: 0 },
    { id: "Semi", l: ";", w: 1, m: 0 },
    { id: "L", l: "L", w: 1, m: 0 },
    { id: "K", l: "K", w: 1, m: 0 },
    { id: "J", l: "J", w: 1, m: 0 },
    { id: "H", l: "H", w: 1, m: 0 },
    { id: "G", l: "G", w: 1, m: 0 },
    { id: "F", l: "F", w: 1, m: 0 },
    { id: "D", l: "D", w: 1, m: 0 },
    { id: "S", l: "S", w: 1, m: 0 },
    { id: "A", l: "A", w: 1, m: 0 },
    { id: "Cap", l: "Cap", w: 1.75, m: 1 },
  ],
  [
    { id: "BSlash", l: "\\", w: 1.5, m: 1 },
    { id: "RBrk", l: "]", w: 1, m: 0 },
    { id: "LBrk", l: "[", w: 1, m: 0 },
    { id: "P", l: "P", w: 1, m: 0 },
    { id: "O", l: "O", w: 1, m: 0 },
    { id: "I", l: "I", w: 1, m: 0 },
    { id: "U", l: "U", w: 1, m: 0 },
    { id: "Y", l: "Y", w: 1, m: 0 },
    { id: "T", l: "T", w: 1, m: 0 },
    { id: "R", l: "R", w: 1, m: 0 },
    { id: "E", l: "E", w: 1, m: 0 },
    { id: "W", l: "W", w: 1, m: 0 },
    { id: "Q", l: "Q", w: 1, m: 0 },
    { id: "Tab", l: "Tab", w: 1.5, m: 1 },
  ],
  [
    { id: "Back", l: "Back", w: 2.0, m: 1 },
    { id: "Eq", l: "=", w: 1, m: 0 },
    { id: "Minus", l: "-", w: 1, m: 0 },
    { id: "0", l: "0", w: 1, m: 0 },
    { id: "9", l: "9", w: 1, m: 0 },
    { id: "8", l: "8", w: 1, m: 0 },
    { id: "7", l: "7", w: 1, m: 0 },
    { id: "6", l: "6", w: 1, m: 0 },
    { id: "5", l: "5", w: 1, m: 0 },
    { id: "4", l: "4", w: 1, m: 0 },
    { id: "3", l: "3", w: 1, m: 0 },
    { id: "2", l: "2", w: 1, m: 0 },
    { id: "1", l: "1", w: 1, m: 0 },
    { id: "Esc", l: "Esc", w: 1.0, m: 1 },
  ],
];

const VK_TO_FULL_ID: Record<number, string> = {
  8: "Back", 9: "Tab", 13: "Enter",
  16: "LShift", 160: "LShift", 161: "RShift",
  17: "LCtrl", 162: "LCtrl", 163: "RCtrl",
  18: "LAlt", 164: "LAlt", 165: "RAlt",
  20: "Cap", 27: "Esc", 32: "Space",
  46: "Back", 45: "Back", 36: "Esc", 35: "Enter", 33: "BSlash", 34: "RShift",
  37: "RAlt", 38: "Slash", 39: "RCtrl", 40: "Fn",
  91: "Win", 92: "Win", 93: "Fn",
  192: "Esc", 189: "Minus", 187: "Eq", 219: "LBrk", 221: "RBrk", 220: "BSlash",
  186: "Semi", 222: "Quote", 188: "Comma", 190: "Dot", 191: "Slash",
  48: "0", 49: "1", 50: "2", 51: "3", 52: "4", 53: "5", 54: "6", 55: "7", 56: "8", 57: "9",
  65: "A", 66: "B", 67: "C", 68: "D", 69: "E", 70: "F", 71: "G", 72: "H", 73: "I", 74: "J",
  75: "K", 76: "L", 77: "M", 78: "N", 79: "O", 80: "P", 81: "Q", 82: "R", 83: "S", 84: "T",
  85: "U", 86: "V", 87: "W", 88: "X", 89: "Y", 90: "Z",
  96: "0", 97: "1", 98: "2", 99: "3", 100: "4", 101: "5", 102: "6", 103: "7", 104: "8", 105: "9",
  106: "8", 107: "Eq", 109: "Minus", 110: "Dot", 111: "Slash",
  112: "1", 113: "2", 114: "3", 115: "4", 116: "5", 117: "6", 118: "7", 119: "8", 120: "9", 121: "0",
  122: "Minus", 123: "Eq",
};

export function mapFullKeyId(vk: number): string {
  return VK_TO_FULL_ID[vk] || "Fn";
}

const VK_DISPLAY_NAME: Record<number, string> = {
  8: "Backspace", 9: "Tab", 13: "Enter", 16: "Shift", 17: "Ctrl", 18: "Alt",
  20: "CapsLock", 27: "Esc", 32: "Space", 33: "PgUp", 34: "PgDn", 35: "End", 36: "Home",
  37: "Left", 38: "Up", 39: "Right", 40: "Down", 44: "PrtSc", 45: "Ins", 46: "Del",
  91: "Win", 92: "Win", 93: "Menu",
  96: "Num0", 97: "Num1", 98: "Num2", 99: "Num3", 100: "Num4",
  101: "Num5", 102: "Num6", 103: "Num7", 104: "Num8", 105: "Num9",
  106: "Num*", 107: "Num+", 109: "Num-", 110: "Num.", 111: "Num/",
  112: "F1", 113: "F2", 114: "F3", 115: "F4", 116: "F5", 117: "F6",
  118: "F7", 119: "F8", 120: "F9", 121: "F10", 122: "F11", 123: "F12",
  144: "NumLock", 160: "Shift", 161: "RShift", 162: "Ctrl", 163: "RCtrl", 164: "Alt", 165: "RAlt",
  186: ";", 187: "=", 188: ",", 189: "-", 190: ".", 191: "/", 192: "`",
  219: "[", 220: "\\", 221: "]", 222: "'",
};

export function vkLabel(vk: number): string {
  if (VK_DISPLAY_NAME[vk]) return VK_DISPLAY_NAME[vk];
  if (vk >= 48 && vk <= 57) return String.fromCharCode(vk);
  if (vk >= 65 && vk <= 90) return String.fromCharCode(vk);
  return `Key${vk}`;
}

export const PET_THEMES: Record<PetCharKey, PetTheme> = {
  chii: {
    folder: "ChiiModels",
    expressions: ["expression1", "expression2", "expression3", "expression4"],
    kbCase: "#FF94A8",
    kbCaseSide: "#E27189",
    kbBorder: "#583123",
    keyBg: "#FFFDF9",
    keySide: "#F1DCE0",
    keyMod: "#FFE0E8",
    keyModSide: "#EDBAC8",
    keyActive: "#FF5E8A",
    keyActiveSide: "#CE3B65",
    keyText: "#6A3E32",
    keyActiveText: "#FFFFFF",
    glowColor: "rgba(255,94,138,0.45)",
    pawFill: "#FCFAFA",
    pawStroke: "#341A0E",
    hudBg: "rgba(255,244,247,0.94)",
    hudBorder: "#FF8FAA",
    hudText: "#8A324C",
    spaceIcon: "heart",
    shoulder: [408, 221, 16],
    quad: [[250, 231], [548, 263], [502, 336], [208, 298]],
  },
  hachiware: {
    folder: "HachiwareModels",
    expressions: ["expression1", "expression2", "expression3", "expression4"],
    kbCase: "#7DC9F7",
    kbCaseSide: "#56A9DE",
    kbBorder: "#382B36",
    keyBg: "#FCFEFF",
    keySide: "#D3E8F6",
    keyMod: "#D4F0FF",
    keyModSide: "#AAD6F2",
    keyActive: "#3698FF",
    keyActiveSide: "#1D70CC",
    keyText: "#354B63",
    keyActiveText: "#FFFFFF",
    glowColor: "rgba(54,152,255,0.45)",
    pawFill: "#FAFBF8",
    pawStroke: "#382628",
    hudBg: "rgba(240,249,255,0.94)",
    hudBorder: "#6EC1F8",
    hudText: "#24547A",
    spaceIcon: "star",
    shoulder: [419, 216, 15],
    quad: [[250, 231], [548, 263], [502, 336], [208, 298]],
  },
  usagi: {
    folder: "UsagiModels",
    expressions: ["expression1", "expression2"],
    kbCase: "#F5CE62",
    kbCaseSide: "#D8AC3E",
    kbBorder: "#4E3022",
    keyBg: "#FFFDF2",
    keySide: "#EFE0B6",
    keyMod: "#FFF0B5",
    keyModSide: "#E7CE82",
    keyActive: "#FF9C24",
    keyActiveSide: "#D4750A",
    keyText: "#6B4524",
    keyActiveText: "#FFFFFF",
    glowColor: "rgba(255,156,36,0.45)",
    pawFill: "#FFF1CC",
    pawStroke: "#3E2420",
    hudBg: "rgba(255,250,232,0.94)",
    hudBorder: "#F0B93E",
    hudText: "#7A4A12",
    spaceIcon: "sparkle",
    shoulder: [408, 237, 16],
    quad: [[252, 243], [526, 271], [484, 335], [216, 303]],
  },
};

const BONGO_KEY_MAP: Record<number, string> = {
  8: "Backspace.png", 9: "Tab.png", 13: "Return.png",
  16: "ShiftLeft.png", 160: "ShiftLeft.png", 161: "ShiftRight.png",
  17: "ControlLeft.png", 162: "ControlLeft.png", 163: "ControlRight.png",
  18: "Alt.png", 164: "Alt.png", 165: "AltGr.png",
  20: "CapsLock.png", 27: "Escape.png", 32: "Space.png", 46: "Delete.png",
  45: "Delete.png", 36: "BackQuote.png", 35: "Return.png", 33: "Backspace.png", 34: "Delete.png",
  37: "AltGr.png", 38: "Slash.png", 39: "ControlRight.png", 40: "AltGr.png",
  91: "Meta.png", 92: "Meta.png", 93: "Meta.png",
  192: "BackQuote.png", 191: "Slash.png", 189: "Num0.png", 187: "Backspace.png",
  219: "KeyP.png", 221: "Delete.png", 220: "Backspace.png", 186: "KeyL.png",
  222: "Return.png", 188: "KeyM.png", 190: "Slash.png",
  48: "Num0.png", 49: "Num1.png", 50: "Num2.png", 51: "Num3.png", 52: "Num4.png",
  53: "Num5.png", 54: "Num6.png", 55: "Num7.png", 56: "Num8.png", 57: "Num9.png",
  65: "KeyA.png", 66: "KeyB.png", 67: "KeyC.png", 68: "KeyD.png", 69: "KeyE.png",
  70: "KeyF.png", 71: "KeyG.png", 72: "KeyH.png", 73: "KeyI.png", 74: "KeyJ.png",
  75: "KeyK.png", 76: "KeyL.png", 77: "KeyM.png", 78: "KeyN.png", 79: "KeyO.png",
  80: "KeyP.png", 81: "KeyQ.png", 82: "KeyR.png", 83: "KeyS.png", 84: "KeyT.png",
  85: "KeyU.png", 86: "KeyV.png", 87: "KeyW.png", 88: "KeyX.png", 89: "KeyY.png", 90: "KeyZ.png",
  96: "Num0.png", 97: "Num1.png", 98: "Num2.png", 99: "Num3.png", 100: "Num4.png",
  101: "Num5.png", 102: "Num6.png", 103: "Num7.png", 104: "Num8.png", 105: "Num9.png",
  106: "Num8.png", 107: "Return.png", 109: "Num0.png", 110: "Slash.png", 111: "Slash.png",
  112: "Num1.png", 113: "Num2.png", 114: "Num3.png", 115: "Num4.png", 116: "Num5.png",
  117: "Num6.png", 118: "Num7.png", 119: "Num8.png", 120: "Num9.png", 121: "Num0.png",
  122: "Fn.png", 123: "Fn.png",
};

export const BONGO_FILES: string[] = Array.from(
  new Set([...Object.values(BONGO_KEY_MAP), "Fn.png"]),
);

export function mapBongoKey(vk: number): string {
  return BONGO_KEY_MAP[vk] || "Fn.png";
}
