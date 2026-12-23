fetch('http://localhost:3000/api/bot/info')
  .then(res => res.json())
  .then(data => console.log("Bot info from server:", data))
  .catch(err => console.error("Error fetching bot info:", err));

