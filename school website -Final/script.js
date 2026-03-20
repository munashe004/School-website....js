document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Linking & Navigation Fixes ---
  const loginBtn = document.querySelector('.btnn');
  const searchBtn = document.querySelector('.btn');
  const searchInput = document.querySelector('.srch');

  // --- 2. Login Logic ---
  if (loginBtn) {
    loginBtn.addEventListener('click', (event) => {
      const email = document.querySelector('input[type="email"]').value;
      const password = document.querySelector('input[type="password"]').value;
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        event.preventDefault();
        alert("Please enter a valid email address.");
        return;
      }

      if (email === "" || password === "") {
        event.preventDefault();
        alert("Please enter both your email and password to log in.");
      } else {
        alert("Login successful! Redirecting to Student Portal...");
      }
    });
  }

  // --- 3. Search Bar Functionality ---
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      const query = searchInput.value.toLowerCase();
      if (query.includes("offer") || query.includes("course") || query.includes("program")) {
        window.location.href = "what-we-offer.html";
      } else if (query.includes("about") || query.includes("history") || query.includes("contact")) {
        window.location.href = "about.html";
      } else if (query.includes("home")) {
        window.location.href = "index.html";
      } else {
        alert("No results found for '" + query + "'. Try searching for 'About' or 'Offer'");
      }
    });
  }

  // --- 4. Simple Dropdown Menu ---
  const dropdownToggle = document.querySelector('.dropdown-toggle');
  if (dropdownToggle) {
    dropdownToggle.addEventListener('click', () => {
      const dropdownMenu = document.querySelector('.dropdown-menu');
      dropdownMenu.classList.toggle('show');
    });
  }
});
