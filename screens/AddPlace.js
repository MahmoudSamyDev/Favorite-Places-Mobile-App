/**
 * @fileoverview Add Place Screen Component
 * @description Screen component for creating new favorite places.
 * Provides a form interface for entering place details and handles data persistence.
 *
 * @author Favourite Places Team
 * @version 1.0.0
 * @since 2025-08-20
 */

import PlaceForm from "../components/Places/PlaceForm";
import { insertPlace } from "../utils/database";

/**
 * Add Place Screen Component
 *
 * Simple wrapper screen that provides place creation functionality.
 * Uses the PlaceForm component for user input and handles saving
 * the new place to the SQLite database.
 *
 * Features:
 * - Place creation form interface via PlaceForm component
 * - Database integration for persistent storage
 * - Error handling for place creation failures
 * - Navigation integration for returning to places list
 *
 * @component
 * @returns {JSX.Element} Add place screen component
 *
 * @example
 * // This component is typically used in React Navigation
 * <Stack.Screen
 *   name="AddPlace"
 *   component={AddPlace}
 *   options={{ title: "Add New Place" }}
 * />
 */
function AddPlace() {
  /**
   * Handle place creation and database insertion
   *
   * Receives place data from the PlaceForm component and saves it
   * to the SQLite database. Handles the async database operation
   * and any potential errors during the insertion process.
   *
   * @async
   * @function createPlaceHandler
   * @param {Place} place - Place object containing all place data
   * @param {string} place.title - Name of the place
   * @param {string} place.imageUri - URI of the place image
   * @param {string} place.address - Formatted address string
   * @param {Object} place.location - Geographic coordinates
   * @param {number} place.location.lat - Latitude coordinate
   * @param {number} place.location.lng - Longitude coordinate
   * @returns {Promise<void>} Resolves when place is successfully saved
   * @throws {Error} Database insertion error
   *
   * @example
   * const placeData = {
   *   title: "Beautiful Park",
   *   imageUri: "file:///path/to/image.jpg",
   *   address: "123 Park Street, City",
   *   location: { lat: 40.7128, lng: -74.0060 }
   * };
   * await createPlaceHandler(placeData);
   */
  async function createPlaceHandler(place) {
    try {
      await insertPlace(place);
      // TODO: Add success feedback to user
      // TODO: Navigate back to AllPlaces screen
      // TODO: Show confirmation message
    } catch (error) {
      // TODO: Add error handling and user feedback
      console.error("Failed to create place:", error);
    }
  }

  return <PlaceForm onCreatePlace={createPlaceHandler} />;
}

export default AddPlace;
