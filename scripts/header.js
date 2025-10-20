document.addEventListener("DOMContentLoaded", () => {
  // Get the current page name (e.g., "index.html", "contact.html")
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  console.log("Current page:", currentPage); // Log it safely inside the event

  // Select all nav links
  const navLinks = document.querySelectorAll(".nav-link");

  // Loop through links and set the active class
  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});
