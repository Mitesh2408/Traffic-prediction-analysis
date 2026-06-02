import requests

def get_traffic_data(api_key, latitude, longitude):

    url = f"https://api.tomtom.com/traffic/services/4/flowSegmentData/absolute/10/json?key={api_key}&point={latitude},{longitude}"

    response = requests.get(url)

    return response.json()