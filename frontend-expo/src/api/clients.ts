import axios from "axios";
import Constants from "expo-constants";

const getBaseURL = (): string => {
  // Read from app.json extra; fallback so it never crashes
  const url =
    (Constants.expoConfig?.extra as any)?.backendUrl ||
    (Constants.manifest as any)?.extra?.backendUrl ||
    "http://172.20.10.12:8081";
  return url.replace(/\/+$/, "");
};

export const api = axios.create({
  baseURL: getBaseURL(),
  timeout: 10000
});

// Helpers
export async function fetchLocalWeather(lat: number, lon: number) {
  const res = await api.get("/api/weather/local", { params: { lat, lon } });
  return res.data;
}

export async function fetchAviation(icao: string) {
  const res = await api.get("/api/weather/aviation", { params: { icao } });
  return res.data; // { metar, taf }
}
