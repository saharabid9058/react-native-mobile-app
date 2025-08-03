import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from "react-native";
import { useLiked } from "@/context/LikedContext";
import { router } from "expo-router";

export default function Like() {
  const { likedList } = useLiked();

  const handlePress = (item: any) => {
    router.push({
      pathname: "/Details/[id]",
      params: { id: item.id },
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: "black", padding: 16 }}>
      <Text style={{ color: "white", fontSize: 20, marginBottom: 12 }}>Liked Items</Text>
      <FlatList
        data={likedList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handlePress(item)} style={styles.card}>
            {item.thumbnail ? (
              <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
            ) : (
              <View style={[styles.thumbnail, styles.thumbnailFallback]}>
                <Text style={{ color: "gray", fontSize: 10 }}>No Image</Text>
              </View>
            )}
            <View style={styles.textContainer}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.description} numberOfLines={4}>{item.description}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
    backgroundColor: "#1c1c1c",
    borderRadius: 8,
    overflow: "hidden",
    padding: 8,
  },
  thumbnail: {
    width: 100,
    height: 120,
    borderRadius: 4,
    resizeMode: "cover",
    marginRight: 10,
  },
  thumbnailFallback: {
    backgroundColor: "#333",
    justifyContent: "center",
    alignItems: "center",
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  description: {
    color: "gray",
    fontSize: 14,
    marginTop: 4,
  },
});
