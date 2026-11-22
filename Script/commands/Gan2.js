Install gna2.js 
const axios = require("axios");

module.exports.config = {
  name: "gan2",
  version: "1.0.0",
  hasPermssion: 0,
  credits: "HRIDOY HASAN SHANTO",
  description: "Random Music Player",
  commandCategory: "Music",
  usages: ".gan2",
  cooldowns: 5
};

const songs = [
  "https://files.catbox.moe/jm3fzp.mp3",
  "https://files.catbox.moe/pkztyp.mp3",
  "https://files.catbox.moe/4vy6sg.mp3",
  "https://files.catbox.moe/v93i16.mp3",
  "https://files.catbox.moe/6ap8f3.mp3"
];

module.exports.run = async function ({ api, event }) {
  const song = songs[Math.floor(Math.random() * songs.length)];

  const msg = {
    body: "🎵 𝗥𝗔𝗡𝗗𝗢𝗠 𝗠𝗨𝗦𝗜𝗖 🎵\n\n💠 HRIDOY HASAN SHANTO\n\n🎧 Enjoy Your Song ❤️"
  };

  return api.sendMessage(msg, event.threadID, (err, info) => {
    if (err) return api.sendMessage("❌ গান পাঠানো যায়নি!", event.threadID);
    
    axios.get(song, { responseType: "stream" })
      .then(res => {
        api.sendMessage({
          body: "🎶 𝗡𝗢𝗪 𝗣𝗟𝗔𝗬𝗜𝗡𝗚",
          attachment: res.data
        }, event.threadID);
      })
      .catch(() => {
        api.sendMessage("❌ গান লোড করা যায়নি!", event.threadID);
      });
  });
};
