import { VideoPlayer, VideoView } from "expo-video";
import { View, StyleSheet, ActivityIndicator } from "react-native";
import { AntDesign } from '@expo/vector-icons';
import { router } from "expo-router";
import { useState } from "react";
type MediaHeaderProps = {
thumbnail: string;
trailerPlayer: VideoPlayer;
 mediaPlayer: VideoPlayer;
videoViewRef: React.RefObject<VideoView | null>;
};


export default function Header(props: MediaHeaderProps) {
  const [isTrailerLoading, setIsTrailerLoading] = useState(true);
  const { trailerPlayer, mediaPlayer, videoViewRef } = props;
 return (
    <View style={styles.container}>
   <AntDesign
   name="closecircle"
   size={24}
    color="#3b3b3b"
   style={styles.closeIcon}
    onPress={() => router.back()} />
{isTrailerLoading && (
  <View style={[StyleSheet.absoluteFill, styles.loaderContainer]}>
    <ActivityIndicator size="large" color="white" />
  </View>
)}
{!mediaPlayer.playing ? (
  <VideoView style={StyleSheet.absoluteFill} player={trailerPlayer} onFirstFrameRender={() => setIsTrailerLoading(false)} />
) : (
  <VideoView ref={videoViewRef} style={StyleSheet.absoluteFill} player={mediaPlayer}  onFullscreenExit={() => {
      mediaPlayer.pause();
      trailerPlayer.play();
    }}
  />
)}
 </View>
);
}
const styles = StyleSheet.create({
  container: {
    height: 200,
    width: '100%',
    position: 'relative',
    backgroundColor: '#000',
  },
  imageBackground: {
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.6,
  },
  closeIcon: {
    zIndex: 2,
    alignSelf: 'flex-end',
    padding: 10,
    position: 'absolute',
    top: 0,
    right: 0,
  },
  loaderContainer: {
  justifyContent: 'center',
  alignItems: 'center',
}

});
