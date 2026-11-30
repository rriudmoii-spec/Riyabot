
/**
 * ╔══════════════════════════════════════════════════╗
 * ║          😈 SIGMA BOY VIP SYSTEM V14.0           ║
 * ║              PREMIUM VIDEO ENGINE                ║
 * ║              MIRAI COMPATIBLE                    ║
 * ║          CREDIT: MR JUWEL                         ║
 * ╚══════════════════════════════════════════════════╝
 */

const fs = require("fs");
const path = require("path");
const request = require("request");

const CREDIT = "Hřiȡẫoy Ħẫššẫň Hřiȡẫoy Ħẫššẫň";

module.exports.config = {
  name: "😎2",
  version: "14.0.0",
  hasPermssion: 0,
  credits: CREDIT,
  description: "VIP Sigma Boy Random Video System",
  commandCategory: "SIGMA",
  usages: "😎2 | 😎2 5 | 😎2 list | 😎2 unban ID",
  cooldowns: 0
};

// ================= VIDEO DATABASE =================

const videoList = [
  "https://i.imgur.com/gX1UC6Z.mp4",
  "https://i.imgur.com/XOZHscf.mp4",
  "https://i.imgur.com/oSea5n7.mp4",
  "https://i.imgur.com/sdYiLgj.mp4",
  "https://i.imgur.com/ARtdo3y.mp4",
  "https://i.imgur.com/ehShfsH.mp4",
  "https://i.imgur.com/96od2AY.mp4",
  "https://i.imgur.com/yPsoM7y.mp4",
  "https://i.imgur.com/Z6yzxVr.mp4",
  "https://i.imgur.com/wpTyRAk.mp4",
  "https://i.imgur.com/vfnCCEJ.mp4",
  "https://i.imgur.com/mMls0Lw.mp4",
  "https://i.imgur.com/hcmsiAt.mp4",
  "https://i.imgur.com/ovOe6Ld.mp4",
  "https://i.imgur.com/u9a1wC5.mp4",
  "https://i.imgur.com/lovWQSe.mp4",
  "https://i.imgur.com/P4L6u20.mp4",
  "https://i.imgur.com/bEcPmra.mp4",
  "https://i.imgur.com/2sD8aOo.mp4",
  "https://i.imgur.com/P9Ih9qX.mp4",
  "https://i.imgur.com/wDccwCw.mp4",
  "https://i.imgur.com/wvO12h7.mp4",
  "https://i.imgur.com/2EPpIwc.mp4",
  "https://i.imgur.com/e7NGkxO.mp4",
  "https://i.imgur.com/X1x55j0.mp4",
  "https://i.imgur.com/rczUIjt.mp4",
  "https://i.imgur.com/i2JUOos.mp4",
  "https://i.imgur.com/ljCsOaB.mp4",
  "https://i.imgur.com/7afYjRL.mp4",
  "https://i.imgur.com/WqnDkow.mp4"
];

// ================= SETTINGS =================

const MAX_SIZE = 25 * 1024 * 1024;
const MAX_RETRY = 4;
const COOLDOWN = 15000;
const SPAM_LIMIT = 5;
const SPAM_WINDOW = 60000;
const REQUEST_TIMEOUT = 60000;

const CACHE_DIR = path.join(
  __dirname,
  "cache",
  "sigmaboy_v14"
);

const DATA_DIR = path.join(__dirname, "cache");
const DATA_FILE = path.join(DATA_DIR, "sigmaboy_v14.json");

fs.mkdirSync(CACHE_DIR, { recursive: true });
fs.mkdirSync(DATA_DIR, { recursive: true });

// ================= GLOBAL DATABASE =================

if (!global.client) global.client = {};

const client = global.client;

if (!client.sigmaboyV14) {
  client.sigmaboyV14 = {
    banned: loadData().banned || {},
    cooldown: {},
    spam: {},
    last: {}
  };
}

const DB = client.sigmaboyV14;

function loadData() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch (e) {
    return {};
  }
}

function saveData() {
  try {
    fs.writeFileSync(
      DATA_FILE,
      JSON.stringify({ banned: DB.banned }, null, 2)
    );
  } catch (e) {
    console.log("[SIGMA DB ERROR]", e.message);
  }
}

// ================= FONT SYSTEM =================

function bold(text) {
  const normal =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  const converted = Array.from(
    "𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗"
  );

  return Array.from(String(text))
    .map(char => {
      const index = normal.indexOf(char);
      return index === -1 ? char : converted[index];
    })
    .join("");
}

// ================= ADMIN SYSTEM =================

