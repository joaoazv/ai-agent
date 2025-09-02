# OAS Generator - Project Overview

## Project Structure

```
oas-generator/
├── pom.xml                                    # Maven configuration with LangChain4j dependencies
├── README.md                                  # Comprehensive project documentation
├── PROJECT_OVERVIEW.md                        # This file - project overview
├── sample-openapi.yaml                        # Sample OpenAPI 3.0 specification for testing
├── test-app.sh                                # Test script to demonstrate the application
└── src/
    ├── main/
    │   ├── java/
    │   │   └── com/example/oasgenerator/
    │   │       ├── OasGeneratorApplication.java    # Main Spring Boot application class
    │   │       ├── config/
    │   │       │   └── LlmConfig.java             # LLM configuration (Ollama/Azure)
    │   │       ├── controller/
    │   │       │   └── CodeGenerationController.java # REST API endpoints
    │   │       ├── model/
    │   │       │   ├── GenerationRequest.java      # Request model for code generation
    │   │       │   └── GenerationResponse.java     # Response model for API calls
    │   │       └── service/
    │   │           └── CodeGenerationService.java  # Core business logic for code generation
    │   └── resources/
    │       └── application.yml                     # Application configuration
    └── test/
        └── java/
            └── com/example/oasgenerator/
                └── OasGeneratorApplicationTests.java # Basic test class
```

## Key Components

### 1. Main Application (`OasGeneratorApplication.java`)
- Spring Boot application entry point
- Auto-configuration enabled

### 2. LLM Configuration (`LlmConfig.java`)
- Supports both Ollama (local) and Azure OpenAI
- Configurable via application properties
- Primary bean for ChatLanguageModel

### 3. REST Controller (`CodeGenerationController.java`)
- **POST** `/api/v1/generate` - Generate application metadata
- **POST** `/api/v1/generate/download` - Download generated ZIP file
- **GET** `/api/v1/generate/health` - Health check endpoint

### 4. Code Generation Service (`CodeGenerationService.java`)
- Parses OpenAPI 3.0 specifications
- Generates code blocks using LLM:
  - Maven `pom.xml`
  - Main application class
  - REST controllers
  - Model/DTO classes
- Creates downloadable ZIP files

### 5. Models
- `GenerationRequest`: Input for code generation
- `GenerationResponse`: API response wrapper

## Features

✅ **LLM Integration**: Ollama (local) and Azure OpenAI support  
✅ **OpenAPI Parsing**: Validates and parses OpenAPI 3.0 specifications  
✅ **Code Generation**: Generates complete Spring Boot applications  
✅ **Modular Generation**: Creates code by blocks (pom, main class, controllers, models)  
✅ **ZIP Download**: Packages generated code into downloadable archives  
✅ **REST API**: Clean, documented API endpoints  
✅ **Configuration**: Flexible configuration for different LLM providers  
✅ **Error Handling**: Comprehensive error handling and logging  
✅ **Testing**: Basic test structure included  

## Technology Stack

- **Framework**: Spring Boot 3.2.0
- **Java Version**: 17
- **LLM Integration**: LangChain4j 0.27.1
- **OpenAPI Parsing**: Swagger Parser 2.1.16
- **Build Tool**: Maven
- **Documentation**: OpenAPI 3.0, YAML
- **Testing**: JUnit 5, Spring Boot Test

## Getting Started

1. **Prerequisites**:
   - Java 17+
   - Maven 3.6+
   - Ollama (for local LLM) or Azure OpenAI credentials

2. **Build and Run**:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

3. **Test the Application**:
   ```bash
   ./test-app.sh
   ```

4. **API Usage**:
   - Send OpenAPI specification to `/api/v1/generate`
   - Download generated application from `/api/v1/generate/download`

## Configuration

### Ollama (Default)
```yaml
llm:
  provider: ollama
  ollama:
    base-url: http://localhost:11434
    model: llama2
```

### Azure OpenAI
```yaml
llm:
  provider: azure
  azure:
    endpoint: ${AZURE_OPENAI_ENDPOINT}
    api-key: ${AZURE_OPENAI_API_KEY}
    deployment-name: ${AZURE_OPENAI_DEPLOYMENT_NAME}
```

## How It Works

1. **Request Processing**: Controller receives OpenAPI specification and generation parameters
2. **OpenAPI Parsing**: Service validates and parses the OpenAPI specification
3. **LLM Code Generation**: Uses configured LLM to generate code blocks:
   - **POM**: Maven configuration with Spring Boot dependencies
   - **Main Class**: Spring Boot application entry point
   - **Controllers**: REST endpoints based on OpenAPI paths
   - **Models**: DTO classes based on OpenAPI schemas
4. **ZIP Creation**: Packages all generated files into a downloadable archive
5. **Response Delivery**: Returns ZIP file or generation metadata

## Customization Points

- **LLM Prompts**: Modify prompt templates in `CodeGenerationService`
- **Code Generation**: Add new generation blocks for additional file types
- **LLM Providers**: Extend `LlmConfig` for new LLM services
- **Output Format**: Customize ZIP structure and file organization

## Future Enhancements

- [ ] Support for additional LLM providers (OpenAI, Anthropic, etc.)
- [ ] Template-based code generation for different frameworks
- [ ] Code quality analysis and suggestions
- [ ] Integration with version control systems
- [ ] Web-based UI for easier interaction
- [ ] Support for additional output formats (GitHub repository, Docker containers)
- [ ] Code generation caching and optimization

## Troubleshooting

- **LLM Connection Issues**: Check provider configuration and network connectivity
- **OpenAPI Parse Errors**: Validate your OpenAPI specification
- **Memory Issues**: Increase JVM heap size for large specifications
- **Build Failures**: Ensure Java 17+ and Maven 3.6+ are installed

## Contributing

1. Fork the repository
2. Create a feature branch
3. Implement your changes
4. Add tests
5. Submit a pull request

---

**Note**: This application generates Spring Boot applications using AI/LLM technology. Generated code should be reviewed and tested before use in production environments.
