FROM node:20-alpine

WORKDIR /app

# Copy application files
COPY package.json ./
COPY . .

# Ensure data and uploads directories exist with proper write permissions
RUN mkdir -p /app/data /app/uploads && chmod -R 777 /app/data /app/uploads

ENV PORT=3000
EXPOSE 3000

CMD ["node", "server.js"]
