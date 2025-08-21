#!/bin/bash

set -e

# Run backend tests
npm run test:backend

# Run frontend tests
npm run test:frontend

# Print completion message
echo "All tests passed."