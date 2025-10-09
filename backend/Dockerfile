# Backend Dockerfile
# Build a lightweight Node.js runtime image for the Express app

FROM node:20-alpine

# Create app directory
WORKDIR /app

# Install only production dependencies
COPY package*.json ./
# Prefer npm ci for reproducible installs; fallback to npm install if no lockfile
RUN if [ -f package-lock.json ]; then npm ci --omit=dev; else npm install --omit=dev; fi

# Bundle app source
COPY . .

ENV NODE_ENV=production
EXPOSE 5000

# The app reads runtime configuration from environment variables (see backend/.env.example)
CMD ["node", "server.js"]
