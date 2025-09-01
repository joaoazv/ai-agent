#!/bin/bash

echo "Testing OAS Generator Application"
echo "================================="

# Check if the application is running
echo "1. Checking if application is running..."
if curl -s http://localhost:8080/api/v1/generate/health > /dev/null; then
    echo "   ✓ Application is running"
else
    echo "   ✗ Application is not running. Please start it first with: mvn spring-boot:run"
    exit 1
fi

# Test with sample OpenAPI spec
echo "2. Testing code generation with sample OpenAPI spec..."

# Read the sample OpenAPI spec
OPENAPI_SPEC=$(cat sample-openapi.yaml | sed 's/"/\\"/g' | tr '\n' ' ')

# Create the request payload
REQUEST_PAYLOAD="{
  \"openApiSpec\": \"$OPENAPI_SPEC\",
  \"basePackage\": \"com.example.users\",
  \"applicationName\": \"UserManagementApp\",
  \"version\": \"1.0.0\"
}"

echo "3. Sending generation request..."
echo "   Request payload: $REQUEST_PAYLOAD"

# Send the request
RESPONSE=$(curl -s -X POST http://localhost:8080/api/v1/generate \
  -H "Content-Type: application/json" \
  -d "$REQUEST_PAYLOAD")

echo "4. Response received:"
echo "   $RESPONSE"

# Test download endpoint
echo "5. Testing download endpoint..."
curl -s -X POST http://localhost:8080/api/v1/generate/download \
  -H "Content-Type: application/json" \
  -d "$REQUEST_PAYLOAD" \
  --output UserManagementApp.zip

if [ -f "UserManagementApp.zip" ]; then
    echo "   ✓ ZIP file downloaded successfully"
    echo "   File size: $(du -h UserManagementApp.zip | cut -f1)"
    
    # List contents of the ZIP
    echo "6. Contents of generated ZIP:"
    unzip -l UserManagementApp.zip
    
    # Clean up
    rm UserManagementApp.zip
    echo "   ✓ Cleaned up test files"
else
    echo "   ✗ Failed to download ZIP file"
fi

echo ""
echo "Test completed!"
