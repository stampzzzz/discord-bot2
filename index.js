require("dotenv").config();

const { Client, GatewayIntentBits } = require("discord.js");
const { joinVoiceChannel } = require("@discordjs/voice");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates
    ]
});

client.once("ready", async () => {
    console.log(`ล็อกอินเป็น ${client.user.tag}`);

    try {
        const connection = joinVoiceChannel({
            channelId: process.env.VOICE_CHANNEL_ID,
            guildId: process.env.GUILD_ID,
            adapterCreator: client.guilds.cache
                .get(process.env.GUILD_ID)
                .voiceAdapterCreator,
            selfDeaf: false,
            selfMute: false
        });

        console.log("เข้าห้องเสียงแล้ว");
    } catch (err) {
        console.log(err);
    }
});

client.login(process.env.TOKEN);