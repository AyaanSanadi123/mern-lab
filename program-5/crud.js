const fs = require('fs');
const filename = 'data.txt';

// Create / Update
console.log("--- Create / Write Operation ---");
fs.writeFileSync(filename, 'Hello, this is the initial text.\n');
console.log("File Created successfully.");

// Read
console.log("\n--- Read Operation ---");
let content = fs.readFileSync(filename, 'utf8');
console.log("Read Data:", content);

// Update (Append)
console.log("\n--- Update (Append) Operation ---");
fs.appendFileSync(filename, 'This is appended text.');
console.log("File Updated successfully.");

// Read Updated data
console.log("\n--- Read Updated Data ---");
let updata = fs.readFileSync(filename, 'utf8');
console.log("Updated Data:", updata);

// Delete
console.log("\n--- Delete Operation ---");
fs.unlinkSync(filename);
console.log("File Deleted successfully.");
