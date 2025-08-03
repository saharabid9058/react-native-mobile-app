import React, { useState } from "react";
import { useMyNetflix } from "@/context/MyNetflixContext";
import { View,Text, StyleSheet, ScrollView, Pressable, TouchableOpacity,} from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { AntDesign, Entypo } from "@expo/vector-icons";
import SeasonSelector from "./SeasonSelector";
import { useLiked } from "@/context/LikedContext"; 

type Episode = {
  id: string;
  episodeTitle: string;
  episodeDescription: string;
  episodeNumber: number;
  duration: number;
  episodeThumbnail: string;
  videoUrl: string;
};

type Season = {
  seasonName: string;
  episodes: Episode[];
};

type InfoProps = {
  id: string
  title: string;
  releaseYear: number;
  ageRestriction: string;
  duration?: number;
  description: string;
  type: "MOVIE" | "TV_SERIES";
  nrOfSeasons?: number;
  seasons?: Season[];
  selectedSeason: string;
  thumbnail: string
  setSelectedSeason: React.Dispatch<React.SetStateAction<string>>;
   onPlayMediaPressed: (video?: string, episodeId?: string) => Promise<void>;
};

export default function Info(props: InfoProps) {
const {title,releaseYear,ageRestriction,duration,description,type,nrOfSeasons,seasons = [],} = props;
  
  const { selectedSeason, setSelectedSeason } = props;
const { addToList, removeFromList, isInList } = useMyNetflix();

  const isAdded = isInList(props.id);

  const handleAddToList = () => {
  const firstEpisode = seasons?.[0]?.episodes?.[0];

  const mediaItem = {
    id: props.id,
    title,
    type,
    description,
    videoUrl: firstEpisode?.videoUrl || "",
    thumbnail:
  type === "MOVIE"
    ? props.thumbnail || "https://via.placeholder.com/150"
    : firstEpisode?.episodeThumbnail || "https://via.placeholder.com/150",
  };

  if (isAdded) {
    removeFromList(props.id);
  } else {
    addToList(mediaItem);
  }
};

const { addToLiked: addToFavorites, removeFromLiked: removeFromFavorites, isLiked: isFavorited } = useLiked();
const isItemFavorited = isFavorited(props.id); 


const toggleFavoriteStatus = () => {
  const firstEpisode = props.seasons?.[0]?.episodes?.[0];

  const favoriteItem = {
    id: props.id,
    title: props.title,
    description: props.description,
    type: props.type,
    videoUrl: firstEpisode?.videoUrl || "",
    thumbnail:
      props.type === "MOVIE"
        ? props.thumbnail || "https://via.placeholder.com/150"
        : firstEpisode?.episodeThumbnail || "https://via.placeholder.com/150",
  };

  if (isItemFavorited) {
    removeFromFavorites(props.id);
  } else {
    addToFavorites(favoriteItem);
  }
};


  return (
   <ScrollView>
 <View>
 <View style={{ paddingHorizontal: 16, paddingTop: 16 }}>
  <Text style={styles.title}>{title}</Text>
</View>
 </View>
<Pressable onPress={() => props.onPlayMediaPressed()} style={styles.playButton}>
  <Text style={styles.playButtonText}>▶ Play</Text>
</Pressable>
  <View style={styles.detailsContainer}>
 <Text style={styles.description}>{description}</Text>
    <View style={styles.infoRow}>
    <Text style={styles.infoText}>Year: {releaseYear}</Text>
    <Text style={styles.infoText}>{ageRestriction}</Text>
<Text style={styles.infoText}>{type === "MOVIE"? `${duration ?? "N/A"} min`: `${nrOfSeasons ?? "?"} seasons`}
          </Text>
        </View>
      </View>
      <View style={styles.actionButtons}>
 <TouchableOpacity onPress={toggleFavoriteStatus}>
  <AntDesign name="heart" size={24} color={isItemFavorited ? "red" : "white"} />
</TouchableOpacity>
  <TouchableOpacity onPress={() => console.log("Share pressed")}>
    <Feather name="share-2" size={24} color="white" />
  </TouchableOpacity>

  <TouchableOpacity onPress={handleAddToList}>
          {isAdded ? (
            <AntDesign name="check" size={26} color="green" />
          ) : (
            <Entypo name="plus" size={26} color="white" />
          )}
        </TouchableOpacity>
</View>
{(type === 'TV_SERIES' && !! seasons) && (
  <SeasonSelector 
    seasons={seasons}
    selectedSeason={selectedSeason}
    setSelectedSeason={setSelectedSeason}
    />
)}
    </ScrollView>
  );
  
}

const styles = StyleSheet.create({
  titleContainer: {
    position: "absolute",
    bottom: 10,
    left: 10,
  },
  title: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  playButton: {
    backgroundColor: "red",
    margin: 16,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  playButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  detailsContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  description: {
    color: "white",
    marginVertical: 8,
    fontSize: 14,
  },
  infoRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  infoText: {
    color: "gray",
    marginRight: 12,
    fontSize: 12,
  },
actionButtons: {
  flexDirection: "row",
  justifyContent: "space-around",
  marginHorizontal: 16,
  marginTop: 12,
},
});
