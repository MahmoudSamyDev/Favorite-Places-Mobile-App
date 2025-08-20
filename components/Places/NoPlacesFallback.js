import { View, Text, StyleSheet } from "react-native";
import { Colors } from "../../constants/colors";

function NoPlacesFallback() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        No Places Yes - Start adding some places later
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 16,
    color: Colors.primary200,
  },
});

export default NoPlacesFallback;
