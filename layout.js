const header = document.createElement("header");
header.innerHTML = `
  <nav>
    <a href="cv.html">Lebenslauf</a>
    <a href="art.html">Kunst</a>
    <a href="reading.html">Bücher</a>
    <a href="journeys.html">Reisen</a>
  </nav>
`;

const footer = document.createElement("footer");
footer.innerHTML = `
  <div>
    <p>Folge mir</p>
    <a href="https://www.linkedin.com/in/joaquingottlebe">LinkedIn</a>
    <a href="https://letterboxd.com/Huaqo/">Letterboxd</a>
    <a href="https://huaqo.bandcamp.com/">Bandcamp</a>
    <a href="https://huaqo.itch.io/">itch.io</a>
    <a href="https://www.komoot.com/de-de/user/2796823427034">Komoot</a>
    <a href="mailto:mail@huaqo.de">E-Mail</a>
  </div>
  <div>
    <p>Andere</p>
    <a href="impressum.html">Impressum</a>
    <a href="datenschutz.html">Datenschutz</a>
  </div>
`;

document.body.prepend(header);
document.body.append(footer);
