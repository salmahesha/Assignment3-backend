const path = require("path");
const fs = require("fs");
const zlib = require("zlib");
const http = require("http");
let port = 3000;
// #region question 1
const filePath = path.resolve("./big.txt");
const readableStream = fs.createReadStream(filePath, { encoding: "utf-8", highWaterMark: 4 });
readableStream.on("data", (chunk) => {
    console.log(chunk);
});
// #endregion
// #region question 2
const readable = fs.createReadStream("./source.txt");
const writable = fs.createWriteStream("./dest.txt");
readable.on("data", (chunk) => {
    writable.write(chunk);
});
// #endregion
// #region question 3
const read = fs.createReadStream("./data.txt");
let gzip = zlib.createGzip();
const write = fs.createWriteStream("./data.txt.gz");
read.pipe(gzip).pipe(write);
// #endregion

// CRUD Operations

const usersPath = path.resolve("users.json");
const server = http.createServer((req, res) => {
const data = fs.readFileSync(usersPath, { encoding: "utf-8" });
const users = JSON.parse(data);
// generate id automatic
let id = users.length > 0 ? users[users.length - 1].id + 1 : 1;
    let { url, method } = req;
const user_id = url.split("/")[2];
// #region question 1
    if (url == "/user" && method == "POST") {

        let body = "";
        req.on("data", (chunk) => {
            body += chunk;
        });
        return req.on("end", () => {
            body = JSON.parse(body);
            const { email } = body;
            const user = users.find((value) => {
                return value.email == email;
            });
            if (user) {
                res.writeHead(404, { 'Content-Type': 'application/json' })
                res.write(JSON.stringify({"message": "Email already Exist"}));
                return res.end();
            }
            body.id = id;
            users.push(body);
            fs.writeFileSync(usersPath, JSON.stringify(users));
            
            res.writeHead(201, { 'Content-Type': 'application/json' })
            res.write(JSON.stringify({"message": "User added Successfully"}));
            return res.end();

        })
    }
    // #endregion
// #region question 2
    else if(url.includes("/user") && method == "PATCH"){

        

        const user = users.findIndex((val)=>{
            return val.id == user_id;
        });
        
        let body = "";
        req.on("data", (chunk) => {
            body += chunk;
        });
        return req.on("end", () => {
            body = JSON.parse(body);
            const {age} = body;
            if(user == -1){
                res.writeHead(404, { 'Content-Type': 'application/json' })
                res.write(JSON.stringify({"message": "User ID not found"}));
                return res.end();
            }
            users[user].age = age;
             fs.writeFileSync(usersPath, JSON.stringify(users))
            res.writeHead(200, { 'Content-Type': 'application/json' })
            res.write(JSON.stringify({"message": "User age updated Successfully"}));
            return res.end();
    
        });
        
        
    }
    // #endregion
// #region question 3
else if(url.includes("/user") && method == "DELETE"){
    const idx = users.findIndex((val)=>{
        return val.id ==user_id;
    });
    
            if(idx==-1){
                res.writeHead(404 , {"content-type":"application/json"});
                res.write(JSON.stringify({"message":"User ID not found"}));
                return res.end();
            }
            users.splice(idx , 1);
            fs.writeFileSync(usersPath , JSON.stringify(users));
            res.writeHead(200 , {"content-type":"application/json"});
            res.write(JSON.stringify({"message":"User Deleted Successfully"}));
            return res.end();
        

}
// #endregion
// #region question 4
else if(url == "/user" && method == "GET"){
    res.writeHead(200 , {"content-type":"application/json"});
    res.write(JSON.stringify(users));
    console.log(users);
    
    return res.end();
}
// #endregion
// #region question 5
else if(url.includes("/user") && method == "GET"){
    const idx = users.findIndex((val)=>{
        return val.id == user_id;
    });
    if(idx==-1){
        res.writeHead(404 , {"content-type":"application/json"});
        res.write(JSON.stringify({"message":"User ID not found"}));
        return res.end();
    }
        res.writeHead(200 , {"content-type":"application/json"});
        res.write(JSON.stringify(users[idx]));
        return res.end();
    
}
// #endregion
else{
    res.writeHead(404);
    res.write("Invalid page");
    return res.end();
}
});

server.on('error', (e) => {
    if (e.code === 'EADDRINUSE') {
        port++;
        server.listen(port);
    }

});
server.listen(port , ()=>{console.log(`Running in port:${port}`);});


34