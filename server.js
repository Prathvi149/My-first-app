// server.js
const http = require('http');

// This tells our server to run on port 3000 of our laptop
const PORT = 3000;

const server = http.createServer((req, res) => {
  // Set the response header to send HTML content
  res.writeHead(200, { 'Content-Type': 'text/html' });
  
  // This is the HTML webpage that Node.js will serve
  res.end(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>My First Node.js Site</title>
      <style>
        body { 
          font-family: sans-serif; 
          display: flex; 
          flex-direction: column; 
          align-items: center; 
          justify-content: center; 
          height: 100vh; 
          background-color: #f0f2f5; 
        }
        h1 { color: #2c3e50; }
        p { color: #7f8c8d; font-size: 1.2rem; }
      </style>
    </head>
    <body>
      <h1>Success! Day 1 is Live.</h1>
      <p>My Node.js server is officially running on my ASUS gaming laptop!</p>
    </body>
    </html>
  `);
});

server.listen(PORT, () => {
  console.log(`Server is running! Open your browser and go to: http://localhost:${PORT}`);
});