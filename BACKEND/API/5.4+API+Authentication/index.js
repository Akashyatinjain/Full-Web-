import express from "express";
import axios from "axios";

const app = express();
const port = 3000;
const API_URL = "https://secrets-api.appbrewery.com";

// 🎯 Fill in your own credentials
const yourUsername = "Akashjain142/";
const yourPassword = "Akashyatinjain/";
const yourAPIKey = "ac8d7195-b75f-4133-9531-f74bbda9f522";
const yourBearerToken = "4bafe8bc-13ab-4fcf-81ee-cd73a70532ef";

app.set("view engine", "ejs"); // 🛠️ Important if not already set

// 🏠 Home route
app.get("/", (req, res) => {
  res.render("index.ejs", { content: "API Response." });
});

// 🔓 No Auth route
app.get("/noAuth", async (req, res) => {
  try {
    const result = await axios.get(`${API_URL}/random`);
    res.render("index.ejs", { content: JSON.stringify(result.data) });
  } catch (error) {
    console.error("Failed to make request:", error.message);
    res.render("index.ejs", { content: `Error: ${error.message}` });
  }
});

// 🔒 Basic Auth route
app.get("/basicAuth", async (req, res) => {
  try {
    const result = await axios.get(`${API_URL}/all?page=2`, {
      auth: {
        username: yourUsername,
        password: yourPassword,
      },
    });
    res.render("index.ejs", { content: JSON.stringify(result.data) });
  } catch (error) {
    console.error("Failed to make request:", error.message);
    res.render("index.ejs", { content: `Error: ${error.message}` });
  }
});

// 🔑 API Key route
app.get("/apiKey", async (req, res) => {
  try {
    const result = await axios.get(`${API_URL}/filter`, {
      params: {
        score: 5,
        apiKey: yourAPIKey,
      },
    });
    res.render("index.ejs", { content: JSON.stringify(result.data) });
  } catch (error) {
    console.error("Failed to make request:", error.message);
    res.render("index.ejs", { content: `Error: ${error.message}` });
  }
});

// 🛡️ Bearer Token route
app.get("/bearerToken", async (req, res) => {
  try {
    const result = await axios.get(`${API_URL}/secrets/42`, {
      headers: {
        Authorization: `Bearer ${yourBearerToken}`,
      },
    });
    res.render("index.ejs", { content: JSON.stringify(result.data) });
  } catch (error) {
    console.error("Failed to make request:", error.message);
    res.render("index.ejs", { content: `Error: ${error.message}` });
  }
});

// 🔥 Server running
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
