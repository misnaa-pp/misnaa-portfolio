
const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navbar.classList.contains("active")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const submitButton = document.querySelector(".submit-btn");
    const status = document.getElementById("form-status");

    const params = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        subject: document.getElementById("subject").value,

        message: document.getElementById("message").value

    };


    const serviceID = "service_auvht9n";
    const templateID = "template_3a2dnqx";


    submitButton.disabled = true;

    submitButton.innerHTML = "SENDING...";


    emailjs.send(serviceID, templateID, params)

        .then(function (response) {

            console.log("SUCCESS!", response.status, response.text);

            status.textContent = "Your message has been sent successfully.";

            contactForm.reset();

            submitButton.disabled = false;

            submitButton.innerHTML = 'SEND MESSAGE <span>→</span>';

        })

        .catch(function (error) {

            console.log("FAILED...", error);

            status.textContent =
                "Something went wrong. Please try again.";

            submitButton.disabled = false;

            submitButton.innerHTML = 'SEND MESSAGE <span>→</span>';

        });

});