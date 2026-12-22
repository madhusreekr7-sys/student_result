Welcome message
window.addEventListener("load", function() {
    console.log("Welcome to My Portfolio Website!");
});

// Navigation click message
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function() {
        console.log("Navigating to " + this.textContent);
    });
});