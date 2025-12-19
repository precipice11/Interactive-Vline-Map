const map = L.map('map');

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);



function getCircleColour(minutes) {
  if (minutes <= 30) {
    return '#4C9A6A'; // muted green
  } else if (minutes <= 60) {
    return '#D6B656'; // muted yellow
  } else if (minutes <= 90) {
    return '#C97A3D'; // muted orange
  } else {
    return '#A84A4A'; // muted red
  }
}


fetch("lines.json")
  .then(res => res.json())
  .then(data => {
    const allLatLngs = [];
    const legend = document.getElementById("legend");

    data.vline_lines.forEach((line, index) => {
      const latlngs = [];

        // Stops
      line.stops.forEach(stop => {
        const latlng = [stop.lat, stop.lon];
        latlngs.push(latlng);
        allLatLngs.push(latlng);

        // Small filled marker
        L.circleMarker(latlng, {
          radius: 7,
          weight: 1,
          color: '#fff',
          fillColor: getCircleColour(stop.minutes),
          fillOpacity: 2,
        })
        .bindPopup(`<b>${stop.name}</b>/${line.name}
            <br>
            <hr>
        Estimated time from CBD: <b>${stop.minutes}</b> Minutes`)
        .addTo(map);
      });

      // Line
      L.polyline(latlngs, {
        color: '#4a6fa5',
        weight: 4,
        opacity:0.9

      }).addTo(map);
    });

    map.fitBounds(allLatLngs);
  })
  .catch(err => console.error("Error loading JSON:", err));
