
const axios = require("axios");
const fs = require("fs");
const path = require("path");

module.exports.config = {
  name: "babylove",
  version: "2.0.0",
  hasPermssion: 0,
  credits: "HRIDOY HASAN SHANTO",
  description: "Voice Only Auto Response",
  commandCategory: "auto",
  usages: "",
  cooldowns: 0,
  prefix: false
};

const triggers = [
  {
    keywords: ["ghumabo"],
    audioUrl: "https://files.catbox.moe/us0nva.mp3"
  },
  {
    keywords: ["🤨🤨", "🙄🙄"],
    audioUrl: "https://files.catbox.moe/vgzkeu.mp3"
  },
  {
    keywords: ["ringtone"],
    audioUrl: "https://files.catbox.moe/ga798u.mp3"
  },
  {
    keywords: ["kanna"],
    audioUrl: "https://files.catbox.moe/6xbjbb.mp3"
  },
  {
    keywords: ["busy naki"],
    audioUrl: "https://files.catbox.moe/cw9bdy.mp3"
  },
  {
    keywords: ["bby explain"],
    audioUrl: "https://files.catbox.moe/ijgma4.mp3"
  },
  {
    keywords: ["riya gan", "bot gan"],
    audioUrl: "https://files.catbox.moe/vw58fi.mp3"
  },
  {
    keywords: ["choose"],
    audioUrl: "https://files.catbox.moe/hqw3my.mp3"
  },
  {
    keywords: ["dami un gar"],
    audioUrl: "https://files.catbox.moe/07txpg.mp3"
  },
  {
    keywords: ["amr girlfriend"],
    audioUrl: "https://files.catbox.moe/v395oa.mp3"
  }
];

module.exports.handleEvent = async function ({ api, event }) {
  const msg = event.body?.toLowerCase();
  if (!msg) return;

  const { threadID, messageID } = event;

  for (const trigger of triggers) {
    if (!trigger.keywords.some(word => msg.includes(word))) {
      continue;
    }

    const filePath = path.join(
      __dirname,
      `voice_${Date.now()}.mp3`
    );

    try {
      const res = await axios.get(trigger.audioUrl, {
        responseType: "arraybuffer",
        timeout: 30000
      });

      fs.writeFileSync(filePath, Buffer.from(res.data));

      api.sendMessage(
        {
          attachment: fs.createReadStream(filePath)
        },
        threadID,
        (err) => {
          if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
          }

          if (err) console.log("Voice send error:", err);
        },
        messageID
      );

    } catch (error) {
      console.log("Voice Error:", error.message);

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    return;
  }
};

module.exports.run = () => {};
