import { Stack } from "expo-router";
import React from "react";
import { View , Text } from "react-native";

const RootLayout = () => {

    return (
       <Stack>
        <Stack.Screen name="index" />
        <Stack.Screen name="about />"  />
       </Stack>
    )

}

export default RootLayout;