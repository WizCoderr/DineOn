# Stage 1: Build the application
FROM oven/bun:latest AS builder

# Install OpenSSL (required by Prisma)
RUN apt-get update -y && apt-get install -y openssl

WORKDIR /app

# Copy and install dependencies
COPY package.json bun.lockb ./
RUN bun install

# Copy source code
COPY . .

# Generate Prisma client
RUN bunx prisma generate

# Stage 2: Create the final image
FROM oven/bun:latest

# Install OpenSSL in runtime image too
RUN apt-get update -y && apt-get install -y openssl

WORKDIR /app

# Copy everything from the builder stage
COPY --from=builder /app ./

EXPOSE 8000

# Start your app
CMD ["bun", "run", "src/index.ts"]
