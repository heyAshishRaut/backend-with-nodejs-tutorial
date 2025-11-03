// Nginx
const http = require("http")
const fs = require("fs")
const path = require("path")

const PORT = 3000

const server = http.createServer((req, res) => {
    const filePath = path.join(__dirname, req.url === "/" ? "index.html" : req.url)
    const extName = String(path.extname(filePath)).toLowerCase()
    const mimeTypes = {
        '.html': 'text/html',
        '.css': 'text/css',
        'js': 'text/javascript'
    }

    const contentType = mimeTypes[extName] || `application/octet-stream`

    fs.readFile(filePath, (err, content) => {
        if(err) {
            if(err.code === "ENOENT") {
                res.writeHead(404, {"Content-Type": "text/plain"})
                res.end("404 Not Found")
            }
        }
        else {
            res.writeHead(200, {'Content-Type': contentType})
            res.end(content, "utf8")
        }
    })
})

// Success - 200
// Client error - 400
// Server Error - 500

server.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`)
})