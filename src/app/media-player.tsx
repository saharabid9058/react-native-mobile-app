import { useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, View, Text } from "react-native";
import { VideoView, useVideoPlayer } from "expo-video";

export default function MediaPlayerScreen() {
const { videoUrl } = useLocalSearchParams<{ videoUrl: string }>();
if (!videoUrl) {
    return (
      <SafeAreaView style={styles.centered}>
    <Text style={{ color: "white" }}>No video URL found</Text>
   </SafeAreaView>
);
}
const decodedUrl = decodeURIComponent(videoUrl);
const player = useVideoPlayer(decodedUrl, (player) => {
 player.play();
player.showNowPlayingNotification = true;
});
return (
<View style={styles.container}>
<VideoView player={player} style={StyleSheet.absoluteFill} />
    </View>
);
}
const styles = StyleSheet.create({
  container: {
 flex: 1,
 backgroundColor: "black",
},
centered: {
 flex: 1,
justifyContent: "center",
alignItems: "center",
backgroundColor: "black",
},
});
