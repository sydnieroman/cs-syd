
// ========================================
// NAVIGATION ON SCROLL
// ========================================

const navbar = document.querySelector(".navbar");

function updateNavbar() {

    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

}

window.addEventListener("scroll", updateNavbar, {
    passive: true
});

updateNavbar();


// ========================================
// ACADEMIC COURSEWORK
// ========================================

const assignmentGrid =
    document.getElementById("assignment-grid");

const assignmentModal =
    document.getElementById("assignment-modal");

const modalClose =
    document.getElementById("modal-close");


// Initialize only on the Academic Work page

if (
    assignmentGrid &&
    assignmentModal &&
    modalClose &&
    typeof assignments !== "undefined"
) {

    let activeCard;


    // Generate assignment cards

    assignments.forEach(assignment => {

        const card = document.createElement("button");

        card.type = "button";
        card.className = "assignment-card";

        card.setAttribute("aria-haspopup", "dialog");


        // Assignment icon

        const icon = document.createElement("i");

        icon.className =
            `fa-solid ${assignment.icon} assignment-icon`;

        icon.setAttribute("aria-hidden", "true");


        // Assignment title

        const title = document.createElement("span");

        title.className = "assignment-title";
        title.textContent = assignment.title;


        // Assignment topic

        const topic = document.createElement("span");

        topic.className = "assignment-topic";
        topic.textContent = assignment.topic;


        // Assemble the card

        card.append(icon, title, topic);


        // Open assignment details

        card.addEventListener("click", () => {

            activeCard = card;


            // Populate assignment information

            document.getElementById("modal-course")
                .textContent =
                "Academic Coursework / " + assignment.topic;

            document.getElementById("modal-title")
                .textContent = assignment.title;

            document.getElementById("modal-description")
                .textContent = assignment.description;

            document.getElementById("modal-objectives")
                .textContent = assignment.objectives;

            document.getElementById("modal-takeaway")
                .textContent = assignment.takeaway;


            // Populate concepts explored

            const skills =
                document.getElementById("modal-skills");

            skills.replaceChildren();

            assignment.skills.forEach(skill => {

                const item = document.createElement("li");

                item.textContent = skill;

                skills.appendChild(item);

            });


            // Display the native dialog

            assignmentModal.showModal();

            document.body.classList.add("modal-open");

        });


        assignmentGrid.appendChild(card);

    });


    // Close using the X button

    modalClose.addEventListener("click", () => {

        assignmentModal.close();

    });


    // Close when clicking outside the dialog

    assignmentModal.addEventListener("click", event => {

        if (event.target !== assignmentModal) return;

        const bounds =
            assignmentModal.getBoundingClientRect();

        if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
        ) {

            assignmentModal.close();

        }

    });


    // Restore scrolling and keyboard focus

    assignmentModal.addEventListener("close", () => {

        document.body.classList.remove("modal-open");

        if (activeCard) {

            activeCard.focus({
                preventScroll: true
            });

        }

    });

}


// ========================================
// PERSONAL SENTENCE HIGHLIGHT
// About Me page
// ========================================

const philosophyHighlight =
    document.querySelector(".biography-content em");

if (
    philosophyHighlight &&
    "IntersectionObserver" in window &&
    !window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches
) {

    philosophyHighlight.classList.add("highlight-ready");

    const highlightObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "highlight-visible"
                    );

                    // Play the animation only once

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.5
        }

    );

    highlightObserver.observe(philosophyHighlight);

}


// ========================================
// CASE STUDY REFLECTION HIGHLIGHT
// CS SYD project page
// ========================================

const reflectionHighlight =
    document.querySelector(".reflection-highlight");

if (
    reflectionHighlight &&
    "IntersectionObserver" in window &&
    !window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches
) {

    reflectionHighlight.classList.add("highlight-ready");

    const reflectionObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "highlight-visible"
                    );

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.5
        }

    );

    reflectionObserver.observe(reflectionHighlight);

}
