const express = require('express');

const app = express();

app.set('view engine', 'ejs');

app.listen(3000);


app.get('/', (req, res) => {
  const blogs = [
  {
    title: 'My First Travel Experience',
    snippet: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.'
  },
  {
    title: 'Common JavaScript Mistakes',
    snippet: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.'
  },
  {
    title: 'Space Discoveries in 2025',
    snippet: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.'
  }
];
  //it automatically goes to views folder and find a ejs file with 'index' name
  res.render('index' , { title: 'Home', name: 'Nooshin blogs', blogs: blogs });
});

app.get('/about', (req, res) => {
  res.render('about', { title: 'About'});
});

app.get('/blogs/create', (req, res) => {
  res.render('create', { title: 'Create new blog'});
});

app.use((req, res) => {
  res.render('404', { title: '404'});
});