import { useEffect } from "react";
import { CHRISTMAS_THEME } from "../../config/seasonal";
import Snowfall from "./Snowfall";

/*
 * Mounted once in App. Turns on the festive styles (by adding `c4-xmas`
 * to <html>) and the falling snow. Controlled by config/seasonal.js.
 */
const ChristmasTheme = () => {
  useEffect(() => {
    if (!CHRISTMAS_THEME) return undefined;
    const root = document.documentElement;
    root.classList.add("c4-xmas");
    return () => root.classList.remove("c4-xmas");
  }, []);

  if (!CHRISTMAS_THEME) return null;
  return <Snowfall />;
};

export default ChristmasTheme;
