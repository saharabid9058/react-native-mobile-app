import { Stack } from "expo-router";
import { ThemeProvider, DarkTheme } from "@react-navigation/native";
import { PaperProvider } from "react-native-paper";
import { MyNetflixProvider } from "@/context/MyNetflixContext";
import { LikedProvider } from "@/context/LikedContext";
export default function RootLayout() {
  const myTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: "white",
    },
  };

  return (
    <ThemeProvider value={myTheme}>
      <PaperProvider>
        <MyNetflixProvider>
           <LikedProvider>
          <Stack
  initialRouteName="splash"
  screenOptions={{
    contentStyle: { backgroundColor: "black" },
    headerShown: false,
  }}
>
  <Stack.Screen name="splash" />
  <Stack.Screen name="(tabs)" />
  <Stack.Screen name="Details/[id]" />
</Stack>
           </LikedProvider>
        </MyNetflixProvider>
      </PaperProvider>
    </ThemeProvider>
  );
}
