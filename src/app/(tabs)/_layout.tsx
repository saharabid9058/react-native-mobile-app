import { Tabs } from "expo-router";
import { Foundation } from '@expo/vector-icons';
export default function TabsLayout() {
return (
    <Tabs screenOptions={{ headerShown: false }}>
        <Tabs.Screen
        name="index"
        options={{
            title:'Home',
            tabBarActiveTintColor: 'red',
            tabBarIcon: ({ color }) => <Foundation name="home" size={24} color={color} />
        }}
/>
<Tabs.Screen
name="Search"
options={{
    title:'Search',
    tabBarActiveTintColor: 'red',
    tabBarIcon: ({ color }) => <Foundation name="magnifying-glass" size={24} color={color} />
}}
/>
<Tabs.Screen
name="Like"
options={{
    title:'LikedItems',
    tabBarActiveTintColor: 'red',
    tabBarIcon: ({ color }) => <Foundation name="heart" size={24} color={color} />
}}
/>
<Tabs.Screen
name="MyNetflix"
options={{
    title:'My Neflix',
    tabBarActiveTintColor: 'red',
    tabBarIcon: ({ color }) => <Foundation name="torso" size={24} color={color} />
}}
/>
    </Tabs>
);
};