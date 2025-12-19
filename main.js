const map = L.map('map');

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

const lineColors = [
  'red',
  'blue',
  'green',
  'purple',
  'orange',
  'darkorange',
  'cyan',
  'magenta',
  'lime',
  'brown',
  'navy'
];

fetch("lines.json")
  .then(res => res.json())
  .then(data => {
    const allLatLngs = [];
    const legend = document.getElementById("legend");

    data.vline_lines.forEach((line, index) => {
      const color = lineColors[index];
      const latlngs = [];

      // Legend entry
      const legendItem = document.createElement("div");
      legendItem.className = "legend-item";
      legendItem.innerHTML = `
        <div class="legend-color" style="background:${color}"></div>
        ${line.name}
      `;
      legend.appendChild(legendItem);

      line.stops.forEach(stop => {
        const latlng = [stop.lat, stop.lon];
        latlngs.push(latlng);
        allLatLngs.push(latlng);

        // Small filled marker
        L.circleMarker(latlng, {
          radius: 5,
          color: color,
          fillColor: color,
          fillOpacity: 1
        })
        .bindPopup(`<b>${stop.name}</b>/${line.name}
            <br>
            <hr>
        Estimated time from CBD: <b>${stop.minutes}</b> Minutes`)
        .addTo(map);
      });

      // Line
      L.polyline(latlngs, {
        color: color,
        weight: 4
      }).addTo(map);
    });

    map.fitBounds(allLatLngs);
  })
  .catch(err => console.error("Error loading JSON:", err));
