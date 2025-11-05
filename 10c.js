const fs = require('fs');

const content = "html,css,javascript,typescript,MongoDB,express.js,react.js,Node.js";
fs.writeFile('src.txt',content,(err) =>{
 if (err) throw err;
 console.log('src.txt created and content added successufully !');
});