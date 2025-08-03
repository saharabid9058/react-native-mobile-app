import { router, useLocalSearchParams } from "expo-router";
import { Text, FlatList, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import mediaDetailList from "@assets/data/mediaDetailedList.json";
import MediaInfo from "@/components/details/info";
import { useVideoPlayer, VideoView } from "expo-video";
import { useEffect, useRef, useState } from "react";
import Header from "@/components/details/Header";
import { Episode, MediaType } from "@/types/types";
import EpisodeList from "@/components/EpisodeList";

export default function Details() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [selectedSeason, setSelectedSeason] = useState<string>("Season 1");
  const [seasonEpisodes, setSeasonEpisodes] = useState<Episode[]>([]);

  const videoViewRef = useRef<VideoView | null>(null);
  const mediaitem = mediaDetailList.find((media) => media.id === id);

  useEffect(() => {
 if (!mediaitem || mediaitem.type !== "TV_SERIES") return;
const season = mediaitem.seasons?.find(
 (seasonitem) => seasonitem.seasonName === selectedSeason
);
 setSeasonEpisodes(season?.episodes || []);
  }, [selectedSeason]);

  if (!mediaitem) {
    return (
 <SafeAreaView style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: "white", fontSize: 16 }}>Media not found!</Text>
      </SafeAreaView>
 );
 }

const {title,description,releaseYear,ageRestriction,duration,trailer,seasons,videoUrl,type,thumbnail,} = mediaitem;
const videoSource = type === "MOVIE" ? videoUrl : seasons?.[0].episodes?.[0].videoUrl;

  if (!videoSource) {
    return (
  <SafeAreaView style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
 <Text style={{ color: "white", fontSize: 16 }}>
  No Playable Video found!
</Text>
    </SafeAreaView>
);
 }
const trailerPlayer = useVideoPlayer(trailer, (player) => {
    player.currentTime = 10;
    player.play();
});
 const mediaplayer = useVideoPlayer(videoSource, (player) => {
 player.showNowPlayingNotification = true;
  });
const onPlayMediaPressed = async (video?: string) => {
  trailerPlayer.pause();
  if (video) {
 await mediaplayer.replaceAsync(video);
 }
 router.push({
  pathname: "/media-player",
params: {
 videoUrl: encodeURIComponent(videoSource || ""),
 },
});
};
 return (
<SafeAreaView style={{ flex: 1, backgroundColor: "#000" }}>
     <Header
      thumbnail={thumbnail}
      trailerPlayer={trailerPlayer}
     mediaPlayer={mediaplayer}
    videoViewRef={videoViewRef}
      />
      <FlatList data={seasonEpisodes} renderItem={({ item }) => (
          <EpisodeList episode={item} onPlayMediaPressed={onPlayMediaPressed} />
        )}
        ListHeaderComponent={
          <View style={{ padding: 10, gap: 5 }}>
            <MediaInfo
              title={title}
              releaseYear={releaseYear}
              ageRestriction={ageRestriction}
              duration={duration}
              description={description}
              type={type as MediaType}
              nrOfSeasons={seasons?.length}
              seasons={seasons}
              selectedSeason={selectedSeason}
              setSelectedSeason={setSelectedSeason}
              onPlayMediaPressed={onPlayMediaPressed}
              thumbnail={thumbnail} 
              id={id}            />
          </View>
        }
      />
    </SafeAreaView>
  );
}
