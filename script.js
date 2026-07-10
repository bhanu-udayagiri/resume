// ================================
// Portfolio Resume JavaScript
// ================================

// Wait until the page is loaded
document.addEventListener("DOMContentLoaded", function () {

    // Show About section by default
    const defaultPage = document.getElementById("about");
    defaultPage.classList.add("active-page");

    const defaultNav = document.querySelector(".nav-card");
    defaultNav.classList.add("active");

});


// ================================
// Navigation Function
// ================================

function showPage(pageId, element) {

    // Select all pages
    const pages = document.querySelectorAll(".page");

    // Hide every page
    pages.forEach(function(page){

        page.classList.remove("active-page");

        page.style.opacity = "0";

    });

    // Display selected page
    const selectedPage = document.getElementById(pageId);

    selectedPage.classList.add("active-page");

    // Small delay for smooth fade effect
    setTimeout(function(){

        selectedPage.style.opacity = "1";

    },100);


    // Remove active navigation
    const navCards = document.querySelectorAll(".nav-card");

    navCards.forEach(function(card){

        card.classList.remove("active");

    });

    // Highlight clicked navigation
    element.classList.add("active");

}



// ================================
// Profile Image Hover Effect
// ================================

const profile = document.querySelector(".profile-img");

profile.addEventListener("mouseenter", function(){

    profile.style.transform = "scale(1.05)";

});

profile.addEventListener("mouseleave", function(){

    profile.style.transform = "scale(1)";

});



// ================================
// Contact Card Animation
// ================================

const contactCards = document.querySelectorAll(".contact-card");

contactCards.forEach(function(card){

    card.addEventListener("mouseenter", function(){

        card.style.transform = "translateX(8px)";

    });

    card.addEventListener("mouseleave", function(){

        card.style.transform = "translateX(0px)";

    });

});



// ================================
// Navigation Hover Glow
// ================================

const navItems = document.querySelectorAll(".nav-card");

navItems.forEach(function(item){

    item.addEventListener("mouseenter", function(){

        item.style.boxShadow = "0px 12px 25px rgba(37,99,235,0.25)";

    });

    item.addEventListener("mouseleave", function(){

        item.style.boxShadow = "";

    });

});