/**
 * ╔══════════════════════════════════════════════╗
 * ║          🎙️ HRIDOY TEXT VOICE BOT            ║
 * ║          💠 HRIDOY HASAN SHANTO 💠           ║
 * ║             MIRAI + GOATBOT                  ║
 * ║             ON / OFF SYSTEM                  ║
 * ╚══════════════════════════════════════════════╝
 */

const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

// ================================================
// 🎙️ TEXT / EMOJI VOICE MAP
// ================================================

const textAudioMap = {
  "🤖": ["https://files.catbox.moe/l0jhdq.mp3"],
  "🥱": ["https://files.catbox.moe/088yxs.mp3"],
  "ভয়েস": ["https://files.catbox.moe/b973ms.mp4"],
  "🤏": ["https://files.catbox.moe/8w1wo5.mp3"],
  "এহ": ["https://files.catbox.moe/6tkyn2.mp3"],
  "ডিলেট": ["https://files.catbox.moe/kcemka.mp4"],
  "🤦‍♂️": ["https://files.catbox.moe/5rdtc6.mp3"],
  "mata beta": ["https://files.catbox.moe/5rdtc6.mp3"],
  "🫠": ["https://files.catbox.moe/dz7n65.mp3"],
  "সর বাল": ["https://files.catbox.moe/q84p1d.mp3"],
  "কেউ নাই": ["https://files.catbox.moe/3u6shs.mp3"],
  "good night": ["https://files.catbox.moe/i29m4q.mp3"],
  "গুড নাইট": ["https://files.catbox.moe/i29m4q.mp3"],
  "good morning": ["https://files.catbox.moe/8gzqx5.mp3"],
  "গুড মর্নিং": ["https://files.catbox.moe/8gzqx5.mp3"],
  "i love you": ["https://files.catbox.moe/y3fk8i.mp3"],
  "love you": ["https://files.catbox.moe/y3fk8i.mp3"],
  "@everyone": ["https://files.catbox.moe/3u6shs.mp3"],
  "ভুদা": ["https://files.catbox.moe/gnyx0p.mp3"],
  "by": ["https://files.catbox.moe/fdqh2m.mp3"],
  "বাই": ["https://files.catbox.moe/fdqh2m.mp3"],
  "বায়": ["https://files.catbox.moe/fdqh2m.mp3"],
  "cuda khabi": ["https://files.catbox.moe/yuonxq.mp3"],
  "🤨": ["https://files.catbox.moe/995anc.mp3"],
  "dirim": ["https://files.catbox.moe/1rk48q.mp4"],
  "riya gali de": ["https://files.catbox.moe/0ykb7f.mp3"],

  "☺️": ["https://files.catbox.moe/p2mi4u.mp3"],
  "😊": ["https://files.catbox.moe/p2mi4u.mp3"],
  "🌚": ["https://files.catbox.moe/ze3wu1.mp3"],
  "🌝": ["https://files.catbox.moe/ze3wu1.mp3"],
  "🐸": ["https://files.catbox.moe/9u1857.mp3"],
  "👀": ["https://files.catbox.moe/372kl0.mp3"],
  "🖕": ["https://files.catbox.moe/372kl0.mp3"],
  "😁": ["https://files.catbox.moe/ef6me4.mp3"],
  "🤣": ["https://files.catbox.moe/ipihl6.mp3"],
  "😆": ["https://files.catbox.moe/r4unub.mp3"],
  "😑": ["https://files.catbox.moe/z1evci.mp3"],
  "😅": ["https://files.catbox.moe/7hvdo6.mp3"],
  "😍": ["https://files.catbox.moe/r13v24.mp3"],
  "😒": ["https://files.catbox.moe/ww8yts.mp3"],
  "💋": ["https://files.catbox.moe/hd0zfr.mp3"],
  "😘": ["https://files.catbox.moe/hd0zfr.mp3"],
  "😡": ["https://files.catbox.moe/b5y405.mp3"],
  "🤬": ["https://files.catbox.moe/b5y405.mp3"],
  "😩": ["https://files.catbox.moe/vb01zl.mp3"],
  "😭": ["https://files.catbox.moe/d9w35v.mp3"],
  "🙂": ["https://files.catbox.moe/flp9ed.mp3"],
  "🙏": ["https://files.catbox.moe/2aw07b.mp3"],
  "😂": ["https://files.catbox.moe/vknlt2.mp3"],
  "🤭": ["https://files.catbox.moe/5s606f.mp3"],
  "🥰": ["https://files.catbox.moe/1ojauw.mp3"],
  "🥵": ["https://files.catbox.moe/c0odmp.mp3"],
  "🥺": ["https://files.catbox.moe/458umf.mp3"],
  "🥹": ["https://files.catbox.moe/cj6ny7.mp3"],
  "🫶": ["https://files.catbox.moe/hyo82t.mp3"],
  "🫣": ["https://files.catbox.moe/2qjfwl.mp3"],
  "🍼": ["https://files.catbox.moe/gvrvkh.mp3"],
  "👍": ["https://files.catbox.moe/mkvysb.mp3"]
};

