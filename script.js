const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

/* Email buttons: mobile -> default mail app (mailto). Desktop -> Gmail compose in a new tab,
   because many computers have no mail app set up and mailto: then appears to do nothing. */
document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
  link.addEventListener("click", function (e) {
    var isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile) return; // let mailto: open the phone's mail app
    e.preventDefault();
    var to = link.getAttribute("href").replace("mailto:", "");
    var url = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(to) +
              "&su=" + encodeURIComponent("Hello Sagar - Opportunity / Inquiry");
    var w = window.open(url, "_blank", "noopener");
    if (!w) window.location.href = "mailto:" + to; // popup blocked -> fall back
  });
});
