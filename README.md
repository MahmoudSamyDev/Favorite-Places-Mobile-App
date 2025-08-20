# Favourite Places - Technical Documentation

## 🚀 Setup Instructions

### Prerequisites

Before you can run this application, you need to set up the Google Maps API which **requires billing to be enabled** on your Google Cloud Platform account.

### Google Maps API Setup (Required)

This application uses Google Maps services for location features. You **must** configure your own Google API key for the app to work properly.

#### Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. **Enable billing** for your project (required for Maps API usage)

#### Step 2: Enable Required APIs

Enable the following APIs in your Google Cloud project:

- **Maps Static API** (for map previews)
- **Geocoding API** (for address resolution)
- **Maps JavaScript API** (optional, for enhanced map features)

#### Step 3: Create API Key

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "API Key"
3. Copy your API key
4. **Restrict your API key** (recommended for security):
   - Go to the key settings
   - Under "API restrictions", select "Restrict key"
   - Choose the APIs you enabled above

#### Step 4: Environment Configuration

Create a `.env` file in the root directory of the project:

```bash
# Create .env file in the project root
touch .env
```

Add your Google API key to the `.env` file:

```env
# .env file
EXPO_PUBLIC_Google_API=your_google_api_key_here
```

**Important Notes:**

- Replace `your_google_api_key_here` with your actual Google API key
- The `.env` file is gitignored for security
- **Never commit your API key to version control**
- Google Maps API usage incurs charges based on usage

### Installation & Build

#### Option 1: Expo Development Build

```bash
# Install dependencies
npm install

# Start development server
npx expo start

# For iOS (requires Mac)
npx expo run:ios

# For Android
npx expo run:android
```

#### Option 2: Production Build

```bash
# Build for Android (APK)
npx expo build:android

# Build for iOS (requires Mac + Apple Developer Account)
npx expo build:ios

# Or use EAS Build (recommended)
npx eas build --platform android
npx eas build --platform ios
```

#### Option 3: Web Preview (Limited functionality)

```bash
# Start web development server
npx expo start --web
```

_Note: Camera and some native features may not work in web preview_

### Troubleshooting

#### Common Issues:

1. **"Network Error" or "Failed to load map"**

   - Check if your Google API key is correctly set in `.env`
   - Verify that Maps Static API is enabled
   - Ensure billing is enabled on your Google Cloud project

2. **"Geocoding failed"**

   - Verify that Geocoding API is enabled
   - Check API key restrictions

3. **Camera not working**

   - Ensure you're testing on a physical device
   - Check camera permissions in device settings

4. **Build fails**
   - Clear cache: `npx expo r -c`
   - Delete node_modules and reinstall: `rm -rf node_modules && npm install`

### Cost Considerations

Google Maps API usage is **not free** and requires a billing account:

- Static Maps API: $2 per 1,000 requests
- Geocoding API: $5 per 1,000 requests
- Free tier: $200 credit per month (covers moderate usage)

