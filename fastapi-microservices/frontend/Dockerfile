FROM node:22-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build



FROM busybox:1.37

WORKDIR /www

COPY --from=build /app/dist .

EXPOSE 5173

CMD ["busybox", "httpd", "-f", "-p", "5173"]