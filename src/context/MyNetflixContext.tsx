import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type MediaItem = {
  id: string;
  title: string;
  videoUrl: string;
  thumbnail: string;
  description: string;
  type: "MOVIE" | "TV_SERIES";
};

type MyNetflixContextType = {
  myList: MediaItem[];
  addToList: (item: MediaItem) => void;
  removeFromList: (id: string) => void;
  isInList: (id: string) => boolean;
};

const STORAGE_KEY = "MY_NETFLIX_LIST";

const MyNetflixContext = createContext<MyNetflixContextType | null>(null);

export const MyNetflixProvider = ({ children }: { children: React.ReactNode }) => {
  const [myList, setMyList] = useState<MediaItem[]>([]);

  useEffect(() => {
    const loadMyList = async () => {
      try {
        const storedList = await AsyncStorage.getItem(STORAGE_KEY);
        if (storedList) {
          setMyList(JSON.parse(storedList));
        }
      } catch (error) {
        console.error("Failed to load My Netflix list:", error);
      }
    };

    loadMyList();
  }, []);

  useEffect(() => {
    const saveMyList = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(myList));
      } catch (error) {
        console.error("Failed to save My Netflix list:", error);
      }
    };

    saveMyList();
  }, [myList]);

  const addToList = (item: MediaItem) => {
    if (!myList.find((m) => m.id === item.id)) {
      setMyList((prev) => [...prev, item]);
    }
  };

  const removeFromList = (id: string) => {
    setMyList((prev) => prev.filter((item) => item.id !== id));
  };

  const isInList = (id: string) => myList.some((item) => item.id === id);

  return (
    <MyNetflixContext.Provider value={{ myList, addToList, removeFromList, isInList }}>
      {children}
    </MyNetflixContext.Provider>
  );
};

export const useMyNetflix = () => useContext(MyNetflixContext)!;
