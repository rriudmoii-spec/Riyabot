/**
 * ╔══════════════════════════════════════════════╗
 * ║       💠 HRIDOY BOT AUTO REPLY V2 💠         ║
 * ║          RANDOM TEXT + VIDEO SYSTEM           ║
 * ║       OWNER: HRIDOY HASAN SHANTO              ║
 * ╚══════════════════════════════════════════════╝
 */

const fs = require("fs-extra");
const path = require("path");
const request = require("request");

module.exports.config = {
  name: "😅",
  version: "2.0.0",
  hasPermssion: 0,
  credits: "HRIDOY HASAN SHANTO",
  description: "Random video auto reply for 😅",
  commandCategory: "noprefix",
  usages: "😅",
  cooldowns: 5,
  dependencies: {
    "request": "",
    "fs-extra": ""
  }
};

const links = [
  "https://files.catbox.moe/6tee6r.mp4",
  "https://files.catbox.moe/x2witu.mp4",
  "https://files.catbox.moe/4i8qim.mp4",
  "https://files.catbox.moe/5r0gd1.mp4",
  "https://files.catbox.moe/wuh94s.mp4",
  "https://files.catbox.moe/13bxkm.mp4"
];

const texts = [
  "╭•┄┅════❁🌺❁════┅┄•╮\n⎯꯭𓆩꯭𝆺𝅥😻⃞𝐌⃞𝆠፝֟𝐑᭄ღ倫 Šħẫňto Hřiȡẫy Ħẫšẫň࿐\n╰•┄┅════❁🌺❁════┅┄•╯",

  "╭•┄┅════❁🎀❁════┅┄•╮\n⎯꯭𓆩꯭𝆺𝅥😻⃞𝐌⃞𝆠፝֟𝐑᭄ღ倫 Šħẫňto Hřiȡẫy Ħẫšẫň࿐\n╰•┄┅════❁🎀❁════┅┄•╯"
];

const cacheDir = path.join(__dirname, "cache");

function downloadVideo(url, filePath) {
  return new Promise((resolve, reject) => {
    const stream = fs.createWriteStream(filePath);

    const req = request({
      url: url,
      encoding: null,
      timeout: 60000,
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });

    req.on("response", response => {
      if (response.statusCode !== 200) {
        req.abort();
        stream.destroy();
        return reject(
          new Error("HTTP Error: " + response.statusCode)
        );
      }
    });

    req.on("error", error => {
      stream.destroy();
      reject(error);
    });

    stream.on("error", reject);

    stream.on("finish", () => {
      stream.close(async () => {
        try {
          const stat = await fs.stat(filePath);

          if (stat.size < 1000) {
            return reject(new Error("Invalid video"));
          }

          resolve(filePath);
        } catch (error) {
          reject(error);
        }
      });
    });

    req.pipe(stream);
  });
}

function sendVideo(api, event, filePath, text) {
  return new Promise(resolve => {
    api.sendMessage(
      {
        body: text,
        attachment: fs.createReadStream(filePath)
      },
      event.threadID,
      error => {
        if (error) {
          console.log("SEND VIDEO ERROR:", error);
        }

        fs.unlink(filePath).catch(() => {});
        resolve();
      },
      event.messageID
    );
  });
}

// AUTO REPLY
module.exports.handleEvent = async function ({
  api,
  event,
  Threads
}) {
  try {
    if (!event.body) return;

    const body = event.body.trim();

    if (!body.startsWith("😅")) return;

    if (event.senderID === api.getCurrentUserID()) return;

    const threadData = await Threads.getData(event.threadID);
    const data = threadData.data || {};

    if (data["😅"] === false) return;

    await fs.ensureDir(cacheDir);

    const randomText =
      texts[Math.floor(Math.random() * texts.length)];

    const randomVideo =
      links[Math.floor(Math.random() * links.length)];

    const fileName =
      `funny_${Date.now()}_${Math.floor(Math.random() * 99999)}.mp4`;

    const filePath = path.join(cacheDir, fileName);

    try {
      await downloadVideo(randomVideo, filePath);

      await sendVideo(
        api,
        event,
        filePath,
        randomText
      );

    } catch (error) {
      console.log("AUTO REPLY ERROR:", error.message);

      await fs.unlink(filePath).catch(() => {});

      api.sendMessage(
        randomText + "\n\n⚠️ ভিডিও লোড করা যায়নি!",
        event.threadID,
        null,
        event.messageID
      );
    }

  } catch (error) {
    console.log("HANDLE EVENT ERROR:", error);
  }
};

// ON / OFF COMMAND
module.exports.run = async function ({
  api,
  event,
  Threads
}) {
  try {
    const threadID = event.threadID;

    const threadData = await Threads.getData(threadID);
    const data = threadData.data || {};

    data["😅"] = data["😅"] === false ? true : false;

    await Threads.setData(threadID, { data });

    if (global.data && global.data.threadData) {
      global.data.threadData.set(threadID, data);
    }

    const status = data["😅"];

    return api.sendMessage(
      status
        ? "╔══════════════════════════╗\n   💠 HRIDOY BOT 💠\n╠══════════════════════════╣\n┃ 😅 AUTO REPLY: ON ✅\n┃ 🎬 RANDOM VIDEO: ON\n┃ 💎 TOTAL VIDEOS: 6\n╚══════════════════════════╝"
        : "╔══════════════════════════╗\n   💠 HRIDOY BOT 💠\n╠══════════════════════════╣\n┃ 😅 AUTO REPLY: OFF ❌\n╚══════════════════════════╝",
      threadID,
      event.messageID
    );

  } catch (error) {
    console.log("TOGGLE ERROR:", error);

    return api.sendMessage(
      "❌ Settings update failed: " + error.message,
      event.threadID,
      event.messageID
    );
  }
};
  
