/**
 * @fileoverview Color Constants for Favourite Places Application
 * @description Centralized color palette definition for consistent theming throughout
 * the application. Provides primary colors, accent colors, and neutral colors
 * following Material Design principles.
 *
 * @author Favourite Places Team
 * @version 1.0.0
 * @since 2025-08-20
 */

/**
 * Application Color Palette
 *
 * Defines a comprehensive color system with primary blues, accent yellow,
 * and neutral grays. Colors are organized by intensity levels (50-800)
 * following Material Design color naming conventions.
 *
 * Color Categories:
 * - Primary (50-800): Blue color scheme for main UI elements
 * - Accent (500): Yellow accent color for highlights and CTAs
 * - Gray (700): Dark neutral for text and backgrounds
 *
 * @constant {Object} Colors
 * @property {string} primary50 - Lightest blue (#cfeffd) - Very light backgrounds
 * @property {string} primary100 - Light blue (#a0defb) - Light backgrounds, disabled states
 * @property {string} primary200 - Medium light blue (#77cff8) - Subtle elements, hints
 * @property {string} primary400 - Medium blue (#44bdf5) - Secondary buttons, links
 * @property {string} primary500 - Main blue (#1aacf0) - Primary buttons, main brand color
 * @property {string} primary700 - Dark blue (#0570c9) - Darker elements, borders
 * @property {string} primary800 - Darkest blue (#003b88) - High contrast elements
 * @property {string} accent500 - Accent yellow (#e6b30b) - Call-to-action, highlights
 * @property {string} gray700 - Dark gray (#221c30) - Text, dark backgrounds
 *
 * @example
 * // Using colors in StyleSheet
 * const styles = StyleSheet.create({
 *   primaryButton: {
 *     backgroundColor: Colors.primary500,
 *     borderColor: Colors.primary700,
 *   },
 *   text: {
 *     color: Colors.gray700,
 *   }
 * });
 */
export const Colors = {
  primary50: "#cfeffd",
  primary100: "#a0defb",
  primary200: "#77cff8",
  primary400: "#44bdf5",
  primary500: "#1aacf0",
  primary700: "#0570c9",
  primary800: "#003b88",
  accent500: "#e6b30b",
  gray700: "#221c30",
};
