import { useEffect } from "react";

const PROTECT_CLASS = "c4-img-protect";
const HIDDEN_CLASS = "c4-img-hidden";

/*
 * Makes product images harder to save or screenshot on the page that calls it.
 *
 * - blocks right-click, drag and long-press "Save image" on images
 * - blocks Ctrl/Cmd+S (save page) and Ctrl/Cmd+P (print)
 * - blurs images on PrintScreen / snipping shortcuts and clears the clipboard
 * - blurs images while the tab or window is not focused (snipping tools
 *   and screen recorders usually take focus first)
 * - hides images when printing (see image-protection.css)
 *
 * A browser cannot fully stop screenshots (phone screenshots, a second
 * camera, etc.), so this is a deterrent, not a guarantee.
 */
const useImageProtection = () => {
  useEffect(() => {
    const body = document.body;
    body.classList.add(PROTECT_CLASS);

    let revealTimer;
    const hide = () => {
      clearTimeout(revealTimer);
      body.classList.add(HIDDEN_CLASS);
    };
    const show = () => {
      clearTimeout(revealTimer);
      body.classList.remove(HIDDEN_CLASS);
    };
    const hideBriefly = (ms = 1500) => {
      hide();
      revealTimer = setTimeout(show, ms);
    };

    const clearClipboard = () => {
      try {
        navigator.clipboard?.writeText("").catch(() => {});
      } catch (e) {
        // clipboard not available
      }
    };

    const isImage = (target) =>
      target instanceof Element && !!target.closest("img, picture, svg image");

    const onContextMenu = (e) => {
      if (isImage(e.target)) e.preventDefault();
    };

    const onDragStart = (e) => {
      if (isImage(e.target)) e.preventDefault();
    };

    const onKeyDown = (e) => {
      const key = (e.key || "").toLowerCase();
      const mod = e.ctrlKey || e.metaKey;

      // Save page / print
      if (mod && (key === "s" || key === "p")) {
        e.preventDefault();
        return;
      }

      // Windows Snipping Tool (Win+Shift+S) and macOS Cmd+Shift+3/4/5
      if (e.shiftKey && e.metaKey && ["s", "3", "4", "5"].includes(key)) {
        hideBriefly(3000);
        clearClipboard();
      }
    };

    const onKeyUp = (e) => {
      // PrintScreen only fires keyup in most browsers
      if (e.key === "PrintScreen") {
        hideBriefly();
        clearClipboard();
      }
    };

    const onVisibility = () => (document.hidden ? hide() : show());

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("dragstart", onDragStart);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("keyup", onKeyUp);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("blur", hide);
    window.addEventListener("focus", show);

    return () => {
      clearTimeout(revealTimer);
      body.classList.remove(PROTECT_CLASS, HIDDEN_CLASS);
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("dragstart", onDragStart);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("keyup", onKeyUp);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("blur", hide);
      window.removeEventListener("focus", show);
    };
  }, []);
};

export default useImageProtection;
