# syntax = docker/dockerfile:1

ARG NODE_VERSION=24.24.0
FROM node:${NODE_VERSION}-slim AS base

LABEL fly_launch_runtime="Node.js"

WORKDIR /app

ENV NODE_ENV="production"


FROM base AS build

COPY package-lock.json package.json ./
RUN npm ci --omit=dev

COPY app.js ./
COPY public ./public


FROM base

COPY --from=build --chown=node:node /app /app

USER node

EXPOSE 3000
CMD [ "node", "app.js" ]
