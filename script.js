const imageLinks = document.querySelectorAll(".image-link");

imageLinks.forEach((link) => {

    link.addEventListener("pointerdown", () => {
        link.classList.add("image-pressed");
    });

    link.addEventListener("pointerup", () => {
        link.classList.remove("image-pressed");
    });

    link.addEventListener("pointerleave", () => {
        link.classList.remove("image-pressed");
    });

    link.addEventListener("pointercancel", () => {
        link.classList.remove("image-pressed");
    });

    link.addEventListener("blur", () => {
        link.classList.remove("image-pressed");
    });

});

(() => {

    const sidebar =
        document.querySelector(".page .sidebar");

    if (!sidebar) {
        return;
    }


    function fitHomepageSidebar() {
        const mobileLayout = window.matchMedia(
            "(max-width: 768px), " +
            "(max-width: 1024px) and (orientation: portrait)"
        ).matches;

        if (mobileLayout) {
            sidebar.style.setProperty(
                "--sidebar-text-size",
                "16px"
            );
            sidebar.style.overflowY = "visible";

            return;
        }

        let minimumSize = 11;
        let maximumSize = 40;
        let bestSize = minimumSize;

        for (let attempt = 0; attempt < 18; attempt++) {

            const testSize =
                (minimumSize + maximumSize) / 2;
            sidebar.style.setProperty(
                "--sidebar-text-size",
                `${testSize}px`

            );
            if (sidebar.scrollHeight <= sidebar.clientHeight + 1) {
                bestSize = testSize;
                minimumSize = testSize;
            } else {
                maximumSize = testSize;
            }
        }

        sidebar.style.setProperty(
            "--sidebar-text-size",
            `${Math.floor(bestSize * 10) / 10}px`
        );

        sidebar.style.overflowY =
            sidebar.scrollHeight > sidebar.clientHeight + 1
                ? "auto"
                : "hidden";

    }
    fitHomepageSidebar();

    window.addEventListener(
        "resize",
        fitHomepageSidebar
    );

    window.addEventListener(
        "load",
        fitHomepageSidebar
    );

    if (document.fonts) {
        document.fonts.ready.then(
            fitHomepageSidebar
        );
    }
})();