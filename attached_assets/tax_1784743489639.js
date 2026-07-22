const {
  ContainerBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  MediaGalleryBuilder,
  MediaGalleryItemBuilder,
  MessageFlags,
} = require("discord.js");

const FOOTER =
  "https://cdn.discordapp.com/attachments/1509746756215111724/1509750254365577216/DASHBOARD.png?ex=6a2584be&is=6a24333e&hm=e3ff303ace0848f32a77a978602dbd961ea50499f5e1d95913f93f6791f6bc1b&";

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
      .addSeparatorComponents(new SeparatorBuilder().setDivider(true))
      .addMediaGalleryComponents(
        new MediaGalleryBuilder().addItems(
          new MediaGalleryItemBuilder().setURL(FOOTER),
        ),
      );

    await message.channel.send({
      components: [container],
      flags: MessageFlags.IsComponentsV2,
    });
  },
};
