import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, BookOpen, Star, X } from 'lucide-react';
import { culturalLocations, provinces, folkloreCategories } from '../data/culturalData';
import { CulturalLocation } from '../data/culturalData';

interface ControlPanelProps {
  onCountrySelect: (country: string | null) => void;
  onProvinceSelect: (province: string | null) => void;
  onTypeSelect: (type: string | null) => void;
  onSearch: (term: string) => void;
  onLocationSelect: (location: CulturalLocation) => void;
  selectedCountry: string | null;
  selectedProvince: string | null;
  selectedType: string | null;
  searchTerm: string;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  onCountrySelect,
  onProvinceSelect,
  onTypeSelect,
  onSearch,
  onLocationSelect,
  selectedCountry,
  selectedProvince,
  selectedType,
  searchTerm
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState<'countries' | 'search' | 'folklore'>('countries');

  const countries = ['Japan', 'Korea', 'Myanmar', 'China', 'Thailand', 'Vietnam'];
  const types = ['folklore', 'myth', 'historical', 'cultural'];

  const getCountryColor = (country: string) => {
    const colors = {
      Japan: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
      Korea: 'linear-gradient(135deg, #4834d4, #686de0)',
      Myanmar: 'linear-gradient(135deg, #00b894, #00cec9)',
      China: 'linear-gradient(135deg, #e17055, #d63031)',
      Thailand: 'linear-gradient(135deg, #fdcb6e, #e84393)',
      Vietnam: 'linear-gradient(135deg, #6c5ce7, #a29bfe)'
    };
    return colors[country as keyof typeof colors] || 'linear-gradient(135deg, #ddd, #999)';
  };

  const getTypeColor = (type: string) => {
    const colors = {
      folklore: '#e74c3c',
      myth: '#9b59b6',
      historical: '#f39c12',
      cultural: '#27ae60'
    };
    return colors[type as keyof typeof colors] || '#95a5a6';
  };

  const getFilteredLocations = () => {
    return culturalLocations.filter(location => {
      if (selectedCountry && location.country !== selectedCountry) return false;
      if (selectedProvince && location.province !== selectedProvince) return false;
      if (selectedType && location.type !== selectedType) return false;
      if (searchTerm && !location.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      return true;
    });
  };

  const clearFilters = () => {
    onCountrySelect(null);
    onProvinceSelect(null);
    onTypeSelect(null);
    onSearch('');
  };

  return (
    <motion.div
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <h3>Filter Options</h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '20px',
            cursor: 'pointer',
            color: '#2c3e50'
          }}
        >
          {isExpanded ? '−' : '+'}
        </button>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Tab Navigation */}
            <div style={{ display: 'flex', marginBottom: '15px', borderBottom: '1px solid #eee' }}>
              {[
                { id: 'countries', label: 'Countries', icon: MapPin },
                { id: 'search', label: 'Search', icon: Search },
                { id: 'folklore', label: 'Folklore', icon: BookOpen }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  style={{
                    flex: 1,
                    padding: '10px',
                    border: 'none',
                    background: activeTab === tab.id ? '#3498db' : 'transparent',
                    color: activeTab === tab.id ? 'white' : '#2c3e50',
                    cursor: 'pointer',
                    fontSize: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '5px'
                  }}
                >
                  <tab.icon size={14} />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Countries Tab */}
            {activeTab === 'countries' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                {countries.map(country => (
                  <motion.div
                    key={country}
                    className="country-section"
                    style={{ background: getCountryColor(country) }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <h3
                      onClick={() => onCountrySelect(selectedCountry === country ? null : country)}
                      style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}
                    >
                      <Star size={16} />
                      {country}
                      {selectedCountry === country && <X size={16} />}
                    </h3>
                    
                    {selectedCountry === country && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                      >
                        <h4>Provinces:</h4>
                        <ul className="province-list">
                          {provinces[country as keyof typeof provinces]?.slice(0, 8).map(province => (
                            <li
                              key={province}
                              onClick={() => onProvinceSelect(selectedProvince === province ? null : province)}
                              style={{
                                background: selectedProvince === province ? 'rgba(255,255,255,0.3)' : 'transparent'
                              }}
                            >
                              {province}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* Search Tab */}
            {activeTab === 'search' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div style={{ marginBottom: '15px' }}>
                  <input
                    type="text"
                    placeholder="Search locations, folklore, myths..."
                    className="search-box"
                    value={searchTerm}
                    onChange={(e) => onSearch(e.target.value)}
                  />
                </div>

                <div style={{ marginBottom: '15px' }}>
                  <h4 style={{ marginBottom: '10px', color: '#2c3e50' }}>Filter by Type:</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {types.map(type => (
                      <button
                        key={type}
                        onClick={() => onTypeSelect(selectedType === type ? null : type)}
                        style={{
                          padding: '5px 10px',
                          border: 'none',
                          borderRadius: '15px',
                          background: selectedType === type ? getTypeColor(type) : '#ecf0f1',
                          color: selectedType === type ? 'white' : '#2c3e50',
                          cursor: 'pointer',
                          fontSize: '12px',
                          textTransform: 'capitalize'
                        }}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={clearFilters}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: 'none',
                    borderRadius: '8px',
                    background: '#e74c3c',
                    color: 'white',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }}
                >
                  Clear All Filters
                </button>
              </motion.div>
            )}

            {/* Folklore Tab */}
            {activeTab === 'folklore' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                {countries.map(country => (
                  <div key={country} style={{ marginBottom: '15px' }}>
                    <h4 style={{ color: '#2c3e50', marginBottom: '10px' }}>{country} Folklore</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                      {folkloreCategories[country as keyof typeof folkloreCategories]?.map(category => (
                        <span
                          key={category}
                          style={{
                            padding: '5px 10px',
                            background: getCountryColor(country),
                            color: 'white',
                            borderRadius: '15px',
                            fontSize: '11px'
                          }}
                        >
                          {category}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Quick Access to Filtered Locations */}
            <div style={{ marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
              <h4 style={{ color: '#2c3e50', marginBottom: '10px' }}>
                Locations ({getFilteredLocations().length})
              </h4>
              <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                {getFilteredLocations().slice(0, 10).map(location => (
                  <div
                    key={location.id}
                    className="folklore-item"
                    onClick={() => onLocationSelect(location)}
                    style={{
                      background: `linear-gradient(135deg, ${getTypeColor(location.type)}20, ${getTypeColor(location.type)}10)`,
                      borderLeft: `3px solid ${getTypeColor(location.type)}`
                    }}
                  >
                    <div className="folklore-title">{location.name}</div>
                    <div className="folklore-description">
                      {location.country} • {location.province} • {location.type}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ControlPanel;
