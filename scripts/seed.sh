#!/bin/bash

set -e

# Seed the database
npx sequelize-cli db:seed:all

echo "Database seeding complete."