const express = require('express');

// Create an Express app
const app = express();

// Listen for requests on port 3000
app.listen(3000);

// Define a route for GET requests to '/'
app.get('/', (req, res) => {
  //res.send('Home page');
  res.sendFile('views/index.html', {root : __dirname});
});

app.get('/about', (req, res) => {
  //res.send('About');
  //{root : __dirname} is for  rooting from drive c to our app
  res.sendFile('views/about.html', {root : __dirname});
});

////redirect
app.get('/about-us', (req, res) => {
  res.redirect('/about');   
});

////404 page
app.use((req, res) => {
  res.sendFile('views/404.html', {root : __dirname});
});