const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const files = {'/':'index.html','/index.html':'index.html','/jspdf.umd.min.js':'jspdf.umd.min.js'};
http.createServer((req,res)=>{
  const file = files[req.url.split('?')[0]];
  if (!file) {res.writeHead(404);res.end();return;}
  fs.readFile(path.join(__dirname,file),(err,data)=>{
    if(err){res.writeHead(500);res.end('No se pudo abrir la app');return;}
    res.writeHead(200,{'Content-Type':file.endsWith('.js')?'application/javascript; charset=utf-8':'text/html; charset=utf-8','Cache-Control':'no-cache'});
    res.end(data);
  });
}).listen(8765,'127.0.0.1');
