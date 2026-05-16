mapboxgl.accessToken = mapToken;

if (mapToken && mapToken !== '<%-process.env.MAPBOX_TOKEN%>') {
    const map = new mapboxgl.Map({
        container: 'map',
        style: 'mapbox://styles/mapbox/streets-v12',
        center: listing.geometry.coordinates,
        zoom: 9
    });

    new mapboxgl.Marker({ color: 'red' })
        .setLngLat(listing.geometry.coordinates)
        .setPopup(new mapboxgl.Popup({ offset: 25 })
            .setHTML(`<h4>${listing.title}</h4><p>Exact location provided after booking</p>`))
        .addTo(map);
} else {
    document.getElementById('map').innerHTML = "<div class='alert alert-warning'>Mapbox token is not configured. Map display is disabled.</div>";
}
