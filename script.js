  ///////////////////
 //   Basic map   //
///////////////////
const map = L.map('map').setView([31.0, -99.0], 7);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
	maxZoom:19, attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);
  ////////////////
 //   Layers   //
////////////////
const listindietemple = L.layerGroup([
  L.marker([33.17858475192712, -96.74850201091186]).bindPopup('Karya Siddhi Hanuman Temple')
]);
const listmuslimneighborhood = L.layerGroup([
  L.marker([32.826115846774314, -97.01617900270617]).bindPopup('Valencia Estates, Irving')
]);
const listmuslimmosque = L.layerGroup([
  L.marker([33.01021675971166, -96.64666982205779]).bindPopup('East Plano Islamic Center (EPIC Masjid)')
]);

  ///////////////////////////
 //   Checkbox handlers   //
///////////////////////////
document.getElementById('temple').addEventListener('change', (e)=>{
  if(e.target.checked) map.addLayer(listindietemple); else map.removeLayer(listindietemple);
});
document.getElementById('neighborhood').addEventListener('change', (e)=>{
  if(e.target.checked) map.addLayer(listmuslimneighborhood); else map.removeLayer(listmuslimneighborhood);
});
document.getElementById('mosque').addEventListener('change', (e)=>{
  if(e.target.checked) map.addLayer(listmuslimmosque); else map.removeLayer(listmuslimmosque);
});
