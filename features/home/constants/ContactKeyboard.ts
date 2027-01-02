import type { KeyboardKey } from "../types/Home";

/** The letter rows of the contact section's keyboard, left to right. The five
 *  coloured keys spell DEEP CODE. `desktop` keys are left out on a phone, and
 *  `grow` is a wide key's share of its row. */
export const keyboardRows: KeyboardKey[][] = [
  [
    { latin: "Tab", grow: 1.5 },
    { latin: "Q", arabic: "ض" },
    { latin: "W", arabic: "ص" },
    { latin: "E", arabic: "ث", color: "#ffd24a" },
    { latin: "R", arabic: "ق" },
    { latin: "T", arabic: "ف" },
    { latin: "Y", arabic: "غ" },
    { latin: "U", arabic: "ع" },
    { latin: "I", arabic: "ه" },
    { latin: "O", arabic: "خ", color: "#18b39a" },
    { latin: "P", arabic: "ح", color: "#e8415d" },
    { latin: "[", arabic: "ج", desktop: true },
    { latin: "]", arabic: "د", desktop: true },
    { latin: "⌫", grow: 1.5 },
  ],
  [
    { latin: "Caps", grow: 1.8 },
    { latin: "A", arabic: "ش" },
    { latin: "S", arabic: "س" },
    { latin: "D", arabic: "ي", color: "#b45cf0" },
    { latin: "F", arabic: "ب" },
    { latin: "G", arabic: "ل" },
    { latin: "H", arabic: "ا" },
    { latin: "J", arabic: "ت" },
    { latin: "K", arabic: "ن" },
    { latin: "L", arabic: "م" },
    { latin: ";", arabic: "ك", desktop: true },
    { latin: "'", arabic: "ط", desktop: true },
  ],
  [
    { latin: "Shift", grow: 2.3 },
    { latin: "Z", arabic: "ئ" },
    { latin: "X", arabic: "ء" },
    { latin: "C", arabic: "ؤ", color: "#2c9bf0" },
    { latin: "V", arabic: "ر" },
    { latin: "B", arabic: "لا" },
    { latin: "N", arabic: "ى" },
    { latin: "M", arabic: "ة" },
    { latin: ",", arabic: "و", desktop: true },
    { latin: ".", arabic: "ز", desktop: true },
    { latin: "/", arabic: "ظ", desktop: true },
    { latin: "Shift", grow: 2.3 },
  ],
];
