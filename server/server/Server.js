// const express = require("express");
// const axios = require("axios");
// const cors = require("cors");
// require("dotenv").config();


// const app = express();

// app.use(cors());

// const PORT = 5000;

// const token = process.env.BEARER_TOKEN;
// console.log("Token loaded:", !!token);

// app.get("/tweets/:username", async (req, res) => {
//     // console.log("Request received:", req.params.username);
//     try {
//         const username = req.params.username;
//         const user = await axios.get(
//             `https://api.x.com/2/users/by/username/${username}`,
//             {                
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             }
//         );
//         const userId = user.data.data.id;

//         const tweets = await axios.get(
//             `https://api.x.com/2/users/${userId}/tweets`,
//             {
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//             }
//         );
//           res.json(tweets.data);
//     } catch (error) {
//         console.log(error.response?.data || error.message);

//         res.status(500).json({
//             error: "failed to fetch tweets",
//         });
//     }
// });
// app.listen(PORT, () => {
//     console.log("Server running on port 5000");
// })