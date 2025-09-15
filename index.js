const fs = require("fs");
const http = require("http");

const server = http.createServer((request, response) => {
  console.log("Request URL:", request.url);
  console.log("Method:", request.method);

  if (request.url === `/`) {
    fs.readFile(`index.html`, "utf8", (err, data) => {
      if (err) {
        response.statusCode = 404;
        response.setHeader(`Content-Type`, `text/html`);
        response.end("404 Not Found");
      } else {
        response.statusCode = 200;
        response.setHeader("Content-Type", "text/html");
        response.end(data);
      }
    });
  }else if (request.url ==="/about"){
    fs.readFile(`about.html`, `utf8`,(err, data) =>{
        if (err){
            console.log("Error loading about.html");
        response.statusCode = 404;
        response.setHeader(`Content-Type`, `text/html`);
        response.end("404 Not Found");
    }else{
        response.statusCode = 200;
        response.setHeader(`Content-Type`, `text/html`);
        response.end(data);
    }
});
}else if (request.url ==="/contact"){
    fs.readFile(`contact.html`, `utf8`,(err, data) =>{
        if (err){
        response.statusCode = 404;
        response.setHeader(`Content-Type`, `text/html`);
        response.end("404 Not Found");
    }else{
         response.statusCode = 200;
        response.setHeader(`Content-Type`, `text/html`);
        response.end(data);
    }
});
} else {
    response.statusCode = 404;
    response.setHeader("Content-Type", "text/plain");
    response.end("404 Not Found");
  }
});

server.listen(4000, () => {
  console.log("server running at http://localhost:4000/");
});
