document.addEventListener("DOMContentLoaded", () => {
  const target = document.getElementById("site-footer");
  if (!target) return;

  const year = new Date().getFullYear();

  target.innerHTML = `
    <footer>
      <div class="footer-inner">
        <span>Handmade Dudes · Meersburg am Bodensee</span>
        <nav class="footer-links" aria-label="Footer-Navigation">
          <a href="index.html">Start</a>
          <a href="ueber-mich.html">Über mich</a>
          <a href="galerie.html">Galerie</a>
          <a href="https://www.handmade-dudes.de" target="_blank" rel="noopener noreferrer">Shop</a>
        </nav>
        <span class="footer-copy">© ${year}</span>
      </div>
    </footer>
  `;
});

