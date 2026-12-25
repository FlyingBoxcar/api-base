require("dotenv").config({ path: "code.env" });
const http = require("http");
const https = require("https");
const port = 3000;

const handleGetRequest = (req, res) => {
  let robloxID = req.url;
  //INPUT ROBLOXID TO GET DISCORD
  if (req.url.length > 4 && !req.url.includes("___")) {
    const options = {
      hostname: "registry.rover.link",
      path: `/api/guilds/1370257043478413342/roblox-to-discord${robloxID}`,
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.API_TOKEN}`,
      },
    };
    console.log(`Running at path: ${options.path}`);

    const request = https.request(options, (response) => {
      const xRateLimitBucket = response.headers["x-ratelimit-bucket"];
      const xRatelimitRemaining = response.headers["x-ratelimit-remaining"];
      const xRateLimitResetAfter = response.headers["x-request-reset-after"];

      
      console.log("xRateBucket :", xRateLimitBucket || "xRateLimitBucket N/A");
      console.log(`You have ${xRatelimitRemaining} requests remaning` || "xRateRemaining N/A");
      console.log(`Send your next request after ${xRateLimitResetAfter} seconds` || "xRateLimitResetAfter N/A");
      
      
      let data = "";
      response.on("data", (chunk) => {
        data += chunk;
      });
      response.on("end", () => {
        console.log(data);
        res.end(data);
      });
    });
    request.end();
  }
};

const server = http.createServer((req, res) => {
  const { method } = req;
  res.writeHead(200, {
    "Content-Type": "application/json",
  });

  switch (method) {
    case "GET":
      return handleGetRequest(req, res);
    default:
      throw new Error("Unsupported Request Method");
      res.end("Default res");
  }
});

server.listen(port, () => {
  console.log(`Server refreshed and is listening on port ${port}`);
});