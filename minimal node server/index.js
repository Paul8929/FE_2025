const http = require('http');
const fs = require('fs');

// http://localhost:5500/index.js
http.createServer(handlrequest).listen(5500);

function handlrequest(request, response) {
    try {
        if (request.url.endsWith('.css')) {
            response.setHeader('Content-Type', 'text/css');
        }
        response.end(fs.readFileSync(__dirname + request.url));
    } catch {
        response.writeHead(404).end('Not found');
    }
}