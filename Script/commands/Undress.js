const axios = require("axios");
const fs    = require("fs-extra");
const path  = require("path");

module.exports.config = {
  name:            "undress", // ⚠️ Don't Change Name — Cmd Will Not Work✅
  version:         "1.0",
  hasPermssion:    2,
  credits:         "🔰𝐗ʀᴀʜᴀᴛ-ᴅᴇᴠ🔰", // ⚠️ Don't Change Credit — Cmd Won't Work✅
  description:     "AI দিয়ে ছবি edit করে",
  commandCategory: "AI",
  usages:          "[ছবিতে reply করে /undress]",
  cooldowns:       10,
};

const MIDDLEWARE_URL = "https://xrahat-dev-undress.vercel.app/undress";

module.exports.run = async function ({ api, event }) {
  const { threadID, messageID, messageReply, type } = event;

  if (type !== "message_reply" || !messageReply) {
    return api.sendMessage(
      "❌ কোনো ছবিতে reply করে /undress লিখো।",
      threadID, messageID
    );
  }

  const attachments = messageReply.attachments || [];
  const imgAttach   = attachments.find(
    a => a.type === "photo" || a.type === "image" || a.type === "sticker"
  );

  if (!imgAttach) {
    return api.sendMessage(
      "❌ Reply-তে কোনো ছবি নেই।\nছবিতে reply করে আবার চেষ্টা করো।",
      threadID, messageID
    );
  }

  const imageUrl = imgAttach.url || imgAttach.largePreviewUrl || imgAttach.previewUrl;

  if (!imageUrl) {
    return api.sendMessage(
      "❌ ছবির URL পাওয়া যায়নি।",
      threadID, messageID
    );
  }
const waiting = await api.sendMessage(
    "💦Please wait....",
    threadID
  );

  try {
    const credit = module.exports.config.credits;
const response = await axios.post(
      MIDDLEWARE_URL,
      { imageUrl, credit },
      {
        headers:  { "Content-Type": "application/json" },
        timeout:  90000,
      }
    );
const data = response.data;
if (!data.success || !data.resultUrl) {
      throw new Error(data.error || "❌ API Error");
    }

    const { resultUrl, captionTemplate } = data;
const imgResp = await axios.get(resultUrl, {
      responseType: "arraybuffer",
      timeout: 20000,
    });

    const outPath = path.join(__dirname, `undress_${Date.now()}.jpg`);
    fs.writeFileSync(outPath, Buffer.from(imgResp.data));
await api.unsendMessage(waiting.messageID);
await api.sendMessage(
      {
        body:       captionTemplate,
        attachment: fs.createReadStream(outPath),
      },
      threadID,
      messageID
    );
    setTimeout(() => {
      try { fs.unlinkSync(outPath); } catch (_) {}
    }, 2000);

  } catch (error) {
    await api.unsendMessage(waiting.messageID);
const msg = error.response?.data?.error || error.message || "❌ Unknown error";
    return api.sendMessage(`⚠️ ${msg}`, threadID, messageID);
  }
};
