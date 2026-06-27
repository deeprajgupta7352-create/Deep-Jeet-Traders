// Deep Jeet Group Website

console.log("Welcome to Deep Jeet Group!");

document.addEventListener("DOMContentLoaded", () => {
  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // Footer year
  const footer = document.querySelector("footer p");
  if (footer) {
    footer.innerHTML = `© ${new Date().getFullYear()} Deep Jeet Group. All rights reserved.`;
  }
});
