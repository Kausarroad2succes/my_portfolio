let projectCount = 0;

// Load existing data
async function loadExistingData() {
    try {
        const response = await fetch('data.json');
        const data = await response.json();
        populateForm(data);
    } catch (error) {
        console.error('Error loading data:', error);
    }
}

// Populate form with existing data
function populateForm(data) {
    // Hero section
    document.getElementById('hero-title').value = data.hero.title;
    document.getElementById('hero-subtitle').value = data.hero.subtitle;

    // About section
    document.getElementById('about-title').value = data.about.title;
    document.getElementById('about-text').value = data.about.description;
    document.getElementById('about-skills').value = data.about.skills.join(', ');

    // Projects section
    document.getElementById('projects-title').value = data.projects.title;
    data.projects.items.forEach(project => {
        addProject(project);
    });

    // Contact section
    document.getElementById('contact-title').value = data.contact.title;
    document.getElementById('contact-email').value = data.contact.email;
    document.getElementById('contact-phone').value = data.contact.phone;
    document.getElementById('contact-location').value = data.contact.location;
}

// Add project field
function addProject(projectData = { title: '', description: '', technologies: '', link: '' }) {
    projectCount++;
    const projectsContainer = document.getElementById('projects-container');
    
    const projectDiv = document.createElement('div');
    projectDiv.className = 'project-item';
    projectDiv.innerHTML = `
        <h3>Project ${projectCount}</h3>
        <label>Title:</label>
        <input type="text" class="project-title" value="${projectData.title}" required>
        <label>Description:</label>
        <textarea class="project-description" rows="3" required>${projectData.description}</textarea>
        <label>Technologies (comma separated):</label>
        <input type="text" class="project-technologies" value="${projectData.technologies}" required>
        <label>Project Link:</label>
        <input type="url" class="project-link" value="${projectData.link}" required>
        <button type="button" onclick="this.parentElement.remove()">Remove</button>
        <hr>
    `;
    
    projectsContainer.appendChild(projectDiv);
}

// Handle form submission
document.getElementById('portfolio-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Collect form data
    const formData = {
        hero: {
            title: document.getElementById('hero-title').value,
            subtitle: document.getElementById('hero-subtitle').value
        },
        about: {
            title: document.getElementById('about-title').value,
            description: document.getElementById('about-text').value,
            skills: document.getElementById('about-skills').value.split(',').map(skill => skill.trim())
        },
        projects: {
            title: document.getElementById('projects-title').value,
            items: []
        },
        contact: {
            title: document.getElementById('contact-title').value,
            email: document.getElementById('contact-email').value,
            phone: document.getElementById('contact-phone').value,
            location: document.getElementById('contact-location').value,
            social: [
                { name: "GitHub", url: "https://github.com/yourusername" },
                { name: "LinkedIn", url: "https://linkedin.com/in/yourusername" },
                { name: "Twitter", url: "https://twitter.com/yourusername" }
            ]
        }
    };

    // Collect projects
    const projectItems = document.querySelectorAll('.project-item');
    projectItems.forEach(item => {
        formData.projects.items.push({
            title: item.querySelector('.project-title').value,
            description: item.querySelector('.project-description').value,
            technologies: item.querySelector('.project-technologies').value.split(',').map(tech => tech.trim()),
            link: item.querySelector('.project-link').value
        });
    });

    // Save data (in a real application, this would send to a server)
    await saveData(formData);
});

// Save data to JSON file (simulated - in real app, use server-side processing)
async function saveData(data) {
    try {
        // In a real application, you would send this data to a server
        // For this demo, we'll create a downloadable JSON file
        const dataStr = JSON.stringify(data, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        // Create download link
        const a = document.createElement('a');
        a.href = url;
        a.download = 'data.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showMessage('Data saved successfully! Download the data.json file and replace the existing one.', 'success');
    } catch (error) {
        console.error('Error saving data:', error);
        showMessage('Error saving data. Please try again.', 'error');
    }
}

function showMessage(message, type) {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = message;
    messageDiv.className = type === 'success' ? 'success' : 'error';
    messageDiv.style.display = 'block';
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}

// Load existing data when page loads
document.addEventListener('DOMContentLoaded', loadExistingData);