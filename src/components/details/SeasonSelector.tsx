import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Entypo } from "@expo/vector-icons";
import { Menu } from "react-native-paper";
import { Season } from "@/types/types";


type SeasonSelectorProps={
  seasons: Season[];
  selectedSeason: string;
  setSelectedSeason: React.Dispatch<React.SetStateAction<string>>
}
export default function SeasonSelector(props: SeasonSelectorProps) {
  const {selectedSeason, seasons, setSelectedSeason} = props;
  const [visible, setVisible] = useState(false);
 const onHandleSeasonChange = (newSeason: string) =>{
  setSelectedSeason(newSeason);
  setVisible(false);
 }
  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  return (
  
      <View style={styles.container}>
        <Menu
          visible={visible}
          onDismiss={closeMenu}
          anchorPosition="bottom"
          anchor={
            <View style={{ position: "relative" }}>
              <Pressable
                style={styles.anchorContainer}
                onPress={visible ? closeMenu : openMenu}
              >
                <Text style={styles.anchorText}>{selectedSeason}</Text>
                <Entypo
                  name={visible ? "chevron-thin-up" : "chevron-thin-down"}
                  size={15}
                  color="gray"
                />
              </Pressable>
            </View>
          }
          contentStyle={styles.menuContent}
        >
      {seasons?.map((season) => (
        <Menu.Item key={season.seasonName} title={season.seasonName} titleStyle={styles.styleTitle} onPress={() => onHandleSeasonChange(season.seasonName)}/>
      ))}
        </Menu>
      </View>
 
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    paddingHorizontal: 16,
    alignItems: "flex-start",
  },
  anchorContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1a1515ff",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  anchorText: {
    color: "white",
    marginRight: 6,
    fontSize: 14,
    fontWeight: "bold",
  },
  menuContent: {
    backgroundColor: "#272424ff",
    marginTop: 10,
    borderRadius: 10,
  },
  styleTitle: {
    color: 'white',
  
  }
});
