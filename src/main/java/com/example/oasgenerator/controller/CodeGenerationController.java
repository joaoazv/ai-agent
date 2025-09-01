package com.example.oasgenerator.controller;

import com.example.oasgenerator.model.GenerationRequest;
import com.example.oasgenerator.model.GenerationResponse;
import com.example.oasgenerator.service.CodeGenerationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;

@RestController
@RequestMapping("/api/v1/generate")
@RequiredArgsConstructor
@Slf4j
public class CodeGenerationController {

    private final CodeGenerationService codeGenerationService;

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<GenerationResponse> generateApplication(@Valid @RequestBody GenerationRequest request) {
        try {
            log.info("Received code generation request for application: {}", request.getApplicationName());
            
            byte[] zipFile = codeGenerationService.generateSpringBootApplication(request);
            
            String filename = request.getApplicationName() + ".zip";
            
            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
                    .body(GenerationResponse.success("Application generated successfully", filename));
                    
        } catch (IOException e) {
            log.error("Failed to generate application", e);
            return ResponseEntity.internalServerError()
                    .body(GenerationResponse.error("Failed to generate application: " + e.getMessage()));
        } catch (Exception e) {
            log.error("Unexpected error during code generation", e);
            return ResponseEntity.internalServerError()
                    .body(GenerationResponse.error("Unexpected error: " + e.getMessage()));
        }
    }

    @PostMapping(value = "/download", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<byte[]> downloadApplication(@Valid @RequestBody GenerationRequest request) {
        try {
            log.info("Received download request for application: {}", request.getApplicationName());
            
            byte[] zipFile = codeGenerationService.generateSpringBootApplication(request);
            
            String filename = request.getApplicationName() + ".zip";
            
            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
                    .contentType(MediaType.APPLICATION_OCTET_STREAM)
                    .body(zipFile);
                    
        } catch (IOException e) {
            log.error("Failed to generate application for download", e);
            return ResponseEntity.internalServerError().build();
        } catch (Exception e) {
            log.error("Unexpected error during download generation", e);
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("OAS Generator Service is running");
    }
}
