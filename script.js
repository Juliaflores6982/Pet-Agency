/* =====================================================
   HAPPY TAILS PET AGENCY
   JAVASCRIPT
===================================================== */


/* =====================================================
   1. ADOPTION PET FILTER
===================================================== */

const filterButtons = document.querySelectorAll(".filter-btn");
const petCards = document.querySelectorAll(".pet-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        // Get selected category
        const filter = button.dataset.filter;

        // Show or hide pets
        petCards.forEach(card => {

            const category = card.dataset.category;

            if (filter === "all" || category === filter) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});


/* =====================================================
   2. ADOPTION BUTTONS
===================================================== */

const adoptButtons = document.querySelectorAll(".adopt-btn");

adoptButtons.forEach(button => {

    button.addEventListener("click", () => {

        const petCard = button.closest(".pet-card");

        const petName =
            petCard.querySelector("h3").textContent;

        alert(
            `🐾 Thanks for your interest in ${petName}!\n\n` +
            `Please contact Happy Tails Pet Agency to learn ` +
            `more about adopting ${petName}.`
        );

    });

});


/* =====================================================
   3. CONTACT FORM
===================================================== */

const contactForm =
    document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const subject =
            document.getElementById("subject").value;

        const message =
            document.getElementById("message").value.trim();

        const formMessage =
            document.getElementById("formMessage");


        if (!name || !email || !message) {

            formMessage.textContent =
                "Please fill out all required fields.";

            return;
        }


        formMessage.textContent =
            `🐾 Thank you, ${name}! ` +
            `Your message about ${subject} has been received.`;


        // Clear the form
        contactForm.reset();

    });

}


/* =====================================================
   4. REVIEW FORM
===================================================== */

const reviewForm =
    document.getElementById("reviewForm");

if (reviewForm) {

    reviewForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("reviewName").value.trim();

        const review =
            document.getElementById("reviewText").value.trim();

        const reviewMessage =
            document.getElementById("reviewMessage");


        if (!name || !review) {

            reviewMessage.textContent =
                "Please enter your name and review.";

            return;
        }


        // Create a new review card
        const reviewCard =
            document.createElement("div");

        reviewCard.classList.add("review-card");


        reviewCard.innerHTML = `

            <div class="stars">
                ⭐⭐⭐⭐⭐
            </div>

            <p>
                "${review}"
            </p>

            <h3>
                ${name}
            </h3>

        `;


        // Find review grid
        const reviewsGrid =
            document.querySelector(".reviews-grid");


        if (reviewsGrid) {

            reviewsGrid.appendChild(reviewCard);

        }


        reviewMessage.textContent =
            "🐾 Thank you for sharing your experience!";


        reviewForm.reset();

    });

}


/* =====================================================
   5. SERVICE BUTTONS
===================================================== */

const serviceButtons =
    document.querySelectorAll(".service-btn");

serviceButtons.forEach(button => {

    button.addEventListener("click", () => {

        const serviceCard =
            button.closest(".service-card");

        const serviceName =
            serviceCard.querySelector("h3").textContent;

        alert(
            `🐾 ${serviceName}\n\n` +
            `Please contact Happy Tails Pet Agency ` +
            `for more information about this service.`
        );

    });

});


/* =====================================================
   6. SIMPLE PET GALLERY INTERACTION
===================================================== */

const galleryItems =
    document.querySelectorAll(".gallery-item");

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        const title =
            item.querySelector("h3");

        if (title) {

            alert(
                `📸 ${title.textContent}\n\n` +
                `Pet gallery photo selected!`
            );

        }

    });

});


/* =====================================================
   7. CURRENT YEAR
===================================================== */

const yearElements =
    document.querySelectorAll(".current-year");

yearElements.forEach(element => {

    element.textContent =
        new Date().getFullYear();

});


/* =====================================================
   8. WELCOME MESSAGE
===================================================== */

console.log(
    "🐾 Welcome to Happy Tails Pet Agency!"
);

console.log(
    "Thank you for helping animals find loving homes."
);
