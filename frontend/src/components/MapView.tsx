import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Box,
  Paper,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  Slider,
} from '@mui/material';

// Fix for default marker icons in Leaflet with webpack/vite
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const INITIAL_VIEW_STATE = {
  center: [20.5937, 78.9629] as [number, number], // India centered
  zoom: 5,
};

function MapView() {
  const [mapStyle, setMapStyle] = useState<'2d' | '3d'>('2d');
  const [layers, setLayers] = useState<string[]>(['osm']);
  const [opacity, setOpacity] = useState(0.8);

  const handleLayerToggle = (
    _event: React.MouseEvent<HTMLElement>,
    newLayers: string[]
  ) => {
    setLayers(newLayers);
  };

  // Sample markers for demonstration
  const sampleMarkers = [
    { position: [28.6139, 77.2090] as [number, number], name: 'Delhi', description: 'Capital of India' },
    { position: [19.0760, 72.8777] as [number, number], name: 'Mumbai', description: 'Financial Hub' },
    { position: [12.9716, 77.5946] as [number, number], name: 'Bangalore', description: 'Silicon Valley of India' },
    { position: [22.5726, 88.3639] as [number, number], name: 'Kolkata', description: 'City of Joy' },
    { position: [13.0827, 80.2707] as [number, number], name: 'Chennai', description: 'Gateway to South India' },
  ];

  // Get tile URL based on selected layer
  const getTileUrl = () => {
    if (layers.includes('satellite')) {
      return 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
    } else if (layers.includes('terrain')) {
      return 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png';
    }
    return 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
  };

  const getTileAttribution = () => {
    if (layers.includes('satellite')) {
      return '&copy; <a href="https://www.esri.com/">Esri</a>';
    } else if (layers.includes('terrain')) {
      return '&copy; <a href="https://opentopomap.org">OpenTopoMap</a>';
    }
    return '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
  };

  return (
    <Box sx={{ height: 'calc(100vh - 64px)', position: 'relative', width: '100%' }}>
      {/* Map Container */}
      <MapContainer
        center={INITIAL_VIEW_STATE.center}
        zoom={INITIAL_VIEW_STATE.zoom}
        style={{ width: '100%', height: '100%' }}
        zoomControl={true}
        scrollWheelZoom={true}
      >
        {/* Free Tile Layers - No API Key Required! */}
        <TileLayer
          attribution={getTileAttribution()}
          url={getTileUrl()}
          opacity={opacity}
          maxZoom={19}
        />
        
        {/* Sample markers */}
        {sampleMarkers.map((marker, idx) => (
          <Marker key={idx} position={marker.position}>
            <Popup>
              <strong>{marker.name}</strong>
              <br />
              {marker.description}
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Layer Control Panel */}
      <Paper
        sx={{
          position: 'absolute',
          top: 20,
          right: 20,
          p: 2,
          minWidth: 250,
          backgroundColor: 'rgba(30, 42, 58, 0.9)',
          zIndex: 1000,
        }}
      >
        <Typography variant="h6" gutterBottom color="white">
          Map Layers
        </Typography>
        
        <ToggleButtonGroup
          value={layers}
          onChange={handleLayerToggle}
          orientation="vertical"
          fullWidth
          sx={{ mb: 2 }}
        >
          <ToggleButton value="osm">OpenStreetMap</ToggleButton>
          <ToggleButton value="satellite">Satellite View</ToggleButton>
          <ToggleButton value="terrain">Terrain Map</ToggleButton>
        </ToggleButtonGroup>

        <Typography gutterBottom color="white">Map Opacity</Typography>
        <Slider
          value={opacity}
          onChange={(_e, value) => setOpacity(value as number)}
          min={0}
          max={1}
          step={0.1}
          valueLabelDisplay="auto"
        />

        <Typography variant="subtitle2" sx={{ mt: 2 }} color="white">
          View Mode
        </Typography>
        <ToggleButtonGroup
          value={mapStyle}
          exclusive
          onChange={(_e, value) => value && setMapStyle(value)}
          fullWidth
          size="small"
        >
          <ToggleButton value="2d">2D</ToggleButton>
          <ToggleButton value="3d">3D (Pro)</ToggleButton>
        </ToggleButtonGroup>

        <Typography variant="caption" sx={{ mt: 2, display: 'block' }} color="lightgray">
          ✅ Free & Unlimited
          <br />
          Powered by OpenStreetMap
        </Typography>
      </Paper>
    </Box>
  );
}

export default MapView;
