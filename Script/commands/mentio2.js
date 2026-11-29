const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

module.exports.config = {
  name: "@তোঁমাঁগোঁ ভাঁবিঁ লাঁগিঁ",
  version: "1.0.0",
  hasPermssion: 0,
  credits: "HRIDOY HASAN SHANTO",
  description: "Random video with group mentions",
  commandCategory: "media",
  usages: "mention",
  cooldowns: 10
};

const videos = [
  "https://files.catbox.moe/l3ls4t.mp4",
  "https://files.catbox.moe/g9qdf7.mp4",
  "https://files.catbox.moe/3lbwkf.mp4",
  "https://files.catbox.moe/kqfycq.mp4",
  "https://files.catbox.moe/ddas2v.mp4",
  "https://files.catbox.moe/c1t9sp.mp4",
  "https://files.catbox.moe/f3mwaa.mp4",
  "https://files.catbox.moe/rdhv50.mp4",
  "https://files.catbox.moe/6xjrij.mp4",
  "https://files.catbox.moe/f7kdgp.mp4",
  "https://files.catbox.moe/7sdgyo.mp4",
  "https://files.catbox.moe/c0ddvq.mp4"
];

module.exports.run = async function ({ api, event }) {
  const { threadID, messageID } = event;
  const cachePath = path.join(__dirname, "cache");

  try {
    await fs.ensureDir(cachePath);

    const info = await api.getThreadInfo(threadID);
    const members = info.participantIDs || [];

    if (members.length === 0) {
      return api.sendMessage(
        "❌ গ্রুপের মেম্বার পাওয়া যায়নি!",
        threadID,
        messageID
      );
    }

    // Select random video
    const video = videos[Math.floor(Math.random() * videos.length)];

    // Mention members in batches
    const batchSize = 20;
    const mentions = [];

    for (let i = 0; i < members.length; i += batchSize) {
      const batch = members.slice(i, i + batchSize);
      const mentionText = batch.map((uid, index) => {
        const tag = `@member${i + index + 1}`;
        mentions.push({
          tag,
          id: uid
        });
        return tag;
      }).join(" ");

      const body = `❤️ তোঁমাঁগোঁ ভাঁবিঁ লাঁগিঁ ❤️\n\n${mentionText}`;

      await new Promise((resolve) => {
        api.sendMessage(
          {
            body,
            mentions: mentions.splice(0, batch.length)
          },
          threadID,
          resolve
        );
      });
    }

    const videoPath = path.join(cachePath, `mention_${Date.now()}.mp4`);

    const response = await axios({
      method: "GET",
      url: video,
      responseType: "stream",
      timeout: 60000
    });

    const writer = fs.createWriteStream(videoPath);
    response.data.pipe(writer);

    await new Promise((resolve, reject) => {
      writer.on("finish", resolve);
      writer.on("error", reject);
    });

    api.sendMessage(
      {
        body: "❤️ তোঁমাঁগোঁ ভাঁবিঁ লাঁগিঁ ❤️",
        attachment: fs.createReadStream(videoPath)
      },
      threadID,
      async () => {
        await fs.remove(videoPath);
      },
      messageID
    );

  } catch (error) {
    console.error("Mention Error:", error);
    api.sendMessage(
      "❌ ভিডিও পাঠাতে সমস্যা হয়েছে!",
      threadID,
      messageID
    );
  }
};
