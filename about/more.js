document.addEventListener("DOMContentLoaded", () => {
  const drawerBtn = document.querySelector(".drawer-btn");
  const headerNav = document.querySelector(".header-nav");
  const navItems = document.querySelectorAll(".header-nav-item a");

  if (!drawerBtn || !headerNav) return;

  drawerBtn.addEventListener("click", () => {
    drawerBtn.classList.toggle("active");
    headerNav.classList.toggle("active");
  });

  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      drawerBtn.classList.remove("active");
      headerNav.classList.remove("active");
    });
  });
});
  