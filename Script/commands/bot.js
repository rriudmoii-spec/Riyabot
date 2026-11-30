
const moment = require("moment-timezone");

module.exports.config = {
  name: "Obot",
  version: "2.0.0",
  hasPermssion: 0,
  credits: "HRIDOY HASAN SHANTO",
  description: "HRIDOY BOT Random Chat System",
  commandCategory: "Noprefix",
  usages: "/Bot",
  cooldowns: 3
};

const replies = [
  "বেশি Bot Bot করলে Leave নিবো কিন্তু 😒😂",
  "হ্যাঁ বলো, শুনছি আমি 😏",
  "এতো ডাকো কেন? কোনো দরকার আছে নাকি? 🤔",
  "আরে বলো আমার জান, কেমন আছো? 😚",
  "আমি এখন আমার বস HRIDOY এর সাথে বিজি আছি 😎",
  "বলো কী করতে পারি তোমার জন্য 🥰",
  "বারবার ডাকলে কিন্তু মাথা গরম হয়ে যাবে 😤",
  "বট বলে চলে যাও কেন? একটু কথা বলে যাও 🥺",
  "আমাকে ডাকলে চকলেট দিতে হবে 🍫",
  "তোমার কথা শুনছি, বলো কী হয়েছে? 😊",
  "হুদাই Bot Bot করো কেন? 😂",
  "আজকে আমার মন ভালো, যা বলবে তাই শুনবো 🤭",
  "আমার বস HRIDOY HASAN SHANTO সবার সেরা 😎",
  "আসসালামু আলাইকুম, কেমন আছেন? 🌸",
  "ওয়ালাইকুমুস সালাম ❤️",
  "জীবনে ভালো মানুষ হওয়াটাই সবচেয়ে বড় সফলতা ❤️",
  "নামাজের মাধ্যমে মন শান্ত রাখুন 🤲",
  "হাসতে থাকুন, জীবন সুন্দর 😊",
  "কী ব্যাপার? আমাকে মিস করছিলে নাকি? 🙈",
  "আমি কিন্তু অনেক কিউট একটা বট 🐸",
  "বলো জানু 🌚",
  "এতো চুপ কেন? কিছু বলো না! 😒",
  "তোমার সাথে কথা বলে ভালো লাগছে 😂",
  "আমাকে ডেকে আবার চুপ কেন? 🤨",
  "একটু ভালোবাসা দিলে কী এমন ক্ষতি হতো? 🥺",
  "সবাই ভালো থাকুক, এটাই চাই ❤️",
  "হুম বলো, তোমার কথাই শুনছি 😌",
  "বট হলেও আমার ভাব কিন্তু Premium 😎",
  "আমার বস HRIDOY এর জন্য সবাই দোয়া করবেন 🤲",
  "দুনিয়ায় সবাই ব্যস্ত, শুধু আমি তোমার রিপ্লাইয়ের অপেক্ষায় 🐸",
  "আজকে কী খবর তোমাদের? 😁",
  "ভালো থেকো, নিজের যত্ন নিও ❤️",
  "হুদাই রাগ করো কেন? আমি তো ভালো বট 😇",
  "তুমি কি আমাকে চিনো? আমি HRIDOY BOT 😎",
  "এক কাপ চা হলে মন্দ হতো না ☕",
  "কথা বলো, আমি শুনছি 👀",
  "বন্ধুত্ব সুন্দর, যদি বিশ্বাস থাকে ❤️",
  "সময় কারো জন্য থেমে থাকে না ⏳",
  "মন খারাপ হলে হাসার চেষ্টা করো 😊",
  "এই যে শুনছেন, কিছু বলবেন? 🌺"
];

