FROM node:24-slim
WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev
COPY . .

RUN mkdir -p uploads
EXPOSE 4001

CMD ["npm", "start"]