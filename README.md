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

Live, on the free plan:

```console
$ curl -s https://render-web-node.onrender.com/ | jq -c
{"runtime":"node","version":"v26.7.0","uptimeSeconds":22,"requests":8,
 "hostname":"srv-da3luhe7bikc73b9thkg-...","processors":8,"memoryMb":51}
```

The comparison against the Dart twin is written up in
[its README](https://github.com/timmaffett/render_web_dart#measured-against-the-node-twin).
Short version: Dart AOT ran the same recursion 1.4–2.5x faster and idled at
7 MB against this service's 51 MB. Anecdotal, one workload, and `fib` is not a
web workload — the endpoint returns its own timing so you can re-run it.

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
