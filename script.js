document.addEventListener("DOMContentLoaded", () => {
    const wrappers = document.querySelectorAll(".slideshow-wrapper");

    wrappers.forEach((wrapper) => {
        const capsule = wrapper.querySelector(".gallery-capsule");
        const prevBtn = wrapper.querySelector(".prev-btn");
        const nextBtn = wrapper.querySelector(".next-btn");
        if (!capsule || !prevBtn || !nextBtn) return;

        const updateControls = () => {
            const atStart = capsule.scrollLeft <= 5;
            const atEnd = capsule.scrollLeft + capsule.clientWidth >= capsule.scrollWidth - 5;

            prevBtn.classList.toggle("hidden", atStart);
            nextBtn.classList.toggle("hidden", atEnd);

            capsule.style.setProperty("--fade-left", atStart ? "0px" : "60px");
            capsule.style.setProperty("--fade-right", atEnd ? "0px" : "60px");
        };

        prevBtn.addEventListener("click", () => {
            capsule.scrollBy({ left: -capsule.clientWidth * 0.75, behavior: "smooth" });
        });

        nextBtn.addEventListener("click", () => {
            capsule.scrollBy({ left: capsule.clientWidth * 0.75, behavior: "smooth" });
        });

        // Recalculate once each image finishes loading its width
        capsule.querySelectorAll("img").forEach((img) => {
            img.addEventListener("load", updateControls);
        });

        capsule.addEventListener("scroll", updateControls);
        window.addEventListener("resize", updateControls);
        window.addEventListener("load", updateControls);
        updateControls();
    });
});