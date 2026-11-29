
# Use Node.js as the base image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy frontend source code
COPY . .

# Set frontend API URL during build
ARG VITE_BACKEND_URL
ENV VITE_BACKEND_URL=${VITE_BACKEND_URL}

# Build React application
RUN npm run build

# Install a static server
RUN npm install -g serve

# Expose frontend port
EXPOSE 3000

# Start frontend application
CMD ["serve", "-s", "dist", "-l", "3000"]
