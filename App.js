/**
 * @fileoverview Main Application Component - Favourite Places
 * @description Root component that sets up navigation, database initialization,
 * and global app configuration for the Favourite Places React Native application.
 *
 * @author Favourite Places Team
 * @version 1.0.0
 * @since 2025-08-20
 */

import { StatusBar } from "expo-status-bar";
import AllPlaces from "./screens/AllPlaces";
import AddPlace from "./screens/AddPlace";
import PlaceDetails from "./screens/PlaceDetails";
import Map from "./screens/Map";
import IconButton from "./components/ui/IconButton";
import { Colors } from "./constants/colors";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
import { init } from "./utils/database";
import { Alert } from "react-native";
import AppLoading from "expo-app-loading";

/**
 * React Navigation Stack Navigator instance
 * Manages the navigation stack for the entire application
 * @type {StackNavigator}
 */
const Stack = createNativeStackNavigator();

/**
 * Main Application Component
 *
 * Serves as the root component of the Favourite Places application.
 * Handles database initialization, sets up React Navigation, and provides
 * global app configuration including theming and status bar styling.
 *
 * Key Features:
 * - SQLite database initialization on app startup
 * - Stack-based navigation between screens
 * - Global color theming and styling
 * - Loading state management during database setup
 * - Error handling for database initialization failures
 *
 * Navigation Structure:
 * - AllPlaces: Main screen displaying all saved places
 * - AddPlace: Form screen for creating new places
 * - Map: Interactive map for location selection and viewing
 * - PlaceDetails: Detailed view of individual places
 *
 * @component
 * @returns {JSX.Element} The main application component with navigation
 *
 * @example
 * // App is typically used at the root level
 * export default function App() {
 *   return <App />;
 * }
 */
export default function App() {
  /**
   * Database initialization state
   * Tracks whether the SQLite database has been successfully initialized
   * @type {boolean}
   */
  const [dbInitialized, serDbInitialized] = useState(false);

  /**
   * Initialize database on component mount
   *
   * Runs once when the app starts to set up the SQLite database.
   * Shows an error alert if initialization fails and prevents app loading.
   */
  useEffect(() => {
    /**
     * Async database initialization function
     *
     * Attempts to initialize the SQLite database and updates the
     * initialization state based on success or failure.
     */
    async function dbInitialization() {
      try {
        await init();
        serDbInitialized(true);
      } catch (error) {
        Alert.alert(
          "Database Error",
          "Database initialization failed. Please restart the app."
        );
        serDbInitialized(false);
      }
    }
    dbInitialization();
  }, []);

  // Show loading screen while database initializes
  if (!dbInitialized) {
    return <AppLoading />;
  }

  return (
    <>
      {/* Configure status bar styling */}
      <StatusBar style="light" />

      {/* Main navigation container */}
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: Colors.primary500,
            },
            headerTintColor: Colors.gray700,
            contentStyle: {
              backgroundColor: Colors.gray700,
            },
          }}
        >
          {/* Main places listing screen */}
          <Stack.Screen
            name="AllPlaces"
            component={AllPlaces}
            options={({ navigation }) => ({
              title: "Your Favourite Places",
              headerRight: ({ tintColor }) => (
                <IconButton
                  icon="add"
                  size={24}
                  color={tintColor}
                  onPress={() => navigation.navigate("AddPlace")}
                />
              ),
            })}
          />

          {/* Add new place screen */}
          <Stack.Screen
            name="AddPlace"
            component={AddPlace}
            options={{
              title: "Add New Place",
            }}
          />

          {/* Interactive map screen */}
          <Stack.Screen
            name="Map"
            component={Map}
            options={{
              title: "Map",
            }}
          />

          {/* Place details screen */}
          <Stack.Screen
            name="PlaceDetails"
            component={PlaceDetails}
            options={{
              title: "Loading Details...",
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
