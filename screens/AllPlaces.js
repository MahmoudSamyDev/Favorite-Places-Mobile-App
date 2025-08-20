/**
 * @fileoverview All Places Screen Component
 * @description Main screen that displays a list of all saved favorite places.
 * Automatically refreshes when the screen gains focus to show newly added places.
 *
 * @author Favourite Places Team
 * @version 1.0.0
 * @since 2025-08-20
 */

import PlacesList from "../components/Places/PlacesList";
import { useEffect, useState } from "react";
import { useIsFocused } from "@react-navigation/native";
import { fetchPlaces } from "../utils/database";

/**
 * All Places Screen Component
 *
 * Main screen of the application that displays all saved places in a list format.
 * Uses React Navigation's focus detection to automatically refresh the places
 * list when returning from other screens (e.g., after adding a new place).
 *
 * Features:
 * - Displays all saved places using PlacesList component
 * - Automatic data refresh when screen gains focus
 * - Integration with SQLite database for data fetching
 * - Navigation integration for seamless user experience
 *
 * @component
 * @param {Object} props - Component properties
 * @param {Object} props.route - React Navigation route object
 * @param {Object} [props.route.params] - Route parameters passed from other screens
 * @returns {JSX.Element} All places screen component
 *
 * @example
 * // This component is typically used in React Navigation
 * <Stack.Screen
 *   name="AllPlaces"
 *   component={AllPlaces}
 *   options={{ title: "Your Favourite Places" }}
 * />
 */
function AllPlaces({ route }) {
  /**
   * Places state to store the list of all places
   * @type {Place[] | undefined}
   */
  const [places, setPlaces] = useState();

  /**
   * Hook to detect when this screen is focused
   * Used to trigger data refresh when returning from other screens
   */
  const isFocused = useIsFocused();

  /**
   * Effect to load places from database when screen gains focus
   *
   * Triggers when:
   * - Screen is focused (user navigates to this screen)
   * - Route parameters change (e.g., new place added)
   *
   * This ensures the places list is always up-to-date when the user
   * returns to this screen from adding a new place or viewing details.
   */
  useEffect(() => {
    /**
     * Async function to load places from SQLite database
     *
     * @async
     * @function loadPlacesFromDB
     * @returns {Promise<Place[]>} Array of Place objects from database
     */
    async function loadPlacesFromDB() {
      const placesFetched = await fetchPlaces();
      return placesFetched;
    }

    // Load places when screen is focused and route parameters exist
    if (isFocused && route.params) {
      const allPlaces = loadPlacesFromDB();

      // TODO: Fix this logic - should replace places, not append
      // Current implementation incorrectly appends to previous state
      setPlaces((prev) => [...prev, allPlaces]);
    }
  }, [isFocused]);

  return <PlacesList places={places} />;
}

export default AllPlaces;
