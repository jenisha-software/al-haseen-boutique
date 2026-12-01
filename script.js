
// ABOUT PAGE SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    '.about, .about-story, .why-choose, .vision-mission, .craft-section, .about-contact, .main-footer'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach((element) => {
    element.classList.add('reveal');
    revealObserver.observe(element);
});

// COLLECTION PAGE SCROLL REVEAL ANIMATION

const collectionRevealElements = document.querySelectorAll(
    '.collection-hero, .collection-heading, .collection-card, .featured-heading, .featured-card, .custom-design, .main-footer'
);

const collectionRevealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            collectionRevealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

collectionRevealElements.forEach((element) => {
    element.classList.add('reveal');
    collectionRevealObserver.observe(element);
});
// APPOINTMENT FORM - WHATSAPP CONNECTION

document.addEventListener("DOMContentLoaded", function () {

    const appointmentForm = document.getElementById("appointmentForm");

    if (appointmentForm) {

        appointmentForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const fields = appointmentForm.querySelectorAll(
                "input, select, textarea"
            );

            const name = fields[0].value;
            const phone = fields[1].value;
            const dress = fields[2].value;
            const appointmentDate = fields[3].value;
            const deliveryDate = fields[4].value;
            const measurements = fields[5].value;
            const design = fields[6].value;

            const message = `
*AL HASEEN - APPOINTMENT REQUEST*

Name: ${name}
Phone: ${phone}
Dress Type: ${dress}
Appointment Date: ${appointmentDate}
Expected Delivery: ${deliveryDate}
Measurements: ${measurements}
Design Details: ${design}
`;

            const whatsappNumber = "91XXXXXXXXXX";

            const whatsappURL =
                "https://wa.me/" + whatsappNumber +
                "?text=" + encodeURIComponent(message);

            window.open(whatsappURL, "_blank");

        });

    }

});