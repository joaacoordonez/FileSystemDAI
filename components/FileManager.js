import React, { useState } from "react";
import { Button, Text, View, StyleSheet } from "react-native";
import { writeFile, readFile, deleteFile, listFiles } from "../utils/fileHelpers";

export default function FileManager() {
  const [content, setContent] = useState("");

  const handleWrite = async () => {
    const uri = await writeFile("Hola desde Expo FileSystem!");
    alert("✅ Archivo creado en: " + uri);
  };

  const handleRead = async () => {
    try {
      const data = await readFile();
      setContent(data);
    } catch {
      alert("⚠️ El archivo no existe");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteFile();
      setContent("");
      alert("🗑 Archivo eliminado");
    } catch {
      alert("⚠️ El archivo no existe");
    }
  };

  const handleList = async () => {
    const files = await listFiles();
    alert("📂 Archivos:\n" + files.join("\n"));
  };

  return (
    <View style={styles.container}>
      <Button title="Crear archivo" onPress={handleWrite} />
      <Button title="Leer archivo" onPress={handleRead} />
      <Button title="Eliminar archivo" onPress={handleDelete} />
      <Button title="Listar archivos" onPress={handleList} />
      <Text style={styles.text}>Contenido: {content}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", gap: 10, marginTop: 20 },
  text: { marginTop: 10, fontSize: 16 },
});
