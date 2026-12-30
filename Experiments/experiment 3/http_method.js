const http = require('http');

const PORT = 3000;

let data = 'Hello World';

const server = http.createServer((req, res) => {

    console.log(`Request received: ${req.method} ${req.url}`);
    /*callback function:
     req → request object
    res → response object*/

    res.setHeader('Content-Type', 'text/plain');

    // GET route
    if (req.method === 'GET' && req.url === '/data') {
        res.statusCode = 200;
        res.end(data);
    }

    // POST route
    else if (req.method === 'POST' && req.url === '/data') {

        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            data = body;
            res.statusCode = 201;
            res.end('Data created: ' + data);
        });
    }

    // PUT route
    else if (req.method === 'PUT' && req.url === '/data') {

        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            data = body;
            res.statusCode = 200;
            res.end('Data updated: ' + data);
        });
    }

    // DELETE route
    else if (req.method === 'DELETE' && req.url === '/data') {

        data = '';
        res.statusCode = 200;
        res.end('Data deleted');
    }

    // Route not found
   else {
    console.log('Route not found');
    res.statusCode = 404;
    res.end('Route not found');
}
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
/*STATUS CODE:
| Code  | Meaning               | Example                        |
| ----- | --------------------- | ------------------------------ |
| `200` | OK / Success          | GET or PUT successful          |
| `201` | Created               | POST successfully created data |
| `400` | Bad Request           | Invalid data sent              |
| `401` | Unauthorized          | Login/authentication required  |
| `403` | Forbidden             | Access not allowed             |
| `404` | Not Found             | Route doesn't exist            |
| `500` | Internal Server Error | Server-side error              |
*/
