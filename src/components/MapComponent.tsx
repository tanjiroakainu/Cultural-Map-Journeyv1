import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { culturalLocations, CulturalLocation } from '../data/culturalData';
import { motion } from 'framer-motion';

// Fix for default markers in React Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons for different types
const createCustomIcon = (color: string, type: string) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      background: ${color};
      width: 30px;
      height: 30px;
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 2px 10px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      color: white;
      font-weight: bold;
    ">${type.charAt(0).toUpperCase()}</div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -15]
  });
};

const typeIcons = {
  folklore: createCustomIcon('#e74c3c', 'F'),
  myth: createCustomIcon('#9b59b6', 'M'),
  historical: createCustomIcon('#f39c12', 'H'),
  cultural: createCustomIcon('#27ae60', 'C')
};

const typeColors = {
  folklore: '#e74c3c',
  myth: '#9b59b6',
  historical: '#f39c12',
  cultural: '#27ae60'
};

interface MapComponentProps {
  selectedCountry: string | null;
  selectedProvince: string | null;
  selectedType: string | null;
  searchTerm: string;
  onLocationSelect: (location: CulturalLocation) => void;
}

const MapComponent: React.FC<MapComponentProps> = ({
  selectedCountry,
  selectedProvince,
  selectedType,
  searchTerm,
  onLocationSelect
}) => {
  const [filteredLocations, setFilteredLocations] = useState<CulturalLocation[]>(culturalLocations);

  useEffect(() => {
    let filtered = culturalLocations;

    if (selectedCountry) {
      filtered = filtered.filter(loc => loc.country === selectedCountry);
    }

    if (selectedProvince) {
      filtered = filtered.filter(loc => loc.province === selectedProvince);
    }

    if (selectedType) {
      filtered = filtered.filter(loc => loc.type === selectedType);
    }

    if (searchTerm) {
      filtered = filtered.filter(loc =>
        loc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        loc.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        loc.folklore.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredLocations(filtered);
  }, [selectedCountry, selectedProvince, selectedType, searchTerm]);

  const getCountryCenter = (country: string): [number, number] => {
    const centers = {
      Japan: [36.2048, 138.2529] as [number, number],
      Korea: [35.9078, 127.7669] as [number, number],
      Myanmar: [21.9162, 95.9560] as [number, number],
      China: [35.8617, 104.1954] as [number, number],
      Thailand: [15.8700, 100.9925] as [number, number],
      Vietnam: [14.0583, 108.2772] as [number, number]
    };
    return centers[country as keyof typeof centers] || [35.0, 105.0];
  };

  const getMapCenter = (): [number, number] => {
    if (selectedCountry) {
      return getCountryCenter(selectedCountry);
    }
    return [25.0, 120.0]; // Center between the three countries
  };

  const getMapZoom = (): number => {
    if (selectedProvince) return 8;
    if (selectedCountry) return 6;
    return 4;
  };

  return (
    <div className="map-container">
      <MapContainer
        center={getMapCenter()}
        zoom={getMapZoom()}
        style={{ height: '100vh', width: '100%' }}
        key={`${selectedCountry}-${selectedProvince}-${selectedType}`}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {filteredLocations.map((location) => (
          <Marker
            key={location.id}
            position={location.coordinates}
            icon={typeIcons[location.type]}
            eventHandlers={{
              click: () => onLocationSelect(location)
            }}
          >
            <Popup className="custom-popup">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={location.image}
                  alt={location.name}
                  className="popup-image"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x200?text=' + location.name;
                  }}
                />
                <div className="popup-title">{location.name}</div>
                <div className="popup-description">{location.description}</div>
                <div className="popup-folklore">{location.folklore}</div>
                <div style={{ 
                  marginTop: '10px', 
                  fontSize: '12px', 
                  color: typeColors[location.type],
                  fontWeight: 'bold'
                }}>
                  {location.type.toUpperCase()} • {location.country} • {location.province}
                </div>
              </motion.div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapComponent;
