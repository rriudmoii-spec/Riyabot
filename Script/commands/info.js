/**
 * ╔══════════════════════════════════════╗
 *       💠 RIYA BOT INFO V3 💠
 *       👑 Šħẫňto Hřiȡẫy Ħẫšẫň
 * ╚══════════════════════════════════════╝
 */

const fs = require("fs-extra");
const axios = require("axios");
const path = require("path");
const os = require("os");
const moment = require("moment-timezone");

module.exports.config = {
  name: "info",
  version: "3.0.0",
  hasPermssion: 0,
  credits: "Šħẫňto Hřiȡẫy Ħẫšẫň",
  description: "Bot information command",
  commandCategory: "For users",
  hide: true,
  usages: "info",
  cooldowns: 5
};

const IMAGE_URL = "https://i.imgur.com/tRZHzbh.jpeg";
const OWNER_NAME = "Šħẫňto Hřiȡẫy Ħẫšẫň";
const OWNER_FB = "fb.com/Šħẫňto Hřiȡẫy Ħẫšẫň";

const CACHE_DIR = path.join(__dirname, "cache");
const COUNTER_PATH = path.join(CACHE_DIR, "info_count.json");
const IMAGE_PATH = path.join(CACHE_DIR, "info.jpg");

function getCounter() {
  let count = 0;

  try {
    const data = fs.readJsonSync(COUNTER_PATH);
    count = Number(data.count) || 0;
  } catch (e) {}

  count++;

  try {
    fs.writeJsonSync(COUNTER_PATH, { count }, { spaces: 2 });
  } catch (e) {}

  return count;
}

function bar(percent, size = 10) {
  const p = Math.max(0, Math.min(100, percent));
  const filled = Math.round((p / 100) * size);

  return "█".repeat(filled) +
    "░".repeat(size - filled) +
    ` ${p.toFixed(0)}%`;
}

function formatUptime(seconds) {
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);

  return `${d}d ${h}h ${m}m ${s}s`;
}

function safe(value, fallback = "N/A") {
  if (value === undefined || value === null || value === "") {
    return fallback;
  }

  return String(value).replace(/[\r\n]/g, " ");
}

