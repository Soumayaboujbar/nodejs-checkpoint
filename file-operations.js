const fs = require('fs');

// Create a file welcome.txt
fs.writeFileSync('welcome.txt', 'Hello Node', 'utf8');

// Read the file
const data = fs.readFileSync('welcome.txt', 'utf8');
console.log(data);
