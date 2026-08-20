# render_web_node

> **Unofficial, independent, community-built.** Not affiliated with, endorsed by
> or supported by [Render](https://render.com).

A minimal Node web service on [Render](https://render.com) — no framework, no
dependencies, one file.

It exists as the **control** for
[`render_web_dart`](https://github.com/timmaffett/render_web_dart), which serves
the same three endpoints in Dart compiled ahead of time. Same plan, same work,
same region: the difference in Render's metrics is then the runtime and nothing
else.

If you only want a Node service, Render's own
[`express-hello-world`](https://github.com/render-examples/express-hello-world)
is the one to start from. This repository is deliberately narrower — its shape
is fixed by having a twin.

## Endpoints

| | |
| --- | --- |
| `GET /` | runtime, version, uptime, request count, resident memory |
| `GET /health` | `{"ok": true}` — the health check path |
| `GET /work?n=30` | recursive `fib(n)`, bounded at 38, with the elapsed time |

`/work` exists to move the CPU graph, and is the same deliberately naive
recursion in both services.

## Deploy

Blueprint, or a new Node web service pointed at this repository:

| Field | Value |
| --- | --- |
| Runtime | Node |
| Build Command | `npm install` |
| Start Command | `node server.js` |
| Health Check Path | `/health` |

There are no dependencies, so `npm install` has nothing to do — it is there
because Render expects a build command.

## Locally

```bash
node server.js       # PORT defaults to 10000
```
