#!/bin/bash
set -e
echo "Recreating virtual environment..."
python3 -m venv venv --clear

echo "Activating virtual environment..."
source venv/bin/activate

echo "Upgrading pip..."
pip install --upgrade pip

echo "Installing Django and dependencies..."
pip install django djangorestframework django-cors-headers djangorestframework-simplejwt

echo "Verifying installation..."
python -c "import django; import rest_framework; import corsheaders; import rest_framework_simplejwt; print('All dependencies installed successfully!')"
