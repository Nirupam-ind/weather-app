# app.py

from flask import Flask, render_template, request, jsonify
import requests

# Initialize the Flask app
app = Flask(__name__)

# Your API key and URL
api_key = "60483b2e0aa130014d3cb1c731710c6a"
url = "https://api.openweathermap.org/data/2.5/weather?q={city_name}&appid={api_key}&units=metric"

@app.route('/')
def index():
    """Renders the main HTML page."""
    return render_template('index.html')

@app.route('/weather')
def get_weather_data():
    """API endpoint to get weather data for a city."""
    city = request.args.get('city') # Get city from the request arguments (e.g., /weather?city=London)
    if not city:
        return jsonify({"error": "City parameter is required"}), 400

    response = requests.get(url.format(city_name=city, api_key=api_key))
    
    if response.status_code == 200:
        return jsonify(response.json())
    else:
        # Forward the error from the weather API
        return jsonify({"error": "City not found or API error"}), response.status_code

if __name__ == '__main__':
    app.run(debug=True)