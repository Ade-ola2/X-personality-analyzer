print("START OF FILE")
from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import requests
import os

load_dotenv()
print("TOKEN:", os.getenv("BEARER_TOKEN"))

app = Flask(__name__)
CORS(app)

BEARER_TOKEN = os.getenv("X_BEARER_TOKEN")
print("TOKEN:", BEARER_TOKEN)

headers = {
    "Authorization": f"Bearer {BEARER_TOKEN}"
}

@app.route("/")
def home():
    return "X API Backend is running!"

@app.route("/api/posts/<username>")
def get_posts(username):
        try:
            user_url = f"https://api.twitter.com/2/users/by/username/{username}"

            user_res = requests.get(user_url, headers=headers)
            user_data = user_res.json()

            if "data" not in user_data:
                return jsonify(user_data)

                user_id = user_data["data"]['id']

                tweet_url = (
                    f"https://api.twitter.com/2/users/{user_id}/tweets"
                )

                tweet_res = requests.get(tweet_url, headers=headers)

                return jsonify(tweet_res.json())

        except Exception as e:
                    return jsonify({"error": str(e)})

if __name__ == "__main__":
                        print("ABOUT TO START FLASK")
                        print(app.url_map)
                        app.run(debug=True, port=5001)