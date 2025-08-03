import { Episode } from "@/types/types";
import { View, Text, Image, StyleSheet, Pressable } from "react-native";

type EpisodeListProps = {
  episode: Episode;
  onPlayMediaPressed: (video?: string, episodeId?: string) => Promise<void>;
};

export default function EpisodeList({
  episode,
  onPlayMediaPressed,
}: EpisodeListProps) {
  const {
    id,
    episodeThumbnail,
    episodeDescription,
    episodeNumber,
    episodeTitle,
    duration,
    videoUrl,
  } = episode;

  return (
    <Pressable onPress={() => onPlayMediaPressed(videoUrl, id)}>
      <View style={styles.episodeCard}>
        <Image source={{ uri: episodeThumbnail }} style={styles.thumbnail} />
        <View style={styles.info}>
          <Text style={styles.title}>
            Episode {episodeNumber}: {episodeTitle}
          </Text>
          <Text style={styles.description}>{episodeDescription}</Text>
          <Text style={styles.duration}>Duration: {duration} mins</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  episodeCard: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    backgroundColor: "#222",
    padding: 10,
    borderRadius: 10,
    height: 100,
  },
  thumbnail: {
    width: 150,
    height: 100,
    borderRadius: 6,
  },
  info: {
    marginLeft: 10,
    flexShrink: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
  description: {
    fontSize: 12,
    color: "#aaa",
    marginTop: 2,
  },
  duration: {
    fontSize: 12,
    color: "#bbb",
    marginTop: 4,
  },
});