function isAdmin(id) {
  const config = global.config || {};

  const admins = []
    .concat(config.ADMINBOT || [])
    .concat(config.OPERATOR || [])
    .map(String);

  return admins.includes(String(id));
}

// ================= RANDOM SYSTEM =================

function randomIndex(threadID) {
  if (videoList.length === 1) return 0;

  const last = DB.last[threadID];

  let index;

  do {
    index = Math.floor(Math.random() * videoList.length);
  } while (index === last);

  DB.last[threadID] = index;

  return index;
}

// ================= DOWNLOAD ENGINE =================

function downloadVideo(url, destination) {
  return new Promise((resolve, reject) => {
    const tempFile =
      destination + "." + Date.now() + ".tmp";

    let completed = false;
    let received = 0;

    const output = fs.createWriteStream(tempFile);

    const req = request({
      url,
      method: "GET",
      timeout: REQUEST_TIMEOUT,
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Referer": "https://imgur.com/",
        "Accept": "video/mp4,*/*"
      }
    });

    function fail(error) {
      if (completed) return;

      completed = true;

      req.abort();
      output.destroy();

      try {
        fs.unlinkSync(tempFile);
      } catch (e) {}

      reject(error);
    }

    req.on("response", response => {
      const type = String(
        response.headers["content-type"] || ""
      ).toLowerCase();

      if (response.statusCode !== 200) {
        return fail(
          new Error("HTTP " + response.statusCode)
        );
      }

      if (!type.includes("video")) {
        return fail(
          new Error("Invalid video type: " + type)
        );
      }

      const length = Number(
        response.headers["content-length"] || 0
      );

      if (length > MAX_SIZE) {
        return fail(new Error("Video too large"));
      }
    });

    req.on("data", chunk => {
      received += chunk.length;

      if (received > MAX_SIZE) {
        fail(new Error("Maximum size exceeded"));
      }
    });

    req.on("error", fail);
    output.on("error", fail);

    output.on("finish", () => {
      if (completed) return;

      try {
        const size = fs.statSync(tempFile).size;

        if (!size || size > MAX_SIZE) {
          return fail(new Error("Invalid file size"));
        }

        fs.renameSync(tempFile, destination);

        completed = true;
        resolve(destination);
      } catch (error) {
        fail(error);
      }
    });

    req.pipe(output);
  });
}

// ================= CACHE SYSTEM =================

async function getVideo(index) {
  const url = videoList[index];

  const filename = path.basename(
    new URL(url).pathname
  );

  const destination = path.join(
    CACHE_DIR,
    filename
  );

  if (fs.existsSync(destination)) {
    const size = fs.statSync(destination).size;

    if (size > 0 && size <= MAX_SIZE) {
      return destination;
    }

    fs.unlinkSync(destination);
  }

  let lastError;

  for (let attempt = 1; attempt <= MAX_RETRY; attempt++) {
    try {
      await downloadVideo(url, destination);
      return destination;
    } catch (error) {
      lastError = error;

      console.log(
        `[SIGMA RETRY ${attempt}/${MAX_RETRY}]`,
        error.message
      );
    }
  }

  throw lastError || new Error("Download failed");
}

// ================= SPAM PROTECTION =================

function checkUser(api, event) {
  const { threadID, messageID, senderID } = event;

  if (isAdmin(senderID)) return true;

  const now = Date.now();
  const id = String(senderID);

  if (DB.banned[id]) {
    api.sendMessage(
      bold("🚫 YOU ARE BANNED FROM SIGMABOY!"),
      threadID,
      messageID
    );

    return false;
  }

  if (!DB.spam[id]) DB.spam[id] = [];

  DB.spam[id] = DB.spam[id].filter(
    time => now - time < SPAM_WINDOW
  );

  if (DB.spam[id].length >= SPAM_LIMIT) {
    DB.banned[id] = true;
    saveData();

    api.sendMessage(
      bold(
        "🚫 SPAM DETECTED!\n" +
        "You have been temporarily blocked from using this command."
      ),
      threadID,
      messageID
    );

    return false;
  }

  const last = DB.cooldown[id] || 0;
  const remaining = Math.ceil(
    (COOLDOWN - (now - last)) / 1000
  );

  if (remaining > 0) {
    api.sendMessage(
      bold(`⏳ WAIT ${remaining} SECONDS!`),
      threadID,
      messageID
    );

    return false;
  }

  DB.spam[id].push(now);
  DB.cooldown[id] = now;

  return true;
}

// ================= CAPTION =================

