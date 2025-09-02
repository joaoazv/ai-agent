# 🚀 OAS Generator - Quick Start Guide

## What You'll Get

A complete Spring Boot application with a **beautiful, modern web frontend** that generates Spring Boot applications from OpenAPI specifications using AI/LLM technology.

## ✨ Frontend Features

- 🎨 **Modern Design**: Beautiful gradient background with glassmorphism effects
- 📱 **Responsive**: Works perfectly on desktop, tablet, and mobile
- 🖱️ **Drag & Drop**: Simply drag OpenAPI files onto the interface
- 👀 **Live Preview**: See generated code before downloading
- 📦 **One-Click Download**: Get your complete Spring Boot app as a ZIP file

## 🏃‍♂️ Quick Start

### 1. **Start the Application**
```bash
mvn spring-boot:run
```

### 2. **Open Your Browser**
Navigate to: `http://localhost:8080`

### 3. **Use the Interface**
- **Drag & Drop** your OpenAPI YAML/JSON file
- **Configure** your application settings
- **Generate** your Spring Boot application
- **Download** the complete project as a ZIP

## 🎯 What You Can Do

### **Generate Applications From:**
- OpenAPI 3.0 YAML files
- OpenAPI 3.0 JSON files
- Pasted OpenAPI specifications

### **Get Complete Projects With:**
- Maven `pom.xml` with all dependencies
- Main Spring Boot application class
- REST controllers based on your API paths
- Model/DTO classes based on your schemas
- Comprehensive README and documentation

## 🔧 Configuration

### **LLM Providers:**
- **Ollama** (Local - Default): `http://localhost:11434`
- **Azure OpenAI**: Configure with environment variables

### **Environment Variables for Azure:**
```bash
export AZURE_OPENAI_ENDPOINT="your-endpoint"
export AZURE_OPENAI_API_KEY="your-api-key"
export AZURE_OPENAI_DEPLOYMENT_NAME="your-deployment"
```

## �� Interface Walkthrough

### **1. File Upload**
- Drag your OpenAPI file onto the upload area
- Or click to browse and select a file
- Supports `.yaml`, `.yml`, and `.json` files

### **2. Configuration**
- **Application Name**: Your project name
- **Base Package**: Java package structure
- **Version**: Project version
- **LLM Provider**: Choose Ollama or Azure OpenAI

### **3. Generation**
- Click **"Generate Application"** to create your project
- Click **"Preview"** to see generated code first
- Watch the progress with beautiful animations

### **4. Results**
- **Download ZIP**: Get your complete project
- **Generate Another**: Start over with new specifications
- **Preview Code**: Review generated code in organized tabs

## 🎨 Design Highlights

- **Gradient Background**: Beautiful purple-blue theme
- **Glassmorphism**: Modern semi-transparent cards
- **Smooth Animations**: Hover effects and transitions
- **Professional Typography**: Inter font for excellent readability
- **Responsive Layout**: Adapts to any screen size

## 🧪 Testing

### **Test with Sample OpenAPI:**
```bash
./test-app.sh
```

### **Sample API Included:**
- User management API
- CRUD operations
- Proper OpenAPI 3.0 structure

## 📁 Project Structure

```
oas-generator/
├── Frontend (Web Interface)
│   ├── HTML Template (Thymeleaf)
│   ├── Modern CSS with animations
│   └── Interactive JavaScript
├── Backend (Spring Boot)
│   ├── LLM Integration (LangChain4j)
│   ├── OpenAPI Parsing
│   ├── Code Generation Service
│   └── REST API endpoints
└── Documentation
    ├── Frontend guide
    ├── API documentation
    └── Sample specifications
```

## 🌟 Why This Frontend?

- **Professional Look**: Enterprise-grade design
- **User-Friendly**: Intuitive interface for developers
- **Feature-Rich**: Preview, validation, and feedback
- **Responsive**: Works on all devices
- **Accessible**: WCAG compliant design
- **Modern**: Uses latest web technologies

## 🚀 Ready to Use!

Your OAS Generator now has a beautiful, professional frontend that makes generating Spring Boot applications from OpenAPI specifications a delightful experience!

**Start the app, open your browser, and start generating!** 🎉