// ================================================
// ⚙️ CONFIG
// ================================================

module.exports.config = {
  name: "text_voice",
  version: "6.0.0",
  hasPermssion: 0,
  role: 0,
  credits: "💠 HRIDOY HASAN SHANTO 💠",
  author: "HRIDOY HASAN SHANTO",
  description: "Text Emoji Auto Voice ON/OFF System",
  shortDescription: "Text Voice ON/OFF",
  commandCategory: "noprefix",
  category: "noprefix",
  usages: "voice on / voice off / voice status",
  cooldowns: 2,
  countDown: 2
};

// ================================================
// 💾 ON / OFF SAVE SYSTEM
// ================================================

const statusFile = path.join(
  __dirname,
  "text_voice_status.json"
);

let voiceEnabled = true;

try {
  if (fs.existsSync(statusFile)) {
    const data = fs.readJsonSync(statusFile);
    voiceEnabled = data.enabled !== false;
  }
} catch (error) {
  console.log("[VOICE STATUS]", error.message);
}

function saveStatus() {
  try {
    fs.writeJsonSync(
      statusFile,
      { enabled: voiceEnabled },
      { spaces: 2 }
    );
  } catch (error) {
    console.error("[VOICE SAVE ERROR]", error.message);
  }
}

// ================================================
// 👑 ADMIN CHECK
// ================================================

function isAdmin(senderID) {
  const admins =
    global.config?.ADMINBOT ||
    global.GoatBot?.config?.ADMINBOT ||
    [];

  return admins.map(String).includes(String(senderID));
}

// ================================================
// 🛡️ DUPLICATE PROTECTION
// ================================================

const processedMessages = new Set();

function alreadyProcessed(id) {
  if (!id) return false;

  if (processedMessages.has(id)) return true;

  processedMessages.add(id);

  setTimeout(() => {
    processedMessages.delete(id);
  }, 30000);

  return false;
}

// ================================================
// 🎲 RANDOM VOICE
// ================================================

function getRandomVoice(key) {
  const list = textAudioMap[key];

  if (!Array.isArray(list) || !list.length) {
    return null;
  }

  return list[Math.floor(Math.random() * list.length)];
}

// ================================================
// 📋 VOICE LIST
// ================================================

const voiceList = `
╔═══『 🎙️ TEXT VOICE 』═══╗
       🩸 AUTO VOICE LIST
╚════════════════════════╝

🎙️ TEXT TRIGGERS

🤖 🥱 🤏
ভয়েস
এহ
ডিলেট
mata beta
সর বাল
কেউ নাই

🌙 good night
🌙 গুড নাইট
🌅 good morning
🌅 গুড মর্নিং

❤️ i love you
❤️ love you

📢 @everyone
😈 ভুদা
👋 by
👋 বাই
👋 বায়

🫵😡 🤨
🎙️ dirim
🔊 চুদি

━━━━━━━━━━━━━━━━━━━━━━

😄 EMOJI VOICE

☺️ 😊 🌚 🌝
🐸 👀 🖕 😁
🤣 😆 😑 😅
😍 😒 💋 😘
😡 🤬 😩 😭
🙂 🙏 😂 🤭
🥰 🥱 🥵 🥺
🥹 🫶 🫣 🍼
👍

━━━━━━━━━━━━━━━━━━━━━━

🎛️ CONTROL COMMAND

.voice on
.voice off
.voice status

💠 BOT: TEXT VOICE V6
👑 ADMIN: HRIDOY HASAN SHANTO

━━━━━━━━━━━━━━━━━━━━━━
`;

// ================================================
// 🎛️ CONTROL HANDLER
// ================================================

