// Portfolio page functionality
let portfolioData = {};
let currentTheme = 'light';
let currentFont = 'sans';

// Initialize portfolio page
document.addEventListener('DOMContentLoaded', function() {
    loadPortfolioData();
    populatePortfolio();
    setupControls();
    applyTheme(currentTheme);
    applyFont(currentFont);
    
    // Set current year
    document.getElementById('currentYear').textContent = new Date().getFullYear();
});

// Load portfolio data from localStorage
function loadPortfolioData() {
    portfolioData = getFormData();
    
    if (!portfolioData.fullName || !portfolioData.selectedCategory) {
        showNotification('Portfolio data not found. Redirecting to form...', 'error');
        setTimeout(() => {
            window.location.href = 'form.html';
        }, 2000);
        return;
    }
}

// Populate portfolio with user data
function populatePortfolio() {
    // Basic information
    document.getElementById('fullName').textContent = portfolioData.fullName || '';
    document.getElementById('jobTitle').textContent = portfolioData.jobTitle || '';
    document.getElementById('country').textContent = portfolioData.country || '';
    document.getElementById('aboutMe').textContent = portfolioData.aboutMe || '';
    document.getElementById('footerName').textContent = portfolioData.fullName || '';
    
    // Profile image
    const profileImgElement = document.getElementById('profileImage');
    if (portfolioData.profileImage) {
        profileImgElement.src = portfolioData.profileImage;
        profileImgElement.style.display = 'block';
    } else {
        // Use placeholder if no image is uploaded
        profileImgElement.src = 'https://placehold.co/120x120/F3F4F6/9CA3AF?text=Profile';
        profileImgElement.style.display = 'block'; // Ensure placeholder is visible
    }
    
    // Logo
    const logoContainer = document.getElementById('logoContainer');
    const logoImgElement = document.getElementById('logoImage');
    if (portfolioData.logo) {
        logoImgElement.src = portfolioData.logo;
        logoContainer.style.display = 'block';
    } else {
        logoContainer.style.display = 'none'; // Hide logo container if no logo
    }
    
    // Contact information
    setupContactInfo();
    
    // Skills
    populateSkills();
    
    // Projects
    populateProjects();
    
    // Experience
    populateExperience();
    
    // Education
    populateEducation();
    
    // Achievements
    populateAchievements();
    
    // Apply category-specific styling
    applyCategoryTheme();
}

// Setup contact information
function setupContactInfo() {
    const emailLink = document.getElementById('emailLink');
    const phoneLink = document.getElementById('phoneLink');
    const linkedinLink = document.getElementById('linkedinLink');
    const githubLink = document.getElementById('githubLink');
    
    if (portfolioData.contactEmail) {
        emailLink.href = `mailto:${portfolioData.contactEmail}`;
        emailLink.style.display = 'flex';
    } else {
        emailLink.style.display = 'none';
    }
    
    if (portfolioData.phoneNumber) {
        phoneLink.href = `tel:${portfolioData.phoneNumber}`;
        phoneLink.style.display = 'flex';
    } else {
        phoneLink.style.display = 'none';
    }
    
    if (portfolioData.linkedin) {
        linkedinLink.href = portfolioData.linkedin;
        linkedinLink.style.display = 'flex';
    } else {
        linkedinLink.style.display = 'none';
    }
    
    if (portfolioData.github) {
        githubLink.href = portfolioData.github;
        githubLink.style.display = 'flex';
    } else {
        githubLink.style.display = 'none';
    }
    
    // Populate contact grid
    const contactGrid = document.getElementById('contactInfo');
    const contactItems = [];
    
    if (portfolioData.contactEmail) {
        contactItems.push(`
            <div class="contact-item-grid">
                <i class="fas fa-envelope"></i>
                <div>
                    <strong>Email</strong>
                    <p><a href="mailto:${portfolioData.contactEmail}">${portfolioData.contactEmail}</a></p>
                </div>
            </div>
        `);
    }
    
    if (portfolioData.phoneNumber) {
        contactItems.push(`
            <div class="contact-item-grid">
                <i class="fas fa-phone"></i>
                <div>
                    <strong>Phone</strong>
                    <p><a href="tel:${portfolioData.phoneNumber}">${portfolioData.phoneNumber}</a></p>
                </div>
            </div>
        `);
    }
    
    if (portfolioData.linkedin) {
        contactItems.push(`
            <div class="contact-item-grid">
                <i class="fab fa-linkedin"></i>
                <div>
                    <strong>LinkedIn</strong>
                    <p><a href="${portfolioData.linkedin}" target="_blank">View Profile</a></p>
                </div>
            </div>
        `);
    }
    
    if (portfolioData.github) {
        contactItems.push(`
            <div class="contact-item-grid">
                <i class="fab fa-github"></i>
                <div>
                    <strong>GitHub</strong>
                    <p><a href="${portfolioData.github}" target="_blank">View Profile</a></p>
                </div>
            </div>
        `);
    }
    
    contactGrid.innerHTML = contactItems.join('');
}

