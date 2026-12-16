
document.addEventListener("DOMContentLoaded", function () {

    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("navLinks");

    if (toggle && nav) {

        toggle.addEventListener("click", function () {

            const isOpen = nav.classList.toggle("open");

            toggle.setAttribute("aria-expanded", String(isOpen));

            toggle.textContent = isOpen ? "✕" : "☰";

        });

        nav.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                nav.classList.remove("open");

                toggle.setAttribute("aria-expanded", "false");

                toggle.textContent = "☰";

            });

        });

    }

    const year = document.getElementById("currentYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
