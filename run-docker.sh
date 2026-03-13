#!/bin/bash

# Build and run Docker containers for Ballet Project

echo "🚀 Starting Ballet Folklórico de Cochabamba - Docker Setup"

# Build and start containers
echo "📦 Building and starting containers..."
docker-compose up --build -d

echo ""
echo "✅ Services started:"
echo "   - SQL Server:    localhost:1433"
echo "   - Backend API:   http://localhost:5000"
echo "   - Frontend:      http://localhost:5173"
echo ""
echo "📝 To create migrations, run:"
echo "   cd ballet-api"
echo "   dotnet ef migrations add InitialCreate"
echo "   dotnet ef database update"
echo ""
echo "🛑 To stop:"
echo "   docker-compose down"
