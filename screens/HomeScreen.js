import React from "react";
import { View, Text, ScrollView } from "react-native";
import FileManager from "../components/FileManager";
import FilePicker from "../components/FilePicker";

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 20, textAlign: "center", marginBottom: 20 }}>
        📂 Acceso al FileSystem con Expo
      </Text>
      <FileManager />
      <FilePicker />
    </ScrollView>
  );
}