async function controlVoice(api, event, action) {
  const { threadID, messageID, senderID } = event;

  if (!isAdmin(senderID)) {
    return api.sendMessage(
      "⛔ শুধু Bot Admin Voice ON/OFF করতে পারবে!",
      threadID,
      messageID
    );
  }

  if (action === "on") {
    voiceEnabled = true;
    saveStatus();

    return api.sendMessage(
      "╔════════════════════╗\n" +
      "      🎙️ VOICE ON\n" +
      "╠════════════════════╣\n" +
      "✅ Auto Voice চালু হয়েছে!\n" +
      "💠 HRIDOY HASAN SHANTO\n" +
      "╚════════════════════╝",
      threadID,
      messageID
    );
  }

  if (action === "off") {
    voiceEnabled = false;
    saveStatus();

    return api.sendMessage(
      "╔════════════════════╗\n" +
      "      🔇 VOICE OFF\n" +
      "╠════════════════════╣\n" +
      "❌ Auto Voice বন্ধ হয়েছে!\n" +
      "💠 HRIDOY HASAN SHANTO\n" +
      "╚════════════════════╝",
      threadID,
      messageID
    );
  }

  if (action === "status") {
    return api.sendMessage(
      "🎙️ TEXT VOICE STATUS\n\n" +
      (voiceEnabled ? "🟢 SYSTEM: ON" : "🔴 SYSTEM: OFF"),
      threadID,
      messageID
    );
  }
}

// ================================================
// 🎙️ CORE HANDLER
// ================================================

async function processVoice(api, event) {
  let filePath = null;

  try {
    if (!api || !event) return;

    const threadID = event.threadID;
    const messageID = event.messageID;
    const body = event.body;

    if (!threadID || !body) return;

    const key = String(body).trim().toLowerCase();

    // CONTROL COMMANDS
    const controlMatch = key.match(
      /^(?:\.|\/)?voice\s+(on|off|status)$/i
    );

    if (controlMatch) {
      return controlVoice(
        api,
        event,
        controlMatch[1].toLowerCase()
      );
    }

    // DUPLICATE CHECK
    if (alreadyProcessed(messageID)) return;

    // OFF SYSTEM
    if (!voiceEnabled) return;

    // VOICE LIST
    const listTriggers = [
      "voice list",
      "voicelist",
      "text voice",
      "textvoice",
      "ভয়েস লিস্ট",
      "ভয়েস লিস্ট",
      "ভয়েস লিস্ট দাও",
      "🎤",
      "command list"
    ];

    if (listTriggers.includes(key)) {
      return api.sendMessage(
        voiceList,
        threadID,
        messageID
      );
    }

    // SELECT VOICE
    const audioUrl = getRandomVoice(key);
    if (!audioUrl) return;

    // CACHE
    const cacheDir = path.join(__dirname, "cache");
    await fs.ensureDir(cacheDir);

    const safeMessageID = String(
      messageID || Date.now()
    ).replace(/[^a-zA-Z0-9_-]/g, "");

    const extension = /\.mp4(?:\?|$)/i.test(audioUrl)
      ? "mp4"
      : "mp3";

    filePath = path.join(
      cacheDir,
      `text_voice_${safeMessageID}.${extension}`
    );

    // DOWNLOAD
    const response = await axios({
      method: "GET",
      url: audioUrl,
      responseType: "stream",
      timeout: 30000,
      maxRedirects: 5
    });

    const writer = fs.createWriteStream(filePath);

    response.data.pipe(writer);

    await new Promise((resolve, reject) => {
      writer.on("finish", resolve);
      writer.on("error", reject);
      response.data.on("error", reject);
    });

    // SEND VOICE
    await new Promise((resolve, reject) => {
      api.sendMessage(
        {
          attachment: fs.createReadStream(filePath)
        },
        threadID,
        error => error ? reject(error) : resolve(),
        messageID
      );
    });

  } catch (error) {
    console.error(
      "[TEXT VOICE ERROR]",
      error.message
    );

  } finally {
    if (filePath) {
      setTimeout(() => {
        fs.unlink(filePath).catch(() => {});
      }, 5000);
    }
  }
}

// ================================================
// 🐐 GOATBOT SUPPORT
// ================================================

module.exports.onStart = async function ({ api, event }) {
  return processVoice(api, event);
};

module.exports.onChat = async function ({ api, event }) {
  return processVoice(api, event);
};

// ================================================
// 🐐 LEGACY SUPPORT
// ================================================

module.exports.handleEvent = async function ({ api, event }) {
  return processVoice(api, event);
};

// ================================================
// 🤖 MIRAI COMMAND SUPPORT
// ================================================

module.exports.run = async function ({
  api,
  event,
  args,
  threadID,
  senderID
}) {
  const currentEvent = event || {
    threadID,
    senderID,
    messageID: null,
    body: ""
  };

  const action = Array.isArray(args)
    ? args.join(" ").trim()
    : String(args || "").trim();

  currentEvent.body = `voice ${action}`;

  return processVoice(api, currentEvent);
};

console.log(
  "🎙️ HRIDOY TEXT VOICE V6.0.0 LOADED | " +
  (voiceEnabled ? "ON" : "OFF")
);