// Populate skills
function populateSkills() {
    const skillsList = document.getElementById('skillsList');
    
    if (portfolioData.skills && portfolioData.skills.length > 0) {
        skillsList.innerHTML = portfolioData.skills.map(skill => `
            <div class="skill-item">
                <span class="skill-name">${skill}</span>
            </div>
        `).join('');
    } else {
        skillsList.innerHTML = '<p>No skills added yet.</p>';
    }
}

// Populate projects
function populateProjects() {
    const projectsList = document.getElementById('projectsList');
    const projectsSection = document.getElementById('projectsSection');
    
    if (portfolioData.projects && portfolioData.projects.length > 0) {
        projectsList.innerHTML = portfolioData.projects.map(project => `
            <div class="project-card">
                <div class="project-header">
                    <h4 class="project-title">${project.name || 'Untitled Project'}</h4>
                    <div class="project-links">
                        ${project.liveDemo ? `<a href="${project.liveDemo}" target="_blank" class="project-link"><i class="fas fa-external-link-alt"></i> Live Demo</a>` : ''}
                        ${project.codeLink ? `<a href="${project.codeLink}" target="_blank" class="project-link"><i class="fab fa-github"></i> Code</a>` : ''}
                    </div>
                </div>
                <p class="project-description">${project.description || 'No description available.'}</p>
                ${project.technologies ? `
                    <div class="project-technologies">
                        ${project.technologies.split(',').map(tech => `<span class="tech-tag">${tech.trim()}</span>`).join('')}
                    </div>
                ` : ''}
            </div>
        `).join('');
    } else {
        projectsSection.style.display = 'none';
    }
}

// Populate experience
function populateExperience() {
    const experienceList = document.getElementById('experienceList');
    const experienceSection = document.getElementById('experienceSection');
    
    if (portfolioData.experiences && portfolioData.experiences.length > 0) {
        experienceList.innerHTML = portfolioData.experiences.map(exp => `
            <div class="experience-item">
                <div class="experience-timeline-dot"></div>
                <div class="experience-content">
                    <h4 class="experience-title">${exp.position || 'Position'} at ${exp.company || 'Company'}</h4>
                    <p class="experience-period">${exp.timePeriod || 'Time period not specified'}</p>
                    ${exp.description ? `<p class="experience-description">${exp.description}</p>` : ''}
                </div>
            </div>
        `).join('');
    } else {
        experienceSection.style.display = 'none';
    }
}

// Populate education
function populateEducation() {
    const educationContent = document.getElementById('educationContent');
    const educationSection = document.getElementById('educationSection');
    
    const hasEducation = portfolioData.university || portfolioData.major || portfolioData.studyYears || portfolioData.onlineCourses;
    
    if (hasEducation) {
        let educationHTML = '';
        
        if (portfolioData.university || portfolioData.major) {
            educationHTML += `
                <div class="education-item">
                    <h4 class="education-title">${portfolioData.major || 'Degree'}</h4>
                    <p class="education-institution">${portfolioData.university || 'University'}</p>
                    ${portfolioData.studyYears ? `<p class="education-period">${portfolioData.studyYears}</p>` : ''}
                </div>
            `;
        }
        
        if (portfolioData.onlineCourses) {
            educationHTML += `
                <div class="education-item">
                    <h4 class="education-title">Online Courses</h4>
                    <p class="education-description">${portfolioData.onlineCourses}</p>
                </div>
            `;
        }
        
        educationContent.innerHTML = educationHTML;
    } else {
        educationSection.style.display = 'none';
    }
}

