// Scroll Progress Bar
function updateProgressBar() {
    const progressBar = document.getElementById('progress-bar');
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + "%";
}

// Scroll Reveal Animation
function reveal() {
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach((element, index) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 100;
        
        if (elementTop < windowHeight - elementVisible) {
            // Add a slight delay based on index for staggered effect within sections
            setTimeout(() => {
                element.classList.add("active");
            }, index % 3 * 100); 
        }
    });
}

// Scroll To Top Button Visibility
function toggleScrollToTop() {
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    if (window.scrollY > 500) {
        scrollToTopBtn.style.display = 'flex';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
}

// Navbar Background Change
function handleNavbar() {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
}

// Event Listeners
window.addEventListener("scroll", () => {
    updateProgressBar();
    reveal();
    toggleScrollToTop();
    handleNavbar();
});

// Initial call
reveal();

// Scroll to top execution
document.getElementById('scroll-to-top').addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
