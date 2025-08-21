#!/bin/bash

set -e

# Build the Docker image
docker build -t enterprise-app .

# Push image to AWS ECR
$(aws ecr get-login --no-include-email --region us-east-1)
docker tag enterprise-app:latest <aws_account_id>.dkr.ecr.us-east-1.amazonaws.com/enterprise-app:latest
docker push <aws_account_id>.dkr.ecr.us-east-1.amazonaws.com/enterprise-app:latest

# Deploy to AWS EC2
aws ecs update-service --cluster enterprise-cluster --service enterprise-service --force-new-deployment

echo "Deployment complete."