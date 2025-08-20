/**
 * @fileoverview Image Picker Component
 * @description Camera integration component for capturing place images with
 * permission handling and image preview functionality.
 *
 * @author Favourite Places Team
 * @version 1.0.0
 * @since 2025-08-20
 */

import { StyleSheet, View, Alert, Image, Text } from "react-native";
import { useState } from "react";
import { Colors } from "../../constants/colors";
import OutlinedButton from "../ui/OutlinedButton";
import {
  launchCameraAsync,
  useCameraPermissions,
  PermissionStatus,
} from "expo-image-picker";

/**
 * Image Picker Component
 *
 * Provides camera functionality for capturing place images with proper
 * permission handling, image preview, and callback integration for parent components.
 *
 * Features:
 * - Camera permission request and validation
 * - Image capture with configurable camera options
 * - Real-time image preview display
 * - Error handling for permission denials
 * - Integration with expo-image-picker for consistent behavior
 *
 * @component
 * @param {Object} props - Component properties
 * @param {Function} props.onTakeImage - Callback function called when image is captured successfully
 * @returns {JSX.Element} Image picker component with preview and capture button
 *
 * @example
 * <ImagePicker
 *   onTakeImage={(imageUri) => {
 *     console.log('Image captured:', imageUri);
 *     setPlaceImage(imageUri);
 *   }}
 * />
 */
function ImagePicker({ onTakeImage }) {
  /**
   * State for storing the captured image URI
   * @type {string | null}
   */
  const [pickedImage, setPickedImage] = useState(null);

  /**
   * Camera permissions hook from expo-image-picker
   * Provides current permission status and function to request permissions
   */
  const [cameraPermissionsInfo, requestCameraPermission] =
    useCameraPermissions();

  /**
   * Verify and request camera permissions
   *
   * Handles three permission states according to expo-image-picker:
   * - UNDETERMINED: First time access, requests permission from user
   * - DENIED: Previously denied, shows informative alert to user
   * - GRANTED: Already granted, allows immediate camera access
   *
   * @async
   * @function verifyPermissions
   * @returns {Promise<boolean>} True if permissions are granted, false otherwise
   *
   * @example
   * const hasPermission = await verifyPermissions();
   * if (hasPermission) {
   *   // Proceed with camera operations
   * }
   */
  async function verifyPermissions() {
    // Handle first-time permission request
    if (cameraPermissionsInfo.status === PermissionStatus.UNDETERMINED) {
      const permissionResponse = await requestCameraPermission();
      return permissionResponse.granted;
    }

    // Handle previously denied permission
    if (cameraPermissionsInfo.status === PermissionStatus.DENIED) {
      Alert.alert(
        "Camera Permission Required",
        "Please grant camera permission for this app to be able to take photos",
        [{ text: "OK" }]
      );
      return false;
    }

    // Permission already granted
    return true;
  }

  /**
   * Handle image capture process
   *
   * Complete workflow for capturing an image:
   * 1. Verify camera permissions
   * 2. Launch camera with specified configuration
   * 3. Handle image result and update component state
   * 4. Notify parent component via callback
   *
   * Camera Configuration:
   * - allowsEditing: true (enables basic cropping/editing)
   * - aspect: [16, 9] (widescreen aspect ratio for landscape photos)
   * - quality: 0.5 (balanced quality/file size ratio)
   *
   * @async
   * @function takeImageHandler
   * @throws {Error} Camera access error or image capture failure
   *
   * @example
   * // Called when user presses the "Take Image" button
   * await takeImageHandler();
   * // Image will be captured, previewed, and callback will be triggered
   */
  async function takeImageHandler() {
    // Check permissions before accessing camera
    const hasPermission = await verifyPermissions();
    if (!hasPermission) {
      return;
    }

    try {
      // Launch camera with configuration options
      const image = await launchCameraAsync({
        allowsEditing: true,
        aspect: [16, 9],
        quality: 0.5,
      });

      console.log("Camera result:", image);

      // Handle successful image capture (not canceled)
      if (!image.canceled && image.assets && image.assets.length > 0) {
        const imageUri = image.assets[0].uri;

        // Update component state with captured image
        setPickedImage(imageUri);

        // Notify parent component of successful image capture
        if (onTakeImage) {
          onTakeImage(imageUri);
        }
      }
    } catch (error) {
      console.error("Camera error:", error);
      Alert.alert("Camera Error", "Failed to take photo. Please try again.", [
        { text: "OK" },
      ]);
    }
  }

  // Determine what to display in the image preview area
  let imagePreview = <Text>No Image Taken</Text>;
  if (pickedImage) {
    imagePreview = <Image style={styles.image} source={{ uri: pickedImage }} />;
  }

  return (
    <View>
      {/* Image preview area */}
      <View style={styles.imagePreview}>{imagePreview}</View>

      {/* Camera capture button */}
      <OutlinedButton
        title="Take Image"
        icon="camera"
        onPress={takeImageHandler}
      />
    </View>
  );
}

/**
 * Component Styles
 */
const styles = StyleSheet.create({
  /** Image preview container styling */
  imagePreview: {
    width: "100%",
    height: 200,
    marginVertical: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.primary100,
    borderRadius: 4,
  },

  /** Captured image display styling */
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 4,
  },
});

export default ImagePicker;
