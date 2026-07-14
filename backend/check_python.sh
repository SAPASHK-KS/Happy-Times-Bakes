#!/bin/bash
echo "Python version:"
python3 --version || true
echo "Checking Django..."
python3 -c "import django; print('Django version:', django.__version__)" || true
python3 -c "import rest_framework; print('DRF version:', rest_framework.__version__)" || true
python3 -c "import corsheaders; print('CORS Headers imported successfully')" || true
python3 -c "import rest_framework_simplejwt; print('Simple JWT imported successfully')" || true
