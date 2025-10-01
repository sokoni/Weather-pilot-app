import React, { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, Button, Alert } from "react-native";
import * as Location from "expo-location";
import { fetchLocalWeather } from "../api/client";
import Card from "../components/Card";

export default function HomeScreen({ navigation }: any) {
  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState<any>(null);

  const load = async () => {
    try {
      setLoading(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission needed", "Location permission is required.");
        return;
      }
      const pos = await Location.getCurrentPositionAsync({});
      const data = await fetchLocalWeather(pos.coords.latitude, pos.coords.longitude);
      setWeather(data);
    } catch (e: any) {
      Alert.alert("Error", e?.message ?? "Failed to load weather.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <View style={{ padding: 16, flex: 1, backgroundColor: "#f2f4f7" }}>
      <Text style={{ fontSize: 24, fontWeight: "600", marginBottom: 12 }}>Local Weather</Text>
      {loading && <ActivityIndicator />}
      {!loading && weather && (
        <Card>
          <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 6 }}>
            {weather.name ?? "Your Location"}
          </Text>
          <Text>Temperature: {weather?.main?.temp} °F</Text>
          <Text>Feels like: {weather?.main?.feels_like} °F</Text>
          <Text>Humidity: {weather?.main?.humidity}%</Text>
          <Text>Conditions: {weather?.weather?.[0]?.description ?? "N/A"}</Text>
          <Text>Wind: {weather?.wind?.speed} m/s</Text>
        </Card>
      )}
      <View style={{ height: 12 }} />
      <Button title="Pilot View (METAR/TAF)" onPress={() => navigation.navigate("Pilot")} />
      <View style={{ height: 8 }} />
      <Button title="Settings" onPress={() => navigation.navigate("Settings")} />
    </View>
  );
}
