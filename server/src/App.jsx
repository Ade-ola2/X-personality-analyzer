import React from 'react'
import { useState } from 'react';
import axios from "axios"

const App = () => {
const [username, setUsername] = useState("");
  const [tweets, setTweets] = useState([]);

  const fetchTweets = async () => {
    try {
      const response = await axios.get(
        `http://localhost:500/api/posts/${username}`
      );

      setTweets(response.data.data || []);
    } catch (error) {
      console.error(error);
      alert("Could not fetch tweets");
    }
  };
  return (
    <div className="p-5">
      <h1>X Post Viewer</h1>
      <input 
      type="text"
      placeholder="Enter X handle"
      value={username}
      onChange={(e) => setUsername(e.target.value)}
      />

      <button onClick={fetchTweets}>Get Posts</button> 

      <div>
        {tweets.map((tweet) => (
          <div
          key={tweet.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            margin: "10px 0",
          }}>
            <p>{tweet.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App