(() => {
  const artwork = document.querySelector(".artwork");
  const art = document.querySelector(".artwork-art");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  if (!artwork || !art) return;

  let wakeTimer = 0;

  function wake() {
    artwork.classList.add("is-awake");
    window.clearTimeout(wakeTimer);
    wakeTimer = window.setTimeout(() => {
      artwork.classList.remove("is-awake");
    }, 1150);
  }

  function resetTilt() {
    art.style.setProperty("--tilt-x", "0deg");
    art.style.setProperty("--tilt-y", "0deg");
  }

  function pointIsInsideArtwork(x, y) {
    const bounds = artwork.getBoundingClientRect();
    return x >= bounds.left && x <= bounds.right && y >= bounds.top && y <= bounds.bottom;
  }

  if (finePointer.matches && !reducedMotion.matches) {
    window.addEventListener("pointermove", (event) => {
      if (!pointIsInsideArtwork(event.clientX, event.clientY)) {
        resetTilt();
        return;
      }

      const bounds = artwork.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;

      art.style.setProperty("--tilt-x", ((x - 0.5) * 4.2).toFixed(2) + "deg");
      art.style.setProperty("--tilt-y", ((0.5 - y) * 4.2).toFixed(2) + "deg");
    });

    window.addEventListener("blur", resetTilt);
  }

  window.addEventListener("pointerdown", (event) => {
    if (pointIsInsideArtwork(event.clientX, event.clientY)) wake();
  });
})();