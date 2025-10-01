import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { Settings } from "../store/settings";

export default function SettingsScreen() {
  const [url, setUrl] = useState(Settings.backendUrl);

  const save = () => {
    try {
      Settings.backendUrl = url;
      Alert.alert("Saved", "Backend URL updated. Restart the app to apply.");
    } catch (e: any) {
      Alert.alert("Error", e?.message ?? "Failed to save.");
    }
  };

  return (
    <View style={{ padding: 16, flex: 1, backgroundColor: "#f2f4f7" }}>
      <Text style={{ fontSize: 24, fontWeight: "600", marginBottom: 12 }}>Settings</Text>
      <Text style={{ marginBottom: 8 }}>Backend URL</Text>
      <TextInput
        value={url}
        onChangeText={setUrl}
        autoCapitalize="none"
        autoCorrect={false}
        placeholder="http://YOUR-IP:5000"
        style={{
          borderWidth: 1, borderColor: "#ccc", padding: 12,
          borderRadius: 12, marginBottom: 12, backgroundColor: "#fff"
        }}
      />
      <Button title="Save" onPress={save} />
      <Text style={{ marginTop: 16, color: "#555" }}>
        Tip: On a real device, use your computer’s LAN IP for the Flask server (e.g. http://192.168.x.x:5000).
      </Text>
    </View>
  );
}
