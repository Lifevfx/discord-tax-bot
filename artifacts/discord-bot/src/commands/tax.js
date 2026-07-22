const {
  ContainerBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  MessageFlags,
} = require("discord.js");

module.exports = {
  name: "tax",
  description: "Calculate the final price after tax",

  execute: async function (message, client, args) {
    const input = parseInt(args[0]);

    if (!input || isNaN(input) || input <= 0) {
      const reply = await message.reply("Usage: `-tax <original price>`");
      setTimeout(() => reply.delete().catch(() => {}), 5000);
      await message.delete().catch(() => {});
      return;
    }

    await message.delete().catch(() => {});

    const original = input;
    const final = Math.ceil(original / 0.7);

    const container = new ContainerBuilder()
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
          `### Final Price\n\`\`\`\n${final}\n\`\`\``,
        ),
      )
      .addSeparatorComponents(new SeparatorBuilder().setDivider(true))
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
          `### Original Price\n\`\`\`\n${original}\n\`\`\``,
        ),
      )
      .addSeparatorComponents(new SeparatorBuilder().setDivider(true));

    await message.channel.send({
      components: [container],
      flags: MessageFlags.IsComponentsV2,
    });
  },
};
