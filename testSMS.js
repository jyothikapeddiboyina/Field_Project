const twilio = require("twilio");

const client = twilio("YOUR_SID", "YOUR_AUTH_TOKEN");

client.messages.create({
  body: "🔥 Test SMS from project",
  from: "YOUR_TWILIO_NUMBER",
  to: "+91YOUR_NUMBER"
})
.then(msg => console.log("✅ Sent:", msg.sid))
.catch(err => console.log("❌ Error:", err.message));