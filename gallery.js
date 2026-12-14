const galleryImages = {
    base: [
        "images/IMG_0541 Medium.jpeg",
        "images/IMG_0546 Medium.jpeg",
        "images/IMG_0574 Medium.jpeg",
        "images/IMG_0728 Medium.jpeg",
        "images/IMG_0730 Medium.jpeg",
        "images/IMG_0815 Medium.jpeg",
        "images/IMG_0818 Medium.jpeg",
        "images/IMG_0837 Medium.jpeg",
        "images/IMG_0843 Medium.jpeg",
        "images/IMG_0844 Medium.jpeg",
        "images/IMG_0848 Medium.jpeg",
        "images/IMG_0850 Medium.jpeg",
        "images/IMG_0968 Medium.jpeg",
        "images/IMG_0976 Medium.jpeg",
        "images/IMG_1256 Medium.jpeg",
        "images/IMG_0310 Medium.jpeg",
    ],

    edited: [
        "images/IMG_0250 Medium.jpeg",
    ],

    digital: [
        "Images/ScaryBird1.svg",
        "images/Brochure_Inside Medium.jpeg",
        "images/Brochure_Outside Medium.jpeg",
        "images/com_341_Poster_Concept2REVISED2 Medium.jpeg",
        "images/Com251Project3 Medium.jpeg"
    ]
};

const galleryType =
    document.body.dataset.gallery;

const currentImages =
    galleryImages[galleryType] || [];

let currentImageIndex = 0;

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

function loadGallery() {

    galleryGrid.innerHTML = "";

    galleryGrid.scrollTop = 0;

    currentImageIndex = 0;

    const hasImages = currentImages.length > 0;

    previousImage.disabled = !hasImages;

    nextImage.disabled = !hasImages;

    expandImage.disabled = !hasImages;

    fullscreenPrevious.disabled = !hasImages;

    fullscreenNext.disabled = !hasImages;

    if (!hasImages) {

        mainPreview.hidden = true;

        mainPreview.removeAttribute("src");

        updateScrollbar();

        return;

    }

    currentImages.forEach((imageSource, index) => {

        const thumbnailButton =
            document.createElement("button");

        thumbnailButton.type = "button";

        thumbnailButton.className = "gp-thumbnail";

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
            `${galleryType} image ${index + 1}`;

        thumbnailImage.loading = "lazy";


        thumbnailButton.appendChild(thumbnailImage);

        thumbnailButton.addEventListener("click", () => {

            showImage(index);

        });


        galleryGrid.appendChild(thumbnailButton);

    });

    showImage(0, false);

    requestAnimationFrame(updateScrollbar);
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
        `${galleryType} image ${currentImageIndex + 1}`;

    mainPreview.hidden = false;

    const thumbnails =
        galleryGrid.querySelectorAll(".gp-thumbnail");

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

        lightboxImage.alt =
            mainPreview.alt;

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

    }

    else if (thumbnailRect.top < galleryRect.top) {

        galleryGrid.scrollTop -=

            galleryRect.top -
            thumbnailRect.top;
    }
}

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

    const scrollPercentage = Math.max(
        0,
        Math.min(
            1,
            galleryGrid.scrollTop / maximumScroll
        )
    );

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
        galleryGrid.querySelector(".gp-thumbnail");

    if (!firstThumbnail) {

        return 0;
    }

    const rowGap = parseFloat(
        getComputedStyle(galleryGrid).rowGap
    ) || 0;

    return firstThumbnail.offsetHeight + rowGap;
}

function scrollGallery(direction) {

    const reducedMotion = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    ).matches;

    galleryGrid.scrollBy({

        top: direction * getGalleryRowHeight(),

        behavior: reducedMotion ? "auto" : "smooth"

    });

}

galleryScrollUp.addEventListener("click", () => {

    scrollGallery(-1);
});

galleryScrollDown.addEventListener("click", () => {

    scrollGallery(1);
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

document.addEventListener("keydown", (event) => {

    if (

        event.ctrlKey ||

        event.altKey ||

        event.metaKey ||

        event.target === galleryScrollThumb ||

        event.target.tagName === "INPUT" ||

        event.target.tagName === "SELECT" ||

        event.target.tagName === "TEXTAREA" ||

        event.target.isContentEditable ||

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

window.addEventListener(

    "resize",

    updateScrollbar
);

window.addEventListener(

    "load",

    updateScrollbar
);

if ("ResizeObserver" in window) {

    const galleryObserver = new ResizeObserver(() => {

        updateScrollbar();

    });

    galleryObserver.observe(galleryGrid);

    galleryObserver.observe(galleryScrollTrack);
}

if (document.fonts) {

    document.fonts.ready.then(updateScrollbar);
}

loadGallery();