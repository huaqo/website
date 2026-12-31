import {LeafletMap, TileLayer, GeoJSON} from 'leaflet';

const map = new LeafletMap('map')

new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const data = await fetch('./data/journeys.geojson').then(res => res.json());

const primary = getComputedStyle(document.documentElement).getPropertyValue('--heading').trim();

const trips = new GeoJSON(data, {
  style: { color: primary, weight: 4},
  onEachFeature: (feature, layer) => {
    const { trip, name, date } = feature.properties;
    layer.bindPopup(`${trip}<br>${name}<br>${date}`);
  }
}).addTo(map);

map.fitBounds(trips.getBounds());
