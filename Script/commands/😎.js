
/**
 * ╔══════════════════════════════════════════════╗
 * ║       😈 VIP SIGMA VIDEO SYSTEM V2.0        ║
 * ║          PREMIUM RANDOM VIDEO BOT           ║
 * ║              MIRAI COMPATIBLE               ║
 * ║       CREDIT: MR JUWEL                       ║
 * ╚══════════════════════════════════════════════╝
 */

const fs = require("fs-extra");
const path = require("path");
const axios = require("axios");

const CREDIT = "Hřiȡẫoy Ħẫššẫň Hřiȡẫoy Ħẫššẫň";

module.exports.config = {
  name: "😎",
  version: "2.0.0",
  hasPermssion: 0,
  credits: CREDIT,
  description: "VIP Random Sigma Attitude Video",
  commandCategory: "Video",
  usages: "😎",
  cooldowns: 5,
  dependencies: {
    axios: "",
    "fs-extra": ""
  }
};

const LINKS = [
  "https://i.imgur.com/8sHM2J9.mp4",
  "https://i.imgur.com/0T0g9FM.mp4",
  "https://i.imgur.com/MpbxZ6H.mp4",
  "https://i.imgur.com/QBPgnPo.mp4",
  "https://i.imgur.com/p8hsZGn.mp4",
  "https://i.imgur.com/PMRxDxn.mp4",
  "https://i.imgur.com/5xoQ2BX.mp4",
  "https://i.imgur.com/awQDVnp.mp4",
  "https://i.imgur.com/oASqo3W.mp4",
  "https://i.imgur.com/91iwAjC.mp4",
  "https://i.imgur.com/nhIyCLK.mp4",
  "https://i.imgur.com/QDZrSQe.mp4",
  "https://i.imgur.com/jzsPtVU.mp4",
  "https://i.imgur.com/2q4zxkb.mp4",
  "https://i.imgur.com/QwirofD.mp4",
  "https://i.imgur.com/aLTUk1s.mp4",
  "https://i.imgur.com/pAWp7pZ.mp4",
  "https://i.imgur.com/Wdm7cEy.mp4",
  "https://i.imgur.com/wlODXWS.mp4",
  "https://i.imgur.com/Gl1FKx8.mp4",
  "https://i.imgur.com/AK1slO1.mp4",
  "https://i.imgur.com/cVozsr0.mp4",
  "https://i.imgur.com/wWB16bB.mp4",
  "https://i.imgur.com/6j38Yae.mp4",
  "https://i.imgur.com/bmh61Gw.mp4",
  "https://i.imgur.com/MvFLaMG.mp4",
  "https://i.imgur.com/VD5DHR0.mp4",
  "https://i.imgur.com/0VtAZEy.mp4",
  "https://i.imgur.com/tlmdTK5.mp4",
  "https://i.imgur.com/jrYsuf3.mp4"
];

const MOODS = [
  "Attitude Mode 😎",
  "Savage Vibes 🔥",
  "Silent Killer 🖤",
  "Lone Wolf 🐺",
  "King Mindset 👑",
  "Royal Attitude 💎",
  "No Fear Mode ⚡",
  "Sigma Legend 🥷"
];

const MAX_SIZE = 25 * 1024 * 1024;
const MAX_TRIES = 6;
const TIMEOUT = 60000;

