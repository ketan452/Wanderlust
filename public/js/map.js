// MapToken and coordinates are already injected from EJS
maptilersdk.config.apiKey = mapToken;

// Initialize map
const map = new maptilersdk.Map({
  container: 'map',
  style: maptilersdk.MapStyle.STREETS,
  center: listingCoordinates, // [lng, lat]
  zoom: 12
});

// Add marker at listing location
new maptilersdk.Marker()
  .setLngLat(listingCoordinates)
  .addTo(map);
