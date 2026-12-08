
// Wait until the HTML is loaded

document.addEventListener("DOMContentLoaded", () => {

    const links = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("main section[id]");
    const header = document.querySelector("header");

    // Highlight the active navigation link

    function updateNav() {

        if (!sections.length) return;

        let current = sections[0].id;

        const offset = (header?.offsetHeight || 0) + 50;

        sections.forEach(section => {

            if (section.getBoundingClientRect().top <= offset) {
                current = section.id;
            }

        });

        // Detect the bottom of the website

        if (
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 5
        ) {
            current = sections[sections.length - 1].id;
        }

        links.forEach(link => {

            const isActive = link.hash === "#" + current;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

    }

    window.addEventListener("scroll", updateNav, {
        passive: true
    });

    window.addEventListener("resize", updateNav);

    updateNav();

    // Automatically update copyright year

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    console.log("Portfolio loaded successfully!");

});

document.addEventListener("DOMContentLoaded", () => {

    const links = document.querySelectorAll(".nav-links a");

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const header = document.querySelector("header");


    // Adjust scrolling offset to match header height

    function updateHeaderOffset() {

        if (!header) return;

        document.documentElement.style.scrollPaddingTop =
            `${header.offsetHeight + 20}px`;

    }


    // Highlight active navigation link

    function updateNav() {

        if (!sections.length) return;

        let current = sections[0].id;

        const offset = (header?.offsetHeight || 0) + 60;

        sections.forEach(section => {

            if (section.getBoundingClientRect().top <= offset) {
                current = section.id;
            }

        });


        // Detect bottom of the page

        if (
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 5
        ) {
            current = sections[sections.length - 1].id;
        }


        // Update active link

        links.forEach(link => {

            const active = link.hash === "#" + current;

            link.classList.toggle("active", active);

            if (active) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

    }


    // Scroll event

    window.addEventListener("scroll", updateNav, {
        passive: true
    });


    // Resize event

    window.addEventListener("resize", () => {

        updateHeaderOffset();
        updateNav();

    });


    // Update copyright year

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // Initialise website

    updateHeaderOffset();
    updateNav();

    console.log("Portfolio loaded successfully!");

});
