
/**
 * ╔══════════════════════════════════════════════╗
 * ║          🎙️ HRIDOY TEXT VOICE BOT            ║
 * ║          💠 HRIDOY HASAN SHANTO 💠           ║
 * ║             MIRAI LEGACY V7                  ║
 * ║             AUTO VOICE SYSTEM                ║
 * ╚══════════════════════════════════════════════╝
 */

const axios = require("axios");
const fs = require("fs-extra");
const path = require("path");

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
  "bot galide": ["https://files.catbox.moe/0ykb7f.mp3"],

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
// CONFIG
// ================================================

module.exports.config = {
  name: "text_voice",
  version: "7.0.0",
  hasPermssion: 0,
  credits: "HRIDOY HASAN SHANTO",
  description: "Text Emoji Auto Voice System",
  commandCategory: "noprefix",
  usages: ".voice on/off/status",
  cooldowns: 2
};

// ================================================
// STATUS SYSTEM
// ================================================

const statusFile = path.join(__dirname, "text_voice_status.json");
const cacheDir = path.join(__dirname, "cache", "text_voice");

let voiceEnabled = true;

try {
  if (fs.existsSync(statusFile)) {
    const saved = fs.readJsonSync(statusFile);
    voiceEnabled = saved.enabled !== false;
  }
} catch (e) {
  console.log("[TEXT VOICE STATUS]", e.message);
}

function saveStatus() {
  try {
    fs.writeJsonSync(statusFile, {
      enabled: voiceEnabled
    }, { spaces: 2 });
  } catch (e) {
    console.log("[STATUS SAVE ERROR]", e.message);
  }
}

// ================================================
// ADMIN CHECK
// ================================================

function isAdmin(senderID) {
  let admins =
    global.config?.ADMINBOT ||
    global.GoatBot?.config?.ADMINBOT ||
    [];

  if (!Array.isArray(admins)) {
    admins = [admins];
  }

  return admins.map(String).includes(String(senderID));
}

// ================================================
// DUPLICATE PROTECTION
// ================================================

const processed = new Set();

function checkDuplicate(messageID) {
  if (!messageID) return false;

  if (processed.has(messageID)) return true;

  processed.add(messageID);

  setTimeout(() => {
    processed.delete(messageID);
  }, 30000);

  return false;
}

// ================================================
// VOICE LIST
// ================================================

const voiceList = `
╔══════════════════════════╗
       🎙️ TEXT VOICE LIST
╚══════════════════════════╝

🤖 🥱 🤏 🤦‍♂️ 🫠
ভয়েস
এহ
ডিলেট
mata beta
সর বাল
কেউ নাই

🌙 GOOD NIGHT
🌅 GOOD MORNING
❤️ I LOVE YOU
❤️ LOVE YOU

📢 @everyone
😈 ভুদা
👋 BY / বাই / বায়
🫵 cuda khabi
🤨 dirim
🔊 bot galide

━━━━━━━━━━━━━━━━━━━━

😄 EMOJI VOICE

☺️ 😊 🌚 🌝 🐸
👀 🖕 😁 🤣 😆
😑 😅 😍 😒 💋
😘 😡 🤬 😩 😭
🙂 🙏 😂 🤭 🥰
🥵 🥺 🥹 🫶 🫣
🍼 👍

━━━━━━━━━━━━━━━━━━━━

🎛️ CONTROL

.voice on
.voice off
.voice status
.voice list

💠 HRIDOY TEXT VOICE V7
👑 HRIDOY HASAN SHANTO
`;

// ================================================
// SEND MESSAGE HELPER
// ================================================

function sendText(api, message, threadID, messageID) {
  return new Promise((resolve, reject) => {
    api.sendMessage(message, threadID, error => {
      if (error) return reject(error);
      resolve();
    }, messageID);
  });
}

// ================================================
// CONTROL SYSTEM
// ================================================

async function controlVoice(api, event, action) {
  const { threadID, messageID, senderID } = event;

  if (!isAdmin(senderID)) {
    return sendText(
      api,
      "⛔ শুধু Bot Admin Voice ON/OFF করতে পারবে!",
      threadID,
      messageID
    );
  }

  if (action === "on") {
    voiceEnabled = true;
    saveStatus();

    return sendText(
      api,
      `╔════════════════════╗
       🎙️ VOICE ON
╠════════════════════╣
✅ Auto Voice চালু হয়েছে!
💠 HRIDOY HASAN SHANTO
╚════════════════════╝`,
      threadID,
      messageID
    );
  }

  if (action === "off") {
    voiceEnabled = false;
    saveStatus();

    return sendText(
      api,
      `╔════════════════════╗
       🔇 VOICE OFF
╠════════════════════╣
❌ Auto Voice বন্ধ হয়েছে!
💠 HRIDOY HASAN SHANTO
╚════════════════════╝`,
      threadID,
      messageID
    );
  }

  if (action === "status") {
    return sendText(
      api,
      `🎙️ TEXT VOICE STATUS

${voiceEnabled ? "🟢 SYSTEM: ON" : "🔴 SYSTEM: OFF"}`,
      threadID,
      messageID
    );
  }
}

