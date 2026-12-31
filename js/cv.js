import cv from "../data/cv.json" with { type: "json" };

for (const entry of cv.filter(entry => entry.relevant)) {
  const years = document.createElement("span");
  years.textContent = `${entry.from.slice(0, 4)} – ${entry.to?.slice(0, 4) ?? "heute"}`;
  years.classList.add("book-meta");

  const place = document.createElement("span");
  place.textContent = `${entry.institution}, ${entry.place}`;
  place.classList.add("book-meta");

  const details = document.createElement("div");
  details.append(entry.area_german ?? entry.area, document.createElement("br"), place);

  const item = document.createElement("li");
  item.append(years, details);

  document.getElementById(entry.type === "Student" ? "education" : "work").append(item);
}
