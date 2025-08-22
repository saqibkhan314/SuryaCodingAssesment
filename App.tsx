import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import Routes from "./src/Navigation/routes";
import DrawerNavigator from "./src/Navigation/DrawerNavigator";

const App = () => {
  return (
    <NavigationContainer>
      <DrawerNavigator />
    </NavigationContainer>
  );
};

export default App;
