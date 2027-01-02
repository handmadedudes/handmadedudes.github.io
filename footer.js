document.addEventListener("DOMContentLoaded", () => {
  const target = document.getElementById("site-footer");
  if (!target) return;

  const year = new Date().getFullYear();

  target.innerHTML = `
    <footer>
      <div class="footer-inner">
        <span>Handmade Dudes · Meersburg am Bodensee</span>
        <span class="footer-copy">© ${year}</span>
      </div>
    </footer>
  `;
});
