document.addEventListener("DOMContentLoaded", () => {
  // Kodi yt ekzistues për togglet e menuve normale dhe gluten free
  const normalBtn = document.getElementById("normalBtn");
  const glutenFreeBtn = document.getElementById("glutenFreeBtn");
  const normalMenu = document.getElementById("normalMenu");
  const glutenFreeMenu = document.getElementById("glutenFreeMenu");

  normalBtn.addEventListener("click", () => {
    normalMenu.style.display = "block";
    glutenFreeMenu.style.display = "none";
    document.body.classList.remove("gluten-free-active");

    // stil aktiv
    normalBtn.classList.add("active");
    glutenFreeBtn.classList.remove("active");
  });

  glutenFreeBtn.addEventListener("click", () => {
    normalMenu.style.display = "none";
    glutenFreeMenu.style.display = "block";
    document.body.classList.add("gluten-free-active");

    // stil aktiv
    glutenFreeBtn.classList.add("active");
    normalBtn.classList.remove("active");
  });

  // Funksioni toggleCategory
  function toggleCategory(category) {
    const allSections = document.querySelectorAll('.category-section');
    allSections.forEach(section => {
      section.style.display = section.id === category ? 'block' : 'none';
    });
  }

  // Shtoje toggleCategory në onload
  toggleCategory('mengjesi');

  // Kode për language switch me event.preventDefault dhe active class
  const links = document.querySelectorAll('.language-switch a');

  links.forEach(link => {
    link.addEventListener('click', function(event) {
      event.preventDefault(); // Parandalon rifreskimin (mund ta heqësh nëse do)
      
      // Heq class active nga të gjithë
      links.forEach(l => l.classList.remove('active'));
      
      // Shto class active tek ai që klikohet
      this.classList.add('active');

      // Opsionale: redirect në link (nëse nuk do event.preventDefault)
      // window.location.href = this.href;
    });
  });
});
