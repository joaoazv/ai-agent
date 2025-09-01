package com.example.oasgenerator.service;

import com.example.oasgenerator.model.GenerationRequest;
import dev.langchain4j.model.chat.ChatLanguageModel;
import io.swagger.parser.OpenAPIParser;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.parser.exception.OpenAPIParseException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.zip.ZipEntry;
import java.util.zip.ZipOutputStream;

@Service
@RequiredArgsConstructor
@Slf4j
public class CodeGenerationService {

    private final ChatLanguageModel chatLanguageModel;

    public byte[] generateSpringBootApplication(GenerationRequest request) throws IOException {
        try {
            // Parse OpenAPI specification
            OpenAPI openAPI = parseOpenApiSpec(request.getOpenApiSpec());
            
            // Generate code blocks using LLM
            String pomXml = generatePomXml(request, openAPI);
            String mainClass = generateMainClass(request, openAPI);
            String controllers = generateControllers(openAPI);
            String models = generateModels(openAPI);
            
            // Create ZIP file
            return createZipFile(request, pomXml, mainClass, controllers, models);
            
        } catch (OpenAPIParseException e) {
            log.error("Failed to parse OpenAPI specification", e);
            throw new RuntimeException("Invalid OpenAPI specification: " + e.getMessage());
        }
    }

    private OpenAPI parseOpenApiSpec(String openApiSpec) throws OpenAPIParseException {
        OpenAPIParser parser = new OpenAPIParser();
        return parser.readContents(openApiSpec, null, null).getOpenAPI();
    }

    private String generatePomXml(GenerationRequest request, OpenAPI openAPI) {
        String prompt = String.format("""
            Generate a Maven pom.xml file for a Spring Boot application with the following requirements:
            - Application name: %s
            - Version: %s
            - Base package: %s
            - Include Spring Boot starter web, validation, and JPA
            - Include Swagger/OpenAPI documentation dependencies
            - Include Lombok for reducing boilerplate code
            
            The application should implement this OpenAPI specification:
            %s
            
            Return only the XML content, no explanations.
            """, 
            request.getApplicationName(), 
            request.getVersion(), 
            request.getBasePackage(),
            openAPI.getInfo().getTitle()
        );
        
        return chatLanguageModel.generate(prompt).content();
    }

    private String generateMainClass(GenerationRequest request, OpenAPI openAPI) {
        String prompt = String.format("""
            Generate a Spring Boot main class for an application with the following requirements:
            - Application name: %s
            - Base package: %s
            - Include @SpringBootApplication annotation
            - Include @EnableOpenApi annotation for Swagger documentation
            - Include proper main method
            
            The application should implement this OpenAPI specification:
            %s
            
            Return only the Java code, no explanations.
            """, 
            request.getApplicationName(), 
            request.getBasePackage(),
            openAPI.getInfo().getTitle()
        );
        
        return chatLanguageModel.generate(prompt).content();
    }

    private String generateControllers(OpenAPI openAPI) {
        String prompt = String.format("""
            Generate Spring Boot REST controllers based on this OpenAPI specification:
            %s
            
            Include:
            - Proper @RestController annotations
            - @RequestMapping annotations
            - Method mappings (@GetMapping, @PostMapping, etc.)
            - Request/response body handling
            - Validation annotations where appropriate
            - Proper error handling
            
            Return only the Java code for all controllers, no explanations.
            """, 
            openAPI.getInfo().getTitle()
        );
        
        return chatLanguageModel.generate(prompt).content();
    }

    private String generateModels(OpenAPI openAPI) {
        String prompt = String.format("""
            Generate Java model classes (DTOs) based on this OpenAPI specification:
            %s
            
            Include:
            - Proper class annotations (@Data from Lombok)
            - All properties with appropriate types
            - Validation annotations where appropriate
            - Proper package declarations
            
            Return only the Java code for all model classes, no explanations.
            """, 
            openAPI.getInfo().getTitle()
        );
        
        return chatLanguageModel.generate(prompt).content();
    }

    private byte[] createZipFile(GenerationRequest request, String pomXml, String mainClass, 
                                String controllers, String models) throws IOException {
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        
        try (ZipOutputStream zos = new ZipOutputStream(baos)) {
            // Add pom.xml
            addZipEntry(zos, "pom.xml", pomXml);
            
            // Add main class
            String mainClassPath = String.format("src/main/java/%s/%s.java", 
                request.getBasePackage().replace(".", "/"), 
                request.getApplicationName());
            addZipEntry(zos, mainClassPath, mainClass);
            
            // Add controllers
            String controllersPath = String.format("src/main/java/%s/controller/", 
                request.getBasePackage().replace(".", "/"));
            addZipEntry(zos, controllersPath + "GeneratedControllers.java", controllers);
            
            // Add models
            String modelsPath = String.format("src/main/java/%s/model/", 
                request.getBasePackage().replace(".", "/"));
            addZipEntry(zos, modelsPath + "GeneratedModels.java", models);
            
            // Add README
            String readme = generateReadme(request, openAPI);
            addZipEntry(zos, "README.md", readme);
        }
        
        return baos.toByteArray();
    }

    private void addZipEntry(ZipOutputStream zos, String path, String content) throws IOException {
        ZipEntry entry = new ZipEntry(path);
        zos.putNextEntry(entry);
        zos.write(content.getBytes());
        zos.closeEntry();
    }

    private String generateReadme(GenerationRequest request, OpenAPI openAPI) {
        return String.format("""
            # %s
            
            This is a generated Spring Boot application based on the OpenAPI specification: %s
            
            ## Getting Started
            
            ### Prerequisites
            - Java 17 or higher
            - Maven 3.6 or higher
            
            ### Running the Application
            
            1. Navigate to the project directory
            2. Run: `mvn spring-boot:run`
            3. The application will start on port 8080
            
            ### API Documentation
            
            Once the application is running, you can access the Swagger UI at:
            http://localhost:8080/swagger-ui.html
            
            ## Generated Components
            
            - **Main Class**: %s
            - **Controllers**: REST endpoints based on OpenAPI paths
            - **Models**: DTOs based on OpenAPI schemas
            
            ## Customization
            
            This is a generated application. You may need to:
            - Add business logic to controllers
            - Implement service layer
            - Add database configuration
            - Customize error handling
            """, 
            request.getApplicationName(),
            openAPI.getInfo().getTitle(),
            request.getApplicationName()
        );
    }
}
