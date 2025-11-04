// Form handling for portfolio form
let skills = [];
let projects = [];
let experiences = [];
let projectCounter = 0;
let experienceCounter = 0;

// Variables to store Base64 strings for profile image and logo
let profileImageBase64 = null;
let logoBase64 = null;

// Initialize form
document.addEventListener('DOMContentLoaded', function() {
    loadExistingData();
    setupFileUploadPreviews();
    
    // Add initial project and experience if none exist
    if (projects.length === 0) {
        addProject();
    }
    if (experiences.length === 0) {
        addExperience();
    }

    // Store default label text for profile image and logo
    const profileImageLabel = document.querySelector('label[for="profileImage"] span');
    if (profileImageLabel) profileImageLabel.setAttribute('data-default-text', profileImageLabel.textContent);

    const logoLabel = document.querySelector('label[for="logo"] span');
    if (logoLabel) logoLabel.setAttribute('data-default-text', logoLabel.textContent);

    // Add change listeners for profile image and logo to convert to Base64 and update label
    const profileImageInput = document.getElementById('profileImage');
    if (profileImageInput) {
        profileImageInput.addEventListener('change', function(event) {
            handleImageUpload(event.target.files[0], 'profileImage');
        });
    }

    const logoInput = document.getElementById('logo');
    if (logoInput) {
        logoInput.addEventListener('change', function(event) {
            handleImageUpload(event.target.files[0], 'logo');
        });
    }
});

// Function to handle image file upload and convert to Base64, and update label
function handleImageUpload(file, type) {
    let labelSpan;
    let fileUploadLabelElement;
    if (type === 'profileImage') {
        labelSpan = document.querySelector('label[for="profileImage"] span');
        fileUploadLabelElement = document.querySelector('label[for="profileImage"]');
    } else if (type === 'logo') {
        labelSpan = document.querySelector('label[for="logo"] span');
        fileUploadLabelElement = document.querySelector('label[for="logo"]');
    }

    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            if (type === 'profileImage') {
                profileImageBase64 = e.target.result;
            } else if (type === 'logo') {
                logoBase64 = e.target.result;
            }
            if (labelSpan) {
                labelSpan.textContent = file.name;
            }
            if (fileUploadLabelElement) {
                fileUploadLabelElement.style.borderColor = 'var(--success-color)';
                fileUploadLabelElement.style.color = 'var(--success-color)';
            }
            showNotification(`${type === 'profileImage' ? 'Profile image' : 'Logo'} selected!`, 'info');
            autoSave(); // Trigger auto-save to persist the base64 string
        };
        reader.readAsDataURL(file);
    } else {
        if (type === 'profileImage') {
            profileImageBase64 = null;
        } else if (type === 'logo') {
            logoBase64 = null;
        }
        // Reset label if no file selected
        if (labelSpan && fileUploadLabelElement) {
            labelSpan.textContent = fileUploadLabelElement.getAttribute('data-default-text');
            fileUploadLabelElement.style.borderColor = ''; // Reset to default border color
            fileUploadLabelElement.style.color = ''; // Reset to default text color
        }
    }
}

