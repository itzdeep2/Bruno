
<div align="center">

<img src="assets/bruno.png" width="150" alt="Bruno mascot">

# Bruno

**Your little companion for the Commitment journey. 🌱**

A friendly Slack bot built for the Hack Club Commitment community.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Slack](https://img.shields.io/badge/Slack_Bolt-4A154B?style=flat-square&logo=slack&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Nest](https://img.shields.io/badge/Hosted_on-Nest-EC3750?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

[Commitment Website](https://commitment.itzdeep2.workers.dev) · [RSVP](https://rsvp.hackclub.community/commitment) · [Slack Channel](https://app.slack.com/client/E09V59WQY1E/C0CPFSMESA2)

</div>

---

## Meet Bruno

Bruno is a little Slack bot I built for Commitment, a community project focused on helping makers stay consistent and finish what they start.

Instead of having new members join without knowing what's going on, Bruno welcomes them, introduces the community and helps them get started.

Built as part of Hack Club's Advent Day 4.

## Features

- Personalised welcome messages for new members.
- Automatic Slack user mentions.
- Channel-specific welcome messages.
- Quick access to the Commitment RSVP page.
- Slack Socket Mode integration.
- Hosted on Hack Club Nest.

## What's next?

- [ ] Organiser-only `/announcement` command.
- [ ] Weekly progress check-ins.
- [ ] Project pledges.
- [ ] Interactive FAQ.
- [ ] Commitment progress tracking.
- [ ] Milestone celebrations.

## Tech Stack

| Technology | Purpose |
|---|---|
| JavaScript | Bot logic |
| Node.js | Runtime |
| Slack Bolt | Slack API integration |
| Socket Mode | Real-time Slack events |
| dotenv | Environment variables |
| Hack Club Nest | Cloud hosting |

## Run Locally

Make sure you have Node.js and npm installed.

### Clone the repository

```bash
git clone https://github.com/itzdeep2/Bruno.git
cd Bruno
npm install
```

### Configure your environment

Create a `.env` file in the root directory.

```env
SLACK_BOT_TOKEN=xoxb-your-token
SLACK_APP_TOKEN=xapp-your-token
SLACK_SIGNING_SECRET=your-signing-secret
CHANNEL_ID=your-channel-id
PORT=3000
```

Never commit your `.env` file or share your Slack credentials.

### Slack App Setup

1. Create an app at https://api.slack.com/apps.
2. Enable Socket Mode.
3. Generate an app-level token with `connections:write`.
4. Add the `chat:write` and `channels:read` bot scopes.
5. Enable Event Subscriptions.
6. Subscribe to `member_joined_channel`.
7. Install the app into your workspace.
8. Invite Bruno to your channel.

### Start Bruno

```bash
npm start
```

If everything is configured correctly:

```text
Bruno is awake! 🐻
```

## Hosting

Bruno is hosted on Hack Club Nest, a free Linux hosting platform for teen makers.

The bot uses Socket Mode, so it doesn't require a public HTTP endpoint or an ngrok tunnel.

For persistent hosting with PM2:

```bash
npm install -g pm2
pm2 start index.js --name bruno
pm2 startup
pm2 save
```

## Project Structure

```text
Bruno/
├── assets/
│   └── bruno.png
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
├── .env
└── README.md
```

The `.env` file is local only and is excluded from Git.

## Contributing

Found a bug or have an idea for Bruno?

Feel free to open an issue or submit a pull request!

## License

MIT License.

---

<div align="center">

Made with 💚 by <a href="https://github.com/itzdeep2">Dhritideep Pathak</a>

Built for Hack Club Advent 2026.

<a href="https://hackclub.com">
<img src="https://assets.hackclub.com/flag-orpheus-top.svg" width="120" alt="Hack Club">
</a>

**Keep building. Stay consistent. Make a commitment. 🌱**

</div>
