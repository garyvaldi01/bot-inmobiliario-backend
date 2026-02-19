const axios = require('axios');

// Configure these in your hosting environment variables
const TOKEN = process.env.WHATSAPP_TOKEN || 'YOUR_ACCESS_TOKEN';
const PHONE_ID = process.env.PHONE_ID || 'YOUR_PHONE_NUMBER_ID';
const VERSION = 'v17.0';

async function sendMessage(to, textBody) {
    try {
        await axios.post(
            `https://graph.facebook.com/${VERSION}/${PHONE_ID}/messages`,
            {
                messaging_product: 'whatsapp',
                to: to,
                text: { body: textBody }
            },
            {
                headers: {
                    'Authorization': `Bearer ${TOKEN}`,
                    'Content-Type': 'application/json'
                }
            }
        );
        console.log(`Message sent to ${to}`);
        return true;
    } catch (error) {
        console.error('Error sending message:', error.response ? error.response.data : error.message);
        return false;
    }
}

module.exports = { sendMessage };
