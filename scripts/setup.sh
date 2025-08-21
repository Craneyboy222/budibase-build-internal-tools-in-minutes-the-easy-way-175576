#!/bin/bash

set -e

# Update system packages
sudo apt-get update -y

# Install Node.js and npm
curl -sL https://deb.nodesource.com/setup_14.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
sudo apt-get install -y postgresql postgresql-contrib

# Install Docker
sudo apt-get install -y docker.io

# Install AWS CLI
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Install other dependencies
npm install

# Setup environment variables
cp .env.example .env

# Set up database
sudo -u postgres psql -c "CREATE DATABASE enterprise_app;"
sudo -u postgres psql -c "CREATE USER enterprise_user WITH PASSWORD 'password';"
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE enterprise_app TO enterprise_user;"

# Print completion message
echo "Setup complete. Please configure the .env file with your settings."