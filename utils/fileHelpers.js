import * as FileSystem from "expo-file-system";

const fileUri = FileSystem.documentDirectory + "ejemplo.txt";

export async function writeFile(content) {
  await FileSystem.writeAsStringAsync(fileUri, content);
  return fileUri;
}

export async function readFile() {
  return await FileSystem.readAsStringAsync(fileUri);
}

export async function deleteFile() {
  await FileSystem.deleteAsync(fileUri);
}

export async function listFiles() {
  return await FileSystem.readDirectoryAsync(FileSystem.documentDirectory);
}
