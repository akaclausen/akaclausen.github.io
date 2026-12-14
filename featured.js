
/* ======================================================== */
/*                     FEATURED PROJECTS                    */
/* ======================================================== */


/* ================= PROJECT INFORMATION ================= */

const projects = {

    "camp-slaughter": {

        description: `

            <p>
                The Haunt at CAMP SLAUGHTER II was a
                Halloween event hosted at Camp Pouch
                every Friday, Saturday and Sunday throughout
                the month of October 2026. As their social
                media intern, I would attend every weekend
                and attempt to get action shots &amp; videos, as
                well as show up early to get intentional shots
                that I could use in posters, flyers, or social
                media posts.
            </p>

            <p>
                I don't have a professional camera or
                anything as I'm fairly new to this playing field,
                but I managed to work with an iPhone 18
                Pro's advanced camera settings in order to
                satisfy the shots I was looking for.
            </p>

            <p>
                There were a couple of struggles while in this
                position. For starters, it was super dark. But I
                can't throw a flash on right in the face of a
                scare actor. A lot of patience was required,
                waiting for flashes, scene lights, and sirens
                to line up with an actor in action,
                unintentionally lining up for an interesting
                composition.
            </p>

            <p>
                Another struggle was the early pre-planned
                shots I attempted at taking. Each actor with a
                different role has all different costumes &amp;
                makeup. Combined with the fact that some
                could only show up later, I either had to limit
                myself to what I knew I could do, or take the
                risk and attempt to get some shots closer to
                opening. Of course I took that risk. Some
                paid off, some didn't, but not everything is
                perfect on its first try.
            </p>

        `,

        images: [ 
            "images/IMG_0215 Medium.jpeg",
            "images/IMG_0310 Medium.jpeg",
            "images/IMG_0250 Medium.jpeg",
            "images/IMG_0332 Medium.jpeg",
            "images/IMG_0254 Medium.jpeg",
            "images/IMG_0248 Medium.jpeg",
            "images/IMG_0237 Medium.jpeg",
            "images/IMG_0236 Medium.jpeg",
            "images/IMG_0235 Medium.jpeg",
            "images/IMG_0234 (1) Medium.jpeg",
            "images/IMG_0226 Medium.jpeg",
            "images/IMG_0199 Medium.jpeg",
            "images/IMG_0198 Medium.jpeg",
            "images/IMG_0194 Medium.jpeg",
            "images/IMG_0184 Medium.jpeg",
            "images/IMG_0096 Medium.jpeg",
            "images/IMG_0088 (1) Medium.jpeg",
            "images/IMG_0082 (1) Medium.jpeg",
            "images/IMG_0076 Medium.jpeg",
            "images/IMG_0075 Medium.jpeg",
            "images/IMG_0074 Medium.jpeg"

        ]

    },

    "option-2": {

        description: "",

        images: []

    },

    "option-3": {

        description: "",

        images: []

    }

};

const projectSelect =
    document.getElementById("projectSelect");

const projectDescription =
    document.getElementById("projectDescription");

const galleryGrid =
    document.getElementById("galleryGrid");

const mainPreview =
    document.getElementById("mainPreview");

const previousImage =
    document.getElementById("previousImage");

const nextImage =
    document.getElementById("nextImage");

const expandImage =
    document.getElementById("expandImage");

const galleryScrollUp =
    document.getElementById("galleryScrollUp");

const galleryScrollDown =
    document.getElementById("galleryScrollDown");

const galleryScrollTrack =
    document.getElementById("galleryScrollTrack");

const galleryScrollThumb =
    document.getElementById("galleryScrollThumb");

