
const fs = require("fs");
const axios = require("axios");
const path = require("path");

let lastPlayed = -1;

// AUTHOR LOCK
const AUTHOR_LOCK = "FARHAN-KHAN";

module.exports.config = {
  name: "গান",
  version: "1.0.3",
  hasPermssion: 0,
  credits: AUTHOR_LOCK,
  description: "Play random song",
  commandCategory: "media",
  usages: "",
  cooldowns: 1
};

module.exports.run = async function ({ api, event }) {
  const { threadID, messageID } = event;

  if (module.exports.config.credits !== AUTHOR_LOCK) {
    return api.sendMessage(
      "⛔ Author lock failed! File modified.",
      threadID,
      messageID
    );
  }

  const songLinks = [
    "https://files.catbox.moe/mzkm7k.mp3",
    "https://files.catbox.moe/l4gk1h.mp3",
    "https://files.catbox.moe/moo63o.mp3",
    "https://files.catbox.moe/bgvjm9.mp3",
    "https://files.catbox.moe/3xnrro.mp3",
    "https://files.catbox.moe/k3acvx.mp3",
    "https://files.catbox.moe/nry1qv.mp3",
    "https://files.catbox.moe/23e8u1.mp3",
    "https://files.catbox.moe/y8dzik.mp3",
    "https://files.catbox.moe/z9d2e6.mp3",
    "https://files.catbox.moe/0xscc8.mp3",
    "https://files.catbox.moe/q4m2ad.mp3",
    "https://files.catbox.moe/y8bg4r.mp3",
    "https://files.catbox.moe/lkuhqo.mp3",
    "https://files.catbox.moe/zj2ycp.mp3",
    "https://files.catbox.moe/ovfrol.mp3",
    "https://files.catbox.moe/y6jfa9.mp3",
    "https://files.catbox.moe/yayaje.mp3",

    // NEW SONGS
    "https://files.catbox.moe/jm3fzp.mp3",
    "https://files.catbox.moe/pkztyp.mp3",
    "https://files.catbox.moe/4vy6sg.mp3",
    "https://files.catbox.moe/v93i16.mp3",
    "https://files.catbox.moe/6ap8f3.mp3"
  ];

  let index;
  do {
    index = Math.floor(Math.random() * songLinks.length);
  } while (index === lastPlayed && songLinks.length > 1);

  lastPlayed = index;

  const cacheDir = path.join(__dirname, "cache");
  const filePath = path.join(cacheDir, `song_${Date.now()}.mp3`);

  try {
    fs.mkdirSync(cacheDir, { recursive: true });

    const response = await axios({
      url: songLinks[index],
      method: "GET",
      responseType: "stream",
      timeout: 30000
    });

    const writer = fs.createWriteStream(filePath);

    response.data.pipe(writer);

    writer.on("finish", () => {
      api.sendMessage(
        {
          body: "🎶 Here's your random song 🎧",
          attachment: fs.createReadStream(filePath)
        },
        threadID,
        () => {
          if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
          }
        },
        messageID
      );
    });

    writer.on("error", (err) => {
      console.error(err);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      api.sendMessage(
        "❌ Failed to download song!",
        threadID,
        messageID
      );
    });

  } catch (error) {
    console.error(error);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    api.sendMessage(
      "⚠️ Failed to download song!",
      threadID,
      messageID
    );
  }
};
