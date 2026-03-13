#!/bin/bash
echo "Checking production database tables..."
npx wrangler d1 execute kalpataru-store-db --command="SELECT name FROM sqlite_master WHERE type='table' ORDER BY name;" 2>&1 | grep -A20 "name"
