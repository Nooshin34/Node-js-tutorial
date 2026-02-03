const http = require('http');
const fs = require('fs');


const server = http.createServer((req, res) => {
  // Request info
  console.log(req.method);
  console.log(req.url); 

  // Response 
  res.setHeader('Content-Type', 'text/html');
  
   let path = 'views/';

  switch (req.url) {
    case '/':
      path += 'index.html';
      res.statusCode = 200;
      break;

    case '/about':
      path += 'about.html';
      res.statusCode = 200;
      break;

    case '/about-me':
        res.statusCode = 301;
        //this is a sample of redirection
        res.setHeader('Location', '/about');
        res.end();

    default:
      path += '404.html';
      //set status code
      res.statusCode = 404;
      break;
      
  }

  fs.readFile(path, (err, data) => {
    if (err) {
      res.writeHead(500);
      res.end('Error loading page');
      return;
    }

    res.write(data); 
    res.end();     
  });
});


server.listen(3000, "localhost", () => {
  console.log("listening for request on port 3000");
});
