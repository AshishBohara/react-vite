#!/bin/bash

# SonarQube Quick Start Script for macOS

echo "=== SonarQube Setup for React Vite Project ==="
echo ""

# Check if sonar-scanner is installed
if ! command -v sonar-scanner &> /dev/null; then
    echo "Installing sonar-scanner via Homebrew..."
    brew install sonar-scanner
fi

# Check if Java is installed
if ! command -v java &> /dev/null; then
    echo "Installing Java (OpenJDK) via Homebrew..."
    brew install openjdk
    
    # Create symlink for Java
    sudo ln -sfn /opt/homebrew/opt/openjdk/libexec/openjdk.jdk /Library/Java/JavaVirtualMachines/openjdk.jdk
fi

echo ""
echo "=== Installation Complete ==="
echo ""
echo "Next Steps:"
echo ""
echo "1. Install & Start SonarQube Server (Option A - Docker):"
echo "   docker run -d --name sonarqube -p 9000:9000 sonarqube:latest"
echo ""
echo "2. OR Install SonarQube Locally (Option B - Homebrew):"
echo "   brew install sonarqube"
echo "   sonar &"
echo ""
echo "3. Wait ~2 minutes for server to start"
echo ""
echo "4. Access SonarQube:"
echo "   http://localhost:9000"
echo "   Default login: admin / admin"
echo ""
echo "5. Run analysis:"
echo "   npm run sonar"
echo ""
