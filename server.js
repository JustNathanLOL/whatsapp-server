const express = require("express");
const cors = require("cors");
const twilio = require("twilio");

const app = express();

app.use(cors());
app.use(express.json());

// Your Twilio credentials
const accountSid = process.env.TWILIO_SID;
const authToken = process.env.TWILIO_TOKEN;

const client = twilio(accountSid, authToken);

app.post("/send", async (req, res) => {
  const { name, email } = req.body;

  try {
    await client.messages.create({
      body: `New User Info\nName: ${name}\nEmail: ${email}`,
      from: "whatsapp:+14155238886", // Twilio sandbox number
      to: "whatsapp:+6281388825538"
    });

    res.json({ success: true });
  } catch (err) {
    console.log(err);
    res.json({ success: false });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});