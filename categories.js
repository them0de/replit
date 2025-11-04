// Job categories data
const jobCategories = [
    {
        id: 'websites-software',
        title: 'Websites & Software',
        icon: 'fas fa-code',
        description: 'Web development, software engineering, full-stack development'
    },
    {
        id: 'mobile-computing',
        title: 'Mobile Phone & Computing',
        icon: 'fas fa-mobile-alt',
        description: 'Mobile app development, iOS, Android, cross-platform solutions'
    },
    {
        id: 'artificial-intelligence',
        title: 'Artificial Intelligence',
        icon: 'fas fa-robot',
        description: 'Machine learning, AI development, data science, neural networks'
    },
    {
        id: 'cybersecurity',
        title: 'Cybersecurity',
        icon: 'fas fa-shield-alt',
        description: 'Information security, ethical hacking, security consulting'
    },
    {
        id: 'bioinformatics',
        title: 'Bioinformatics',
        icon: 'fas fa-dna',
        description: 'Computational biology, genomics, biodata analysis'
    },
    {
        id: 'writing-content',
        title: 'Writing & Content',
        icon: 'fas fa-pen-fancy',
        description: 'Content writing, copywriting, technical writing, blogging'
    },
    {
        id: 'design-media',
        title: 'Design, Media & Multimedia',
        icon: 'fas fa-palette',
        description: 'Graphic design, UI/UX design, video editing, animation'
    },
    {
        id: 'data-analysis',
        title: 'Data Analysis',
        icon: 'fas fa-chart-bar',
        description: 'Data analytics, business intelligence, statistical analysis'
    },
    {
        id: 'sales-marketing',
        title: 'Sales & Marketing',
        icon: 'fas fa-bullhorn',
        description: 'Digital marketing, social media, SEO, sales strategy'
    },
    {
        id: 'telecommunication',
        title: 'Telecommunication',
        icon: 'fas fa-satellite-dish',
        description: 'Network engineering, telecommunications, wireless systems'
    },
    {
        id: 'education',
        title: 'Education',
        icon: 'fas fa-chalkboard-teacher',
        description: 'Teaching, training, educational content, e-learning'
    },
    {
        id: 'business-hr',
        title: 'Business, Accounting & Human Resource',
        icon: 'fas fa-briefcase',
        description: 'Business consulting, accounting, HR management, finance'
    },
    {
        id: 'translation-languages',
        title: 'Translation & Languages',
        icon: 'fas fa-language',
        description: 'Translation services, interpretation, language teaching'
    },
    {
        id: 'photographer',
        title: 'Photographer',
        icon: 'fas fa-camera',
        description: 'Photography, photo editing, visual storytelling'
    },
    {
        id: 'music-producer',
        title: 'Music Producer',
        icon: 'fas fa-music',
        description: 'Music production, audio engineering, sound design'
    },
    {
        id: 'other',
        title: 'Other',
        icon: 'fas fa-ellipsis-h',
        description: 'Other professional services and specializations'
    }
];

let selectedCategory = null;

// Initialize categories page
document.addEventListener('DOMContentLoaded', function() {
    renderCategories();
    
    // Check if user has existing data
    const userData = getFormData();
    if (!userData.fullName) {
        showNotification('Please complete the portfolio form first', 'error');
        setTimeout(() => {
            window.location.href = 'form.html';
        }, 2000);
    }
    
    // Load previously selected category if exists
    if (userData.selectedCategory) {
        selectedCategory = userData.selectedCategory;
        updateCategorySelection();
    }
});

// Render categories grid
function renderCategories() {
    const grid = document.getElementById('categoriesGrid');
    
    grid.innerHTML = jobCategories.map(category => `
        <div class="category-card" data-category="${category.id}" onclick="selectCategory('${category.id}')">
            <div class="category-icon">
                <i class="${category.icon}"></i>
            </div>
            <h3 class="category-title">${category.title}</h3>
            <p class="category-description">${category.description}</p>
        </div>
    `).join('');
}

// Select category
function selectCategory(categoryId) {
    selectedCategory = categoryId;
    updateCategorySelection();
    
    // Save selection
    const userData = getFormData();
    userData.selectedCategory = categoryId;
    saveFormData(userData);
}