Monitor your usage at [Google Cloud Console](https://console.cloud.google.com/billing)

---

## Project Overview

**Favourite Places** is a React Native mobile application that allows users to capture, store, and manage their favorite locations. The app integrates camera functionality, GPS location services, and map visualization to provide a comprehensive location management experience.

### Technology Stack

- **Framework**: React Native with Expo
- **Navigation**: React Navigation (Native Stack Navigator)
- **Database**: SQLite (expo-sqlite)
- **Location Services**: expo-location
- **Camera**: expo-image-picker
- **Maps**: react-native-maps & Google Maps API
- **State Management**: Redux Toolkit (configured but not actively used)
- **HTTP Client**: axios

### Project Architecture

```
FavouritePlaces/
├── App.js                    # Main application entry point with navigation
├── index.js                  # Expo root component registration
├── constants/                # App-wide constants
│   └── colors.js            # Color theme definitions
├── models/                   # Data models
│   └── place.js             # Place entity model
├── utils/                    # Utility functions
│   ├── database.js          # SQLite database operations
│   └── location.js          # Location and mapping utilities
├── screens/                  # Application screens
│   ├── AllPlaces.js         # Main places listing screen
│   ├── AddPlace.js          # Add new place screen
│   ├── Map.js               # Interactive map screen
│   └── PlaceDetails.js      # Individual place details
├── components/               # Reusable components
│   ├── ui/                  # Generic UI components
│   │   ├── IconButton.js    # Icon-based button component
│   │   ├── OutlinedButton.js # Outlined button with icon
│   │   └── RegulerButton.js # Standard filled button
│   └── Places/              # Place-specific components
│       ├── ImagePicker.js   # Camera integration component
│       ├── LocationPicker.js # GPS location picker
│       ├── PlaceForm.js     # Place creation form
│       ├── PlaceItem.js     # Individual place list item
│       ├── PlacesList.js    # Places listing component
│       └── NoPlacesFallback.js # Empty state component
└── store/                    # State management
    └── redux/               # Redux configuration
        └── store.js         # Redux store setup
```

### Core Features

1. **Place Management**

   - Create new places with title, image, and location
   - View all saved places in a list
   - View detailed information for individual places
   - Persistent storage using SQLite database

2. **Media Integration**

   - Camera access for taking photos
   - Permission handling for camera usage
   - Image preview and storage

3. **Location Services**

   - GPS location detection
   - Interactive map for location selection
   - Google Maps integration for map previews
   - Address resolution using reverse geocoding

4. **Navigation**
   - Stack-based navigation between screens
   - Dynamic header configurations
   - Parameter passing between screens

### Database Schema

```sql
CREATE TABLE places (
  id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
  title TEXT NOT NULL,
  imageUri TEXT NOT NULL,
  address TEXT NOT NULL,
  lat REAL NOT NULL,
  lng REAL NOT NULL
);
```

### Environment Variables

- `EXPO_PUBLIC_Google_API`: Google Maps API key for map services (required for app functionality)

### Navigation Flow

```
AllPlaces (Main) → AddPlace → Map (optional)
      ↓
PlaceDetails ← → Map (view mode)
```

## File Documentation

### Entry Point Files

#### `index.js`

**Purpose**: Expo application registration
**Dependencies**: expo, App.js

Entry point for the Expo application that registers the main App component.

#### `App.js`

**Purpose**: Main application component with navigation setup
**Dependencies**: React Navigation, Database utilities, All screen components

Main application component that:

- Initializes SQLite database on app startup
- Sets up React Navigation stack navigator
- Defines global navigation structure and styling
- Handles database initialization with loading state

### Configuration Files

#### `constants/colors.js`

**Purpose**: Centralized color theme definitions
**Dependencies**: None

Defines the application's color palette with primary, accent, and gray color variations for consistent theming across the app.

### Models

#### `models/place.js`

**Purpose**: Place entity data model
**Dependencies**: None

Defines the Place class structure with properties:

- `title`: Place name
- `imgUri`: Image file path
- `address`: Formatted address string
- `location`: Coordinate object with lat/lng
- `id`: Unique identifier

### Utility Modules

#### `utils/database.js`

**Purpose**: SQLite database operations
**Dependencies**: expo-sqlite, models/place.js

Provides database functionality:

- `init()`: Creates places table if not exists
- `insertPlace(place)`: Inserts new place record
- `fetchPlaces()`: Retrieves all places
- `fetchPlaceById(id)`: Retrieves specific place

#### `utils/location.js`

**Purpose**: Location and mapping utilities
**Dependencies**: axios, Google Maps API

Provides location services:

- `getMapPreview(lat, lng)`: Generates Google Maps static image URL
- `getAddress(lat, lng)`: Reverse geocoding for address resolution

### Screen Components

#### `screens/AllPlaces.js`

**Purpose**: Main places listing screen
**Dependencies**: PlacesList component, database utilities, React Navigation

Displays all saved places with automatic refresh when screen gains focus.

#### `screens/AddPlace.js`

**Purpose**: Place creation screen
**Dependencies**: PlaceForm component, database utilities

Simple screen wrapper that handles place creation through the PlaceForm component.

#### `screens/Map.js`

**Purpose**: Interactive map for location selection
**Dependencies**: react-native-maps, IconButton component

Interactive map interface with:

- Location selection via touch
- Marker placement
- Save functionality for selected locations
- Optional initial location display

#### `screens/PlaceDetails.js`

**Purpose**: Individual place details view
**Dependencies**: OutlinedButton component, database utilities

Displays detailed place information including:

- Full-size place image
- Address information
- Map view button for location visualization

### UI Components

#### `components/ui/IconButton.js`

**Purpose**: Reusable icon button component
**Dependencies**: @expo/vector-icons

Generic icon button with:

- Ionicons integration
- Press state handling
- Customizable size, color, and icon

#### `components/ui/OutlinedButton.js`

**Purpose**: Outlined button with icon and text
**Dependencies**: @expo/vector-icons, colors constants

Styled button component with:

- Icon and text combination
- Outlined styling with primary color theme
- Press state visual feedback

#### `components/ui/RegulerButton.js`

**Purpose**: Standard filled button component
**Dependencies**: colors constants

Primary button component with:

- Filled background styling
- Text-only content
- Elevation and shadow effects

### Place-Specific Components

#### `components/Places/ImagePicker.js`

**Purpose**: Camera integration for place photos
**Dependencies**: expo-image-picker, colors constants

Camera component with:

- Permission request handling
- Camera launch functionality
- Image preview display
- Error handling for permissions

#### `components/Places/LocationPicker.js`

**Purpose**: GPS location picker component
**Dependencies**: expo-location, location utilities, React Navigation

Location component with:

- GPS permission handling
- Current location detection
- Map preview generation
- Navigation to map screen for manual selection

#### `components/Places/PlaceForm.js`

**Purpose**: Complete place creation form
**Dependencies**: ImagePicker, LocationPicker, UI components, Place model

Comprehensive form component that:

- Collects place title input
- Integrates image and location selection
- Validates and submits place data
- Manages form state

#### `components/Places/PlacesList.js`

**Purpose**: List display for places
**Dependencies**: PlaceItem, NoPlacesFallback, React Navigation

List component with:

- FlatList implementation for performance
- Empty state handling
- Navigation to place details
- Place selection handling

#### `components/Places/PlaceItem.js`

**Purpose**: Individual place list item
**Dependencies**: colors constants

List item component with:

- Image and text display
- Touch interaction handling
- Styled card appearance
- Place data presentation

#### `components/Places/NoPlacesFallback.js`

**Purpose**: Empty state display component
**Dependencies**: colors constants

Simple fallback component displayed when no places are available.

### State Management

#### `store/redux/store.js`

**Purpose**: Redux store configuration
**Dependencies**: @reduxjs/toolkit

Redux store setup with:

- Example slice configuration
- Middleware and dev tools enabled
- Extensible reducer structure

_Note: Redux is configured but not actively used in current implementation_

## Development Notes

### Known Issues

1. Redux store is configured but not utilized
2. Some typos in variable names (e.g., "RegulerButton" should be "RegularButton")
3. Location utility has unused signature parameter in Google Maps URL

### Future Enhancements

1. Implement Redux for better state management
2. Add place editing functionality
3. Implement place deletion
4. Add search and filtering capabilities
5. Improve error handling and user feedback
6. Add place sharing functionality

### Performance Considerations

- Uses FlatList for efficient rendering of large place lists
- Implements lazy loading for database operations
- Uses callback functions to prevent unnecessary re-renders
- Implements proper navigation focus handling for data refresh

### Security Considerations

- Proper permission handling for camera and location access
- Environment variable usage for API keys
- SQLite database for local data storage (no external data exposure)

### Testing Recommendations

1. Test camera permissions on different devices
2. Test GPS functionality in various location settings
3. Verify map integration with valid API keys
4. Test database operations with large datasets
5. Verify navigation flow between all screens
