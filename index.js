/**
 * @fileoverview Entry Point for Favourite Places React Native Application
 * @description This file serves as the main entry point for the Expo React Native application.
 * It registers the root App component and ensures proper environment setup for both
 * Expo Go and native builds.
 *
 * @author Favourite Places Team
 * @version 1.0.0
 * @since 2025-08-20
 */

import { registerRootComponent } from "expo";
import App from "./App";

/**
 * Register the root component for the Expo application
 *
 * This function performs the following operations:
 * - Calls AppRegistry.registerComponent('main', () => App)
 * - Ensures proper environment setup for Expo Go
 * - Configures the app for native builds
 * - Handles platform-specific initialization
 *
 * @see {@link https://docs.expo.dev/versions/latest/sdk/register-root-component/} Expo registerRootComponent documentation
 */
registerRootComponent(App);
