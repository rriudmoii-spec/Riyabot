module.exports.config = {
  name: "u",
  version: "1.0.2",
  hasPermssion: 0,
  credits: "HRIDOY HASAN SHANTO",
  description: "Group Highlight Style",
  commandCategory: "group",
  usages: "b",
  cooldowns: 10
};

module.exports.run = async function ({ api, event }) {
  const { threadID, messageID } = event;

  try {
    const blankLines = "\n".repeat(500);

    const msg = "➖" + blankLines + "🌪";

    return api.sendMessage(
      msg,
      threadID,
      messageID
    );

  } catch (err) {
    return api.sendMessage(
      "❌ Message পাঠানো যায়নি!",
      threadID,
      messageID
    );
  }
};
