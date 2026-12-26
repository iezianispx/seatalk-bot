const express = require('express');
const app = express();

app.use(express.json());

app.post('/seatalk/callback', (req, res) => {
  const data = req.body || {};
  const challenge = (data.event && data.event.seatalk_challenge) || data.seatalk_challenge;

  if (challenge) {
    return res.status(200).json({ seatalk_challenge: challenge });
  }

  res.status(200).json({ status: 'ok' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
