package com.example.oasgenerator.config;

import dev.langchain4j.model.chat.ChatLanguageModel;
import dev.langchain4j.model.ollama.OllamaChatModel;
import dev.langchain4j.model.openai.AzureOpenAiChatModel;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;

@Configuration
public class LlmConfig {

    @Value("${llm.provider:ollama}")
    private String llmProvider;

    @Value("${llm.ollama.base-url:http://localhost:11434}")
    private String ollamaBaseUrl;

    @Value("${llm.ollama.model:llama2}")
    private String ollamaModel;

    @Value("${llm.azure.endpoint:}")
    private String azureEndpoint;

    @Value("${llm.azure.api-key:}")
    private String azureApiKey;

    @Value("${llm.azure.deployment-name:}")
    private String azureDeploymentName;

    @Bean
    @Primary
    public ChatLanguageModel chatLanguageModel() {
        return switch (llmProvider.toLowerCase()) {
            case "azure" -> AzureOpenAiChatModel.builder()
                    .endpoint(azureEndpoint)
                    .apiKey(azureApiKey)
                    .deploymentName(azureDeploymentName)
                    .build();
            case "ollama" -> OllamaChatModel.builder()
                    .baseUrl(ollamaBaseUrl)
                    .modelName(ollamaModel)
                    .build();
            default -> throw new IllegalArgumentException("Unsupported LLM provider: " + llmProvider);
        };
    }
}
