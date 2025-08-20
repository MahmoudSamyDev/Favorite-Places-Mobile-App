/**
 * @fileoverview Location and Mapping Utilities
 * @description Google Maps integration utilities for location services,
 * map preview generation, and reverse geocoding functionality.
 *
 * @author Favourite Places Team
 * @version 1.0.0
 * @since 2025-08-20
 */

import axios from "axios";

/**
 * Google Maps API key from environment variables
 * Required for accessing Google Maps services including Static Maps and Geocoding
 * @type {string}
 * @see {@link https://developers.google.com/maps/gmp-get-started} Google Maps Platform
 */
const GoogleAPI_KEY = process.env.EXPO_PUBLIC_Goolge_API;

/**
 * Generate Google Maps Static API URL for map preview
 *
 * Creates a static map image URL with a red marker at the specified coordinates.
 * The generated image is 400x200 pixels with a zoom level of 14 for detailed view.
 *
 * @function getMapPreview
 * @param {number} lat - Latitude coordinate (-90 to 90)
 * @param {number} long - Longitude coordinate (-180 to 180)
 * @returns {string} Complete URL for Google Maps Static API image
 *
 * @example
 * const mapUrl = getMapPreview(40.7128, -74.0060);
 * // Returns: "https://maps.googleapis.com/maps/api/staticmap?center=40.7128,-74.0060&..."
 *
 * @example
 * // Using in React Native Image component
 * <Image source={{ uri: getMapPreview(place.lat, place.lng) }} />
 */
export function getMapPreview(lat, long) {
  const imgPreview = `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${long}&zoom=14&size=400x200&maptype=roadmap&markers=color:red%7Clabel:S%7C${lat},${long}&markers=color:red%7Clabel:C%7C40.718217,-73.998284&key=${GoogleAPI_KEY}&signature=YOUR_SIGNATURE`;
  return imgPreview;
}

/**
 * Reverse geocoding to convert coordinates to formatted address
 *
 * Uses Google Maps Geocoding API to convert latitude and longitude
 * coordinates into a human-readable formatted address string.
 *
 * @async
 * @function getAddress
 * @param {number} lat - Latitude coordinate (-90 to 90)
 * @param {number} lng - Longitude coordinate (-180 to 180)
 * @returns {Promise<string>} Formatted address string
 * @throws {Error} Network error, API error, or invalid response format
 *
 * @example
 * try {
 *   const address = await getAddress(40.7128, -74.0060);
 *   console.log(`Address: ${address}`);
 *   // Output: "Address: New York, NY, USA"
 * } catch (error) {
 *   console.error('Failed to get address:', error.message);
 * }
 *
 * @example
 * // Using with async/await in component
 * const handleLocationSelect = async (coordinates) => {
 *   try {
 *     const address = await getAddress(coordinates.lat, coordinates.lng);
 *     setLocationAddress(address);
 *   } catch (error) {
 *     Alert.alert('Error', 'Could not get address for this location');
 *   }
 * };
 */
export async function getAddress(lat, lng) {
  const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GoogleAPI_KEY}`;
  const res = await axios.get(url);

  const formattedAddress = res.data.results[0].formattedAddress;
  return formattedAddress;
}
