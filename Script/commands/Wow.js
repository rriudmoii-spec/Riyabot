Install wow.js 
const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

module.exports.config = {
  name: "😲",
  version: "1.0.0",
  hasPermssion: 0,
  credits: "HRIDOY HASAN SHANTO",
  description: "Random Wow Video",
  commandCategory: "Fun",
  usages: "wow",
  cooldowns: 5
};

const videos = [
  "https://files.catbox.moe/o2xhrd.mp4",
  "https://files.catbox.moe/8jcrnr.mp4",
  "https://files.catbox.moe/rrkp7u.mp4",
  "https://files.catbox.moe/w91hyv.mp4",
  "https://files.catbox.moe/a3hm9u.mp4",
  "https://files.catbox.moe/ux8ejj.mp4",
  "https://files.catbox.moe/qzr9v7.mp4",
  "https://files.catbox.moe/ezcynq.mp4",
  "https://files.catbox.moe/v9zwek.mp4",
  "https://files.catbox.moe/x2p9e6.mp4",
  "https://files.catbox.moe/0ct8t0.mp4",
  "https://files.catbox.moe/rdzwe1.mp4",
  "https://files.catbox.moe/xvc8bc.mp4",
  "https://files.catbox.moe/lh36zw.mp4",
  "https://files.catbox.moe/11uan9.mp4",
  "https://files.catbox.moe/po00n0.mp4",
  "https://files.catbox.moe/yd0ksc.mp4",
  "https://files.catbox.moe/1erfnm.mp4",
  "https://files.catbox.moe/lfixr7.mp4",
  "https://files.catbox.moe/x9l4bc.mp4",
  "https://files.catbox.moe/otg4r7.mp4",
  "https://files.catbox.moe/k8ka02.mp4",
  "https://files.catbox.moe/8otg7n.mp4",
  "https://files.catbox.moe/f9apxr.mp4",
  "https://files.catbox.moe/m81rkr.mp4",
  "https://files.catbox.moe/dvgnib.mp4",
  "https://files.catbox.moe/j0cd7k.mp4",
  "https://files.catbox.moe/trt5wv.mp4"
];

module.exports.run = async function ({ api, event }) {
  const { threadID, messageID } = event;
  const cache = path.join(__dirname, "cache");
  const filePath = path.join(cache, "wow.mp4");

  try {
    if (!fs.existsSync(cache)) {
      fs.mkdirSync(cache, { recursive: true });
    }

    const video = videos[Math.floor(Math.random() * videos.length)];

    api.sendMessage(
      "⏳ | 𝗪𝗢𝗪 𝗩𝗜𝗗𝗘𝗢 𝗟𝗢𝗔𝗗𝗜𝗡𝗚...",
      threadID,
      async (err, info) => {
        if (err) return;

        try {
          const response = await axios.get(video, {
            responseType: "arraybuffer",
            timeout: 60000
          });

          fs.writeFileSync(filePath, Buffer.from(response.data));

          api.sendMessage(
            {
              body:
                "╭━━━━━━━━━━━━━━╮\n" +
                "     ✨ 𝗪𝗢𝗪 𝗩𝗜𝗗𝗘𝗢 ✨\n" +
                "╰━━━━━━━━━━━━━━╯\n\n" +
                "💠 𝗖𝗥𝗘𝗗𝗜𝗧: HRIDOY HASAN SHANTO\n" +
                "🤖 𝗕𝗢𝗧: RIYA BOT",
              attachment: fs.createReadStream(filePath)
            },
            threadID,
            () => {
              if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
            },
            messageID
          );
        } catch (e) {
          api.sendMessage("❌ ভিডিও লোড করা যায়নি! আবার চেষ্টা করো।", threadID, messageID);
        }
      },
      messageID
    );
  } catch (error) {
    api.sendMessage("❌ Something went wrong!", threadID, messageID);
  }
};
