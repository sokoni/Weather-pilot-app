import React, { useState } from "react";
import { View, Text, TextInput, Button, ActivityIndicator, Alert, ScrollView } from "react-native";
import { fetchAviation } from "../api/clients";
import Card from "../components/Card";

export default function PilotScreen() {
  const [icao, setIcao] = useState("KORD");
  const [loading, setLoading] = useState(false);
  const [metar, setMetar] = useState<any>(null);
  const [taf, setTaf] = useState<any>(null);

  const load = async () => {
    try {
      setLoading(true);
      const data = await fetchAviation(icao.trim().toUpperCase());
      setMetar(data.metar);
      setTaf(data.taf);
    } catch (e: any) {
      Alert.alert("Error", e?.message ?? "Failed to load aviation weather.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={{ padding: 16, backgroundColor: "#f2f4f7" }}>
      <Text style={{ fontSize: 24, fontWeight: "600", marginBottom: 12 }}>Pilot Weather</Text>
      <TextInput
        value={icao}
        onChangeText={setIcao}
        autoCapitalize="characters"
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 12,
          borderRadius: 12,
          marginBottom: 8,
          backgroundColor: "#fff"
        }}
        placeholder="ICAO (e.g., KORD, KLAX, KATL)"
      />
      <Button title="Get METAR/TAF" onPress={load} />
      <View style={{ height: 12 }} />
      {loading && <ActivityIndicator />}

      {!loading && metar && (
        <Card>
          <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 6 }}>METAR</Text>
          <Text style={{ fontFamily: "monospace" }}>{metar.raw ?? "N/A"}</Text>
          <View style={{ height: 8 }} />
          <Text>Flight Rules: {metar.flight_rules ?? "N/A"}</Text>
          <Text>Wind: {metar?.wind_speed?.value ?? "?"} kt @ {metar?.wind_direction?.value ?? "?"}°</Text>
          <Text>Visibility: {metar?.visibility?.repr ?? metar?.visibility?.value ?? "N/A"}</Text>
          <Text>Temp/Dew: {metar?.temperature?.value ?? "?"}°C / {metar?.dewpoint?.value ?? "?"}°C</Text>
          <Text>Altimeter: {metar?.altimeter?.value ?? "?"} inHg</Text>
          <Text>Clouds: {(metar?.clouds ?? []).map((c: any) => `${c.type}${c.base ? `@${c.base}ft` : ""}`).join(", ") || "N/A"}</Text>
        </Card>
      )}

      {!loading && taf && (
        <Card>
          <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 6 }}>TAF</Text>
          <Text style={{ fontFamily: "monospace" }}>{taf.raw ?? "N/A"}</Text>
        </Card>
      )}
    </ScrollView>
  );
}
