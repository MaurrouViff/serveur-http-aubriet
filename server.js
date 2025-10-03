import { createServer } from 'http';
import { readFile } from 'fs';
import { extname as _extname } from 'path';

const PORT = 3000;

const server = createServer((req, res) => {
    console.log('Request for:', req.url);

    // Si la requête est la racine, servir index.html
    let filePath = req.url === '/' ? './index.html' : `.${req.url}`;

    const extname = String(_extname(filePath)).toLowerCase();
    const mimeTypes = {
        '.html': 'text/html',
        '.js': 'text/javascript',
        '.css': 'text/css',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml'
    };

    const contentType = mimeTypes[extname] || 'application/octet-stream';

    readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                // Fichier non trouvé
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('404 Not Found', 'utf-8');
            } else {
                // Erreur serveur
                res.writeHead(500);
                res.end('Server Error: ' + err.code);
            }
        } else {
            // Réponse avec le contenu et le type MIME correct
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});
