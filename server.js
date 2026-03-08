const http = require('http');
const fs = require('fs');
const path = require('path');
const opn = require('opn');
const PORT = 8080;

let allFileNames = "";





const server = http.createServer((req, res) => {
    const myUrl = new URL(req.url, `http://${req.headers.host}`);
    switch (myUrl.pathname) {
        case "/":
            if (req.method === "GET") {
                fs.readFile('./main.html', (err, file) => {
                    res.setHeader('content-type', 'text/html');
                    res.end(file);
                });
            }
            break;
        case "/table.html":
            if (req.method === "GET") {
                fs.readFile('./table.html', (err, file) => {
                    res.setHeader('content-type', 'text/html');
                    res.end(file);
                });
            }
            break;
        case "/table.css":
            if (req.method === "GET") {
                fs.readFile('./table.css', (err, file) => {
                    res.setHeader('content-type', 'text/css');
                    res.end(file);
                });
            }
            break;
        case "/main.css":
            if (req.method === "GET") {
                fs.readFile('./main.css', (err, file) => {
                    res.setHeader('content-type', 'text/css');
                    res.end(file);
                });
            }
            break;
        case "/table.js":
            if (req.method === "GET") {
                fs.readFile('./table.js', (err, file) => {
                    res.setHeader('content-type', 'application/javascript');
                    res.end(file);
                });
            }
            break;
        case "/main.js":
            if (req.method === "GET") {
                fs.readFile('./main.js', (err, file) => {
                    res.setHeader('content-type', 'application/javascript');
                    res.end(file);
                    if (err) {
                        console.log(err);
                    }
                });
            }
            break;
        case "/SaveLoadSystem.js":
            if (req.method === "GET") {
                fs.readFile('./saveLoadSystem.js', (err, file) => {
                    res.setHeader('content-type', 'application/javascript');
                    res.end(file);
                });
            }
            break;
        case "/save":
            if (req.method === "POST") {
                let body = "";

                req.on("data", chunk => {

                    body += chunk;

                });

                req.on("end", () => {

                    try {

                        const data = JSON.parse(body);

                        Save(body, path.join(__dirname, "SaveFiles", data.name + ".json"));

                        res.writeHead(201, { "Content-Type": "application/json" });
                        res.end(JSON.stringify({ success: true }));

                    } catch (error) {
                        res.writeHead(400);
                        res.end("Hibas JSON");
                    }

                });

            }

            break;
        case "/load":
            if (req.method === "GET") {
                const fileName = myUrl.searchParams.get("name");

                const filePath = path.join(__dirname, "SaveFiles", fileName + ".json");

                fs.readFile(filePath, "utf8", (err, data) => {

                    if (err) {
                        //return res.end(JSON.stringify({ error: "Fájl nem található" }));
                    }

                    console.log("Küldöm vissza ezt:", data);

                    res.writeHead(200, { "Content-Type": "application/json" });
                    res.end(data);
                    console.log("Betöltés sikeres");
                });

            }
            break;
        case "/giveallfilenames":
            if (req.method === "GET") {

                fs.readdir("./SaveFiles", (err, datas) => {
                    if (err) throw Error("Szerver hiba");

                    allFileNames = datas;

                    console.log(allFileNames);

                    res.end(JSON.stringify(allFileNames));
                });

            }
            break;
        case "/delete":
            if (req.method === "DELETE") {
                const fileName = myUrl.searchParams.get("name");

                const filePath = path.join(__dirname, "SaveFiles", fileName + ".json");

                fs.unlink(filePath, (err) => {

                    if (err) {
                        console.log("Hiba a törlésben");
                        return res.end(JSON.stringify({ error: "Fájl nem található" }));
                    }

                    res.end();
                    console.log(fileName + "törölve");
                });

            }
            break;
    }
});


function Save(data, filePath) {
    fs.writeFile(filePath, JSON.stringify(data, null, 2), (err) => {
        if (err) {
            console.log("sikertelen mentés");
        } else {
            console.log("sikeres mentés");
        }
    });
}

server.listen(8080, (error) => {
    if (error) {
        console.log("valami hiba van");
    } else {
        console.log("a szerver fut");
        opn(`http://localhost:${PORT}`);
    }
});