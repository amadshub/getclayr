#!/bin/bash

# Clayr Prototype - Quick Start Script for Cursor

echo "🚀 Clayr Prototype - Quick Start"
echo "================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "   Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed!"
    exit 1
fi

echo "✅ npm version: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
echo "   This may take 30-60 seconds..."
echo ""
npm install

if [ $? -ne 0 ]; then
    echo "❌ Installation failed!"
    echo "   Try running: npm install --legacy-peer-deps"
    exit 1
fi

echo ""
echo "✅ Dependencies installed successfully!"
echo ""

# Start the dev server
echo "🎯 Starting development server..."
echo ""
echo "   Your app will be available at:"
echo "   👉 http://localhost:3000"
echo ""
echo "   Press Ctrl+C to stop the server"
echo ""
echo "================================"
echo ""

npm run dev
