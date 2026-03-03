# MapLibre Demo

An interactive web application demonstrating MapLibre GL JS capabilities with modern UI design.

## Features

- **Interactive Map**: Fully functional map with zoom, pan, and rotation controls
- **Multiple Map Styles**: Switch between Streets, Satellite, Hybrid, and Topographic views
- **Dynamic Markers**: Add colorful markers with popup information
- **Click Interactions**: Click anywhere on the map to see coordinates
- **Smooth Animations**: Fly-to animations for location transitions
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Information**: Live updates for zoom level, coordinates, and marker count

## Quick Start

1. Open `index.html` in your web browser
2. The map will load automatically with 3 sample markers
3. Use the controls to interact with the map

## Map Controls

### Style Selector
- **Streets**: Standard street map view
- **Satellite**: Satellite imagery
- **Hybrid**: Satellite with street overlays
- **Topographic**: Terrain and elevation data

### Action Buttons
- **Add Random Marker**: Places a marker at a random major city
- **Clear Markers**: Removes all markers from the map
- **Fly to Random Location**: Animated flight to a random city

### Map Interactions
- **Click**: Add temporary marker and view coordinates
- **Drag**: Pan the map
- **Scroll**: Zoom in/out
- **Navigation Controls**: Built-in zoom and compass controls

## Technical Details

### Dependencies
- MapLibre GL JS 3.6.2
- MapTiler API for map styles
- Inter font family from Google Fonts

### File Structure
```
├── index.html      # Main HTML structure
├── styles.css      # Modern UI styling
├── script.js       # Map initialization and interactions
└── README.md       # This documentation
```

### Key Features Implementation

#### Map Initialization
```javascript
map = new maplibregl.Map({
    container: 'map',
    style: 'https://api.maptiler.com/maps/streets-v2/style.json',
    center: [0, 20],
    zoom: 2
});
```

#### Marker Management
- Dynamic marker creation with random colors
- Popup information with timestamp
- Bulk clear functionality
- Auto-cleanup for temporary markers

#### Event Handling
- Click events for coordinate display
- Zoom events for level tracking
- Move events for center coordinate updates

## API Key Configuration

The demo uses MapTiler's public API for map styles. For production use:

1. Sign up at [MapTiler](https://www.maptiler.com/)
2. Get your API key
3. Replace `get_your_own_OpIi9ZULNHzrESv6T2vL` in the style URLs

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Development

To modify or extend the demo:

1. **Add New Locations**: Update the `sampleLocations` array in `script.js`
2. **Customize Styles**: Modify `styles.css` for different UI themes
3. **Add Features**: Extend the JavaScript with new MapLibre GL JS functionality

## License

This demo is provided as an educational example. MapLibre GL JS is licensed under BSD-3-Clause.
