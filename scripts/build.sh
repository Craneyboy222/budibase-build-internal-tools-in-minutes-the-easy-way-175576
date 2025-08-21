#!/bin/bash

set -e

# Build the frontend
npm run build:frontend

# Build the backend
npm run build:backend

# Print completion message
echo "Build complete."