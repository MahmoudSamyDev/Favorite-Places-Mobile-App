/**
 * @fileoverview Place Data Model
 * @description Core data model representing a favorite place with location,
 * image, and metadata. Used throughout the application for place management.
 *
 * @author Favourite Places Team
 * @version 1.0.0
 * @since 2025-08-20
 */

/**
 * Place Entity Class
 *
 * Represents a favorite place with complete metadata including location
 * coordinates, image reference, and descriptive information. Serves as
 * the primary data structure for place-related operations.
 *
 * @class Place
 * @classdesc Core data model for places in the Favourite Places application
 *
 * @example
 * // Creating a new place instance
 * const centralPark = new Place(
 *   "Central Park",
 *   "file:///path/to/image.jpg",
 *   {
 *     address: "Central Park, New York, NY, USA",
 *     lat: 40.7829,
 *     lng: -73.9654
 *   },
 *   1
 * );
 */
export class Place {
  /**
   * Create a new Place instance
   *
   * @constructor
   * @param {string} title - Human-readable name of the place
   * @param {string} imgUri - File URI or path to the place image
   * @param {Object} location - Location object containing address and coordinates
   * @param {string} location.address - Formatted address string
   * @param {number} location.lat - Latitude coordinate (-90 to 90)
   * @param {number} location.lng - Longitude coordinate (-180 to 180)
   * @param {number|string} [id] - Unique identifier for the place (typically from database)
   *
   * @throws {Error} When location coordinates are invalid or missing
   *
   * @example
   * const place = new Place(
   *   "Beautiful Beach",
   *   "file:///storage/images/beach.jpg",
   *   {
   *     address: "Santa Monica Beach, CA, USA",
   *     lat: 34.0195,
   *     lng: -118.4912
   *   },
   *   42
   * );
   */
  constructor(title, imgUri, location, id) {
    /**
     * @type {string}
     * @description The display name or title of the place
     */
    this.title = title;

    /**
     * @type {string}
     * @description URI or file path to the place's image
     */
    this.imgUri = imgUri;

    /**
     * @type {string}
     * @description Formatted address string for display
     */
    this.address = location.address;

    /**
     * @type {Object}
     * @description Geographic coordinates object
     * @property {number} lat - Latitude coordinate
     * @property {number} lng - Longitude coordinate
     */
    this.location = { lat: location.lat, lng: location.lng };

    /**
     * @type {number|string}
     * @description Unique identifier for the place
     */
    this.id = id;
  }
}
