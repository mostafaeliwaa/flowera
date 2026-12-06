#!/bin/bash

# Ensure we are in the flow-era-landing directory
cd "$(dirname "$0")/.."

echo "🚀 Starting PostgreSQL container..."
docker compose -f docker-compose.dev.yml up -d

echo "⏳ Waiting for database to be ready..."
until docker exec admind-db pg_isready -U postgres; do
  sleep 2
done

echo "🔧 Enabling uuid-ossp extension..."
docker exec admind-db psql -U postgres -d admind -c 'CREATE EXTENSION IF NOT EXISTS "uuid-ossp";'

echo "📥 Database is ready. Data loading should have started via docker-entrypoint-initdb.d."
echo "📊 You can check progress with: docker logs -f admind-db"
echo "✅ Setup complete!"