const CACHE = path.join(__dirname, "cache");

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(arr) {
  const copy = [...arr];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

function caption(index) {
  return [
    "╭━━━━━━━━━━━━━━━━━━╮",
    "      😈 𝐒𝐈𝐆𝐌𝐀 𝐕𝐈𝐃𝐄𝐎 😈",
    "╰━━━━━━━━━━━━━━━━━━╯",
    "",
    "🎬 VIDEO : " + index + "/" + LINKS.length,
    "⚡ MOOD : " + random(MOODS),
    "💠 QUALITY : PREMIUM",
    "🔥 STATUS : RANDOM VIDEO",
    "",
    "┏━━━━━━━━━━━━━━━━━━┓",
    "   👑 ROYAL ATTITUDE",
    "   🖤 NO LOVE, NO FEAR",
    "┗━━━━━━━━━━━━━━━━━━┛",
    "",
    "━━━━━━━━━━━━━━━━━━━━",
    "👑 " + CREDIT
  ].join("\n");
}

async function download(url, dest) {
  const response = await axios({
    url,
    method: "GET",
    responseType: "stream",
    timeout: TIMEOUT,
    maxRedirects: 5,
    headers: {
      "User-Agent": "Mozilla/5.0",
      "Referer": "https://imgur.com/",
      "Accept": "video/mp4,video/*,*/*"
    }
  });

  const type = String(
    response.headers["content-type"] || ""
  ).toLowerCase();

  if (!type.includes("video")) {
    response.data.destroy();
    throw new Error("Invalid video content");
  }

  const length = Number(
    response.headers["content-length"] || 0
  );

  if (length > MAX_SIZE) {
    response.data.destroy();
    throw new Error("Video exceeds 25MB");
  }

  await new Promise((resolve, reject) => {
    const writer = fs.createWriteStream(dest);
    let received = 0;
    let finished = false;

    function fail(error) {
      if (finished) return;
      finished = true;

      response.data.destroy();
      writer.destroy();

      reject(error);
    }

    response.data.on("data", chunk => {
      received += chunk.length;

      if (received > MAX_SIZE) {
        fail(new Error("Video exceeds 25MB"));
      }
    });

    response.data.on("error", fail);
    writer.on("error", fail);

    writer.on("finish", () => {
      if (finished) return;
      finished = true;
      resolve();
    });

    response.data.pipe(writer);
  });

  const stat = await fs.stat(dest);

  if (!stat.size || stat.size > MAX_SIZE) {
    throw new Error("Invalid downloaded file");
  }

  return stat.size;
}

module.exports.run = async function ({ api, event }) {
  const { threadID, messageID } = event;

  await fs.ensureDir(CACHE);

  const videoPath = path.join(
    CACHE,
    `sigma_${Date.now()}_${Math.random()
      .toString(36)
      .slice(2)}.mp4`
  );

  let waitMessage = null;
  let success = false;

  const cleanup = async () => {
    try {
      await fs.remove(videoPath);
    } catch (error) {
      console.error("[SIGMA CLEANUP]", error.message);
    }
  };

  try {
    waitMessage = await new Promise(resolve => {
      api.sendMessage(
        "⏳ | SIGMA VIDEO LOADING...\n🔥 | Please wait!",
        threadID,
        (err, info) => resolve(err ? null : info),
        messageID
      );
    });

    const pool = shuffle(LINKS).slice(0, MAX_TRIES);

    let selectedIndex = -1;

    for (const url of pool) {
      try {
        const size = await download(url, videoPath);

        if (size > 0) {
          selectedIndex = LINKS.indexOf(url);
          success = true;
          break;
        }
      } catch (error) {
        console.error(
          "[SIGMA DOWNLOAD ERROR]",
          url,
          error.message
        );

        await cleanup();
      }
    }

    if (waitMessage?.messageID) {
      try {
        api.unsendMessage(waitMessage.messageID);
      } catch (e) {}
    }

    if (!success) {
      return api.sendMessage(
        "❌ SIGMA VIDEO FAILED!\n\n" +
        "⚡ সব ভিডিও লিংক চেষ্টা করা হয়েছে।\n" +
        "🔄 কিছুক্ষণ পরে আবার চেষ্টা করো।\n\n" +
        "👑 " + CREDIT,
        threadID,
        messageID
      );
    }

    api.sendMessage(
      {
        body: caption(selectedIndex + 1),
        attachment: fs.createReadStream(videoPath)
      },
      threadID,
      async error => {
        if (error) {
          console.error("[SIGMA SEND ERROR]", error);
        }

        await cleanup();
      },
      messageID
    );

  } catch (error) {
    console.error("[SIGMA SYSTEM ERROR]", error);

    if (waitMessage?.messageID) {
      try {
        api.unsendMessage(waitMessage.messageID);
      } catch (e) {}
    }

    await cleanup();

    return api.sendMessage(
      "❌ SYSTEM ERROR!\n\n" +
      "আবার চেষ্টা করো।\n\n" +
      "👑 " + CREDIT,
      threadID,
      messageID
    );
  }
};
