// OAS Generator Frontend Application
class OasGeneratorApp {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.setupDragAndDrop();
        this.currentRequest = null;
    }

    initializeElements() {
        // Form elements
        this.form = document.getElementById('generationForm');
        this.openApiSpec = document.getElementById('openApiSpec');
        this.applicationName = document.getElementById('applicationName');
        this.basePackage = document.getElementById('basePackage');
        this.version = document.getElementById('version');
        this.llmProvider = document.getElementById('llmProvider');
        
        // Buttons
        this.generateBtn = document.getElementById('generateBtn');
        this.previewBtn = document.getElementById('previewBtn');
        this.downloadBtn = document.getElementById('downloadBtn');
        this.newGenerationBtn = document.getElementById('newGenerationBtn');
        this.retryBtn = document.getElementById('retryBtn');
        this.closePreview = document.getElementById('closePreview');
        
        // File upload
        this.fileUploadArea = document.getElementById('fileUploadArea');
        this.openApiFile = document.getElementById('openApiFile');
        this.fileInfo = document.getElementById('fileInfo');
        
        // Sections
        this.previewSection = document.getElementById('previewSection');
        this.statusSection = document.getElementById('statusSection');
        this.resultsSection = document.getElementById('resultsSection');
        this.errorSection = document.getElementById('errorSection');
        
        // Preview tabs
        this.previewTabs = document.querySelectorAll('.tab-btn');
        this.tabPanes = document.querySelectorAll('.tab-pane');
        
        // Status elements
        this.spinner = document.getElementById('spinner');
        this.statusTitle = document.getElementById('statusTitle');
        this.statusMessage = document.getElementById('statusMessage');
        this.progressFill = document.getElementById('progressFill');
        
        // Content elements
        this.pomContent = document.getElementById('pom-content');
        this.mainContent = document.getElementById('main-content');
        this.controllersContent = document.getElementById('controllers-content');
        this.modelsContent = document.getElementById('models-content');
        
        // Error message
        this.errorMessage = document.getElementById('errorMessage');
    }

    bindEvents() {
        // Form submission
        this.form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        
        // Button clicks
        this.previewBtn.addEventListener('click', () => this.handlePreview());
        this.downloadBtn.addEventListener('click', () => this.handleDownload());
        this.newGenerationBtn.addEventListener('click', () => this.resetForm());
        this.retryBtn.addEventListener('click', () => this.resetForm());
        this.closePreview.addEventListener('click', () => this.hidePreview());
        
        // File input change
        this.openApiFile.addEventListener('change', (e) => this.handleFileSelect(e));
        
        // Preview tabs
        this.previewTabs.forEach(tab => {
            tab.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });
        
        // LLM provider change
        this.llmProvider.addEventListener('change', () => this.handleLlmProviderChange());
    }

    setupDragAndDrop() {
        this.fileUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            this.fileUploadArea.classList.add('dragover');
        });

        this.fileUploadArea.addEventListener('dragleave', () => {
            this.fileUploadArea.classList.remove('dragover');
        });

        this.fileUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            this.fileUploadArea.classList.remove('dragover');
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleFile(files[0]);
            }
        });

        this.fileUploadArea.addEventListener('click', () => {
            this.openApiFile.click();
        });
    }

    handleFileSelect(event) {
        const file = event.target.files[0];
        if (file) {
            this.handleFile(file);
        }
    }

    async handleFile(file) {
        if (!file.name.match(/\.(yaml|yml|json)$/i)) {
            this.showToast('Please select a valid YAML or JSON file', 'error');
            return;
        }

        try {
            const content = await this.readFileContent(file);
            this.openApiSpec.value = content;
            this.fileInfo.textContent = `File: ${file.name}`;
            this.showToast(`File "${file.name}" loaded successfully`, 'success');
        } catch (error) {
            this.showToast('Error reading file', 'error');
            console.error('File read error:', error);
        }
    }

    readFileContent(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = reject;
            reader.readAsText(file);
        });
    }

    handleFormSubmit(event) {
        event.preventDefault();
        
        if (!this.validateForm()) {
            return;
        }

        this.currentRequest = {
            openApiSpec: this.openApiSpec.value.trim(),
            applicationName: this.applicationName.value.trim(),
            basePackage: this.basePackage.value.trim(),
            version: this.version.value.trim()
        };

        this.generateApplication();
    }

    validateForm() {
        if (!this.openApiSpec.value.trim()) {
            this.showToast('Please provide an OpenAPI specification', 'error');
            return false;
        }

        if (!this.applicationName.value.trim()) {
            this.showToast('Please provide an application name', 'error');
            return false;
        }

        if (!this.basePackage.value.trim()) {
            this.showToast('Please provide a base package', 'error');
            return false;
        }

        if (!this.version.value.trim()) {
            this.showToast('Please provide a version', 'error');
            return false;
        }

        return true;
    }

    async generateApplication() {
        try {
            this.showStatus();
            this.updateStatus('Generating Application...', 'Please wait while we generate your Spring Boot application using AI.');

            const response = await fetch('/api/v1/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(this.currentRequest)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            
            if (result.success) {
                this.showResults();
                this.showToast('Application generated successfully!', 'success');
            } else {
                throw new Error(result.message || 'Generation failed');
            }

        } catch (error) {
            console.error('Generation error:', error);
            this.showError(error.message || 'Failed to generate application');
        }
    }

    async handlePreview() {
        if (!this.validateForm()) {
            return;
        }

        try {
            this.showStatus();
            this.updateStatus('Generating Preview...', 'Please wait while we generate a preview of your application.');

            // For preview, we'll simulate the generation process
            // In a real implementation, you might want to call a preview endpoint
            await this.simulatePreviewGeneration();

            this.hideStatus();
            this.showPreview();
            this.showToast('Preview generated successfully!', 'success');

        } catch (error) {
            console.error('Preview error:', error);
            this.showError(error.message || 'Failed to generate preview');
        }
    }

    async simulatePreviewGeneration() {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Generate sample preview content
        this.pomContent.textContent = this.generateSamplePom();
        this.mainContent.textContent = this.generateSampleMainClass();
        this.controllersContent.textContent = this.generateSampleControllers();
        this.modelsContent.textContent = this.generateSampleModels();
    }

    generateSamplePom() {
        return `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 
         http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.0</version>
    </parent>
    
    <groupId>com.example</groupId>
    <artifactId>${this.currentRequest.applicationName}</artifactId>
    <version>${this.currentRequest.version}</version>
    
    <properties>
        <java.version>17</java.version>
    </properties>
    
    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
    </dependencies>
</project>`;
    }

    generateSampleMainClass() {
        return `package ${this.currentRequest.basePackage};

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ${this.currentRequest.applicationName} {
    public static void main(String[] args) {
        SpringApplication.run(${this.currentRequest.applicationName}.class, args);
    }
}`;
    }

    generateSampleControllers() {
        return `package ${this.currentRequest.basePackage}.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class SampleController {
    
    @GetMapping("/health")
    public String health() {
        return "Application is running!";
    }
}`;
    }

    generateSampleModels() {
        return `package ${this.currentRequest.basePackage}.model;

import lombok.Data;

@Data
public class SampleModel {
    private String id;
    private String name;
    private String description;
}`;
    }

    async handleDownload() {
        try {
            this.showStatus();
            this.updateStatus('Preparing Download...', 'Please wait while we prepare your application for download.');

            const response = await fetch('/api/v1/generate/download', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(this.currentRequest)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            // Create blob and download
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${this.currentRequest.applicationName}.zip`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);

            this.hideStatus();
            this.showToast('Download completed successfully!', 'success');

        } catch (error) {
            console.error('Download error:', error);
            this.showError(error.message || 'Failed to download application');
        }
    }

    handleLlmProviderChange() {
        const provider = this.llmProvider.value;
        if (provider === 'azure') {
            this.showToast('Azure OpenAI selected. Make sure to configure your credentials.', 'info');
        } else {
            this.showToast('Ollama selected. Make sure Ollama is running locally.', 'info');
        }
    }

    switchTab(tabName) {
        // Remove active class from all tabs and panes
        this.previewTabs.forEach(tab => tab.classList.remove('active'));
        this.tabPanes.forEach(pane => pane.classList.remove('active'));

        // Add active class to selected tab and pane
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(`${tabName}-tab`).classList.add('active');
    }

    showStatus() {
        this.hideAllSections();
        this.statusSection.style.display = 'block';
    }

    hideStatus() {
        this.statusSection.style.display = 'none';
    }

    showPreview() {
        this.hideAllSections();
        this.previewSection.style.display = 'block';
    }

    hidePreview() {
        this.previewSection.style.display = 'none';
    }

    showResults() {
        this.hideAllSections();
        this.resultsSection.style.display = 'block';
    }

    showError(message) {
        this.hideAllSections();
        this.errorSection.style.display = 'block';
        this.errorMessage.textContent = message;
    }

    hideAllSections() {
        this.previewSection.style.display = 'none';
        this.statusSection.style.display = 'none';
        this.resultsSection.style.display = 'none';
        this.errorSection.style.display = 'none';
    }

    updateStatus(title, message) {
        this.statusTitle.textContent = title;
        this.statusMessage.textContent = message;
    }

    resetForm() {
        this.form.reset();
        this.openApiSpec.value = '';
        this.fileInfo.textContent = '';
        this.hideAllSections();
        this.showToast('Form reset successfully', 'success');
    }

    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;

        const container = document.getElementById('toastContainer');
        container.appendChild(toast);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 5000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new OasGeneratorApp();
});
