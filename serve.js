const http=require('http'),fs=require('fs'),path=require('path');
const dir=__dirname;
http.createServer((req,res)=>{
  let p=decodeURIComponent(req.url.split('?')[0]);
  if(p==='/')p='/index.html';
  const f=path.join(dir,p);
  if(!f.startsWith(dir)||!fs.existsSync(f)){res.writeHead(404);return res.end('nope');}
  // .css MUST be text/css — Chrome refuses to apply a stylesheet served as
  // text/plain in standards mode, so the page would render unstyled over http
  // while looking fine over file://.
  const t=f.endsWith('.html')?'text/html':f.endsWith('.js')?'text/javascript'
         :f.endsWith('.css')?'text/css':'text/plain';
  res.writeHead(200,{'Content-Type':t+'; charset=utf-8','Cache-Control':'no-store'});
  res.end(fs.readFileSync(f));
}).listen(8787,()=>console.log('serving '+dir+' on http://localhost:8787'));