// Populate achievements
function populateAchievements() {
    const achievementsContent = document.getElementById('achievementsContent');
    const achievementsSection = document.getElementById('achievementsSection');
    
    const hasAchievements = portfolioData.certificates || portfolioData.contests;
    
    if (hasAchievements) {
        let achievementsHTML = '';
        
        if (portfolioData.certificates) {
            achievementsHTML += `
                <div class="achievement-item">
                    <h4 class="achievement-title"><i class="fas fa-certificate"></i> Certificates</h4>
                    <p class="achievement-description">${portfolioData.certificates}</p>
                </div>
            `;
        }
        
        if (portfolioData.contests) {
            achievementsHTML += `
                <div class="achievement-item">
                    <h4 class="achievement-title"><i class="fas fa-trophy"></i> Contests & Prizes</h4>
                    <p class="achievement-description">${portfolioData.contests}</p>
                </div>
            `;
        }
        
        achievementsContent.innerHTML = achievementsHTML;
    } else {
        achievementsSection.style.display = 'none';
    }
}

// Apply category-specific theme
function applyCategoryTheme() {
    const container = document.getElementById('portfolioContainer');
    const template = document.getElementById('portfolioTemplate');
    
    // Remove existing category classes
    container.className = container.className.replace(/category-\w+/g, '');
    
    // Add category-specific class
    if (portfolioData.selectedCategory) {
        container.classList.add(`category-${portfolioData.selectedCategory}`);
    }
}

// Setup controls
function setupControls() {
    const themeSelector = document.getElementById('themeSelector');
    const fontSelector = document.getElementById('fontSelector');
    
    themeSelector.addEventListener('change', function() {
        applyTheme(this.value);
    });
    
    fontSelector.addEventListener('change', function() {
        applyFont(this.value);
    });
}

// Apply theme
function applyTheme(theme) {
    const container = document.getElementById('portfolioContainer');
    
    // Remove existing theme classes
    container.classList.remove('theme-light', 'theme-dark', 'theme-colorful');
    
    // Add new theme class
    container.classList.add(`theme-${theme}`);
    currentTheme = theme;
    
    // Update selector
    document.getElementById('themeSelector').value = theme;
}

// Apply font
function applyFont(font) {
    const container = document.getElementById('portfolioContainer');
    
    // Remove existing font classes
    container.classList.remove('font-sans', 'font-serif', 'font-mono');
    
    // Add new font class
    container.classList.add(`font-${font}`);
    currentFont = font;
    
    // Update selector
    document.getElementById('fontSelector').value = font;
}

// Edit portfolio
function editPortfolio() {
    // Instead of a confirm dialog, use a custom message box for user feedback
    showNotification('You will be redirected to the form page to edit your portfolio.', 'info');
    setTimeout(() => {
        window.location.href = 'form.html';
    }, 1500); // Redirect after a short delay
}

// Download portfolio (removed as per user request)
/*
function downloadPortfolio() {
    showNotification('Preparing download...', 'info');
    
    // Hide controls temporarily
    const controls = document.querySelector('.portfolio-controls');
    controls.style.display = 'none';
    
    // Use browser's print functionality
    setTimeout(() => {
        window.print();
        controls.style.display = 'flex';
    }, 500);
}
*/

