import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  Image,
  Dimensions,
  Animated,
  TouchableOpacity,
} from "react-native";
import mediaListRaw from "@assets/data/mediaList.json";
import MediaItem from "@/components/MediaItem";
import netflixLogo from "@assets/images/netflix.png";
import React, { useEffect, useRef, useState } from "react";
import { BackHandler } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
const carouselItems = [
  {
    id: "media-1",
    title: "Avatar: The Way of Water",
    image: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
  },
  {
    id: "media-7",
    title: "The Mandalorian",
    image: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
  },
  {
    id: "media-13",
    title: "Demon Slayer",
    image: "https://image.tmdb.org/t/p/w500/sWgBv7LV2PRoQgkxwlibdGXKz1S.jpg",
  },
];

const { width } = Dimensions.get("window");

type MediaItemType = {
  id: string;
  image: string;
  type: "MOVIE" | "TV_SERIES";
};

type MediaSection = {
  id: string;
  title: string;
  data: MediaItemType[];
};

const mediaList: MediaSection[] = mediaListRaw as MediaSection[];

export default function HomeScreen() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedTab, setSelectedTab] = useState<"ALL" | "MOVIE" | "TV-SERIES" | null>(null);
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (activeIndex + 1) % carouselItems.length;

      Animated.timing(anim, {
        toValue: nextIndex,
        duration: 700,
        useNativeDriver: false,
      }).start(() => {
        setActiveIndex(nextIndex);
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [activeIndex]);
useFocusEffect(
  React.useCallback(() => {
    const onBackPress = () => {
      if (selectedTab !== null) {
        setSelectedTab(null);
        return true; 
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener("hardwareBackPress", onBackPress);

    return () => backHandler.remove();
  }, [selectedTab])
);


  const renderCarousel = () => {
    return (
      <View style={styles.carouselWrapper}>
        {carouselItems.map((item, i) => {
          const inputRange = carouselItems.map((_, index) => index);

          const rotateY = anim.interpolate({
            inputRange,
            outputRange: inputRange.map((index) => {
              if (i === index) return "0deg";
              const diff = i - index;
              return `${diff * 60}deg`;
            }),
          });

          const translateX = anim.interpolate({
            inputRange,
            outputRange: inputRange.map((index) => {
              const diff = i - index;
              return diff * 100;
            }),
          });

          const scale = anim.interpolate({
            inputRange,
            outputRange: inputRange.map((index) =>
              i === index ? 1 : 0.7
            ),
          });

          const opacity = anim.interpolate({
            inputRange,
            outputRange: inputRange.map((index) =>
              i === index ? 1 : 0.4
            ),
          });

          return (
            <Animated.View
              key={item.id}
              style={[
                styles.cardContainer,
                {
                  transform: [
                    { perspective: 1000 },
                    { translateX },
                    { rotateY },
                    { scale },
                  ],
                  opacity,
                  zIndex: i === activeIndex ? 10 : 0,
                },
              ]}
            >
              <Image source={{ uri: item.image }} style={styles.cardImage} />
              <Text style={styles.cardTitle}>{item.title}</Text>
            </Animated.View>
          );
        })}
      </View>
    );
  };

  const getFilteredMedia = (): MediaItemType[] => {
    const flat = mediaList.flatMap((section) => section.data);
    switch (selectedTab) {
      case "MOVIE":
        return flat.filter((item) => item.type === "MOVIE");
      case "TV-SERIES":
        return flat.filter((item) => item.type === "TV_SERIES");
      case "ALL":
        return flat;
      default:
        return [];
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={selectedTab ? getFilteredMedia() : mediaList}
        keyExtractor={(item, index) => item.id || index.toString()}
        ListHeaderComponent={
          <>
            <View style={styles.topHeader}>
              <Image source={netflixLogo} style={styles.logo} />
              <View>
                <Text style={[styles.logoTextBase, styles.shadow3]}>
                  NETFLIX
                </Text>
                <Text style={[styles.logoTextBase, styles.shadow2]}>
                  NETFLIX
                </Text>
                <Text style={[styles.logoTextBase, styles.main]}>NETFLIX</Text>
              </View>
            </View>

            {renderCarousel()}
            
            <View style={styles.tabContainer}>
              {["ALL", "MOVIE", "TV-SERIES"].map((tab) => (
                <TouchableOpacity
                  key={tab}
                  onPress={() =>
                    setSelectedTab((prev) => (prev === tab ? null : tab as any))
                  }
                  style={[
                    styles.tab,
                    selectedTab === tab && styles.activeTab,
                  ]}
                >
                  <Text
                    style={[
                      styles.tabText,
                      selectedTab === tab && styles.activeTabText,
                    ]}
                  >
                    {tab}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        }
       renderItem={({ item, index }: { item: any; index: number }) =>
  selectedTab ? null : (
    <View>
      <Text style={styles.sectionTitle}>{item.title}</Text>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={item.data}
        keyExtractor={(subItem) => subItem.id}
        renderItem={({ item: HorizontalItem }) => (
          <MediaItem mediaitem={HorizontalItem} />
        )}
      />
    </View>
  )
}
ListFooterComponent={
  selectedTab && (
    <FlatList
      data={getFilteredMedia()}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.filteredItemWrapper}>
          <MediaItem mediaitem={item} />
        </View>
      )}
      numColumns={3}
      columnWrapperStyle={styles.columnWrapper}
      contentContainerStyle={styles.filteredList}
    />
  )
}     />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    paddingTop: 40,
  },
  topHeader: {
    flexDirection: "row",
    marginBottom: 10,
    alignItems: "flex-start",
  },
  logo: {
    width: 90,
    height: 60,
    resizeMode: "contain",
  },
logoTextBase: {
  position: "absolute",
  fontSize: 45,
  fontWeight: "900",
   paddingHorizontal: 15,
  letterSpacing: 2,
marginBottom: 40,
},

main: {
  color: "#af0911ff",
  textShadowColor: "Black",
  textShadowOffset: { width: 1, height: 1 },
  textShadowRadius: 2,
  transform: [{ rotate: "-1deg" }],
},

shadow2: {
  color: "#ab0303ff",
  left: 2,
  top: 1,
},

shadow3: {
  color: "marron",
  left: 8,
  top: 8,
},
  carouselWrapper: {
    height: 250,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  cardContainer: {
    position: "absolute",
    width: 300,
    alignItems: "center",
  },
  cardImage: {
    width: 280,
    height: 180,
    borderRadius: 12,
  },
  cardTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 8,
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: 17,
    color: "white",
    fontWeight: "700",
    paddingVertical: 10,
    paddingLeft: 10,
  },
  tabContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
    marginBottom: 5,
    paddingHorizontal: 10,
  },
  tab: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "gray",
  },
  activeTab: {
    backgroundColor: "#e50914",
    borderColor: "#e50914",
  },
  tabText: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
  },
  activeTabText: {
    color: "white",
  },
  filteredList: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },

  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 15,
    marginTop: 8,
  },

  filteredItemWrapper: {
    width: (width - 40) / 3, 
    marginBottom: 10,
  },

});
