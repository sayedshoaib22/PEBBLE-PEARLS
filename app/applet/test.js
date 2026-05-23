const https = require('https');

https.get('https://dhbkkqzqscpoxstpoak.supabase.co', (resp) => {
  console.log(resp.statusCode);
}).on("error", (err) => {
  console.log("Error: " + err.message);
});
