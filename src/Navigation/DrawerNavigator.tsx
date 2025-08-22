import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import Cards1Screen from "../screens/Cards1Screen";
import Cards2Screen from "../screens/Cards2Screen";

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerTitleAlign: "center",
        drawerType: "front",
      }}
    >
      <Drawer.Screen name="Cards 1" component={Cards1Screen} />
      <Drawer.Screen name="Cards 2" component={Cards2Screen} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
