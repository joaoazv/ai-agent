# OAS Generator - Spring Boot Application Generator

A Spring Boot application that uses LangChain4j to connect to LLMs (Ollama or Azure AI) and generates complete Spring Boot applications from OpenAPI 3.0 specifications.

## Features

- **LLM Integration**: Supports both Ollama (local) and Azure OpenAI
- **Code Generation**: Generates complete Spring Boot applications by blocks:
  - Maven `pom.xml` with all necessary dependencies
  - Main application class with proper annotations
  - REST controllers based on OpenAPI paths
  - Model/DTO classes based on OpenAPI schemas
  - Comprehensive README with setup instructions
- **ZIP Download**: Packages generated code into downloadable ZIP files
- **REST API**: Provides endpoints for code generation and health checks

## Prerequisites

- Java 17 or higher
- Maven 3.6 or higher
- Ollama (for local LLM) or Azure OpenAI credentials

## Quick Start

### 1. Clone and Build

```bash
git clone <repository-url>
cd oas-generator
mvn clean install
```

### 2. Configure LLM Provider

#### Option A: Ollama (Local)
1. Install Ollama: https://ollama.ai/
2. Pull a model: `ollama pull llama2`
3. Start Ollama service
4. Use default configuration (already set)

#### Option B: Azure OpenAI
1. Set environment variables:
```bash
export AZURE_OPENAI_ENDPOINT="your-azure-endpoint"
export AZURE_OPENAI_API_KEY="your-api-key"
export AZURE_OPENAI_DEPLOYMENT_NAME="your-deployment-name"
```

2. Update `application.yml`:
```yaml
llm:
  provider: azure
```

### 3. Run the Application

```bash
mvn spring-boot:run
```

The application will start on port 8080.

## API Usage

### Generate Application

```bash
curl -X POST http://localhost:8080/api/v1/generate \
  -H "Content-Type: application/json" \
  -d '{
    "openApiSpec": "your-openapi-yaml-content",
    "basePackage": "com.example.generated",
    "applicationName": "MyGeneratedApp",
    "version": "1.0.0"
  }'
```

### Download Generated Application

```bash
curl -X POST http://localhost:8080/api/v1/generate/download \
  -H "Content-Type: application/json" \
  -d '{
    "openApiSpec": "your-openapi-yaml-content",
    "applicationName": "MyGeneratedApp"
  }' \
  --output MyGeneratedApp.zip
```

### Health Check

```bash
curl http://localhost:8080/api/v1/generate/health
```

## Configuration

### Application Properties

```yaml
server:
  port: 8080

llm:
  provider: ollama  # or azure
  ollama:
    base-url: http://localhost:11434
    model: llama2
  azure:
    endpoint: ${AZURE_OPENAI_ENDPOINT:}
    api-key: ${AZURE_OPENAI_API_KEY:}
    deployment-name: ${AZURE_OPENAI_DEPLOYMENT_NAME:}
```

### Environment Variables

- `AZURE_OPENAI_ENDPOINT`: Azure OpenAI endpoint URL
- `AZURE_OPENAI_API_KEY`: Azure OpenAI API key
- `AZURE_OPENAI_DEPLOYMENT_NAME`: Azure OpenAI deployment name

## Generated Application Structure

```
generated-app/
├── pom.xml
├── README.md
└── src/
    └── main/
        └── java/
            └── com/
                └── example/
                    └── generated/
                        ├── GeneratedApplication.java
                        ├── controller/
                        │   └── GeneratedControllers.java
                        └── model/
                            └── GeneratedModels.java
```

## How It Works

1. **OpenAPI Parsing**: The service parses the provided OpenAPI 3.0 specification
2. **LLM Code Generation**: Uses the configured LLM to generate code blocks:
   - **POM Generation**: Creates Maven configuration with Spring Boot dependencies
   - **Main Class**: Generates the Spring Boot application entry point
   - **Controllers**: Creates REST controllers based on OpenAPI paths
   - **Models**: Generates DTO classes based on OpenAPI schemas
3. **ZIP Creation**: Packages all generated files into a downloadable ZIP
4. **File Delivery**: Provides the ZIP file for download

## Customization

### Adding New Code Generation Blocks

1. Create a new method in `CodeGenerationService`
2. Add the generation logic using LLM prompts
3. Include the generated content in the ZIP file

### Modifying LLM Prompts

Update the prompt templates in the service methods to customize the generated code style and structure.

### Adding New LLM Providers

1. Add the new provider dependency to `pom.xml`
2. Create a new case in `LlmConfig.chatLanguageModel()`
3. Add configuration properties

## Troubleshooting

### Common Issues

1. **LLM Connection Failed**: Check your LLM provider configuration and network connectivity
2. **OpenAPI Parse Error**: Ensure your OpenAPI specification is valid YAML/JSON
3. **Memory Issues**: For large OpenAPI specs, consider increasing JVM heap size

### Logs

Enable debug logging for detailed information:
```yaml
logging:
  level:
    com.example.oasgenerator: DEBUG
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.
