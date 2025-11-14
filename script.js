const toggleBtn = document.getElementById('toggle-theme');
const body = document.body;

function setTheme(theme) {
    if (theme === 'dark') {
        body.classList.add('dark-mode');
        toggleBtn.textContent = 'Light Mode';
    } else {
        body.classList.remove('dark-mode');
        toggleBtn.textContent = 'Dark Mode';
    }
    localStorage.setItem('theme', theme);
}

// Initialize theme based on saved preference or default
const savedTheme = localStorage.getItem('theme') || 'light';
setTheme(savedTheme);

toggleBtn.onclick = () => {
    const newTheme = body.classList.contains('dark-mode') ? 'light' : 'dark';
    setTheme(newTheme);
};

// Contact form submission feedback
document.getElementById('contact-form').onsubmit = function(e) {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    this.reset();
};

// Smooth scrolling on nav links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
