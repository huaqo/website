import music from "../data/music.json" with {type: "json"};

for (const { type, id } of music) {
  const player = document.createElement("iframe");
  player.src = `https://bandcamp.com/EmbeddedPlayer/${type}=${id}/size=large/bgcol=ffffff/linkcol=000000/tracklist=false/artwork=small/`;
  player.title = "Bandcamp player";
  player.loading = "lazy";
  player.style = "border: 0; width: 100%; max-width: 600px; height: 120px; display: block; margin-bottom:  16px";
  document.getElementById("music").append(player);
}
