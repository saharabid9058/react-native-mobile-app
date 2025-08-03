import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  Image,
  ScrollView,
  StyleSheet,
  Keyboard,
  BackHandler,
} from "react-native";
import { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import mediaDetailList from "@assets/data/mediaDetailedList.json";
import { useRouter, useLocalSearchParams, useFocusEffect } from "expo-router";
import React from "react";
import netflixLogo from "@assets/images/netflix.png";

const genres = [
  "Action",
  "Comedy",
  "Drama",
  "Romance",
  "Sci-Fi",
  "Horror",
  "Thriller",
  "Fantasy",
];

const STORAGE_KEY = "RECENT_SEARCHES";

export default function Search() {
  const [query, setQuery] = useState<string>("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const router = useRouter();
  const params = useLocalSearchParams();

  useEffect(() => {
    const loadSearches = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          setRecentSearches(JSON.parse(stored));
        }
      } catch (err) {
        console.error("Error loading recent searches", err);
      }
    };
    loadSearches();
  }, []);

  const saveRecentSearches = async (updatedSearches: string[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedSearches));
    } catch (err) {
      console.error("Error saving recent searches", err);
    }
  };

  const addToRecentSearches = (text: string) => {
    const trimmed = text.trim();
    if (trimmed && !recentSearches.includes(trimmed)) {
      const updated = [trimmed, ...recentSearches].slice(0, 5);
      setRecentSearches(updated);
      saveRecentSearches(updated);
    }
  };

  const handleSubmitEditing = () => {
    addToRecentSearches(query);
    Keyboard.dismiss();
  };

  const handleBadgeTap = (text: string) => {
    setQuery(text);
  };

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        if (query.length > 0) {
          setQuery("");
          return true;
        }
        return false;
      };
      const subscription = BackHandler.addEventListener("hardwareBackPress", onBackPress);
      return () => subscription.remove();
    }, [query])
  );

  const filteredResults = mediaDetailList.filter((item) => {
    const lowerQuery = query.toLowerCase();
    if (item.type === "MOVIE") {
      return (
        item.title.toLowerCase().includes(lowerQuery) ||
        item.description?.toLowerCase().includes(lowerQuery)
      );
    } else if (item.type === "TV_SERIES") {
      const seasonMatch = item.seasons?.some((season) => {
        const seasonName = season.seasonName?.toLowerCase() || "";
        const episodeMatch = season.episodes?.some((ep) => {
          return (
            ep.episodeTitle?.toLowerCase().includes(lowerQuery) ||
            ep.episodeNumber?.toString().includes(lowerQuery)
          );
        });
        return seasonName.includes(lowerQuery) || episodeMatch;
      });
      return item.title.toLowerCase().includes(lowerQuery) || seasonMatch;
    }
    return false;
  });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "black" }}>
      <View style={styles.container}>
        <View style={styles.topHeader}>
          <Image source={netflixLogo} style={styles.logo} />
          <View>
            <Text style={[styles.logoTextBase, styles.shadow3]}>NETFLIX</Text>
            <Text style={[styles.logoTextBase, styles.shadow2]}>NETFLIX</Text>
            <Text style={[styles.logoTextBase, styles.main]}>NETFLIX</Text>
          </View>
        </View>

        <TextInput
          placeholder="Search movies, series, episodes..."
          placeholderTextColor="#888"
          style={styles.input}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSubmitEditing}
          returnKeyType="search"
        />

        {query.length === 0 && (
          <>
            {recentSearches.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>🕘 Recent Searches</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {recentSearches.map((term, idx) => (
                    <Pressable
                      key={idx}
                      onPress={() => handleBadgeTap(term)}
                      style={styles.badge}
                    >
                      <Text style={styles.badgeText}>{term}</Text>
                    </Pressable>
                  ))}
                </ScrollView>
              </View>
            )}

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🎨 Categories</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {genres.map((genre, index) => (
                  <Pressable
                    key={index}
                    onPress={() => handleBadgeTap(genre)}
                    style={styles.badge}
                  >
                    <Text style={styles.badgeText}>{genre}</Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🔥 Popular Now</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {mediaDetailList.slice(0, 10).map((item) => (
                  <Pressable
                    key={item.id}
                    onPress={() => {
                      addToRecentSearches(item.title);
                      router.push({ pathname: `/Details/${item.id}`, params: { q: query } });
                    }}
                    style={styles.popularCard}
                  >
                    <Image source={{ uri: item.thumbnail }} style={styles.popularImage} />
                    <Text style={styles.popularTitle}>{item.title}</Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          </>
        )}

        {query.length > 0 && (
          filteredResults.length > 0 ? (
            <FlatList
              data={filteredResults}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => {
                    addToRecentSearches(item.title);
                    router.push({ pathname: `/Details/${item.id}`, params: { q: query } });
                  }}
                  style={styles.card}
                >
                  <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} resizeMode="cover" />
                  <View style={{ flex: 1, paddingLeft: 10 }}>
                    <Text style={styles.cardType}>{item.type}</Text>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                  </View>
                </Pressable>
              )}
              contentContainerStyle={styles.resultsWrapper}
            />
          ) : (
            <View style={styles.noResultContainer}>
              <Text style={styles.noResultText}>
                ❌ No movies, series, seasons, or episodes found.
              </Text>
            </View>
          )
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    backgroundColor: "black",
    flex: 1,
  },
  topHeader: {
    flexDirection: "row",
    marginBottom: 10,
    alignItems: "flex-start",
  },
  logo: {
    width: 50,
    height: 60,
    resizeMode: "contain",
  },
logoTextBase: {
  position: "absolute",
  fontSize: 45,
  fontWeight: "900",
   paddingHorizontal: 40,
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
  input: {
    backgroundColor: "#222",
    color: "white",
    borderRadius: 10,
    padding: 14,
    marginBottom: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#444",
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    color: "white",
    fontSize: 16,
    marginBottom: 8,
    fontWeight: "bold",
  },
  badge: {
    backgroundColor: "#333",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#555",
  },
  badgeText: {
    color: "#f5f5f5",
    fontSize: 14,
  },
  popularCard: {
    marginRight: 12,
    alignItems: "center",
    width: 100,
  },
  popularImage: {
    width: 100,
    height: 140,
    borderRadius: 8,
    marginBottom: 5,
  },
  popularTitle: {
    color: "#eee",
    fontSize: 12,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#1e1e1e",
    borderRadius: 12,
    padding: 10,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  thumbnail: {
    width: 80,
    height: 100,
    borderRadius: 8,
  },
  cardType: {
    color: "#f44336",
    fontSize: 12,
    marginBottom: 4,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  cardTitle: {
    color: "white",
    fontSize: 15,
    fontWeight: "500",
    flexWrap: "wrap",
  },
  resultsWrapper: {
    paddingBottom: 40,
  },
  noResultContainer: {
    alignItems: "center",
    marginTop: 50,
  },
  noResultText: {
    color: "#aaa",
    fontSize: 16,
  },
});
