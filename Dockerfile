# Production Dockerfile for W Gestión Inmobiliaria
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Configure production environment variables
ENV NODE_ENV=production
ENV PORT=8080

# Copy package definition
COPY package.json ./

# Copy ONLY production application frontend and server
COPY server.js ./
COPY index.html ./
COPY landing.html ./
COPY servicios.html ./
COPY publicar-propiedad.html ./
COPY intranet.html ./
COPY editor.html ./
COPY assets/ ./assets/
COPY data/ ./data/
COPY backups/ ./backups/

# Expose port (Cloud Run default: 8080)
EXPOSE 8080

# Start production server
CMD ["node", "server.js"]