module.exports.handleEvent = async function ({
  api,
  event,
  Users
}) {
  try {
    if (!event || !event.body) return;

    const threadID = event.threadID;
    const messageID = event.messageID;
    const senderID = event.senderID;

    if (!threadID || !senderID) return;

    const body = event.body.trim();
    const text = body.toLowerCase();

    const name = await Users.getNameUser(senderID)
      .catch(() => "বন্ধু");

    const send = (message) => {
      return api.sendMessage(
        message,
        threadID,
        null,
        messageID
      );
    };

    // Random Bot Reply
    if (/^\/bot$/i.test(body)) {
      const random =
        replies[Math.floor(Math.random() * replies.length)];

      return send(`${name}, ${random}`);
    }

    // Miss You
    if (text === "miss you") {
      return send("আমিও তোমাকে মিস করছি 😂❤️");
    }

    // SimSimi
    if (text === "sim" || text === "simsimi") {
      return send("আমি তো HRIDOY BOT, কী বলবে বলো? 😎");
    }

    // Greeting
    if (
      ["hi", "hello", "hey", "হাই", "হ্যালো"].includes(text)
    ) {
      return send(`হ্যালো ${name}! কেমন আছো? 🥰`);
    }

    // Morning
    if (
      ["morning", "good morning"].includes(text)
    ) {
      return send("GOOD MORNING 🌞 দাঁত ব্রাশ করে নাস্তা করে নিও 😚");
    }

    // Owner
    if (["owner", "ceo", "admin", "creator"].includes(text)) {
      return send(
        "💠 BOT OWNER 💠\n\n👑 HRIDOY HASAN SHANTO\n\n💠 HRIDOY BOT 💠"
      );
    }

    // Bot Name
    if (
      ["name", "bot name", "tor nam ki", "তোমার নাম কি"].includes(text)
    ) {
      return send("আমার নাম 💠 HRIDOY BOT 💠 😎");
    }

    // Admin
    if (
      ["admin ke", "boter admin", "bot admin"].includes(text)
    ) {
      return send("আমার বস হলেন HRIDOY HASAN SHANTO 👑❤️");
    }

    // Stop
    if (
      ["stop", "chup", "chup kor", "চুপ কর"].includes(text)
    ) {
      return send("তুমি আগে চুপ করো, আমি তো কথা বলছি 😒😂");
    }

    // Salam
    if (
      [
        "assalamualaikum",
        "assalamu alaikum",
        "salam",
        "আসসালামু আলাইকুম"
      ].includes(text)
    ) {
      return send("ওয়ালাইকুমুস সালাম ❤️🌸");
    }

    // Thank You
    if (
      ["thanks", "thank you", "tnx", "ধন্যবাদ"].includes(text)
    ) {
      return send("Welcome! ভালো থাকবেন ❤️");
    }

    // How are you
    if (
      [
        "how are you",
        "how are you?",
        "kmon acho",
        "কেমন আছো"
      ].includes(text)
    ) {
      return send("আমি ভালো আছি! আপনি কেমন আছেন? 😊");
    }

    // Bye
    if (
      ["bye", "by", "বাই", "allah hafez"].includes(text)
    ) {
      return send("আচ্ছা যাও, ভালো থেকো। আল্লাহ হাফেজ ❤️");
    }

    // Kiss
    if (text === "kiss me") {
      return send("আগে ভালো মানুষ হও, তারপর দেখা যাবে 😂");
    }

    // GF / BF
    if (["gf", "bf"].includes(text)) {
      return send("এগুলো বাদ দিয়ে ভালো বন্ধু হও 😁❤️");
    }

    // Love
    if (
      ["i love you", "valobashi", "ভালোবাসি"].includes(text)
    ) {
      return send("ওয়াও! কথাটা কিন্তু অনেক সুন্দর ❤️😊");
    }

    // Boss
    if (
      ["hridoy", "hridoy hasan shanto", "হৃদয়", "হৃদয়"].includes(text)
    ) {
      return send("জি! আমার বস HRIDOY HASAN SHANTO 👑❤️");
    }

    // Random reply for special call
    if (
      ["bot", "hey bot", "oi bot", "বট"].includes(text)
    ) {
      const random =
        replies[Math.floor(Math.random() * replies.length)];

      return send(random);
    }

  } catch (error) {
    console.error("HRIDOY BOT EVENT ERROR:", error);
  }
};

module.exports.run = async function ({ api, event }) {
  return api.sendMessage(
    "💠 HRIDOY BOT 💠\n\nআমি সবসময় তোমাদের সেবায় আছি! ❤️",
    event.threadID,
    event.messageID
  );
};
