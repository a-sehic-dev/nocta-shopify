/* NOCTA Audio — subtle interactions */
(function () {
  const header = document.querySelector(".header-wrapper");
  if (header) {
    window.addEventListener(
      "scroll",
      () => header.classList.toggle("nocta-scrolled", window.scrollY > 24),
      { passive: true }
    );
  }

  document.querySelectorAll(".banner__heading").forEach((el) => {
    el.innerHTML = el.innerHTML.replace(
      "Moves You",
      'Moves <span class="nocta-gold-word">You</span>'
    );
  });
})();
