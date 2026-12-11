# PLEVID

Luxury lighting brand website — React + Vite.

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy (nginx SPA)

Client routes like `/about` need nginx to fall back to `index.html`. This repo includes `nginx.conf` + `Dockerfile` for that.

```bash
docker build -t plevid .
docker run --rm -p 8080:80 plevid
```

If you already serve `dist/` from nginx, set:

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```


## Pages

- `/` — Landing page
- `/about` — About Us
- `/products` — Products
- `/projects` — Projects
- `/services` — Services
- `/testimonials` — Testimonials
- `/contact` — Contact

<img width="1680" height="934" alt="image" src="https://github.com/user-attachments/assets/91ad6c59-4eb1-4bb5-afe7-d9b8aa9355be" />
