// Function to toggle the mobile menu
function toggleMenu() {
    const navbar = document.querySelector('.navbar');
    const menuIcon = document.getElementById('menu-icon');
    
    // Toggle the 'active' class on the navbar
    navbar.classList.toggle('active');
    
    // Change the menu icon symbol for better user experience
    if (navbar.classList.contains('active')) {
        menuIcon.innerHTML = '&times;'; // 'X' icon
    } else {
        menuIcon.innerHTML = '&#9776;'; // Hamburger icon
    }
}

// Add event listener to the menu icon
document.getElementById('menu-icon').addEventListener('click', toggleMenu);

// Smooth scrolling and mobile menu close on link click
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        // Scroll smoothly to the target element
        targetElement.scrollIntoView({
            behavior: 'smooth'
        });

        // Close mobile menu if it's open
        if (window.innerWidth <= 992 && document.querySelector('.navbar').classList.contains('active')) {
             toggleMenu();
        }
    });
});