const http = require('http');
const fs = require('fs');
const path = require('path');

const port = Number(process.env.PORT || 4300);
const root = path.join(__dirname, '..', 'frontend', 'dist', 'frontend', 'browser');

const prompts = [
  {
    id: 1,
    title: 'Cyberpunk City',
    content:
      'A cinematic cyberpunk skyline at night with neon signs, reflective rainy streets, dense holograms, and a lone figure in a long coat standing near a noodle stall.',
    complexity: 7,
    created_at: '2026-04-15T10:30:00+00:00',
    view_count: 14,
  },
  {
    id: 2,
    title: 'Forest Temple',
    content:
      'An ancient forest temple hidden in heavy mist, glowing runes carved into giant stone pillars, soft sun rays through the trees, and floating lanterns leading to the entrance.',
    complexity: 5,
    created_at: '2026-04-14T14:15:00+00:00',
    view_count: 8,
  },
  {
    id: 3,
    title: 'Retro Space Diner',
    content:
      'A 1980s retro-futuristic diner on a moon colony, chrome counters, warm neon menu boards, astronauts in casual outfits, and a giant Saturn visible through panoramic windows.',
    complexity: 6,
    created_at: '2026-04-13T08:00:00+00:00',
    view_count: 11,
  },
];

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

function sendJson(response, payload, status = 200) {
  const body = JSON.stringify(payload);
  response.writeHead(status, {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(body),
  });
  response.end(body);
}

function sendFile(response, filePath) {
  fs.readFile(filePath, (error, data) => {
    if (error) {
      response.writeHead(404);
      response.end('Not found');
      return;
    }

    response.writeHead(200, {
      'Content-Type': mimeTypes[path.extname(filePath)] || 'application/octet-stream',
      'Content-Length': data.length,
    });
    response.end(data);
  });
}

const server = http.createServer((request, response) => {
  const url = new URL(request.url, `http://localhost:${port}`);
  const pathname = url.pathname;

  if (pathname === '/api/prompts/') {
    return sendJson(
      response,
      prompts.map(({ view_count, ...prompt }) => prompt),
    );
  }

  const detailMatch = pathname.match(/^\/api\/prompts\/(\d+)\/?$/);
  if (detailMatch) {
    const prompt = prompts.find((item) => item.id === Number(detailMatch[1]));
    return prompt ? sendJson(response, prompt) : sendJson(response, { error: 'Not found' }, 404);
  }

  const requestedFile = path.join(root, pathname.replace(/^\/+/, ''));
  if (pathname !== '/' && fs.existsSync(requestedFile) && fs.statSync(requestedFile).isFile()) {
    return sendFile(response, requestedFile);
  }

  return sendFile(response, path.join(root, 'index.html'));
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Preview server running at http://127.0.0.1:${port}`);
});
