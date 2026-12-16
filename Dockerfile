FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

RUN npm run typecheck
# Échoue sur tout lien ou ancre cassé (onBrokenLinks: 'throw').
RUN npm run build
# Une admonition mal écrite (":::warning Titre" au lieu de ":::warning[Titre]")
# est rendue en texte brut sans faire échouer le build : on la détecte ici.
RUN if grep -rlE '<p>:::[a-z]*' build --include=index.html; then \
      echo "Admonition non rendue : écrire le titre entre crochets, :::type[Titre]"; \
      exit 1; \
    fi

FROM nginx:1.27-alpine AS runner
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=15s --timeout=5s --start-period=5s --retries=3 \
    CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1
