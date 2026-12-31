
#!/usr/bin/env bash

set -euo pipefail

APP_DIR="/opt/festora"

echo "Starting Festora deployment..."

if [ ! -d "$APP_DIR/.git" ]; then
    echo "Error: Festora repository not found."
    exit 1
fi

git -C "$APP_DIR" pull --ff-only origin main

cd "$APP_DIR"

echo "Building and starting Festora containers..."

sudo docker compose up -d --build

echo "Checking container status..."

sudo docker compose ps

echo "Festora deployment completed."
