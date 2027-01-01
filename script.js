const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

function closeNavigation() {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeNavigation));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeNavigation(); });

// Service filters and live search work together.
const filterButtons = [...document.querySelectorAll(".filter-btn")];
const serviceCards = [...document.querySelectorAll(".service-card")];
const serviceCount = document.querySelector(".service-count");
const serviceSearch = document.getElementById("serviceSearch");
let activeFilter = "all";

function updateServices() {
  const query = serviceSearch.value.trim().toLocaleLowerCase();
  let visible = 0;
  serviceCards.forEach(card => {
    const categoryMatch = activeFilter === "all" || card.dataset.category === activeFilter;
    const textMatch = !query || card.textContent.toLocaleLowerCase().includes(query);
    const show = categoryMatch && textMatch;
    card.hidden = !show;
    if (show) visible++;
  });
  serviceCount.textContent = `SHOWING ${visible} OF ${serviceCards.length} SERVICES`;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    activeFilter = button.dataset.filter;
    updateServices();
  });
});
serviceSearch.addEventListener("input", updateServices);

// Keep the footer year current.
document.getElementById("year").textContent = new Date().getFullYear();

// Build a ready-to-send email enquiry. No backend or third-party form service required.
document.getElementById("quoteForm").addEventListener("submit", event => {
  event.preventDefault();
  const formElement = event.currentTarget;
  if (!formElement.reportValidity()) return;
  const form = new FormData(formElement);
  const get = key => String(form.get(key) || "").trim();
  const name = get("name");
  const service = get("service");
  const quantity = get("quantity") || "Not specified";
  const deadline = get("deadline") || "Not specified";
  const details = get("details") || "No extra details";
  const subject = `Printing enquiry — ${service}`;
  const body = [
    "Assalam-o-Alaikum Khuzaima Printer,",
    "",
    "I would like to request a printing quote.",
    `Name: ${name}`,
    `Service: ${service}`,
    `Quantity: ${quantity}`,
    `Required by: ${deadline}`,
    `Project details: ${details}`,
    "",
    "Thank you."
  ].join("\n");
  window.location.href = `mailto:abdulrafaysheikh5656@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