const imageLightbox =
    document.getElementById("imageLightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const closeLightbox =
    document.getElementById("closeLightbox");

const fullscreenPrevious =
    document.getElementById("fullscreenPrevious");

const fullscreenNext =
    document.getElementById("fullscreenNext");

let currentProject = "camp-slaughter";

let currentImages = [];

let currentImageIndex = 0;

function loadProject(projectName) {

    currentProject = projectName;

    const project = projects[projectName];

    currentImages = project.images;

    currentImageIndex = 0;

    if (imageLightbox.open) {

        imageLightbox.close();

    }

    projectDescription.innerHTML =
        project.description;

    projectDescription.scrollTop = 0;

    galleryGrid.innerHTML = "";

    galleryGrid.scrollTop = 0;

    mainPreview.hidden = true;

    mainPreview.removeAttribute("src");

    lightboxImage.removeAttribute("src");

    const hasImages = currentImages.length > 0;

    previousImage.disabled = !hasImages;

    nextImage.disabled = !hasImages;

    expandImage.disabled = !hasImages;

    fullscreenPrevious.disabled = !hasImages;

    fullscreenNext.disabled = !hasImages;

    if (!hasImages) {

        updateScrollbar();

        fitAboutText();

        return;

    }

    currentImages.forEach((imageSource, index) => {

        const thumbnailButton =
            document.createElement("button");

        thumbnailButton.type = "button";

        thumbnailButton.className = "fp-thumbnail";

        thumbnailButton.setAttribute(
            "aria-label",
            `View image ${index + 1}`
        );

        thumbnailButton.setAttribute(
            "aria-pressed",
            "false"
        );

        const thumbnailImage =
            document.createElement("img");

        thumbnailImage.src = imageSource;

        thumbnailImage.alt =
            `Project image ${index + 1}`;

        thumbnailImage.loading = "lazy";


        thumbnailButton.appendChild(thumbnailImage);

        thumbnailButton.addEventListener("click", () => {

            showImage(index);

        });


        galleryGrid.appendChild(thumbnailButton);

    });

    showImage(0, false);

    requestAnimationFrame(() => {

        updateScrollbar();

        fitAboutText();

    });

}

function showImage(index, keepVisible = true) {

    if (currentImages.length === 0) {

        return;

    }

    currentImageIndex =

        (index + currentImages.length)
        % currentImages.length;

    mainPreview.src =
        currentImages[currentImageIndex];

    mainPreview.alt =
        `Project image ${currentImageIndex + 1}`;

    mainPreview.hidden = false;

    const thumbnails =
        galleryGrid.querySelectorAll(".fp-thumbnail");

    thumbnails.forEach((thumbnail) => {

        thumbnail.classList.remove("active");

        thumbnail.setAttribute(
            "aria-pressed",
            "false"
        );

    });

    const selectedThumbnail =
        thumbnails[currentImageIndex];

    if (selectedThumbnail) {

        selectedThumbnail.classList.add("active");

        selectedThumbnail.setAttribute(
            "aria-pressed",
            "true"
        );

        if (keepVisible) {

            keepThumbnailVisible(selectedThumbnail);

        }
    }

    if (imageLightbox.open) {

        lightboxImage.src =
            currentImages[currentImageIndex];

        lightboxImage.alt = mainPreview.alt;
    }


    updateScrollbar();
}

function keepThumbnailVisible(thumbnail) {

    const galleryRect =
        galleryGrid.getBoundingClientRect();

    const thumbnailRect =
        thumbnail.getBoundingClientRect();

    if (thumbnailRect.bottom > galleryRect.bottom) {

        galleryGrid.scrollTop +=

            thumbnailRect.bottom -
            galleryRect.bottom;

    } else if (thumbnailRect.top < galleryRect.top) {

        galleryGrid.scrollTop -=

            galleryRect.top -
            thumbnailRect.top;
    }
}

projectSelect.addEventListener("change", () => {

    loadProject(projectSelect.value);

});

previousImage.addEventListener("click", () => {

    showImage(currentImageIndex - 1);

});

nextImage.addEventListener("click", () => {

    showImage(currentImageIndex + 1);

});

function openFullscreen() {

    if (currentImages.length === 0) {

        return;

    }

    lightboxImage.src =
        currentImages[currentImageIndex];

    lightboxImage.alt =
        mainPreview.alt;

    if (!imageLightbox.open) {

        imageLightbox.showModal();
    }
}

expandImage.addEventListener(
    "click",
    openFullscreen
);

mainPreview.addEventListener(
    "click",
    openFullscreen
);

closeLightbox.addEventListener("click", () => {

    imageLightbox.close();

});

fullscreenPrevious.addEventListener("click", () => {

    showImage(currentImageIndex - 1);

});

fullscreenNext.addEventListener("click", () => {

    showImage(currentImageIndex + 1);

});

imageLightbox.addEventListener("click", (event) => {

    if (event.target === imageLightbox) {

        imageLightbox.close();

    }

});

function updateScrollbar() {

    const visibleHeight =
        galleryGrid.clientHeight;

    const totalHeight =
        galleryGrid.scrollHeight;

    const trackHeight =
        galleryScrollTrack.clientHeight;

    const maximumScroll =
        Math.max(0, totalHeight - visibleHeight);

    if (maximumScroll <= 1 || trackHeight === 0) {

        galleryScrollThumb.hidden = true;

        galleryScrollUp.disabled = true;

        galleryScrollDown.disabled = true;

        galleryScrollThumb.setAttribute(
            "aria-valuenow",
            "0"
        );

        return;
    }

    galleryScrollThumb.hidden = false;

    const thumbHeight = Math.min(

        trackHeight,

        Math.max(
            16,
            (visibleHeight / totalHeight) * trackHeight
        )

    );

    galleryScrollThumb.style.height =
        `${thumbHeight}px`;

    const availableTrack =
        trackHeight - thumbHeight;

    const scrollPercentage =
        galleryGrid.scrollTop / maximumScroll;

    const thumbPosition =
        scrollPercentage * availableTrack;

    galleryScrollThumb.style.top =
        `${thumbPosition}px`;

    galleryScrollThumb.setAttribute(

        "aria-valuenow",

        Math.round(scrollPercentage * 100)

    );

    galleryScrollUp.disabled =
        galleryGrid.scrollTop <= 1;

    galleryScrollDown.disabled =

        galleryGrid.scrollTop >= maximumScroll - 1;

}

galleryGrid.addEventListener(

    "scroll",

    updateScrollbar,

    { passive: true }

);

function getGalleryRowHeight() {

    const firstThumbnail =
        galleryGrid.querySelector(".fp-thumbnail");

    if (!firstThumbnail) {

        return 0;

    }

    const rowGap = parseFloat(

        getComputedStyle(galleryGrid).rowGap

    ) || 0;

    return firstThumbnail.offsetHeight + rowGap;
}

galleryScrollUp.addEventListener("click", () => {

    galleryGrid.scrollBy({

        top: -getGalleryRowHeight(),

        behavior: "smooth"
    });
});

galleryScrollDown.addEventListener("click", () => {

    galleryGrid.scrollBy({

        top: getGalleryRowHeight(),

        behavior: "smooth"
    });
});

let isDraggingScrollbar = false;

let dragStartY = 0;

let dragStartScroll = 0;

galleryScrollThumb.addEventListener(

    "pointerdown",

    (event) => {

        event.preventDefault();

        event.stopPropagation();

        isDraggingScrollbar = true;

        dragStartY = event.clientY;

        dragStartScroll = galleryGrid.scrollTop;

        galleryScrollThumb.setPointerCapture(

            event.pointerId

        );
    }
);

galleryScrollThumb.addEventListener(

    "pointermove",

    (event) => {

        if (!isDraggingScrollbar) {

            return;

        }

        const trackHeight =
            galleryScrollTrack.clientHeight;

        const thumbHeight =
            galleryScrollThumb.offsetHeight;

        const availableTrack =
            trackHeight - thumbHeight;

        const maximumScroll =

            galleryGrid.scrollHeight -
            galleryGrid.clientHeight;


        if (availableTrack <= 0) {

            return;

        }


        const distanceMoved =
            event.clientY - dragStartY;

        const scrollDistance =

            (distanceMoved / availableTrack)
            * maximumScroll;


        galleryGrid.scrollTop =

            dragStartScroll + scrollDistance;

    }

);

function stopDraggingScrollbar() {

    isDraggingScrollbar = false;

}

galleryScrollThumb.addEventListener(

    "pointerup",

    stopDraggingScrollbar

);

galleryScrollThumb.addEventListener(

    "pointercancel",

    stopDraggingScrollbar

);

galleryScrollThumb.addEventListener(

    "lostpointercapture",

    stopDraggingScrollbar

);

galleryScrollTrack.addEventListener(

    "pointerdown",

    (event) => {

        if (galleryScrollThumb.hidden) {

            return;

        }

        if (event.target === galleryScrollThumb) {

            return;

        }

        const trackRect =

            galleryScrollTrack.getBoundingClientRect();

        const thumbHeight =
            galleryScrollThumb.offsetHeight;

        const availableTrack =

            trackRect.height - thumbHeight;

        const maximumScroll =

            galleryGrid.scrollHeight -
            galleryGrid.clientHeight;


        if (availableTrack <= 0) {

            return;

        }

        const clickedPosition =

            event.clientY -
            trackRect.top -
            thumbHeight / 2;


        const percentage = Math.max(

            0,

            Math.min(
                1,
                clickedPosition / availableTrack
            )

        );


        galleryGrid.scrollTop =

            percentage * maximumScroll;

    }
);

galleryScrollThumb.addEventListener(

    "keydown",

    (event) => {

        if (event.key === "ArrowUp") {

            event.preventDefault();

            galleryGrid.scrollTop -=
                getGalleryRowHeight();

        }

        if (event.key === "ArrowDown") {

            event.preventDefault();

            galleryGrid.scrollTop +=
                getGalleryRowHeight();

        }

        if (event.key === "Home") {

            event.preventDefault();

            galleryGrid.scrollTop = 0;

        }

        if (event.key === "End") {

            event.preventDefault();

            galleryGrid.scrollTop =
                galleryGrid.scrollHeight;

        }

    }

);

function isMobileLayout() {

    return window.matchMedia(

        "(max-width: 768px), " +

        "(max-width: 1024px) and (orientation: portrait)"

    ).matches;

}


function fitAboutText() {

    if (isMobileLayout()) {

        projectDescription.style.fontSize = "16px";

        return;

    }

    if (!projectDescription.textContent.trim()) {

        projectDescription.style.fontSize = "";

        return;

    }

    const availableHeight =
        projectDescription.clientHeight;

    if (availableHeight <= 0) {

        return;

    }

    const responsiveUnit = Math.min(

        window.innerWidth / 100,

        window.innerHeight / 56.25

    );

    let minimumSize = 11;

    let maximumSize = Math.max(

        minimumSize,

        Math.min(32, responsiveUnit * 1.8)

    );


    let bestSize = minimumSize;

    for (let attempt = 0; attempt < 16; attempt++) {

        const testSize =

            (minimumSize + maximumSize) / 2;


        projectDescription.style.fontSize =

            `${testSize}px`;


        if (

            projectDescription.scrollHeight

            <= availableHeight + 1

        ) {

            bestSize = testSize;

            minimumSize = testSize;

        } else {

            maximumSize = testSize;

        }
    }

    projectDescription.style.fontSize =

        `${Math.floor(bestSize * 10) / 10}px`;
}

document.addEventListener("keydown", (event) => {

    if (

        event.target.tagName === "SELECT" ||

        event.target.tagName === "INPUT" ||

        event.target.tagName === "TEXTAREA" ||

        event.target === galleryScrollThumb ||

        event.target.isContentEditable

    ) {

        return;

    }


    if (

        event.ctrlKey ||

        event.altKey ||

        event.metaKey ||

        currentImages.length === 0

    ) {

        return;

    }


    if (event.key === "ArrowLeft") {

        event.preventDefault();

        showImage(currentImageIndex - 1);

    }


    if (event.key === "ArrowRight") {

        event.preventDefault();

        showImage(currentImageIndex + 1);

    }


    if (event.key === "Escape" && imageLightbox.open) {

        imageLightbox.close();

    }

});

window.addEventListener("resize", () => {

    fitAboutText();

    updateScrollbar();

});

const layoutObserver = new ResizeObserver(() => {

    fitAboutText();

    updateScrollbar();

});

layoutObserver.observe(galleryGrid);

layoutObserver.observe(projectDescription);

layoutObserver.observe(galleryScrollTrack);

if (document.fonts) {

    document.fonts.ready.then(() => {

        fitAboutText();

        updateScrollbar();

    });
}

loadProject("camp-slaughter");