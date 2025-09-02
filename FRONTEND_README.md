# OAS Generator Frontend

## Overview

The OAS Generator now includes a beautiful, modern web frontend that provides an intuitive interface for generating Spring Boot applications from OpenAPI specifications.

## Features

### 🎨 **Modern Design**
- **Gradient Background**: Beautiful purple-blue gradient with glassmorphism effects
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Smooth Animations**: Hover effects, transitions, and loading animations
- **Professional Typography**: Uses Inter font for excellent readability

### 📱 **User Experience**
- **Drag & Drop File Upload**: Simply drag OpenAPI YAML/JSON files onto the interface
- **File Browser**: Click to browse and select files from your system
- **Form Validation**: Real-time validation with helpful error messages
- **Toast Notifications**: Non-intrusive feedback for all user actions

### 🔧 **Functionality**
- **Preview Generation**: See generated code before downloading
- **Tabbed Code View**: Organized tabs for POM, Main Class, Controllers, and Models
- **LLM Provider Selection**: Choose between Ollama (local) and Azure OpenAI
- **Progress Indicators**: Visual feedback during generation process

## File Structure

```
src/main/resources/
├── static/
│   ├── css/
│   │   └── styles.css          # Main stylesheet with modern design
│   └── js/
│       └── app.js              # Frontend application logic
├── templates/
│   └── index.html              # Main HTML template
└── application.yml              # Application configuration
```

## Design System

### **Color Palette**
- **Primary**: `#667eea` (Blue)
- **Secondary**: `#764ba2` (Purple)
- **Success**: `#28a745` (Green)
- **Error**: `#dc3545` (Red)
- **Background**: Gradient from primary to secondary
- **Cards**: Semi-transparent white with backdrop blur

### **Typography**
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Sizes**: Responsive scaling from 0.85rem to 2.5rem

### **Components**
- **Cards**: Rounded corners (20px), subtle shadows, hover effects
- **Buttons**: Gradient backgrounds, hover animations, consistent spacing
- **Forms**: Clean inputs, focus states, validation styling
- **Tabs**: Active states, smooth transitions, responsive layout

## User Interface Components

### **1. Header Section**
- Logo with gradient text effect
- Application title and tagline
- Glassmorphism design with backdrop blur

### **2. Generation Form**
- File upload area with drag & drop support
- Application configuration fields
- LLM provider selection
- Action buttons (Generate, Preview)

### **3. Preview Section**
- Tabbed interface for different code components
- Syntax-highlighted code display
- Responsive tab navigation

### **4. Status Section**
- Animated spinner
- Progress bar with gradient fill
- Status messages and titles

### **5. Results Section**
- Success confirmation
- Download button
- Option to generate another application

### **6. Error Section**
- Error message display
- Retry functionality
- User-friendly error handling

## Interactive Features

### **File Handling**
```javascript
// Drag and drop support
setupDragAndDrop() {
    this.fileUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        this.fileUploadArea.classList.add('dragover');
    });
    
    this.fileUploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            this.handleFile(files[0]);
        }
    });
}
```

### **Form Validation**
```javascript
validateForm() {
    if (!this.openApiSpec.value.trim()) {
        this.showToast('Please provide an OpenAPI specification', 'error');
        return false;
    }
    // ... additional validation
    return true;
}
```

### **API Integration**
```javascript
async generateApplication() {
    const response = await fetch('/api/v1/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.currentRequest)
    });
    // ... handle response
}
```

## Responsive Design

### **Breakpoints**
- **Desktop**: 1200px+ (Full layout, side-by-side forms)
- **Tablet**: 768px - 1199px (Stacked forms, adjusted spacing)
- **Mobile**: < 768px (Single column, full-width buttons)

### **Mobile Optimizations**
- Touch-friendly button sizes
- Simplified navigation
- Optimized form layout
- Responsive typography scaling

## Browser Support

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Features Used**: CSS Grid, Flexbox, CSS Variables, Backdrop Filter
- **Fallbacks**: Graceful degradation for older browsers

## Performance Features

- **Lazy Loading**: JavaScript loaded only when needed
- **Efficient DOM**: Minimal DOM manipulation
- **CSS Optimizations**: Hardware-accelerated animations
- **Responsive Images**: Optimized for different screen densities

## Accessibility

- **Semantic HTML**: Proper heading hierarchy and landmarks
- **ARIA Labels**: Screen reader support
- **Keyboard Navigation**: Full keyboard accessibility
- **Color Contrast**: WCAG AA compliant color combinations
- **Focus Management**: Clear focus indicators

## Customization

### **Styling**
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --success-color: #28a745;
    --error-color: #dc3545;
}
```

### **Themes**
- Easy to modify color scheme
- Configurable component styles
- Customizable animations

### **Layout**
- Flexible grid system
- Responsive breakpoints
- Customizable spacing

## Development

### **Local Development**
1. Start the Spring Boot application
2. Navigate to `http://localhost:8080`
3. The frontend will be served automatically

### **File Changes**
- CSS changes require page refresh
- JavaScript changes require page refresh
- HTML template changes require application restart

### **Debugging**
- Browser developer tools
- Console logging for JavaScript
- Network tab for API calls

## Future Enhancements

- [ ] **Dark Mode**: Toggle between light and dark themes
- [ ] **Code Highlighting**: Syntax highlighting for different languages
- [ ] **File History**: Remember recently used files
- [ ] **Export Options**: Multiple output formats
- [ ] **Real-time Preview**: Live code generation preview
- [ ] **Template Library**: Pre-built OpenAPI templates
- [ ] **User Preferences**: Save user settings and preferences

## Conclusion

The OAS Generator frontend provides a professional, user-friendly interface that makes it easy to generate Spring Boot applications from OpenAPI specifications. With its modern design, responsive layout, and intuitive user experience, it transforms the complex process of code generation into a simple, enjoyable task.

The interface is designed to be both beautiful and functional, with careful attention to accessibility, performance, and user experience. Whether you're a developer looking to quickly prototype an API or a team lead wanting to demonstrate API-first development practices, the frontend makes the process straightforward and visually appealing.
