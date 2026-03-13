#!/bin/bash
# Cloudflare Pages build script

echo "Installing dependencies with legacy-peer-deps..."
npm install --legacy-peer-deps

echo "Building project..."
npm run build

echo "Build complete!"