// Update visual selection
function updateCategorySelection() {
    // Remove previous selection
    document.querySelectorAll('.category-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selection to current category
    if (selectedCategory) {
        const selectedCard = document.querySelector(`[data-category="${selectedCategory}"]`);
        if (selectedCard) {
            selectedCard.classList.add('selected');
        }
        
        // Enable generate button
        const generateBtn = document.getElementById('generateBtn');
        generateBtn.classList.add('active');
    }
}

// Generate portfolio
function generatePortfolio() {
    if (!selectedCategory) {
        showNotification('Please select a category first', 'error');
        return;
    }
    
    const userData = getFormData();
    
    // Validate that user has completed the form
    if (!userData.fullName || !userData.jobTitle || !userData.aboutMe) {
        showNotification('Please complete the portfolio form first', 'error');
        setTimeout(() => {
            window.location.href = 'form.html';
        }, 2000);
        return;
    }
    
    // Save selected category
    userData.selectedCategory = selectedCategory;
    saveFormData(userData);
    
    showNotification('Generating your portfolio...', 'success');
    
    // Add loading animation to button
    const generateBtn = document.getElementById('generateBtn');
    const originalContent = generateBtn.innerHTML;
    generateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
    generateBtn.style.pointerEvents = 'none';
    
    // Simulate generation time and redirect
    setTimeout(() => {
        window.location.href = 'portfolio.html';
    }, 2000);
}

// Add hover effects and animations
document.addEventListener('DOMContentLoaded', function() {
    // Add staggered animation to category cards
    const cards = document.querySelectorAll('.category-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.animation = 'fadeInUp 0.6s ease forwards';
    });
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .category-card {
            opacity: 0;
        }
        
        .category-card:hover {
            transform: translateY(-5px) scale(1.02);
        }
        
        .category-card.selected:hover {
            transform: translateY(-5px) scale(1.02);
        }
        
        .generate-btn {
            position: relative;
            overflow: hidden;
        }
        
        .generate-btn::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            transition: left 0.5s;
        }
        
        .generate-btn:hover::before {
            left: 100%;
        }
        
        .categories-header h1 {
            animation: slideInDown 0.8s ease;
        }
        
        .categories-header p {
            animation: slideInDown 0.8s ease 0.2s both;
        }
        
        @keyframes slideInDown {
            from {
                opacity: 0;
                transform: translateY(-30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
});

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    const cards = document.querySelectorAll('.category-card');
    const currentIndex = Array.from(cards).findIndex(card => card.classList.contains('selected'));
    
    let newIndex = currentIndex;
    
    switch(e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
            e.preventDefault();
            newIndex = (currentIndex + 1) % cards.length;
            break;
        case 'ArrowLeft':
        case 'ArrowUp':
            e.preventDefault();
            newIndex = currentIndex > 0 ? currentIndex - 1 : cards.length - 1;
            break;
        case 'Enter':
        case ' ':
            e.preventDefault();
            if (selectedCategory) {
                generatePortfolio();
            }
            break;
    }
    
    if (newIndex !== currentIndex && newIndex >= 0) {
        const categoryId = cards[newIndex].getAttribute('data-category');
        selectCategory(categoryId);
        cards[newIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
});

// Add search functionality
function addSearchFunctionality() {
    const searchContainer = document.createElement('div');
    searchContainer.style.cssText = `
        max-width: 400px;
        margin: 0 auto 2rem;
        position: relative;
    `;
    
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search categories...';
    searchInput.style.cssText = `
        width: 100%;
        padding: 0.75rem 1rem 0.75rem 3rem;
        border: 2px solid rgba(255,255,255,0.3);
        border-radius: 25px;
        background: rgba(255,255,255,0.1);
        color: white;
        font-size: 1rem;
        backdrop-filter: blur(10px);
    `;
    
    const searchIcon = document.createElement('i');
    searchIcon.className = 'fas fa-search';
    searchIcon.style.cssText = `
        position: absolute;
        left: 1rem;
        top: 50%;
        transform: translateY(-50%);
        color: rgba(255,255,255,0.7);
    `;
    
    searchContainer.appendChild(searchIcon);
    searchContainer.appendChild(searchInput);
    
    const header = document.querySelector('.categories-header');
    header.appendChild(searchContainer);
    
    // Search functionality
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const cards = document.querySelectorAll('.category-card');
        
        cards.forEach(card => {
            const title = card.querySelector('.category-title').textContent.toLowerCase();
            const description = card.querySelector('.category-description').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                card.style.display = 'block';
                card.style.animation = 'fadeIn 0.3s ease';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// Initialize search after DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(addSearchFunctionality, 1000);
});

