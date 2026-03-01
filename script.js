// Slideshow
let slideIndex = 0;
let slides = document.getElementsByClassName("slide");

function showSlides() {
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1 }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 2000);
}

if (slides.length > 0) {
    showSlides();
}

// Show More Button
function showMore(button) {
    let moreText = button.previousElementSibling;
    if (moreText.style.display === "none") {
        moreText.style.display = "block";
        button.innerText = "Show Less";
    } else {
        moreText.style.display = "none";
        button.innerText = "Show More";
    }
}

// Form Validation
function validateForm() {
    let admission = document.getElementById("admission").value;
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (admission === "" || isNaN(admission)) {
        alert("Please enter a valid Admission Number (numbers only).");
        return false;
    }

    if (name === "") {
        alert("Please enter your Name.");
        return false;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Please enter a valid Email.");
        return false;
    }

    alert("Registration Successful!");
    return true;
}