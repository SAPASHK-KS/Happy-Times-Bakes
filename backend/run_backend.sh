#!/bin/bash
set -e
echo "Stopping any existing processes on port 8080..."
fuser -k 8080/tcp || true
sleep 1

# Delete old db.sqlite3 to ensure programmatic migrations run cleanly from scratch
if [ -f db.sqlite3 ]; then
    echo "Deleting old db.sqlite3..."
    rm db.sqlite3
fi

echo "Activating virtual environment..."
source venv/bin/activate

echo "Starting Django backend server..."
python manage.py runserver 0.0.0.0:8080