// Load existing data from localStorage
function loadExistingData() {
    const userData = getFormData();
    
    // Populate form fields
    if (userData.fullName) document.getElementById('fullName').value = userData.fullName;
    if (userData.jobTitle) document.getElementById('jobTitle').value = userData.jobTitle;
    if (userData.country) document.getElementById('country').value = userData.country;
    if (userData.aboutMe) document.getElementById('aboutMe').value = userData.aboutMe;
    if (userData.university) document.getElementById('university').value = userData.university;
    if (userData.major) document.getElementById('major').value = userData.major;
    if (userData.studyYears) document.getElementById('studyYears').value = userData.studyYears;
    if (userData.onlineCourses) document.getElementById('onlineCourses').value = userData.onlineCourses;
    if (userData.certificates) document.getElementById('certificates').value = userData.certificates;
    if (userData.contests) document.getElementById('contests').value = userData.contests;
    if (userData.contactEmail) document.getElementById('contactEmail').value = userData.contactEmail;
    if (userData.phoneNumber) document.getElementById('phoneNumber').value = userData.phoneNumber;
    if (userData.linkedin) document.getElementById('linkedin').value = userData.linkedin;
    if (userData.github) document.getElementById('github').value = userData.github;
    
    // Load skills
    if (userData.skills) {
        skills = userData.skills;
        renderSkills();
    }
    
    // Load projects
    if (userData.projects) {
        projects = userData.projects;
        renderProjects();
    }
    
    // Load experiences
    if (userData.experiences) {
        experiences = userData.experiences;
        renderExperiences();
    }

    // Load Base64 image data and update labels for already loaded images
    if (userData.profileImage) {
        profileImageBase64 = userData.profileImage;
        const profileImageLabel = document.querySelector('label[for="profileImage"] span');
        const profileFileUploadLabel = document.querySelector('label[for="profileImage"]');
        if (profileImageLabel) profileImageLabel.textContent = 'Profile image loaded'; // Or a more descriptive text
        if (profileFileUploadLabel) {
            profileFileUploadLabel.style.borderColor = 'var(--success-color)';
            profileFileUploadLabel.style.color = 'var(--success-color)';
        }
    }
    if (userData.logo) {
        logoBase64 = userData.logo;
        const logoLabel = document.querySelector('label[for="logo"] span');
        const logoFileUploadLabel = document.querySelector('label[for="logo"]');
        if (logoLabel) logoLabel.textContent = 'Logo loaded'; // Or a more descriptive text
        if (logoFileUploadLabel) {
            logoFileUploadLabel.style.borderColor = 'var(--success-color)';
            logoFileUploadLabel.style.color = 'var(--success-color)';
        }
    }
}

// Skills management
function addSkill() {
    const skillInput = document.getElementById('skillInput');
    const skill = skillInput.value.trim();
    
    if (skill && !skills.includes(skill)) {
        skills.push(skill);
        skillInput.value = '';
        renderSkills();
        autoSave(); // Trigger auto-save after adding a skill
    }
}

function removeSkill(index) {
    skills.splice(index, 1);
    renderSkills();
    autoSave(); // Trigger auto-save after removing a skill
}

function renderSkills() {
    const container = document.getElementById('skillsContainer');
    container.innerHTML = skills.map((skill, index) => `
        <div class="skill-tag">
            <span>${skill}</span>
            <span class="remove-skill" onclick="removeSkill(${index})">×</span>
        </div>
    `).join('');
}

// Allow adding skills with Enter key
document.getElementById('skillInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        addSkill();
    }
});

// Projects management
function addProject() {
    projectCounter++;
    const project = {
        id: projectCounter,
        name: '',
        description: '',
        technologies: '',
        liveDemo: '',
        codeLink: '',
        screenshots: [] // This will store Base64 strings, not File objects
    };
    
    projects.push(project);
    renderProjects();
    autoSave(); // Trigger auto-save after adding a project
}

function removeProject(index) {
    projects.splice(index, 1);
    renderProjects();
    autoSave(); // Trigger auto-save after removing a project
}

