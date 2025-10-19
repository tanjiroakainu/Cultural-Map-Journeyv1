# Cultural Map Journey 🌏

**Developed by Raminder Jangao** ✨

An insanely interactive, immersive map application showcasing the rich folklore, myths, and cultural heritage of Asia. Explore Japan, Korea, Myanmar, China, Thailand, and Vietnam through their ancient legends, myths, and cultural sites. Built with React, TypeScript, and Leaflet for an engaging exploration experience with cutting-edge interactive features.

## ✨ Features

### 🗺️ Interactive Map
- **Leaflet Integration**: Smooth, responsive map with OpenStreetMap tiles
- **Custom Markers**: Color-coded markers for different cultural types
- **Dynamic Filtering**: Filter by country, province, type, and search terms
- **Smooth Animations**: Framer Motion powered transitions and effects

### 🌟 Cultural Content
- **30+ Locations**: Carefully curated cultural sites across six Asian countries
- **Rich Folklore**: Detailed stories, myths, and legends for each location
- **Historical Context**: Background information and cultural significance
- **Visual Media**: High-quality images and interactive popups
- **Enhanced Japanese Myths**: Additional locations including Yakushima Island, Nachi Falls, and Osorezan

### 🎭 Insanely Interactive Features
- **Folklore Story Modal**: Immersive storytelling experience
- **Cultural Timeline**: Historical journey through time
- **Interactive Quiz**: Test your cultural knowledge with 5 engaging questions
- **Sound Effects**: Immersive audio feedback for all interactions
- **Particle System**: Click anywhere to create magical particle bursts
- **Weather Effects**: Dynamic weather overlays (sunny, rainy, snowy, mystical)
- **Advanced Search**: Find locations by name, description, or folklore content
- **Province Exploration**: Deep dive into specific regions
- **Category Filtering**: Explore by folklore, myth, historical, or cultural sites

### 🎨 Creative Design
- **Animated Background**: Dynamic gradient with floating cultural symbols
- **Insanely Responsive Layout**: Perfectly optimized for all devices with mobile-first approach
- **Adaptive UI**: Smart layout adjustments for phones, tablets, and desktops
- **Touch-Friendly**: Optimized touch interactions for mobile devices
- **Performance Optimized**: Smooth animations and interactions across all screen sizes
- **Custom Styling**: Beautiful gradients, shadows, and modern UI elements
- **Accessibility**: Keyboard navigation and screen reader friendly

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cultural-map-journey
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

## 🌐 Deployment

### Vercel Deployment (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy to Vercel**
   ```bash
   vercel
   ```

3. **Follow the prompts**
   - Link to existing project or create new
   - Set project name: `cultural-map-journey`
   - Confirm build settings

4. **Automatic deployments**
   - Connect your GitHub repository to Vercel
   - Every push to main branch will trigger automatic deployment

### Manual Build & Deploy

1. **Build for production**
   ```bash
   npm run build
   ```

2. **Preview production build**
   ```bash
   npm run preview
   ```

3. **Deploy dist folder**
   Upload the `dist` folder to your hosting provider

### Build for Production

```bash
npm run build
npm run preview
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── MapComponent.tsx          # Main map with Leaflet integration
│   ├── ControlPanel.tsx          # Filter and search controls
│   ├── LocationDetailModal.tsx   # Detailed location information
│   ├── FolkloreStoryModal.tsx    # Immersive storytelling experience
│   ├── CulturalTimeline.tsx      # Historical timeline view
│   ├── Legend.tsx                # Map legend and instructions
│   └── AnimatedBackground.tsx    # Dynamic background effects
├── data/
│   └── culturalData.ts           # Cultural locations and metadata
├── App.tsx                       # Main application component
├── main.tsx                      # Application entry point
└── index.css                     # Global styles and animations
```

## 🌍 Cultural Locations

### Japan 🇯🇵 (10 Locations)
- **Mount Fuji** - Sacred mountain and symbol of Japan
- **Itsukushima Shrine** - Floating torii gate shrine
- **Aokigahara Forest** - Mysterious "Sea of Trees"
- **Kiyomizu-dera Temple** - Ancient wooden temple in Kyoto
- **Takachiho Gorge** - Sacred gorge in Kyushu
- **Yakushima Island** - Ancient cedar forest island (Princess Mononoke inspiration)
- **Nachi Falls** - Sacred waterfall in Kumano
- **Osorezan** - Mountain of Dread - gateway to the underworld
- **Togakushi Shrine** - Hidden door shrine with ninja connections
- **Mount Osore** - Volcanic mountain with spiritual significance

