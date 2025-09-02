package com.example.oasgenerator.model;

import lombok.Data;

@Data
public class GenerationResponse {
    private String message;
    private String downloadUrl;
    private boolean success;
    
    public static GenerationResponse success(String message, String downloadUrl) {
        GenerationResponse response = new GenerationResponse();
        response.setSuccess(true);
        response.setMessage(message);
        response.setDownloadUrl(downloadUrl);
        return response;
    }
    
    public static GenerationResponse error(String message) {
        GenerationResponse response = new GenerationResponse();
        response.setSuccess(false);
        response.setMessage(message);
        return response;
    }
}
