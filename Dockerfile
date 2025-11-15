# === ЭТАП 1: СБОРКА ПРИЛОЖЕНИЯ ===
FROM node:20 AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci

# Копируем остальной код и собираем
COPY . .
RUN npm run build

# === ЭТАП 2: ФИНАЛЬНЫЙ NGINX КОНТЕЙНЕР ===
FROM nginx:latest

# 1. Копируем наш кастомный конфиг Nginx
#    (Он будет отвечать за SSL и проксирование /api/)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 2. Копируем собранные файлы из Этапа 1
#    в папку, из которой Nginx раздает статику
COPY --from=builder /app/build /usr/share/nginx/html

# EXPOSE и CMD не нужны, Nginx сам знает, что делать