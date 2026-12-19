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


const adminId = process.env.ADMIN_USER_ID;

app.command("/bruno-announce", async ({ command, ack, client, respond }) => {
    await ack();

    if (command.user_id !== adminId) {
        return respond("Only the Commitment organiser can use this command!");
    }

    if (command.channel_id !== channel) {
        return respond("Use this command in #commitment.");
    }

    const msg = command.text.trim();

    if (!msg || msg.length > 3000) {
        return respond("Usage: /announcement Your message (max 3000 characters)");
    }

    try {
        await client.chat.postMessage({
            channel: channel,
            text: `<!channel>\n\n${msg}`
        });

        await respond("Announcement sent! 🌱");
    } catch (err) {
        console.error(err);
        await respond("Couldn't send the announcement.");
    }
});

app.command("/commitment", async ({ ack, respond }) => {
    await ack();

    await respond({
        response_type: "ephemeral",
        text: "Welcome to Commitment!",
        blocks: [
            {
                type: "header",
                text: {
                    type: "plain_text",
                    text: "🌱 Welcome to Commitment!"
                }
            },
            {
                type: "section",
                text: {
                    type: "mrkdwn",
                    text: "*Build something. Stay consistent. Finish what you start.*\n\n• Build a project for 12 weeks\n• Aim for 10 hours every week\n• Ship weekly progress updates\n• Be part of a community of makers"
                }
            },
            {
                type: "divider"
            },
            {
                type: "actions",
                elements: [
                    {
                        type: "button",
                        text: {
                            type: "plain_text",
                            text: "RSVP Now"
                        },
                        style: "primary",
                        url: "https://rsvp.hackclub.community/commitment",
                        action_id: "commitment_rsvp"
                    },
                    {
                        type: "button",
                        text: {
                            type: "plain_text",
                            text: "Visit Website"
                        },
                        url: "https://commitment.itzdeep2.workers.dev",
                        action_id: "commitment_website"
                    }
                ]
            }
        ]
    });
});

app.action("commitment_rsvp", async ({ ack }) => {
await ack();
});

app.action("commitment_website", async ({ ack }) => {
await ack();
});
