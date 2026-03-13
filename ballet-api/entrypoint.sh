#!/bin/bash
set -e

echo "MySQL is ready (ensured by docker-compose healthcheck)."

echo "Applying database migrations (if any)..."
dotnet ef database update --no-build || echo "No pending migrations or migration failed, continuing..."

echo "Starting API..."
exec dotnet ballet-api.dll
