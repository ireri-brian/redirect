# Bulk Traders redirect

This Vite + React site announces the move from `balktraders.site` and redirects
visitors to `https://www.bulktraders.online/` after a five-second countdown.

## Deploy on a VPS with Docker Compose

The included Compose setup builds the app into an unprivileged Nginx container
and puts Caddy in front of it for automatic HTTPS certificates and renewal.
The app container is only reachable on the private Compose network; only Caddy
publishes ports 80 and 443.

### Requirements

- A Linux VPS with Docker Engine and the Docker Compose plugin installed.
- The old domain pointed at the VPS public IP. Create an `A` record for
  `balktraders.site`; add an `AAAA` record only if the VPS has working public
  IPv6 connectivity.
- Inbound TCP ports 80 and 443 allowed by the VPS firewall and provider.
  UDP port 443 is optional and enables HTTP/3.

### Start or update the site

From the project directory on the VPS:

```sh
cp .env.example .env
```

Set `DOMAIN` in `.env` to the domain serving this notice, then run:

```sh
docker compose up -d --build
docker compose ps
docker compose logs -f caddy
```

Caddy obtains and renews the HTTPS certificate automatically after DNS points
to the VPS and ports 80/443 are reachable. Verify the site with:

```sh
curl -I "https://$(grep '^DOMAIN=' .env | cut -d= -f2-)"
```

For later releases, pull the updated source and rerun
`docker compose up -d --build`. To stop the site, run `docker compose down`.
Keep the `caddy_data` volume when stopping or updating so Caddy can retain its
certificate data.

## Local development

```sh
npm ci
npm run dev
```

Build the static production files with `npm run build`; Vite writes them to
`dist/`.
