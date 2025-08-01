// Function to filter menu items based on a given type
function filterMenu(type) {
    const items = document.querySelectorAll(".menu-items .item");
    items.forEach(item => {
      // If the type is "all" or the item has the specified class, show it.
      if (type === 'all' || item.classList.contains(type)) {
        item.style.display = "block";
        setTimeout(() => { // Optional: add a slight fade-in effect for a smoother transition
          item.style.opacity = "1";
          item.style.transform = "translateY(0)";
        }, 50);
      } else {
        // Hide the item with a fade-out effect.
        item.style.opacity = "0";
        item.style.transform = "translateY(10px)";
        setTimeout(() => {
          item.style.display = "none";
        }, 300); // Wait for fade-out to complete before hiding
      }
    });
  }
  
  // Smooth scrolling for navigation links
  document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });
  
  // Navbar background change on scroll for a sticky effect
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
  
  // JavaScript for the reservation form submission and confirmation
  document.getElementById('reservation-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents the default form submission (page reload)
    
    const form = document.getElementById('reservation-form');
    const confirmation = document.getElementById('confirmation-message');
    
    // Hide the form with a fade-out animation
    form.style.opacity = '0';
    form.style.transform = 'translateY(-20px)';
  
    setTimeout(() => {
      form.style.display = 'none'; // Completely hide the form
      confirmation.style.display = 'block'; // Make the confirmation message visible
      confirmation.style.opacity = '1'; // Fade in the confirmation message
  
      // Optional: Smooth scroll to the confirmation message
      document.getElementById('reservation').scrollIntoView({
        behavior: 'smooth'
      });
    }, 500); // The delay matches the CSS transition duration
  });