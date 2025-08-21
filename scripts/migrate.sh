#!/bin/bash

set -e

# Run database migrations
npx sequelize-cli db:migrate

echo "Database migration complete."