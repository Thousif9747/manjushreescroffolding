import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {join,resolve,extname} from 'node:path';
const root=resolve('out');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.ico':'image/x-icon','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
createServer(async(req,res)=>{
  try{
    const pathname=decodeURIComponent(new URL(req.url||'/', 'http://localhost').pathname);
    let file=resolve(root,'.'+pathname);
    if(!file.startsWith(root))throw new Error('invalid path');
    try{if((await stat(file)).isDirectory())file=join(file,'index.html')}catch{if(!extname(file))file+='.html'}
    const body=await readFile(file);
    res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'});
    res.end(body);
  }catch{res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(await readFile(join(root,'404.html')))}
}).listen(3000,'127.0.0.1',()=>console.log('Local preview ready at http://localhost:3000'));
