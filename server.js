// A deliberately small web service, so the Render API has a real srv-* to
// report on: deploys, events, env vars, and the metrics that need an HTTP
// server — requests, latency, CPU, memory, instance count.
//
// web-dart/ serves the same three endpoints from Dart compiled AOT, so the two
// runtimes can be compared on identical work.
const http = require('node:http');
const os = require('node:os');

const started = Date.now();
let requests = 0;

/** Deliberately slow, so /work moves the CPU graph. */
function fib(n) {
  return n < 2 ? n : fib(n - 1) + fib(n - 2);
}

const server = http.createServer((req, res) => {
  requests++;
  const url = new URL(req.url, `http://${req.headers.host}`);

  const send = (status, body) => {
    const json = JSON.stringify(body, null, 2);
    res.writeHead(status, {
      'content-type': 'application/json',
      'content-length': Buffer.byteLength(json),
    });
    res.end(json);
  };

  switch (url.pathname) {
    case '/health':
      return send(200, { ok: true });

    case '/work': {
      // Bounded: an unbounded n would let anyone hang the instance.
      const n = Math.min(Number(url.searchParams.get('n') ?? 30) || 30, 38);
      const startedAt = process.hrtime.bigint();
      const value = fib(n);
      const ms = Number(process.hrtime.bigint() - startedAt) / 1e6;
      return send(200, { runtime: 'node', n, value, ms: Math.round(ms * 100) / 100 });
    }

    case '/':
      return send(200, {
        runtime: 'node',
        version: process.version,
        uptimeSeconds: Math.round((Date.now() - started) / 1000),
        requests,
        hostname: os.hostname(),
        processors: os.cpus().length,
        memoryMb: Math.round(process.memoryUsage().rss / 1e6),
      });

    default:
      return send(404, { error: `no route for ${url.pathname}` });
  }
});

// Render supplies PORT and expects the service to bind it on 0.0.0.0.
const port = Number(process.env.PORT ?? 10000);
server.listen(port, '0.0.0.0', () => {
  console.log(`node web service listening on ${port}`);
});
