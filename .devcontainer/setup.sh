#!/bin/bash
set -e

WORKSPACE=/workspaces/simple-ocr

echo "=== Installing Python dependencies ==="
pip install --no-cache-dir -r "$WORKSPACE/backend/requirements.txt"
echo "✓ Python dependencies installed"

echo "=== Installing frontend dependencies ==="
cd "$WORKSPACE/frontend" && npm install
echo "✓ Frontend dependencies installed"

echo "=== Setup complete ==="
