# Przepięcie DNS na GitHub Pages

Wykonaj po pierwszym udanym deployu Actions (zielony workflow).

## IP GitHub Pages (apex / A)

```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

## kawalerski-ostrego.pl → `piotr-project`

| Typ | Host | Wartość |
|-----|------|---------|
| A | `@` | 185.199.108.153 (i pozostałe 3 IP) |
| CNAME | `www` | `memphistor.github.io` |

`kawalerskiostrego.pl` (bez myślnika): przekierowanie 301 na `https://kawalerski-ostrego.pl/` u rejestratora.

W repo: Settings → Pages → Custom domain = `kawalerski-ostrego.pl`, **Enforce HTTPS** po wydaniu certyfikatu.

## filippira.pl → `resume-showcase-template`

| Typ | Host | Wartość |
|-----|------|---------|
| A | `@` | IP GitHub Pages (jak wyżej) |
| CNAME | `www` | `memphistor.github.io` |

W repo **FilipPira.pl**: wyłącz custom domain / GitHub Pages, żeby `filippira.pl` nie wskazywało na stare HTML.

## ZeroDymu web → `zeru-smoke-flow`

Tymczasowo: `https://memphistor.github.io/zeru-smoke-flow/` (bez custom domain do czasu podpięcia domeny).

Jeśli masz domenę (np. `zerodymu.pl`): dodaj `public/CNAME` z nazwą domeny, potem rekordy A/CNAME jak wyżej.

## Weryfikacja

```sh
dig +short kawalerski-ostrego.pl A
dig +short filippira.pl A
curl -sI https://kawalerski-ostrego.pl | grep -i server
```

Oczekiwane po cutover: `server: GitHub.com` (zamiast Lovable/Cloudflare).