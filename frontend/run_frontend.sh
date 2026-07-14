#!/bin/bash
set -e
echo "Stopping any existing processes on port 5175..."
fuser -k 5175/tcp || true
sleep 1

echo "Installing npm dependencies..."
npm install

echo "Starting Vite frontend server on port 5175..."
npm run dev -- --port 5175 --host
