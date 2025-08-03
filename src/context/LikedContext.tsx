import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type LikedItem = {
  id: string;
  title: string;
  videoUrl: string;
  thumbnail: string;
  description: string;
  type: "MOVIE" | "TV_SERIES";
};

type LikedContextType = {
  likedList: LikedItem[];
  addToLiked: (item: LikedItem) => void;
  removeFromLiked: (id: string) => void;
  isLiked: (id: string) => boolean;
};

const LikedContext = createContext<LikedContextType | null>(null);

const STORAGE_KEY = "@liked_list";

export const LikedProvider = ({ children }: { children: React.ReactNode }) => {
  const [likedList, setLikedList] = useState<LikedItem[]>([]);

  useEffect(() => {
    const loadLiked = async () => {
      const json = await AsyncStorage.getItem(STORAGE_KEY);
      if (json) setLikedList(JSON.parse(json));
    };
    loadLiked();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(likedList));
  }, [likedList]);

  const addToLiked = (item: LikedItem) => {
    if (!likedList.find((m) => m.id === item.id)) {
      setLikedList([...likedList, item]);
    }
  };

  const removeFromLiked = (id: string) => {
    setLikedList(likedList.filter((item) => item.id !== id));
  };

  const isLiked = (id: string) => likedList.some((item) => item.id === id);

  return (
    <LikedContext.Provider value={{ likedList, addToLiked, removeFromLiked, isLiked }}>
      {children}
    </LikedContext.Provider>
  );
};

export const useLiked = () => useContext(LikedContext)!;
