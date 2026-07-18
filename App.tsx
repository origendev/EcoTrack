import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";

import SplashScreen from "./src/screens/SplashScreen";
import AppNavigator from "./src/navigation/AppNavigator";
import { useAuth } from "@clerk/clerk-expo";
import { setTokenGetter } from "./src/utils/authToken";
import ClerkProviderWrapper from "./src/providers/ClerkProvider";
import ThemeProvider from "./src/theme/ThemeProvider";

function AuthInitializer() {
  const { getToken } = useAuth();

  React.useEffect(() => {
    setTokenGetter(async () => {
      const token = await getToken();
      return token;
    });
  }, [getToken]);

  return null;
}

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
  <ThemeProvider>
    <NavigationContainer>
      <AuthInitializer />
      <AppNavigator />
    </NavigationContainer>
  </ThemeProvider>
</ClerkProviderWrapper>
  );
}