module.exports.run = async function ({
  api,
  event,
  Users,
  Threads
}) {
  const { threadID, senderID } = event;

  await fs.ensureDir(CACHE_DIR);

  // ===== CONFIG =====
  let config = {};
  let prefix = ".";

  try {
    const configPath = global.client.configPath;

    if (configPath && fs.existsSync(configPath)) {
      delete require.cache[require.resolve(configPath)];
      config = require(configPath);
    }

    prefix = config.PREFIX || ".";
  } catch (e) {
    console.error("[INFO] Config error:", e.message);
  }

  // ===== THREAD PREFIX =====
  try {
    const threadData = await Threads.getData(String(threadID));
    const settings = threadData.data || {};

    if (Object.prototype.hasOwnProperty.call(settings, "PREFIX")) {
      prefix = settings.PREFIX;
    }
  } catch (e) {}

  // ===== BOT STATUS =====
  const uptime = formatUptime(process.uptime());
  const botRAM = (
    process.memoryUsage().rss / 1024 / 1024
  ).toFixed(1);

  const totalRAM = os.totalmem() / 1024 ** 3;
  const usedRAM = (
    os.totalmem() - os.freemem()
  ) / 1024 ** 3;

  const ramPercent = totalRAM > 0
    ? (usedRAM / totalRAM) * 100
    : 0;

  const cpus = os.cpus() || [];
  const cpuModel = safe(cpus[0] && cpus[0].model, "Unknown");
  const cpuCores = cpus.length || 1;
  const load = os.loadavg
    ? os.loadavg()[0].toFixed(2)
    : "N/A";

  const platform = `${os.platform()} (${os.arch()})`;
  const ping = Math.max(0, Date.now() - (event.timestamp || Date.now()));

  // ===== TIME =====
  const now = moment().tz("Asia/Kuala_Lumpur");
  const dateNow = now.format("DD MMMM YYYY");
  const dayNow = now.format("dddd");
  const timeNow = now.format("hh:mm:ss A");

  // ===== COUNTS =====
  const commands = global.client.commands;
  const moduleCount = commands && typeof commands.size === "number"
    ? commands.size
    : Object.keys(commands || {}).length;

  const totalUsers = Array.isArray(global.data?.allUserID)
    ? global.data.allUserID.length
    : 0;

  const totalThreads = Array.isArray(global.data?.allThreadID)
    ? global.data.allThreadID.length
    : 0;

  // ===== GROUP INFO =====
  let groupName = "Private Chat";
  let memberCount = "N/A";
  let adminCount = "N/A";

  try {
    const info = await api.getThreadInfo(threadID);

    groupName = info.threadName || "Unnamed Group";
    memberCount = Array.isArray(info.participantIDs)
      ? info.participantIDs.length
      : "N/A";

    adminCount = Array.isArray(info.adminIDs)
      ? info.adminIDs.length
      : "N/A";
  } catch (e) {
    console.error("[INFO] Thread info:", e.message);
  }

  // ===== USER INFO =====
  let userName = "Unknown";

  try {
    userName = await Users.getNameUser(senderID);
  } catch (e) {}

  const usedCount = getCounter();

  // ===== MESSAGE =====
  const msg = `
╭━━━━━━━━━━━━━━━━━━━━━━╮
       💠 𝐑𝐈𝐘𝐀 𝐁𝐎𝐓 💠
    ✨ 𝐈𝐍𝐅𝐎 𝐂𝐀𝐑𝐃 ✨
╰━━━━━━━━━━━━━━━━━━━━━━╯

┏━━━〔 🤖 BOT STATUS 〕
┃
┃ 👑 Name     : RIYA BOT
┃ ⚡ Prefix   : ${safe(prefix)}
┃ 📦 Modules  : ${moduleCount}
┃ 📡 Ping     : ${ping} ms
┃ ⏳ Uptime   : ${uptime}
┃
┗━━━━━━━━━━━━━━━━━━━━

┏━━━〔 🖥️ SYSTEM INFO 〕
┃
┃ 💾 Bot RAM  : ${botRAM} MB
┃ 📊 RAM Used : ${usedRAM.toFixed(2)} / ${totalRAM.toFixed(2)} GB
┃ ${bar(ramPercent)}
┃ ⚙️ CPU      : ${cpuModel}
┃ 🔢 Cores    : ${cpuCores}
┃ 📈 Load     : ${load}
┃ 🟢 Node     : ${process.version}
┃ 💻 Platform : ${platform}
┃
┗━━━━━━━━━━━━━━━━━━━━

┏━━━〔 🕒 DATE & TIME 〕
┃
┃ 📅 Date : ${dateNow}
┃ 📆 Day  : ${dayNow}
┃ ⏰ Time : ${timeNow}
┃ 🌏 Zone : Asia/Kuala_Lumpur
┃
┗━━━━━━━━━━━━━━━━━━━━

┏━━━〔 👥 GROUP INFO 〕
┃
┃ 🏷️ Name    : ${safe(groupName)}
┃ 👤 Members : ${memberCount}
┃ 🛡️ Admins  : ${adminCount}
┃ 🆔 ID      : ${threadID}
┃
┗━━━━━━━━━━━━━━━━━━━━

┏━━━〔 🙋 USER INFO 〕
┃
┃ 👤 Name : ${safe(userName)}
┃ 🆔 UID  : ${senderID}
┃
┗━━━━━━━━━━━━━━━━━━━━

┏━━━〔 📊 BOT STATISTICS 〕
┃
┃ 👥 Users   : ${totalUsers}
┃ 💬 Threads : ${totalThreads}
┃ 📦 Modules : ${moduleCount}
┃ 🔢 Used    : ${usedCount} times
┃
┗━━━━━━━━━━━━━━━━━━━━

┏━━━〔 👑 OWNER INFO 〕
┃
┃ 💠 Name     : ${OWNER_NAME}
┃ 📘 Facebook : ${OWNER_FB}
┃ 📍 District : BOGURA
┃ 🌏 Location : MALAYSIA
┃ 🎂 Age      : 20
┃ ❤️ Status   : SINGLE
┃ 🕌 Religion : ISLAM
┃
┗━━━━━━━━━━━━━━━━━━━━

╭━━━━━━━━━━━━━━━━━━━━━━╮
       ❤️ 𝐓𝐇𝐀𝐍𝐊 𝐘𝐎𝐔 ❤️
        💠 𝐑𝐈𝐘𝐀 𝐁𝐎𝐓 💠
╰━━━━━━━━━━━━━━━━━━━━━━╯
`;

  // ===== SEND TEXT FALLBACK =====
  const sendTextOnly = () => {
    return api.sendMessage(
      msg,
      threadID,
      undefined,
      event.messageID
    );
  };

  // ===== DOWNLOAD AND SEND IMAGE =====
  try {
    const response = await axios.get(IMAGE_URL, {
      responseType: "arraybuffer",
      timeout: 15000,
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });

    await fs.writeFile(IMAGE_PATH, Buffer.from(response.data));

    return api.sendMessage(
      {
        body: msg,
        attachment: fs.createReadStream(IMAGE_PATH)
      },
      threadID,
      (err) => {
        if (err) {
          console.error("[INFO] Send error:", err);
        }

        fs.remove(IMAGE_PATH).catch(() => {});
      },
      event.messageID
    );
  } catch (error) {
    console.error("[INFO] Image error:", error.message);
    return sendTextOnly();
  }
};

// 🔒 Credits Protection
if (
  module.exports.config.credits !==
  "Šħẫňto Hřiȡẫy Ħẫšẫň"
) {
  throw new Error("[INFO] Credits verification failed.");
}
