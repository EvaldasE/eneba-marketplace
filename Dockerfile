FROM node:22-alpine AS frontend

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM php:8.3-apache

RUN apt-get update \
    && apt-get install -y libsqlite3-dev \
    && docker-php-ext-install pdo_sqlite \
    && a2enmod rewrite \
    && rm -rf /var/lib/apt/lists/*

COPY --from=frontend /app/dist/ /var/www/html/
COPY backend/ /var/www/html/api/

RUN chown -R www-data:www-data /var/www/html

COPY apache.conf /etc/apache2/sites-available/000-default.conf

RUN mkdir -p /var/lib/marketplace \
    && chown -R www-data:www-data /var/lib/marketplace

ENV DB_PATH=/var/lib/marketplace/marketplace.sqlite

ENV APP_ENV=production

EXPOSE 80