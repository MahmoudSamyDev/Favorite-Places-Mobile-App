import { View, StyleSheet, Alert, Image, Text } from "react-native";
import { useState, useEffect } from "react";
import { getAddress } from "../../utils/location";
import OutlinedButton from "../ui/OutlinedButton";
import { Colors } from "../../constants/colors";
import {
  getCurrentPositionAsync,
  useForegroundPermissions,
  PermissionStatus,
} from "expo-location";
import { getMapPreview } from "../../utils/location";
import {
  useNavigation,
  useRoute,
  useIsFocused,
} from "@react-navigation/native";

function LocationPicker({ onPickLocation }) {
  const navigation = useNavigation();
  const route = useRoute();
  const isFocused = useIsFocused();
  const [locationPermissionInfo, requestLocationPermission] =
    useForegroundPermissions();
  const [pickedLocation, setPickedLocation] = useState(null);

  useEffect(() => {
    if (isFocused && route.params) {
      const mapPickedLocation = route.params?.location;
      setPickedLocation(mapPickedLocation);
    }
  }, [route, isFocused]);

  useEffect(() => {
    async function handleLocation() {
      if (pickedLocation) {
        try {
          const address = await getAddress(
            pickedLocation.lat,
            pickedLocation.lng
          );
          onPickLocation({ ...pickedLocation, address });
        } catch {
          Alert.alert(`Error, try again later, or check your api key`);
        }
      }
    }
  }, [pickedLocation, onPickLocation]);
  async function verifyPermissions() {
    if (locationPermissionInfo.status === PermissionStatus.UNDETERMINED) {
      const permissionResponse = await requestLocationPermission();

      return permissionResponse.granted;
    }
    if (locationPermissionInfo.status === PermissionStatus.DENIED) {
      Alert.alert(
        `Please grand location permisson for this app to be able to Save your favourite places`
      );
      return false;
    }

    return true;
  }
  async function getLocationHanlder() {
    const hasPermission = await verifyPermissions();
    if (!hasPermission) {
      return;
    }
    const userLocation = await getCurrentPositionAsync();
    setPickedLocation({
      lat: userLocation.coords.latitude,
      lng: userLocation.coords.longitude,
    });
  }
  function pickOnMapHandler() {
    navigation.navigate("Map");
  }

  let locationPreview = <Text>No Location Picked Yet</Text>;

  if (pickedLocation) {
    locationPreview = (
      <Image
        source={{
          uri: getMapPreview(pickedLocation.lat, pickedLocation.lng),
        }}
        style={styles.mapPreviewImg}
      />
    );
  }
  return (
    <View>
      <View style={styles.mapPreview}>{locationPreview}</View>
      <View style={styles.actions}>
        <OutlinedButton
          icon="location"
          title="Locate User"
          onPress={getLocationHanlder}
        />
        <OutlinedButton
          icon="map"
          title="Pick on Map"
          onPress={pickOnMapHandler}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapPreview: {
    width: "100%",
    height: 200,
    marginVertical: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.primary100,
    borderRadius: 4,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  mapPreviewImg: {
    width: "100%",
    height: "100%",
  },
});

export default LocationPicker;
