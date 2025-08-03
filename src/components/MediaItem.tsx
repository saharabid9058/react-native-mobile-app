
import { Image, StyleSheet, Pressable } from "react-native";
import { MediaListData } from "@/types/types";
import { Link } from "expo-router";

type MediaItemProps = {
mediaitem: MediaListData;
};
export default function MediaItem({ mediaitem }: MediaItemProps) {
return (
 <Link href={`/Details/${mediaitem.id}`} asChild>
    <Pressable style={styles.container}>
<Image source={{ uri: mediaitem.image }} style={styles.image} />
</Pressable>
</Link>
);
}

const styles = StyleSheet.create({
container: {
    width: 120, 
    height: 180,
    marginRight: 8,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#333", 
  },
image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
});
