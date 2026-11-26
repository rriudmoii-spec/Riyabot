
const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs-extra");
const path = require("path");

module.exports.config = {
  name: "edit4",
  version: "2.0.0",
  hasPermssion: 0,
  credits: "🔰 RAHAT ISLAM 🔰",
  description: "AI Image Editor",
  commandCategory: "image",
  usages: "[reply to image] <prompt>",
  cooldowns: 10
};

module.exports.run = async function ({ api, event, args }) {
  const { threadID, messageID, messageReply } = event;

  const prompt = args.join(" ").trim();

  if (!prompt) {
    return api.sendMessage(
      "❌ Please provide an editing prompt.\n\nExample:\n.edit4 make the background beautiful",
      threadID,
      messageID
    );
  }

  // Find image attachment
  let imageUrl = null;

  const attachments = [
    ...(messageReply?.attachments || []),
    ...(event.attachments || [])
  ];

  const image = attachments.find(item =>
    ["photo", "image"].includes(item.type)
  );

  if (image) {
    imageUrl = image.url || image.image_data?.url;
  }

  if (!imageUrl) {
    return api.sendMessage(
      "❌ একটি ছবির মেসেজে reply করে command দিন।\n\nExample:\n.edit4 make the sky sunset",
      threadID,
      messageID
    );
  }

  const cacheDir = path.join(__dirname, "cache");
  await fs.ensureDir(cacheDir);

  const uniqueID = Date.now() + "_" + Math.floor(Math.random() * 10000);

  const inputPath = path.join(
    cacheDir,
    `edit4_input_${uniqueID}.jpg`
  );

  const outputPath = path.join(
    cacheDir,
    `edit4_output_${uniqueID}.jpg`
  );

  try {
    api.sendMessage(
      "⏳ AI Image Editing চলছে...\n\nPlease wait...",
      threadID,
      messageID
    );

    // Download original image
    const imageResponse = await axios.get(imageUrl, {
      responseType: "arraybuffer",
      timeout: 60000,
      maxContentLength: 25 * 1024 * 1024
    });

    if (!imageResponse.data || !imageResponse.data.length) {
      throw new Error("Original image download failed.");
    }

    await fs.writeFile(inputPath, imageResponse.data);

    // Prepare FormData
    const form = new FormData();

    form.append("image", fs.createReadStream(inputPath), {
      filename: "image.jpg",
      contentType: "image/jpeg"
    });

    form.append("prompt", prompt);
    form.append("resolution", "2K");
    form.append("ratio", "match_input_image");

    // Call AI Image Edit API
    const apiResponse = await axios.post(
      "https://xrahat-image-edit.vercel.app/api/edit",
      form,
      {
        headers: form.getHeaders(),
        timeout: 180000,
        maxContentLength: Infinity,
        maxBodyLength: Infinity
      }
    );

    const data = apiResponse.data || {};

    if (!data.success || !data.imageUrl) {
      throw new Error(
        data.error || "API did not return a generated image."
      );
    }

    // Download generated image
    const outputResponse = await axios.get(data.imageUrl, {
      responseType: "arraybuffer",
      timeout: 90000,
      maxContentLength: 30 * 1024 * 1024
    });

    if (!outputResponse.data || !outputResponse.data.length) {
      throw new Error("Generated image download failed.");
    }

    await fs.writeFile(outputPath, outputResponse.data);

    // Send edited image
    return api.sendMessage(
      {
        body:
          "✅ IMAGE EDIT COMPLETE!\n\n" +
          "📝 Prompt: " + prompt +
          "\n\n💠 HRIDOY BOT 💠",
        attachment: fs.createReadStream(outputPath)
      },
      threadID,
      messageID,
      async (err) => {
        if (err) {
          console.error("Image send error:", err);
        }

        // Cleanup after sending callback
        await fs.remove(inputPath).catch(() => {});
        await fs.remove(outputPath).catch(() => {});
      }
    );

  } catch (error) {
    console.error(
      "EDIT4 ERROR:",
      error.response?.data || error.message
    );

    let errorMessage = "❌ AI IMAGE EDIT FAILED!";

    if (error.response?.data?.error) {
      errorMessage += "\n\n" + error.response.data.error;
    } else if (error.code === "ECONNABORTED") {
      errorMessage += "\n\nAPI Timeout. Please try again.";
    } else {
      errorMessage += "\n\n" + error.message;
    }

    return api.sendMessage(
      errorMessage,
      threadID,
      messageID,
      async () => {
        await fs.remove(inputPath).catch(() => {});
        await fs.remove(outputPath).catch(() => {});
      }
    );
  }
};