// Add portfolio-specific styles
document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
        /* Portfolio Template Styles */
        .portfolio-header {
            background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
            color: white;
            padding: 3rem 2rem;
            margin-bottom: 2rem;
        }
        
        .header-content {
            display: flex;
            justify-content: space-between;
            align-items: center;
            max-width: 1000px;
            margin: 0 auto;
        }
        
        .profile-section {
            display: flex;
            align-items: center;
            gap: 2rem;
        }
        
        .profile-image-container {
            position: relative;
        }
        
        .profile-image {
            width: 120px;
            height: 120px;
            border-radius: 50%;
            border: 4px solid rgba(255, 255, 255, 0.3);
            object-fit: cover;
        }
        
        .logo-container {
            position: absolute;
            bottom: -10px;
            right: -10px;
            background: white;
            border-radius: 50%;
            padding: 0.5rem;
            box-shadow: var(--shadow-md);
        }
        
        .logo-image {
            width: 40px;
            height: 40px;
            object-fit: contain;
        }
        
        .profile-name {
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
        }
        
        .profile-title {
            font-size: 1.5rem;
            font-weight: 400;
            opacity: 0.9;
            margin-bottom: 1rem;
        }
        
        .profile-location {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            opacity: 0.8;
        }
        
        .contact-quick {
            display: flex;
            gap: 1rem;
        }
        
        .contact-item {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 50px;
            height: 50px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            color: white;
            text-decoration: none;
            transition: all 0.3s ease;
            backdrop-filter: blur(10px);
        }
        
        .contact-item:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: translateY(-2px);
        }
        
        .portfolio-section {
            margin-bottom: 3rem;
            padding: 0 2rem;
            max-width: 1000px;
            margin-left: auto;
            margin-right: auto;
        }
        
        .section-title {
            font-size: 1.5rem;
            font-weight: 600;
            color: var(--text-primary);
            margin-bottom: 1.5rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            border-bottom: 2px solid var(--border-color);
            padding-bottom: 0.5rem;
        }
        
        .section-title i {
            color: var(--primary-color);
        }
        
        .skills-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 0.75rem;
        }
        
        .skill-item {
            background: var(--primary-color);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 25px;
            font-size: 0.9rem;
            font-weight: 500;
        }
        
        .projects-grid {
            display: grid;
            gap: 2rem;
        }
        
        .project-card {
            background: white;
            border: 1px solid var(--border-color);
            border-radius: 12px;
            padding: 2rem;
            box-shadow: var(--shadow-sm);
            transition: all 0.3s ease;
        }
        
        .project-card:hover {
            box-shadow: var(--shadow-md);
            transform: translateY(-2px);
        }
        
        .project-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 1rem;
        }
        
        .project-title {
            font-size: 1.25rem;
            font-weight: 600;
            color: var(--text-primary);
            margin-bottom: 0.5rem;
        }
        
        .project-links {
            display: flex;
            gap: 0.5rem;
        }
        
        .project-link {
            background: var(--primary-color);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 6px;
            text-decoration: none;
            font-size: 0.875rem;
            transition: all 0.3s ease;
        }
        
        .project-link:hover {
            background: var(--primary-dark);
        }
        
        .project-description {
            color: var(--text-secondary);
            line-height: 1.6;
            margin-bottom: 1rem;
        }
        
        .project-technologies {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        
        .tech-tag {
            background: var(--secondary-color);
            color: var(--text-primary);
            padding: 0.25rem 0.75rem;
            border-radius: 15px;
            font-size: 0.8rem;
            border: 1px solid var(--border-color);
        }
        
        .experience-timeline {
            position: relative;
            padding-left: 2rem;
        }
        
        .experience-timeline::before {
            content: '';
            position: absolute;
            left: 0.75rem;
            top: 0;
            bottom: 0;
            width: 2px;
            background: var(--border-color);
        }
        
        .experience-item {
            position: relative;
            margin-bottom: 2rem;
        }
        
        .experience-timeline-dot {
            position: absolute;
            left: -2.25rem;
            top: 0.5rem;
            width: 12px;
            height: 12px;
            background: var(--primary-color);
            border-radius: 50%;
            border: 3px solid white;
            box-shadow: 0 0 0 2px var(--border-color);
        }
        
        .experience-title {
            font-size: 1.1rem;
            font-weight: 600;
            color: var(--text-primary);
            margin-bottom: 0.25rem;
        }
        
        .experience-period {
            color: var(--text-secondary);
            font-size: 0.9rem;
            margin-bottom: 0.5rem;
        }
        
        .experience-description {
            color: var(--text-secondary);
            line-height: 1.6;
        }
        
        .education-content,
        .achievements-content {
            display: grid;
            gap: 1.5rem;
        }
        
        .education-item,
        .achievement-item {
            background: var(--secondary-color);
            padding: 1.5rem;
            border-radius: 8px;
            border: 1px solid var(--border-color);
        }
        
        .education-title,
        .achievement-title {
            font-size: 1.1rem;
            font-weight: 600;
            color: var(--text-primary);
            margin-bottom: 0.5rem;
        }
        
        .education-institution {
            color: var(--text-secondary);
            font-weight: 500;
            margin-bottom: 0.25rem;
        }
        
        .education-period {
            color: var(--text-light);
            font-size: 0.9rem;
        }
        
        .education-description,
        .achievement-description {
            color: var(--text-secondary);
            line-height: 1.6;
        }
        
        .contact-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1rem;
        }
        
        .contact-item-grid {
            display: flex;
            align-items: center;
            gap: 1rem;
            background: var(--secondary-color);
            padding: 1rem;
            border-radius: 8px;
            border: 1px solid var(--border-color);
        }
        
        .contact-item-grid i {
            font-size: 1.5rem;
            color: var(--primary-color);
            width: 30px;
            text-align: center;
        }
        
        .contact-item-grid strong {
            display: block;
            color: var(--text-primary);
            margin-bottom: 0.25rem;
        }
        
        .contact-item-grid p {
            margin: 0;
            color: var(--text-secondary);
        }
        
        .contact-item-grid a {
            color: var(--primary-color);
            text-decoration: none;
        }
        
        .contact-item-grid a:hover {
            text-decoration: underline;
        }
        
        .portfolio-footer {
            background: var(--secondary-color);
            padding: 2rem;
            text-align: center;
            border-top: 1px solid var(--border-color);
            margin-top: 3rem;
        }
        
        .generated-by {
            color: var(--text-light);
            font-size: 0.875rem;
            margin-top: 0.5rem;
        }
        
        .portfolio-controls {
            position: fixed;
            top: 2rem;
            right: 2rem;
            display: flex;
            gap: 1rem;
            z-index: 100;
            flex-wrap: wrap;
        }
        
        .control-group {
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
        }
        
        .control-group label {
            font-size: 0.75rem;
            color: var(--text-secondary);
            font-weight: 500;
        }
        
        /* Theme variations */
        .theme-dark .portfolio-template {
            background: #1e293b;
            color: white;
        }
        
        .theme-dark .portfolio-section {
            color: white;
        }
        
        .theme-dark .section-title {
            color: white;
            border-color: #475569;
        }
        
        .theme-dark .project-card,
        .theme-dark .education-item,
        .theme-dark .achievement-item,
        .theme-dark .contact-item-grid {
            background: #334155;
            border-color: #475569;
            color: white;
        }
        
        .theme-dark .portfolio-footer {
            background: #334155;
            border-color: #475569;
        }
        
        .theme-colorful {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        
        .theme-colorful .portfolio-template {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
        }
        
        /* Print styles */
        @media print {
            .portfolio-controls {
                display: none !important;
            }
            
            .portfolio-container {
                background: white !important;
            }
            
            .portfolio-template {
                box-shadow: none !important;
                margin: 0 !important;
            }
        }
        
        /* Responsive design */
        @media (max-width: 768px) {
            .header-content {
                flex-direction: column;
                gap: 2rem;
                text-align: center;
            }
            
            .profile-section {
                flex-direction: column;
                text-align: center;
            }
            
            .project-header {
                flex-direction: column;
                gap: 1rem;
            }
            
            .portfolio-controls {
                position: static;
                justify-content: center;
                margin-bottom: 2rem;
                padding: 0 1rem;
            }
            
            .contact-grid {
                grid-template-columns: 1fr;
            }
        }
    `;
    document.head.appendChild(style);
});

// Add smooth scrolling for internal links
document.addEventListener('DOMContentLoaded', function() {
    // Add navigation if needed
    const sections = document.querySelectorAll('.portfolio-section');
    if (sections.length > 4) {
        addQuickNavigation();
    }
});

function addQuickNavigation() {
    const nav = document.createElement('nav');
    nav.className = 'portfolio-nav';
    nav.style.cssText = `
        position: fixed;
        left: 2rem;
        top: 50%;
        transform: translateY(-50%);
        z-index: 100;
        background: white;
        border-radius: 25px;
        padding: 1rem 0.5rem;
        box-shadow: var(--shadow-lg);
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    `;
    
    const sections = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Achievements', 'Contact'];
    
    nav.innerHTML = sections.map(section => `
        <a href="#${section.toLowerCase()}Section" class="nav-dot" title="${section}">
            <span></span>
        </a>
    `).join('');
    
    document.body.appendChild(nav);
    
    // Add styles for navigation dots
    const navStyle = document.createElement('style');
    navStyle.textContent = `
        .nav-dot {
            display: block;
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: var(--border-color);
            transition: all 0.3s ease;
            position: relative;
        }
        
        .nav-dot:hover,
        .nav-dot.active {
            background: var(--primary-color);
            transform: scale(1.2);
        }
        
        @media (max-width: 768px) {
            .portfolio-nav {
                display: none;
            }
        }
    `;
    document.head.appendChild(navStyle);
}