### Korea 🇰🇷 (5 Locations)
- **Gyeongju** - Ancient capital of Silla Kingdom
- **Jeju Island** - Volcanic island with unique culture
- **Haeinsa Temple** - Temple housing the Tripitaka Koreana
- **Ganghwa Island** - Island with ancient dolmens
- **Seoraksan National Park** - Mountain range with spiritual significance

### Myanmar 🇲🇲 (5 Locations)
- **Bagan** - Ancient city with thousands of pagodas
- **Inle Lake** - Highland lake with floating villages
- **Golden Rock (Kyaiktiyo)** - Precariously balanced golden boulder
- **Mandalay Palace** - Last royal palace of Myanmar
- **Hpa-An Caves** - Sacred caves with Buddhist temples

### China 🇨🇳 (5 Locations)
- **Mount Tai** - Sacred mountain of the East
- **Terracotta Army** - Ancient army of clay warriors
- **Yellow Mountain** - Mystical mountain with cloud seas
- **Forbidden City** - Imperial palace complex
- **Zhangjiajie** - Avatar mountains and pillar formations

### Thailand 🇹🇭 (5 Locations)
- **Wat Phra Kaew** - Temple of the Emerald Buddha
- **Ayutthaya** - Ancient capital with temple ruins
- **Phi Phi Islands** - Tropical paradise islands
- **Sukhothai** - First Thai kingdom capital
- **Erawan Falls** - Seven-tiered waterfall

### Vietnam 🇻🇳 (5 Locations)
- **Ha Long Bay** - Bay of descending dragons
- **Hue Imperial City** - Ancient imperial capital
- **Hoi An** - Ancient trading port town
- **Phong Nha Caves** - Underground river cave system
- **Sapa Terraces** - Rice terraces in the mountains

## 🎯 Usage

### Navigation
1. **Explore the Map**: Click and drag to navigate, scroll to zoom
2. **Filter Locations**: Use the control panel to filter by country, province, or type
3. **Search**: Use the search bar to find specific locations or stories
4. **View Details**: Click on markers to see detailed information
5. **Read Stories**: Click on location names in the control panel for immersive storytelling
6. **Timeline View**: Use the clock button to explore historical timeline

### Features
- **Country Filtering**: Click on country names to focus on specific regions
- **Province Exploration**: Select provinces to see local cultural sites
- **Type Filtering**: Filter by folklore, myth, historical, or cultural sites
- **Search Functionality**: Find locations by name, description, or folklore content
- **Timeline View**: Explore locations chronologically
- **Reset Filters**: Use the reset button to clear all filters

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development
- **Leaflet** - Interactive map library
- **React Leaflet** - React bindings for Leaflet
- **Framer Motion** - Animation and gesture library
- **Vite** - Fast build tool and development server
- **Lucide React** - Beautiful icon library
- **CSS3** - Modern styling with gradients and animations

## 🎨 Design Features

- **Gradient Backgrounds**: Dynamic color schemes for different countries
- **Custom Markers**: Color-coded markers with cultural symbols
- **Smooth Animations**: Framer Motion powered transitions
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Modern UI**: Clean, intuitive interface with beautiful typography
- **Interactive Elements**: Hover effects, click animations, and smooth transitions

## 📱 Responsive Design

The application is fully responsive and works seamlessly across:
- **Desktop**: Full-featured experience with all controls visible
- **Tablet**: Optimized layout with collapsible panels
- **Mobile**: Touch-friendly interface with simplified navigation

## 🔧 Customization

### Adding New Locations
1. Edit `src/data/culturalData.ts`
2. Add new location objects with required properties
3. Include coordinates, folklore, images, and cultural context

### Styling
- Modify `src/index.css` for global styles
- Update component styles for specific elements
- Customize colors and animations as needed

### Features
- Add new filter types in the control panel
- Create additional modal types for different content
- Extend the timeline with more historical data

## 🌟 Future Enhancements

- **Audio Integration**: Add cultural music and sound effects
- **3D Visualization**: Implement 3D map views
- **Social Features**: Share favorite locations and stories
- **Offline Support**: Cache content for offline exploration
- **AR Integration**: Augmented reality cultural experiences
- **Multi-language**: Support for multiple languages
- **User Stories**: Allow users to add their own cultural stories

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support, email support@culturalmapjourney.com or create an issue in the repository.

---

**Cultural Map Journey** - Explore the rich tapestry of Asian folklore, myths, and cultural heritage through an interactive, immersive experience. 🌏✨