function renderProjects() {
    const container = document.getElementById('projectsContainer');
    container.innerHTML = projects.map((project, index) => `
        <div class="dynamic-section">
            <div class="section-header">
                <div class="section-number">${index + 1}</div>
                <button type="button" class="remove-section" onclick="removeProject(${index})">Remove</button>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Project Name *</label>
                    <input type="text" name="projectName_${index}" value="${project.name}" 
                           placeholder="e.g., E-commerce Website" required
                           onchange="updateProject(${index}, 'name', this.value)">
                </div>
                <div class="form-group">
                    <label>Technologies Used</label>
                    <input type="text" name="projectTech_${index}" value="${project.technologies}" 
                           placeholder="e.g., React, Node.js, MongoDB"
                           onchange="updateProject(${index}, 'technologies', this.value)">
                </div>
            </div>
            <div class="form-row single">
                <div class="form-group">
                    <label>Project Description *</label>
                    <textarea name="projectDesc_${index}" required
                              placeholder="Describe what the project does, your role, and key achievements..."
                              onchange="updateProject(${index}, 'description', this.value)">${project.description}</textarea>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Live Demo URL</label>
                    <input type="url" name="projectDemo_${index}" value="${project.liveDemo}" 
                           placeholder="https://yourproject.com"
                           onchange="updateProject(${index}, 'liveDemo', this.value)">
                </div>
                <div class="form-group">
                    <label>Code Repository (GitHub)</label>
                    <input type="url" name="projectCode_${index}" value="${project.codeLink}" 
                           placeholder="https://github.com/username/project"
                           onchange="updateProject(${index}, 'codeLink', this.value)">
                </div>
            </div>
            <div class="form-row single">
                <div class="form-group">
                    <label>Project Screenshots</label>
                    <div class="file-upload">
                        <input type="file" name="projectScreenshots_${index}" multiple accept="image/*"
                               onchange="handleProjectScreenshots(${index}, this.files)">
                        <label class="file-upload-label" data-default-text="Upload Screenshots (Multiple files allowed)">
                            <i class="fas fa-images"></i>
                            <span>Upload Screenshots (Multiple files allowed)</span>
                        </label>
                    </div>
                    <div class="screenshot-previews" id="screenshotPreviews_${index}">
                        ${project.screenshots && project.screenshots.length > 0 ? 
                            project.screenshots.map(imgSrc => `<img src="${imgSrc}" class="preview-thumbnail" />`).join('')
                            : ''}
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Re-attach event listeners for dynamically added file inputs (for project screenshots)
    projects.forEach((project, index) => {
        const input = document.querySelector(`input[name="projectScreenshots_${index}"]`);
        if (input) {
            input.addEventListener('change', function(event) {
                handleProjectScreenshots(index, event.target.files);
            });
            // Update label for already loaded screenshots (if any) when rendering projects
            const labelSpan = input.nextElementSibling.querySelector('span');
            const fileUploadLabelElement = input.nextElementSibling;
            if (project.screenshots && project.screenshots.length > 0) {
                labelSpan.textContent = `${project.screenshots.length} file(s) loaded`;
                fileUploadLabelElement.style.borderColor = 'var(--success-color)';
                fileUploadLabelElement.style.color = 'var(--success-color)';
            } else {
                labelSpan.textContent = fileUploadLabelElement.getAttribute('data-default-text');
                fileUploadLabelElement.style.borderColor = '';
                fileUploadLabelElement.style.color = '';
            }
        }
    });
}

function updateProject(index, field, value) {
    if (projects[index]) {
        projects[index][field] = value;
        autoSave(); // Trigger auto-save after updating project field
    }
}

function handleProjectScreenshots(index, files) {
    if (projects[index]) {
        projects[index].screenshots = []; // Clear previous screenshots
        const readerPromises = [];
        const previewContainer = document.getElementById(`screenshotPreviews_${index}`);
        if (previewContainer) previewContainer.innerHTML = ''; // Clear existing previews

        const inputElement = document.querySelector(`input[name="projectScreenshots_${index}"]`);
        const fileUploadLabelElement = inputElement ? inputElement.nextElementSibling : null;
        const labelSpan = fileUploadLabelElement ? fileUploadLabelElement.querySelector('span') : null;


        if (files.length > 0) {
            Array.from(files).forEach(file => {
                const reader = new FileReader();
                const promise = new Promise(resolve => {
                    reader.onload = function(e) {
                        projects[index].screenshots.push(e.target.result);
                        if (previewContainer) {
                            const img = document.createElement('img');
                            img.src = e.target.result;
                            img.className = 'preview-thumbnail';
                            previewContainer.appendChild(img);
                        }
                        resolve();
                    };
                });
                reader.readAsDataURL(file);
                readerPromises.push(promise);
            });

            Promise.all(readerPromises).then(() => {
                if (labelSpan) {
                    labelSpan.textContent = `${files.length} file(s) selected`;
                }
                if (fileUploadLabelElement) {
                    fileUploadLabelElement.style.borderColor = 'var(--success-color)';
                    fileUploadLabelElement.style.color = 'var(--success-color)';
                }
                autoSave();
                showNotification(`Project screenshots uploaded!`, 'info');
            });
        } else {
            // No files selected, clear state and reset label
            if (labelSpan && fileUploadLabelElement) {
                labelSpan.textContent = fileUploadLabelElement.getAttribute('data-default-text');
                fileUploadLabelElement.style.borderColor = '';
                fileUploadLabelElement.style.color = '';
            }
            autoSave();
        }
    }
}

// Experience management
function addExperience() {
    experienceCounter++;
    const experience = {
        id: experienceCounter,
        company: '',
        position: '',
        timePeriod: '',
        description: ''
    };
    
    experiences.push(experience);
    renderExperiences();
    autoSave(); // Trigger auto-save after adding experience
}

function removeExperience(index) {
    experiences.splice(index, 1);
    renderExperiences();
    autoSave(); // Trigger auto-save after removing experience
}

function renderExperiences() {
    const container = document.getElementById('experienceContainer');
    container.innerHTML = experiences.map((experience, index) => `
        <div class="dynamic-section">
            <div class="section-header">
                <div class="section-number">${index + 1}</div>
                <button type="button" class="remove-section" onclick="removeExperience(${index})">Remove</button>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Company Name *</label>
                    <input type="text" name="companyName_${index}" value="${experience.company}" 
                           placeholder="e.g., Google Inc." required
                           onchange="updateExperience(${index}, 'company', this.value)">
                </div>
                <div class="form-group">
                    <label>Position/Role</label>
                    <input type="text" name="position_${index}" value="${experience.position}" 
                           placeholder="e.g., Senior Developer"
                           onchange="updateExperience(${index}, 'position', this.value)">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Time Period *</label>
                    <input type="text" name="timePeriod_${index}" value="${experience.timePeriod}" 
                           placeholder="e.g., Jan 2020 - Present" required
                           onchange="updateExperience(${index}, 'timePeriod', this.value)">
                </div>
                <div class="form-group">
                    <label>Job Description</label>
                    <textarea name="jobDesc_${index}" 
                              placeholder="Describe your responsibilities and achievements..."
                              onchange="updateExperience(${index}, 'description', this.value)">${experience.description}</textarea>
                </div>
            </div>
        </div>
    `).join('');
}

function updateExperience(index, field, value) {
    if (experiences[index]) {
        experiences[index][field] = value;
        autoSave(); // Trigger auto-save after updating experience field
    }
}

// File upload previews (for general files like CV, not images converted to Base64)
function setupFileUploadPreviews() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    
    fileInputs.forEach(input => {
        // Exclude profileImage, logo, and projectScreenshots_ as they are handled by handleImageUpload/handleProjectScreenshots
        if (input.id !== 'profileImage' && input.id !== 'logo' && !input.name.startsWith('projectScreenshots_')) {
            input.addEventListener('change', function() {
                const label = this.nextElementSibling;
                const files = this.files;
                
                if (files.length > 0) {
                    if (files.length === 1) {
                        label.querySelector('span').textContent = files[0].name;
                    } else {
                        label.querySelector('span').textContent = `${files.length} files selected`;
                    }
                    label.style.borderColor = 'var(--success-color)';
                    label.style.color = 'var(--success-color)';
                } else {
                    // Reset label if no file selected
                    label.querySelector('span').textContent = label.getAttribute('data-default-text');
                    label.style.borderColor = ''; // Reset to default border color
                    label.style.color = ''; // Reset to default text color
                }
            });
            // Store default label text
            const label = input.nextElementSibling;
            if (label) label.setAttribute('data-default-text', label.querySelector('span').textContent);
        }
    });
}

// Form submission
document.getElementById('portfolioForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Collect all form data
    const formData = new FormData(this);
    const portfolioData = {};
    
    // Basic form fields
    for (let [key, value] of formData.entries()) {
        // Exclude file objects from direct formData entry if they are handled separately (like images)
        if (!key.includes('_') && key !== 'profileImage' && key !== 'logo' && !key.startsWith('projectScreenshots_')) {
            portfolioData[key] = value;
        }
    }
    
    // Add skills, projects, and experiences
    portfolioData.skills = skills;
    portfolioData.projects = projects;
    portfolioData.experiences = experiences;

    // Add Base64 image data
    portfolioData.profileImage = profileImageBase64;
    portfolioData.logo = logoBase64;
    
    // Validate required fields
    const requiredFields = ['fullName', 'jobTitle', 'country', 'aboutMe', 'contactEmail'];
    const missingFields = requiredFields.filter(field => !portfolioData[field]);
    
    if (missingFields.length > 0) {
        showNotification(`Please fill in all required fields: ${missingFields.join(', ')}`, 'error');
        return;
    }

    // Validate if a profile image is selected (since it's marked as required in form.html)
    if (!profileImageBase64) {
        showNotification('Please upload a profile image', 'error');
        return;
    }
    
    // Validate email
    if (portfolioData.contactEmail && !validateEmail(portfolioData.contactEmail)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Validate URLs
    const urlFields = ['linkedin', 'github'];
    for (let field of urlFields) {
        if (portfolioData[field] && !validateURL(portfolioData[field])) {
            showNotification(`Please enter a valid URL for ${field}`, 'error');
            return;
        }
    }
    
    // Validate projects
    for (let i = 0; i < projects.length; i++) {
        if (!projects[i].name || !projects[i].description) {
            showNotification(`Please fill in project name and description for project ${i + 1}`, 'error');
            return;
        }
    }
    
    // Validate experiences
    for (let i = 0; i < experiences.length; i++) {
        if (!experiences[i].company || !experiences[i].timePeriod) {
            showNotification(`Please fill in company name and time period for experience ${i + 1}`, 'error');
            return;
        }
    }
    
    // Validate skills
    if (skills.length === 0) {
        showNotification('Please add at least one skill', 'error');
        return;
    }
    
    // Save data
    const savedData = saveFormData(portfolioData);
    
    showNotification('Portfolio information saved successfully!', 'success');
    
    // Redirect to categories page
    setTimeout(() => {
        window.location.href = 'categories.html';
    }, 1500);
});

// Auto-save functionality
let autoSaveTimeout;
function autoSave() {
    clearTimeout(autoSaveTimeout);
    autoSaveTimeout = setTimeout(() => {
        const formData = new FormData(document.getElementById('portfolioForm'));
        const portfolioData = {};
        
        for (let [key, value] of formData.entries()) {
            // Exclude file objects from direct formData entry if they are handled separately (like images)
            if (!key.includes('_') && key !== 'profileImage' && key !== 'logo' && !key.startsWith('projectScreenshots_')) {
                portfolioData[key] = value;
            }
        }
        
        portfolioData.skills = skills;
        portfolioData.projects = projects;
        portfolioData.experiences = experiences;

        // Ensure Base64 image data is included in auto-save
        portfolioData.profileImage = profileImageBase64;
        portfolioData.logo = logoBase64;
        
        saveFormData(portfolioData);
        // showNotification('Auto-saved!', 'info'); // Optional: Add a subtle auto-save notification
    }, 2000);
}

// Add auto-save listeners
document.getElementById('portfolioForm').addEventListener('input', autoSave);
// The 'change' event for file inputs is handled by handleImageUpload, which calls autoSave

// Utility function to show notifications (if not already defined)
if (typeof showNotification === 'undefined') {
    function showNotification(message, type = 'info') {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 2rem;
            right: 2rem;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
            color: white;
            padding: 1rem 1.5rem;\n            border-radius: 8px;\n            box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1);\n            z-index: 10000;\n            animation: slideInRight 0.3s ease;\n        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
}