function makeCaption(index) {
  const moods = [
    "SILENT KILLER 🖤",
    "SIGMA ATTITUDE 😈",
    "ROYAL MINDSET 👑",
    "LONE WOLF 🐺",
    "SAVAGE MODE 🔥",
    "NO FEAR ⚡"
  ];

  return [
    "╭━━━━━━━━━━━━━━━━━━╮",
    "       😈 SIGMA BOY 😈",
    "╰━━━━━━━━━━━━━━━━━━╯",
    "",
    `🎬 VIDEO : ${index + 1}/${videoList.length}`,
    `🔥 MOOD : ${moods[Math.floor(Math.random() * moods.length)]}`,
    "💎 QUALITY : VIP",
    "⚡ SYSTEM : V14.0",
    "",
    "┏━━━━━━━━━━━━━━━━━━┓",
    "      👑 SIGMA LEGEND",
    "      🖤 ROYAL ATTITUDE",
    "┗━━━━━━━━━━━━━━━━━━┛",
    "",
    "━━━━━━━━━━━━━━━━━━",
    "👑 " + CREDIT
  ].join("\n");
}

// ================= SEND VIDEO =================

async function sendVideo(api, event, index) {
  const { threadID, messageID } = event;

  let file;

  try {
    api.sendMessage(
      bold("⏳ SIGMA VIDEO LOADING..."),
      threadID,
      async (err, info) => {
        let waitID = info && info.messageID;

        try {
          file = await getVideo(index);

          if (waitID) {
            try {
              api.unsendMessage(waitID);
            } catch (e) {}
          }

          api.sendMessage(
            {
              body: makeCaption(index),
              attachment: fs.createReadStream(file)
            },
            threadID,
            error => {
              if (error) {
                console.log("[SIGMA SEND ERROR]", error);
              }
            },
            messageID
          );

        } catch (error) {
          console.log("[SIGMA VIDEO ERROR]", error);

          if (waitID) {
            try {
              api.unsendMessage(waitID);
            } catch (e) {}
          }

          api.sendMessage(
            bold("❌ VIDEO FAILED!\nPlease try again later."),
            threadID,
            messageID
          );
        }
      },
      messageID
    );
  } catch (error) {
    console.log("[SIGMA SYSTEM ERROR]", error);
  }
}

// ================= MAIN COMMAND =================

module.exports.run = async function ({
  api,
  event,
  args
}) {
  const {
    threadID,
    messageID,
    senderID
  } = event;

  const command = args && args[0]
    ? String(args[0]).toLowerCase()
    : "";

  // ADMIN UNBAN
  if (command === "unban") {
    if (!isAdmin(senderID)) {
      return api.sendMessage(
        bold("❌ ADMIN ONLY COMMAND!"),
        threadID,
        messageID
      );
    }

    const target = args[1];

    if (!target) {
      return api.sendMessage(
        bold("Usage: 😎2 unban USER_ID"),
        threadID,
        messageID
      );
    }

    if (!DB.banned[target]) {
      return api.sendMessage(
        bold("ℹ️ USER IS NOT BANNED!"),
        threadID,
        messageID
      );
    }

    delete DB.banned[target];
    delete DB.spam[target];
    delete DB.cooldown[target];

    saveData();

    return api.sendMessage(
      bold(`✅ SUCCESSFULLY UNBANNED ${target}`),
      threadID,
      messageID
    );
  }

  // VIDEO LIST
  if (command === "list") {
    return api.sendMessage(
      bold(
        `🎬 SIGMA VIDEO LIST\n\n` +
        `📦 TOTAL VIDEOS: ${videoList.length}\n\n` +
        `Usage: 😎2 1\n` +
        `Random: 😎2`
      ),
      threadID,
      messageID
    );
  }

  // EMPTY DATABASE
  if (!videoList.length) {
    return api.sendMessage(
      bold("❌ NO VIDEO AVAILABLE!"),
      threadID,
      messageID
    );
  }

  // NUMBER SELECT
  let index = null;

  if (command) {
    const number = Number(command);

    if (
      !Number.isInteger(number) ||
      number < 1 ||
      number > videoList.length
    ) {
      return api.sendMessage(
        bold(
          `❌ INVALID NUMBER!\nChoose 1-${videoList.length}`
        ),
        threadID,
        messageID
      );
    }

    index = number - 1;
  }

  // SECURITY CHECK
  if (!checkUser(api, event)) return;

  if (index === null) {
    index = randomIndex(threadID);
  } else {
    DB.last[threadID] = index;
  }

  await sendVideo(api, event, index);
};
