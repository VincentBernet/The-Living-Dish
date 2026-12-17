document.addEventListener("click", (event) => {
  if (
    event.defaultPrevented ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    !(event.target instanceof Element)
  ) {
    return;
  }

  const link = event.target.closest<HTMLAnchorElement>("a[href]");
  if (
    !link?.hash ||
    link.href !== window.location.href ||
    (link.target && link.target !== "_self") ||
    link.hasAttribute("download")
  ) {
    return;
  }

  // The fragment target stays the same when a reader follows the same link again.
  const highlight = document
    .querySelector(".recipe-page :target")
    ?.getAnimations()
    .find(
      (animation) =>
        animation instanceof CSSAnimation &&
        animation.animationName === "recipe-anchor-highlight",
    );
  if (highlight) {
    highlight.currentTime = 0;
    highlight.play();
  }
});
