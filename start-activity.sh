#!/usr/bin/env bash
set -e

# Go to the folder where this script lives
cd "$(dirname "$0")"

echo "Starting Activity Tracker backend..."
cd backend
mvn spring-boot:run &
BACKEND_PID=$!

cd ../frontend
echo "Installing frontend dependencies (if needed)..."
npm install

echo "Starting Activity Tracker frontend..."
npm run dev &

echo
echo "Backend PID: $BACKEND_PID"
echo "Frontend dev server is starting."
echo "Open http://localhost:5173 in your browser once it is ready."

wait

