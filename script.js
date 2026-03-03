// Initialize map and global variables
let map;
let markers = [];
let markerId = 0;

// Sample locations for random markers
const sampleLocations = [
    { name: "Hong Kong", coords: [114.1694, 22.3193] },
    { name: "Singapore", coords: [103.8198, 1.3521] },
];

// Initialize the map when the page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeMap();
    setupEventListeners();
});

function initializeMap() {
    // Create a new map instance
    map = new maplibregl.Map({
        container: 'map',
        style: 'https://api.maptiler.com/maps/streets-v2/style.json?key=cFvxz9SIQmum9DHnFDbj',
        center: [0, 20], // Start with a world view
        zoom: 2,
        attributionControl: false
    });

    // Add navigation controls
    map.addControl(new maplibregl.NavigationControl({
        showCompass: true,
        showZoom: true
    }), 'top-right');

    // Add scale control
    map.addControl(new maplibregl.ScaleControl({
        maxWidth: 100,
        unit: 'metric'
    }), 'bottom-left');

    // Add attribution control
    map.addControl(new maplibregl.AttributionControl({
        compact: true
    }), 'bottom-right');

    // Map event listeners
    map.on('click', handleMapClick);
    map.on('zoom', updateZoomLevel);
    map.on('move', updateCoordinates);

    // Initial zoom level update
    updateZoomLevel();
}

function setupEventListeners() {
    // Style selector
    document.getElementById('style-select').addEventListener('change', function(e) {
        map.setStyle(e.target.value);
    });

    // Add marker button
    document.getElementById('add-marker-btn').addEventListener('click', addRandomMarker);

    // Clear markers button
    document.getElementById('clear-markers-btn').addEventListener('click', clearAllMarkers);

    // Fly to location button
    document.getElementById('fly-to-location-btn').addEventListener('click', flyToRandomLocation);
}

function handleMapClick(e) {
    const coords = e.lngLat;
    
    // Update coordinates display
    document.getElementById('coordinates').innerHTML = 
        `Clicked: ${coords.lng.toFixed(4)}, ${coords.lat.toFixed(4)}`;
    
    // Add a temporary marker at the clicked location
    const popup = new maplibregl.Popup()
        .setHTML(`
            <div class="popup-content">
                <h4>Clicked Location</h4>
                <p>Latitude: ${coords.lat.toFixed(4)}</p>
                <p>Longitude: ${coords.lng.toFixed(4)}</p>
            </div>
        `);

    const marker = new maplibregl.Marker({
        color: '#ff6b6b'
    })
        .setLngLat(coords)
        .setPopup(popup)
        .addTo(map);

    // Auto-remove the marker after 5 seconds
    setTimeout(() => {
        marker.remove();
    }, 5000);
}

function addRandomMarker() {
    const location = sampleLocations[Math.floor(Math.random() * sampleLocations.length)];
    const randomOffset = () => (Math.random() - 0.5) * 0.1; // Small random offset
    
    const coords = [
        location.coords[0] + randomOffset(),
        location.coords[1] + randomOffset()
    ];
    
    const markerId_str = `marker-${markerId++}`;
    const colors = ['#667eea', '#f093fb', '#4facfe', '#43e97b', '#fa709a', '#feca57'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    const popup = new maplibregl.Popup()
        .setHTML(`
            <div class="popup-content">
                <h4>${location.name}</h4>
                <p>Marker ID: ${markerId_str}</p>
                <p>Lat: ${coords[1].toFixed(4)}</p>
                <p>Lng: ${coords[0].toFixed(4)}</p>
                <p><small>Added: ${new Date().toLocaleTimeString()}</small></p>
            </div>
        `);

    const marker = new maplibregl.Marker({
        color: color
    })
        .setLngLat(coords)
        .setPopup(popup)
        .addTo(map);

    markers.push(marker);
    updateMarkerCount();
    
    // Fly to the new marker
    map.flyTo({
        center: coords,
        zoom: 8,
        duration: 1500
    });
}

function clearAllMarkers() {
    markers.forEach(marker => marker.remove());
    markers = [];
    markerId = 0;
    updateMarkerCount();
}

function flyToRandomLocation() {
    const location = sampleLocations[Math.floor(Math.random() * sampleLocations.length)];
    
    map.flyTo({
        center: location.coords,
        zoom: 10,
        duration: 2000,
        essential: true
    });
    
    // Show a temporary popup at the destination
    setTimeout(() => {
        const popup = new maplibregl.Popup()
            .setHTML(`
                <div class="popup-content">
                    <h4>${location.name}</h4>
                    <p>Welcome to ${location.name}!</p>
                </div>
            `)
            .setLngLat(location.coords)
            .addTo(map);
            
        // Auto-remove popup after 3 seconds
        setTimeout(() => popup.remove(), 3000);
    }, 2000);
}

function updateZoomLevel() {
    const zoom = map.getZoom();
    document.getElementById('zoom-level').textContent = `Zoom: ${zoom.toFixed(1)}`;
}

function updateCoordinates() {
    const center = map.getCenter();
    document.getElementById('coordinates').innerHTML = 
        `Center: ${center.lng.toFixed(4)}, ${center.lat.toFixed(4)}`;
}

function updateMarkerCount() {
    document.getElementById('marker-count').textContent = `Markers: ${markers.length}`;
}

// Add some initial markers for demonstration
setTimeout(() => {
    for (let i = 0; i < 3; i++) {
        addRandomMarker();
    }
}, 1000);
