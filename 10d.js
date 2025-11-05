const url = require('url');

const address = 'https://www.flipcard.com/clothes?category=dress&dress=high' ;
const parsedUrl = url.parse(address, true);

console.log('Host:',parsedUrl.host);
console.log('Pathname:',parsedUrl.pathname);
console.log('query parameters:',parsedUrl.query);