// ================================================
// AUDIO DOWNLOAD
// ================================================

async function downloadAudio(url, filePath) {
  const response = await axios.get(url, {
    responseType: "arraybuffer",
    timeout: 30000,
    maxRedirects: 5,
    headers: {
      "User-Agent": "Mozilla/5.0"
    },
    maxContentLength: 20 * 1024 * 1024
  });

  if (!response.data || response.data.length === 0) {
    throw new Error("Audio file is empty");
  }

  await fs.outputFile(filePath, Buffer.from(response.data));

  return filePath;
}

// ================================================
// SEND AUDIO
// ================================================

function sendAudio(api, filePath, threadID, messageID) {
  return new Promise((resolve, reject) => {
    const stream = fs.createReadStream(filePath);

    stream.on("error", reject);

    api.sendMessage(
      {
        attachment: stream
      },
      threadID,
      error => {
        if (error) return reject(error);
        resolve();
      },
      messageID
    );
  });
}

// ================================================
// MAIN HANDLER
// ================================================

async function processVoice(api, event) {
  let filePath = null;

  try {
    if (!api || !event) return;

    const threadID = event.threadID;
    const messageID = event.messageID;
    const body = event.body;

    if (!threadID || typeof body !== "string") return;

    const key = body.trim().toLowerCase();

    if (!key) return;

    // CONTROL COMMAND
    const controlMatch = key.match(
      /^(?:\.|\/)?voice\s+(on|off|status|list)$/i
    );

    if (controlMatch) {
      const action = controlMatch[1].toLowerCase();

      if (action === "list") {
        return sendText(api, voiceList, threadID, messageID);
      }

      return controlVoice(api, event, action);
    }

    // VOICE LIST WITHOUT PREFIX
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
      return sendText(api, voiceList, threadID, messageID);
    }

    // OFF CHECK
    if (!voiceEnabled) return;

    // DUPLICATE CHECK
    if (checkDuplicate(messageID)) return;

    // FIND AUDIO
    const audioList = textAudioMap[key];

    if (!audioList || !audioList.length) return;

    const audioUrl =
      audioList[Math.floor(Math.random() * audioList.length)];

    // FILE EXTENSION
    const extension = /\.mp4(?:\?|$)/i.test(audioUrl)
      ? "mp4"
      : "mp3";

    await fs.ensureDir(cacheDir);

    const safeID = String(messageID || Date.now())
      .replace(/[^a-zA-Z0-9_-]/g, "");

    filePath = path.join(
      cacheDir,
      `voice_${safeID}_${Date.now()}.${extension}`
    );

    // DOWNLOAD
    await downloadAudio(audioUrl, filePath);

    // SEND
    await sendAudio(api, filePath, threadID, messageID);

    console.log("[TEXT VOICE] Sent:", key);

  } catch (error) {
    console.error(
      "[TEXT VOICE ERROR]",
      error.response?.status || "",
      error.message
    );

  } finally {
    if (filePath) {
      setTimeout(() => {
        fs.unlink(filePath).catch(() => {});
      }, 15000);
    }
  }
}

// ================================================
// MIRAI LEGACY EVENT HANDLER
// ================================================

module.exports.handleEvent = async function ({ api, event }) {
  return processVoice(api, event);
};

// ================================================
// COMMAND HANDLER
// ================================================

module.exports.run = async function ({ api, event, args }) {
  const action = Array.isArray(args)
    ? args.join(" ").trim().toLowerCase()
    : String(args || "").trim().toLowerCase();

  if (!event) return;

  event.body = `voice ${action}`;

  return processVoice(api, event);
};

// ================================================
// OPTIONAL GOATBOT SUPPORT
// ================================================

module.exports.onStart = async function ({ api, event }) {
  return processVoice(api, event);
};

module.exports.onChat = async function ({ api, event }) {
  return processVoice(api, event);
};

console.log(
  "🎙️ HRIDOY TEXT VOICE V7.0.0 LOADED | " +
  (voiceEnabled ? "ON" : "OFF")
);
      
