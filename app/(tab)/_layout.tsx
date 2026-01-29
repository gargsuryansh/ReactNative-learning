import { Stack, Tabs } from "expo-router";
import React from "react";
import { View, Text } from "react-native";

const TabRoot = () => {
  return (
    <Tabs>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="profile" />
      <Tabs.Screen name="about" />
    </Tabs>
  );
};

export default TabRoot;
