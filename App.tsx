import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";

import SplashScreen from "./src/screens/SplashScreen";
import AppNavigator from "./src/navigation/AppNavigator";

import ClerkProviderWrapper from "./src/providers/ClerkProvider";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <ClerkProviderWrapper>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </ClerkProviderWrapper>
  );
}