(() => {
  const artwork = document.querySelector(".category-word");
  const word = artwork && artwork.querySelector(".category-word-art");

  if (!artwork || !word) return;

  const fitWord = () => {
    const bounds = word.getBBox();
    if (!bounds.width || !bounds.height) return;
    const padding = Math.max(bounds.width, bounds.height) * 0.085;
    artwork.setAttribute(
      "viewBox",
      [
        bounds.x - padding,
        bounds.y - padding,
        bounds.width + padding * 2,
        bounds.height + padding * 2
      ].join(" ")
    );
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitWord);
  } else {
    fitWord();
  }
})();