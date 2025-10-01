import Constants from "expo-constants";

let _backendUrl =
  (Constants.expoConfig?.extra as any)?.backendUrl ||
  (Constants.manifest as any)?.extra?.backendUrl ||
  "http://172.20.10.12:8081";

export const Settings = {
  get backendUrl() {
    return _backendUrl;
  },
  set backendUrl(url: string) {
    _backendUrl = url.replace(/\/+$/, "");
  }
};
