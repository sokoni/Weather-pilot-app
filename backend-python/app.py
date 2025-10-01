import os
import requests
from flask import Flask, request, jsonify
from dotenv import load_dotenv

# Load environment variables from .env
load_dotenv()

app = Flask(__name__)

# ---------------- Root Check ----------------
@app.route("/")
def root():
    """Confirm Flask is running and environment is loaded."""
    return jsonify({
        "status": "ok",
        "OPENWEATHERMAP_KEY_set": bool(os.getenv("OPENWEATHERMAP_KEY")),
        "AVWX_KEY_set": bool(os.getenv("AVWX_KEY"))
    })


# ---------------- Local Weather (OpenWeatherMap) ----------------
@app.route("/api/weather/local")
def local_weather():
    lat = request.args.get("lat")
    lon = request.args.get("lon")
    if not lat or not lon:
        return jsonify({"error": "lat and lon required"}), 400

    api_key = os.getenv("OPENWEATHERMAP_KEY")
    if not api_key:
        return jsonify({"error": "OPENWEATHERMAP_KEY not set"}), 500

    url = (
        "https://api.openweathermap.org/data/2.5/weather"
        f"?lat={lat}&lon={lon}&units=imperial&appid={api_key}"
    )
    try:
        resp = requests.get(url, timeout=10)
        resp.raise_for_status()
        return jsonify(resp.json())
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ---------------- Aviation Weather (AVWX REST API) ----------------
@app.route("/api/weather/aviation")
def aviation_weather():
    icao = request.args.get("icao", "KORD")  # Default = Chicago O'Hare
    avwx_key = os.getenv("AVWX_KEY")
    if not avwx_key:
        return jsonify({"error": "AVWX_KEY not set"}), 500

    headers = {"Authorization": f"Bearer {avwx_key}"}
    metar_url = f"https://avwx.rest/api/metar/{icao}"
    taf_url   = f"https://avwx.rest/api/taf/{icao}"

    try:
        metar_resp = requests.get(metar_url, headers=headers, timeout=10)
        taf_resp   = requests.get(taf_url, headers=headers, timeout=10)

        metar_resp.raise_for_status()
        taf_resp.raise_for_status()

        return jsonify({
            "metar": metar_resp.json(),
            "taf": taf_resp.json()
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ---------------- Run Server ----------------
if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    print("✅ Flask app starting...")
    print("OWM Key loaded:", bool(os.getenv("OPENWEATHERMAP_KEY")))
    print("AVWX Key loaded:", bool(os.getenv("AVWX_KEY")))
    app.run(host="0.0.0.0", port=port, debug=True)
