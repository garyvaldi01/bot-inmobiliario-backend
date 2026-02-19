const express = require('express');
const bodyParser = require('body-parser');
const whatsapp = require('./whatsapp');
const bot = require('./bot');

const app = express();
app.use(bodyParser.json());

// Environment variables (defaults for simpler testing)
const PORT = process.env.PORT || 3000;
const VERIFY_TOKEN = process.env.VERIFY_TOKEN || 'electric_horizon_token';

// 1. Webhook Verification (Required by Meta)
app.get('/webhook', (req, res) => {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode && token) {
        if (mode === 'subscribe' && token === VERIFY_TOKEN) {
            console.log('WEBHOOK_VERIFIED');
            res.status(200).send(challenge);
        } else {
            res.sendStatus(403);
        }
    }
});

// 2. Receive Messages
app.post('/webhook', async (req, res) => {
    const body = req.body;

    console.log('Incoming webhook:', JSON.stringify(body, null, 2));

    if (body.object) {
        if (
            body.entry &&
            body.entry[0].changes &&
            body.entry[0].changes[0].value.messages &&
            body.entry[0].changes[0].value.messages[0]
        ) {
            const message = body.entry[0].changes[0].value.messages[0];
            const from = message.from; // Sender's phone number
            const msgBody = message.text ? message.text.body : '';

            // Process with Bot Logic
            if (msgBody) {
                const responseText = await bot.processMessage(from, msgBody);

                // Send response back to WhatsApp
                if (responseText) {
                    await whatsapp.sendMessage(from, responseText);
                }
            }
        }
        res.sendStatus(200);
    } else {
        res.sendStatus(404);
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Webhook URL: /webhook`);
    console.log(`Verify Token: ${VERIFY_TOKEN}`);
});
