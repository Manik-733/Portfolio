import { display } from "./tokens.js";

// Section titles: Roboto Flex, thin and upright.
export function TitleText({ children }) {
  return (
    <span style={{ fontFamily: display, fontStyle: "normal", fontVariationSettings: "'wght' 100, 'slnt' 0" }}>
      {children}
    </span>
  );
}

// Subtitles: Roboto Flex, heavy and slanted.
export function SubText({ children }) {
  return (
    <span style={{ fontFamily: display, fontStyle: "normal", fontVariationSettings: "'wght' 900, 'slnt' -10" }}>
      {children}
    </span>
  );
}
