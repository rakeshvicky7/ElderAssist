# ElderAssist — production container
#
# Two stages. The first installs dependencies and produces the static bundle;
# the second serves it. Only the built assets reach the final image, so the
# node_modules tree and the toolchain are not shipped.

# ---------------------------------------------------------------------------
# Stage 1 — build
# ---------------------------------------------------------------------------
FROM node:20-alpine AS build

WORKDIR /app

# Copy the manifests first. Docker caches this layer, so dependencies are only
# reinstalled when package.json or the lockfile actually change — not on every
# source edit.
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Vite substitutes VITE_* variables at build time, not at run time, so the
# Supabase credentials have to be present here rather than in the final image.
# They are passed in from docker-compose.yml, which reads them from .env.
ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_ANON_KEY
ENV VITE_SUPABASE_URL=$VITE_SUPABASE_URL
ENV VITE_SUPABASE_ANON_KEY=$VITE_SUPABASE_ANON_KEY

# `npm run build` runs `tsc -b && vite build`, so a type error fails the image
# build rather than producing a broken bundle.
RUN npm run build

# ---------------------------------------------------------------------------
# Stage 2 — serve
# ---------------------------------------------------------------------------
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

# Navigation is resolved in the browser, so a reload on any path other than "/"
# would otherwise return 404. This mirrors the catch-all redirect in
# netlify.toml used by the deployed application.
RUN printf '%s\n' \
  'server {' \
  '  listen 80;' \
  '  root /usr/share/nginx/html;' \
  '  index index.html;' \
  '  location / {' \
  '    try_files $uri $uri/ /index.html;' \
  '  }' \
  '}' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
