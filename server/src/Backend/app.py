
print("START OF FILE")
from flask import Flask, jsonify
print("AFTER FLASK IMPORT")
from flask_cors import CORS
print("AFTER CORS IMPORT")


app = Flask(__name__)
print("AFTER APP CREATION")
print("NEXT LINE")
# CORS(app)

@app.route("/")
def home():
    return "X API Backend is running!"

    print("AFTER HOME ROUTE")

    @app.route("/api/posts/<username>")
    def get_posts(username):
        return jsonify({
            "username": username,
            "posts": [
                {"text": "Learning Flask and React"},
                {"text": "Building my first API project"},
                {"text": "Testing backend integration"}
            ]
        })

        print("AFTER POSTS ROUTE")

        if __name__ == "__main__":
            print("ABOUT TO START FLASK")
            app.run(debug=True, port=5001)