const fs = require('fs');

const readStream = fs.createReadStream('blog2.txt', {
  encoding: 'utf8', //this is optional
  highWaterMark: 64 * 1024 // 64 KB chunks
});

const writeStream = fs.createWriteStream('output.txt');



readStream.on('data', chunk => {
  console.log('Received chunk:', chunk.length);

  writeStream.write('Hello\n');
  writeStream.write(chunk);
});
