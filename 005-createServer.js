const http = require('http');
const fs = require('fs');


const server = http.createServer((req, res) => {
  // Request info
  console.log(req.method); // GET, POST, etc.
  console.log(req.url); // /, /about, etc.

  // Response (return just text)
  // // // res.setHeader("Content-Type", "text/plain");
  // // // res.write("<h1>Hello</h1>");
  // // // res.end();
  // Response (return html page)
  res.setHeader('Content-Type', 'text/html');

  fs.readFile('views/index.html', (err, data) => {
    if (err) {
      res.writeHead(500);
      res.end('Error loading page');
      return;
    }

    res.write(data); // send HTML file content
    res.end();       // end response
  });
});
//till here we create a server but we need sth like a door to listen to request

server.listen(3000, "localhost", () => {
  console.log("listening for request on port 3000");
});
