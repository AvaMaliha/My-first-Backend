const http=require('http');
const fs=require('fs');
const path=require('path');

const PORT=3000;

const server=http.createServer((req,res)=>{
    if(req.url==='/'){
        res.writeHead(200,{'Content-Type':'text/plain'});
        res.end('Welcome to my server.');
    }
    else if(req.url==='/about'){
        const filePath=path.join(__dirname,'about.txt');
        fs.readFile(filePath,'utf8',(err,data)=>{
            if(err){
                res.writeHead(500,{'Content-Type':'text/plain'});
                res.end('Error reading bio file.');
                return;
            }
            res.writeHead(200,{'Content-Type':'text/plain'});
            res.end(data);
        });
    }
        else if(req.url==='/time'){
            const currentTime=new Date().toISOString();
            res.writeHead(200,{'Content-Type':'application/json'});
            res.end(JSON.stringify({currentTime:currentTime}));
        }
        else{
            res.writeHead(404,{'Content-Type':'text/plain'});
            res.end('Page not found.');
        }
    });

    server.listen(PORT,()=>{
        console.log(`Server is running at http://localhost:${PORT}`);

    });