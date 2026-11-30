const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

module.exports.config = {
  name: "🐥2",
  version: "2.0.0",
  hasPermssion: 0,
  credits: "FARHAN",
  description: "Random sad video",
  commandCategory: "Media",
  usages: "🐥",
  cooldowns: 5,
  dependencies: {
    axios: "",
    "fs-extra": ""
  }
};

const videos = [
  "1ow-ovOSIJakvKK9MznNFE00hFXalVV49",
  "1p9bO4FUVY2MblvNBBloW9m127oQfhjEv",
  "1pTalyTBu6xEHUxYMAWq6ym7TOE7qe71-",
  "1pIJNNj5CIq29RVLdYsHc-s-anXSAMc_j",
  "1pWM16k9jlRrSa7-BPhI2SyIxN30V9Ji0",
  "1qMR0Aj9ImRqrlnETpO50iTqLFPnNsrJ4",
  "1q6u8MVJ2XvC9OIf5fOK-WqH7JNn5YHZ5",
  "1qCiT_GfxXxXOTb8vicJQIaS72Q_9Pxsb",
  "1qDrNXtrpbDrjkhl90-etaCsidGRM-eV-",
  "1ptCYaDb_DebvtcbG0yFivC_Vis_CfvjO",
  "1pC1Qqh30wIqo_XErnGtNbmquA3-HcR3M",
  "1pthPw6esQvMx_Kurbzk1KMhedryRYD40",
  "1qXK0VLfbVaes11tVCB8JxsEmelq90Dc7",
  "1qTBFIhjKiVysFIw7IL-o-enhz4QFuabl",
  "1pp7nTCuRlGEy4-CK3k4p4LPZkxA8xVWE",
  "1qIsNO4cSriiE_llkFCY6YGTqk-wEMsd0",
  "1ox5jQFrcFtlBkZQhnqEB8aDlAaxS2hGh"
];

const messages = [
  "🥺💔 BABY SAD VIDEO",
  "😔💔 মন খারাপের ভিডিও",
  "🖤🥀 SAD MOMENTS",
  "🥀💔 FEEL THE PAIN"
];

module.exports.run = async function ({ api, event }) {
  const cacheDir = path.join(__dirname, "cache");

  const filePath = path.join(
    cacheDir,
    `baby_${event.threadID}_${Date.now()}.mp4`
  );

  try {
    await fs.ensureDir(cacheDir);

    const id = videos[
      Math.floor(Math.random() * videos.length)
    ];

    const url =
      `https://drive.google.com/uc?export=download&id=${id}`;

    const response = await axios.get(url, {
      responseType: "arraybuffer",
      timeout: 60000,
      maxRedirects: 10,
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });

    const contentType =
      response.headers["content-type"] || "";

    if (
      contentType.includes("text/html") ||
      !response.data ||
      response.data.length < 10000
    ) {
      throw new Error(
        "Google Drive did not return a valid video. Check sharing permission."
      );
    }

    await fs.writeFile(filePath, response.data);

    const caption = messages[
      Math.floor(Math.random() * messages.length)
    ];

    api.sendMessage(
      {
        body: `「 ${caption} 」\n\n💠 HRIDOY BOT 💠`,
        attachment: fs.createReadStream(filePath)
      },
      event.threadID,
      (err) => {
        fs.remove(filePath).catch(() => {});

        if (err) {
          console.error("Video Send Error:", err);
        }
      },
      event.messageID
    );

  } catch (error) {
    console.error("BABY VIDEO ERROR:", error.message);

    api.sendMessage(
      "❌ ভিডিও পাঠানো যায়নি!\n\nসম্ভবত Google Drive লিংক Private, Invalid অথবা Download Limit শেষ হয়েছে।",
      event.threadID,
      event.messageID
    );

    await fs.remove(filePath).catch(() => {});
  }
};
