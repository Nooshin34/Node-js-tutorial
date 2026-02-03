const fs = require("fs");

//reading files
fs.readFile("docs/blog1.txt", "utf8", (err, data) => {
  if (err) console.log(err);
  console.log(data);
});
//writing files
fs.writeFile("docs/blog1.txt", "Hello Node.js!", err => {
  if (err) throw err;
});

//directories
fs.mkdir("docs/newFolder", err => {
  if (err) throw err;
});

fs.rmdir("docs/newFolder", err => {
  if (err) throw err;
});

//deleting files
fs.unlink("example.txt", err => {
  if (err) throw err;
});