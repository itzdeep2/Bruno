require("dotenv").config();
const { App } = require("@slack/bolt");

const app = new App({
token: process.env.SLACK_BOT_TOKEN,
signingSecret: process.env.SLACK_SIGNING_SECRET,
socketMode: true,
appToken: process.env.SLACK_APP_TOKEN
});

const channel = process.env.CHANNEL_ID;

app.event("member_joined_channel", async ({ event, client }) => {
if (event.channel !== channel) return;

await client.chat.postMessage({
channel: channel,
text: `Hey <@${event.user}>! Welcome to Commitment! 🐻

I'm Bruno, your little project buddy 🐻

We're here to build projects, stay consistent and actually finish what we start.

Introduce yourself and tell us what you're planning to build!

RSVP: https://rsvp.hackclub.community/commitment

Happy hacking!`
});
});

async function start() {
await app.start();
console.log("Bruno is awake! 🐻");
}

start().catch(console.error);
