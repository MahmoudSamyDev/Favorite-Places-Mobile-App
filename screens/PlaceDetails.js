import { View, Text, StyleSheet, ScrollView, Image, Alert } from "react-native";
import OutlinedButton from "../components/ui/OutlinedButton";
import { Colors } from "../constants/colors";
import { useEffect, useState } from "react";
import { fetchPlaceById } from "../utils/database";

function PlaceDetails({ route, navigation }) {
  const [placeDetails, setPlaceDetails] = useState();
  function showOnMapHandler() {
    navigation.navigation("Map", {
      initialLat: placeDetails.location.lat,
      initialLng: placeDetails.location.lng,
    });
  }

  const selectedPlaceId = route.params.placeId;
  useEffect(() => {
    async function fetchPlaceDetails() {
      try {
        const placeFetched = await fetchPlaceById(selectedPlaceId);
        setPlaceDetails(placeFetched);
        navigation.setOptions({
          title: placeDetails.title,
        });
      } catch {
        Alert.alert(`Unable to fetch this place from the databse`);
      }
    }

    fetchPlaceDetails();
    // Use ID to fetch
  }, [selectedPlaceId]);

  if (!placeDetails) {
    return <View>Loadin ...</View>;
  }
  return (
    <ScrollView>
      <Image source={{ uri: placeDetails.imageUri }} style={styles.image} />
      <View style={styles.locationContainer}>
        <View style={styles.addressContainer}>
          <Text style={styles.address}>{placeDetails.address}</Text>
        </View>
        <OutlinedButton
          title="View On Map"
          icon="Map"
          onPress={showOnMapHandler}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  image: {
    height: "35%",
    minHeight: 300,
    width: "100%",
  },
  locationContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  addressContainer: {
    padding: 20,
  },
  address: {
    color: Colors.primary500,
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default PlaceDetails;
