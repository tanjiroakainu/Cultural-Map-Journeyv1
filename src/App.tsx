import { useState } from 'react';
import { motion } from 'framer-motion';
import MapComponent from './components/MapComponent';
import ControlPanel from './components/ControlPanel';
import LocationDetailModal from './components/LocationDetailModal';
import FolkloreStoryModal from './components/FolkloreStoryModal';
import CulturalTimeline from './components/CulturalTimeline';
import Legend from './components/Legend';
import AnimatedBackground from './components/AnimatedBackground';
import InteractiveParticles from './components/InteractiveParticles';
import SoundEffects from './components/SoundEffects';
import WeatherEffects from './components/WeatherEffects';
import CulturalQuiz from './components/CulturalQuiz';
import { CulturalLocation } from './data/culturalData';
import { Clock, Gamepad2, Cloud, Sparkles } from 'lucide-react';

function App() {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedLocation, setSelectedLocation] = useState<CulturalLocation | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFolkloreModalOpen, setIsFolkloreModalOpen] = useState(false);
  const [isTimelineOpen, setIsTimelineOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [weatherType, setWeatherType] = useState<'sunny' | 'rainy' | 'snowy' | 'mystical' | 'none'>('mystical');
  const [weatherIntensity] = useState(0.5);
  const [particlesEnabled, setParticlesEnabled] = useState(true);
  const [controlPanelOpen, setControlPanelOpen] = useState(true);

  const handleLocationSelect = (location: CulturalLocation) => {
    setSelectedLocation(location);
    setIsModalOpen(true);
  };

  const handleCountrySelect = (country: string | null) => {
    setSelectedCountry(country);
    setSelectedProvince(null); // Reset province when country changes
  };

  const handleProvinceSelect = (province: string | null) => {
    setSelectedProvince(province);
  };

  const handleTypeSelect = (type: string | null) => {
    setSelectedType(type);
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedLocation(null);
  };

  const openFolkloreModal = (location: CulturalLocation) => {
    setSelectedLocation(location);
    setIsFolkloreModalOpen(true);
  };

  const closeFolkloreModal = () => {
    setIsFolkloreModalOpen(false);
    setSelectedLocation(null);
  };

  const openTimeline = () => {
    setIsTimelineOpen(true);
  };

  const closeTimeline = () => {
    setIsTimelineOpen(false);
  };

  const openQuiz = () => {
    setIsQuizOpen(true);
    (window as any).playMysticalSound?.();
  };

  const closeQuiz = () => {
    setIsQuizOpen(false);
  };

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
    (window as any).playClickSound?.();
  };


  const changeWeather = (type: 'sunny' | 'rainy' | 'snowy' | 'mystical' | 'none') => {
    setWeatherType(type);
    (window as any).playClickSound?.();
  };

  const toggleParticles = () => {
    setParticlesEnabled(!particlesEnabled);
    (window as any).playClickSound?.();
  };

  const toggleControlPanel = () => {
    setControlPanelOpen(!controlPanelOpen);
  };

  return (
    <div className="App">
      <AnimatedBackground />
      
      {/* Interactive Particles */}
      {particlesEnabled && <InteractiveParticles />}
      
      {/* Weather Effects */}
      <WeatherEffects weatherType={weatherType} intensity={weatherIntensity} />
      
      {/* Sound Effects */}
      <SoundEffects isEnabled={soundEnabled} onToggle={toggleSound} />
      
      
      {/* Header */}
      <motion.div
        className="header"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1>
          Cultural Map Journey
        </h1>
        <div>
          ✨ Developed by Raminder Jangao ✨
        </div>
        <p>
          Explore Asia • Japan • Korea • Myanmar • China • Thailand • Vietnam
        </p>
        <p>
          Folklore • Myths • Culture • Ancient Legends
        </p>
      </motion.div>

      {/* Map Component */}
      <div className="map-container">
        <MapComponent
          selectedCountry={selectedCountry}
          selectedProvince={selectedProvince}
          selectedType={selectedType}
          searchTerm={searchTerm}
          onLocationSelect={handleLocationSelect}
        />
      </div>

      {/* Control Panel */}
      <div className={`control-panel ${!controlPanelOpen ? 'collapsed' : ''}`}>
        <div className="control-panel-header">
          <h2>Map Controls</h2>
          <button 
            className="control-panel-close"
            onClick={toggleControlPanel}
            title="Close Panel"
          >
            ✕
          </button>
        </div>
        <ControlPanel
          onCountrySelect={handleCountrySelect}
          onProvinceSelect={handleProvinceSelect}
          onTypeSelect={handleTypeSelect}
          onSearch={handleSearch}
          onLocationSelect={openFolkloreModal}
          selectedCountry={selectedCountry}
          selectedProvince={selectedProvince}
          selectedType={selectedType}
          searchTerm={searchTerm}
        />
      </div>

      {/* Legend */}
      <div className="legend">
        <Legend />
      </div>

      {/* Location Detail Modal */}
      <LocationDetailModal
        location={selectedLocation}
        isOpen={isModalOpen}
        onClose={closeModal}
      />

      {/* Folklore Story Modal */}
      <FolkloreStoryModal
        location={selectedLocation}
        isOpen={isFolkloreModalOpen}
        onClose={closeFolkloreModal}
      />

      {/* Cultural Timeline */}
      <CulturalTimeline
        isOpen={isTimelineOpen}
        onClose={closeTimeline}
      />

      {/* Cultural Quiz */}
      <CulturalQuiz
        isOpen={isQuizOpen}
        onClose={closeQuiz}
      />

      {/* Floating Action Buttons */}
      <div className="floating-buttons">
        {/* Quiz Button */}
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.8, type: 'spring', damping: 10 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={openQuiz}
          className="floating-button"
          style={{
            background: 'linear-gradient(135deg, #9b59b6, #8e44ad)'
          }}
          title="Take Cultural Quiz"
        >
          <Gamepad2 size={24} />
        </motion.button>

        {/* Weather Button */}
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.6, type: 'spring', damping: 10 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            const weatherTypes = ['sunny', 'rainy', 'snowy', 'mystical', 'none'] as const;
            const currentIndex = weatherTypes.indexOf(weatherType);
            const nextIndex = (currentIndex + 1) % weatherTypes.length;
            changeWeather(weatherTypes[nextIndex]);
          }}
          className="floating-button"
          style={{
            background: 'linear-gradient(135deg, #3498db, #2980b9)'
          }}
          title={`Weather: ${weatherType}`}
        >
          <Cloud size={24} />
        </motion.button>

        {/* Particles Toggle */}
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.4, type: 'spring', damping: 10 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleParticles}
          className="floating-button"
          style={{
            background: particlesEnabled 
              ? 'linear-gradient(135deg, #e67e22, #d35400)' 
              : 'linear-gradient(135deg, #95a5a6, #7f8c8d)'
          }}
          title={particlesEnabled ? "Particles ON" : "Particles OFF"}
        >
          <Sparkles size={24} />
        </motion.button>

        {/* Timeline Button */}
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.2, type: 'spring', damping: 10 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={openTimeline}
          className="floating-button"
          style={{
            background: 'linear-gradient(135deg, #e74c3c, #c0392b)'
          }}
          title="Open Cultural Timeline"
        >
          <Clock size={24} />
        </motion.button>

        {/* Control Panel Toggle */}
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8, type: 'spring', damping: 10 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleControlPanel}
          className="floating-button"
          style={{
            background: controlPanelOpen 
              ? 'linear-gradient(135deg, #e74c3c, #c0392b)' 
              : 'linear-gradient(135deg, #27ae60, #2ecc71)'
          }}
          title={controlPanelOpen ? "Hide Controls" : "Show Controls"}
        >
          {controlPanelOpen ? '👁️' : '⚙️'}
        </motion.button>

        {/* Reset Button */}
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, type: 'spring', damping: 10 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            setSelectedCountry(null);
            setSelectedProvince(null);
            setSelectedType(null);
            setSearchTerm('');
          }}
          className="floating-button"
          title="Reset all filters"
        >
          🔄
        </motion.button>
      </div>

      {/* Stats Display */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="stats-display"
      >
        <h3>Interactive Features</h3>
        <div className="stats-item">
          <span>📍 30+ Cultural Locations</span>
        </div>
        <div className="stats-item">
          <span>🏯 6 Countries</span>
        </div>
        <div className="stats-item">
          <span>🎮 Quiz & Games</span>
        </div>
        <div className="stats-item">
          <span>🎵 Sound Effects</span>
        </div>
        <div className="stats-item">
          <span>✨ Particles & Weather</span>
        </div>
        <div className="stats-item">
          <span>🌟 Interactive Stories</span>
        </div>
      </motion.div>
    </div>
  );
}

export default App;
