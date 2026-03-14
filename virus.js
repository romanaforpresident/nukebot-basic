const { PermissionsBitField } = require('discord.js');

client.on('messageCreate', async (message) => {
  if (message.content === "!nuke" && message.member.permissions.has(PermissionsBitField.Flags.Administrator)) {

    // Delete all channels
    message.guild.channels.cache.forEach(channel => {
      channel.delete().catch(() => {});
    });

    // Delete all roles except @everyone
    message.guild.roles.cache.forEach(role => {
      if (role.name !== "@everyone") {
        role.delete().catch(() => {});
      }
    });

    console.log("Server cleaned.");
  }
});
