const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const fullName = contactForm.fullName.value.trim();
        const email = contactForm.email.value.trim();
        const subject = contactForm.subject.value.trim();
        const message = contactForm.message.value.trim();

        if (fullName === "" || email === "" || message === "") {
            alert("Please fill in all required fields.");
            return;
        }

        if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
            alert("Please enter a valid email address.");
            return;
        }

        const contactEntry = {
            fullName: fullName,
            email: email,
            subject: subject,
            message: message
        };

        const savedContacts = JSON.parse(localStorage.getItem("contactMessages")) || [];
        savedContacts.push(contactEntry);

        localStorage.setItem("contactMessages", JSON.stringify(savedContacts));
        console.log(savedContacts);

        alert("Your message has been submitted successfully.");
        contactForm.reset();
    });
}
