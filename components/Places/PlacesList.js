import { FlatList, StyleSheet } from "react-native";
import PlaceItem from "./PlaceItem";
import NoPlacesFallback from "./NoPlacesFallback";
import { useNavigation } from "@react-navigation/native";

function PlacesList({ places }) {
  const navigation = useNavigation();

  function selectPlaceHandler(id) {
    navigation.navigate(`PlaceDetails`, {
      placeId: id,
    });
  }
  if (!places || places.length === 0) {
    return <NoPlacesFallback />;
  }

  return (
    <FlatList
      style={styles.list}
      data={places}
      keyExtractor={(item) => item.id}
      render={({ item }) => (
        <PlaceItem place={item} onSelect={selectPlaceHandler} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    margin: 24,
  },
});

export default PlacesList;
