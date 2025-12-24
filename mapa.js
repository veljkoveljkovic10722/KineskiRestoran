  //MAPA 
  let map = L.map('map').setView([44.80578,20.47581], 16);

  let osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  });
  osm.addTo(map);

  L.marker([44.80578,20.47581]).addTo(map)
  .bindPopup('THE NORTHERN')
  .openPopup();