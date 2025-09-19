import React, { useState } from "react";
import { Button, Text, View } from "react-native";
import * as DocumentPicker from "expo-document-picker";

export default function FilePicker() {
  const [pickedFile, setPickedFile] = useState(null);

  const pickFile = async () => {
    const result = await DocumentPicker.getDocumentAsync({ copyToCacheDirectory: true });
    if (result.type === "success") {
      setPickedFile(result);
    }
  };

  return (
    <View style={{ marginTop: 20, alignItems: "center" }}>
      <Button title="Elegir archivo del dispositivo" onPress={pickFile} />
      {pickedFile && (
        <Text style={{ marginTop: 10 }}>
          📂 Archivo: {pickedFile.name} {"\n"}Ruta: {pickedFile.uri}
        </Text>
      )}
    </View>
  );
}
