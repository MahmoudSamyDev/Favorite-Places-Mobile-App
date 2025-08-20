/**
 * @fileoverview SQLite Database Operations for Favourite Places
 * @description Provides data persistence layer using SQLite for managing
 * places data including CRUD operations and database initialization.
 *
 * @author Favourite Places Team
 * @version 1.0.0
 * @since 2025-08-20
 */

import * as SQLite from "expo-sqlite";
import { Place } from "../models/place";

/**
 * SQLite database instance
 * Opens a database connection to 'places.db' for storing place data
 * @type {SQLiteDatabase}
 */
const db = SQLite.openDatabaseSync("places.db");

/**
 * Initialize the SQLite database
 *
 * Creates the places table with proper schema if it doesn't exist.
 * Configures WAL (Write-Ahead Logging) mode for better performance
 * and concurrent access handling.
 *
 * Database Schema:
 * - id: Primary key, auto-increment integer
 * - title: Place name (required)
 * - imageUri: Path to place image (required)
 * - address: Formatted address string (required)
 * - lat: Latitude coordinate (required)
 * - lng: Longitude coordinate (required)
 *
 * @async
 * @function init
 * @returns {Promise<void>} Resolves when database initialization is complete
 * @throws {Error} Database creation or configuration error
 *
 * @example
 * try {
 *   await init();
 *   console.log('Database initialized successfully');
 * } catch (error) {
 *   console.error('Database initialization failed:', error);
 * }
 */
export async function init() {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS places (
      id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
      title TEXT NOT NULL,
      imageUri TEXT NOT NULL,
      address TEXT NOT NULL,
      lat REAL NOT NULL,
      lng REAL NOT NULL
    );
  `);
}

/**
 * Insert a new place into the database
 *
 * Extracts place data and inserts it into the places table.
 * Returns the auto-generated ID of the newly created place record.
 *
 * @async
 * @function insertPlace
 * @param {Object} place - Place object containing place data
 * @param {string} place.title - Name of the place
 * @param {string} place.imageUri - URI of the place image
 * @param {string} place.address - Formatted address
 * @param {Object} place.location - Location coordinates
 * @param {number} place.location.lat - Latitude
 * @param {number} place.location.lng - Longitude
 * @returns {Promise<number>} The ID of the inserted place record
 * @throws {Error} Database insertion error or invalid data
 *
 * @example
 * const newPlace = {
 *   title: "Central Park",
 *   imageUri: "file:///path/to/image.jpg",
 *   address: "Central Park, New York, NY",
 *   location: { lat: 40.7829, lng: -73.9654 }
 * };
 * const placeId = await insertPlace(newPlace);
 * console.log(`Place created with ID: ${placeId}`);
 */
export async function insertPlace(place) {
  const { title, imageUri, address, location } = place;

  const res = await db.runAsync(
    `INSERT INTO places (title, imageUri, address, lat, lng)
     VALUES (?, ?, ?, ?, ?)`,
    title,
    imageUri,
    address,
    location.lat,
    location.lng
  );

  return res.lastInsertRowId;
}

/**
 * Retrieve all places from the database
 *
 * Fetches all place records and converts them to Place model instances
 * for consistent data structure throughout the application.
 *
 * @async
 * @function fetchPlaces
 * @returns {Promise<Place[]>} Array of Place instances
 * @throws {Error} Database query error
 *
 * @example
 * const allPlaces = await fetchPlaces();
 * console.log(`Found ${allPlaces.length} places`);
 * allPlaces.forEach(place => {
 *   console.log(`${place.title} at ${place.address}`);
 * });
 */
export async function fetchPlaces() {
  const rows = await db.getAllAsync(`SELECT * FROM places`);

  return rows.map(
    (r) =>
      new Place(
        r.title,
        r.imageUri,
        { address: r.address, lat: r.lat, lng: r.lng },
        r.id
      )
  );
}

/**
 * Retrieve a specific place by its ID
 *
 * Queries the database for a place with the given ID and returns
 * a Place instance if found, null otherwise.
 *
 * @async
 * @function fetchPlaceById
 * @param {number|string} id - The unique identifier of the place to fetch
 * @returns {Promise<Place|null>} Place instance if found, null if not found
 * @throws {Error} Database query error
 *
 * @example
 * const place = await fetchPlaceById(1);
 * if (place) {
 *   console.log(`Found place: ${place.title}`);
 * } else {
 *   console.log('Place not found');
 * }
 */
export async function fetchPlaceById(id) {
  const row = await db.getFirstAsync(`SELECT * FROM places WHERE id = ?`, id);

  if (!row) {
    return null;
  }

  return new Place(
    row.title,
    row.imageUri,
    { address: row.address, lat: row.lat, lng: row.lng },
    row.id
  );
}
