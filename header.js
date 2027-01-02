const inSubfolder = window.location.pathname.includes('/beitrag/');
const base = inSubfolder ? '../' : '';

document.getElementById('site-header').innerHTML = `
  <header>
    <div class="brand-script">Handmade Dudes</div>
    <p>Willkommen auf meinem Blog – hier teile ich Projekte, Ideen und alles rund ums Selbermachen.</p>
  </header>

  <nav aria-label="Hauptnavigation">
    <a href="${base}index.html#beitraege">Blog</a>
    <a href="${base}ueber-mich.html">Über mich</a>
    <a href="${base}galerie.html">Galerie</a>
    <a href="https://www.handmade-dudes.de" target="_blank" rel="noopener noreferrer">Shop</a>
  </nav>
`;
