package com.example.oasgenerator.model;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class GenerationRequest {
    @NotBlank(message = "OpenAPI specification is required")
    private String openApiSpec;
    
    private String basePackage = "com.example.generated";
    private String applicationName = "GeneratedApplication";
    private String version = "1.0.0";
}
