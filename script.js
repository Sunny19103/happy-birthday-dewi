// =====================================
// ELEMENT HALAMAN
// =====================================

const cover = document.getElementById("cover");
const memories = document.getElementById("memories");
const timeline = document.getElementById("timeline");
const littleThings = document.getElementById("littleThings");
const birthdayLetter = document.getElementById("birthdayLetter");
const openLetterPage = document.getElementById("openLetterPage");
const finalPage = document.getElementById("finalPage");
const pageOrder = [cover, memories, timeline, littleThings, birthdayLetter, openLetterPage, finalPage];
const progress = document.getElementById("progress");

pageOrder.slice(1).forEach(() => progress.appendChild(document.createElement("span")));

function updateProgress(page) {
    const index = pageOrder.indexOf(page);
    progress.classList.toggle("visible", index > 0);

    [...progress.children].forEach((dot, n) => {
        dot.classList.toggle("active", n === index - 1);
        dot.classList.toggle("done", n < index - 1);
    });
}


// =====================================
// FUNGSI PINDAH HALAMAN
// =====================================

function showPage(currentPage, nextPage) {

    if (!currentPage || !nextPage) return;

    currentPage.classList.add("hidden");
    nextPage.classList.remove("hidden");
    nextPage.classList.remove("hidden");
    updateProgress(nextPage);
    nextPage.style.animation = "none";

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {

            nextPage.style.animation = "appear 0.8s ease";

            const heading = nextPage.querySelector("h1, h2");

            if (heading) {
                heading.setAttribute("tabindex", "-1");
                heading.focus({ preventScroll: true });
            }

        });
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =====================================
// COVER
// =====================================

document.getElementById("openBook").addEventListener("click", () => {
    showPage(cover, memories);
});


// =====================================
// CHAPTER ONE
// =====================================

document.getElementById("backButton").addEventListener("click", () => {
    showPage(memories, cover);
});

document.getElementById("nextButton").addEventListener("click", () => {
    showPage(memories, timeline);
});


// =====================================
// CHAPTER TWO
// =====================================

document.getElementById("previousTimeline").addEventListener("click", () => {
    showPage(timeline, memories);
});

document.getElementById("nextTimeline").addEventListener("click", () => {
    showPage(timeline, littleThings);
});


// =====================================
// CHAPTER THREE
// =====================================

document.getElementById("previousMemory").addEventListener("click", () => {
    showPage(littleThings, timeline);
});

document.getElementById("openLetterPageButton").addEventListener("click", () => {
    showPage(littleThings, birthdayLetter);
});


// =====================================
// CHAPTER FOUR
// =====================================

document.getElementById("previousChapter").addEventListener("click", () => {
    showPage(birthdayLetter, littleThings);
});


// =====================================
// OPEN SEPARATE LETTER PAGE
// =====================================

const revealLetter = document.getElementById("revealLetter");
const backToChapterFour = document.getElementById("backToChapterFour");

revealLetter.addEventListener("click", () => {

    showPage(birthdayLetter, openLetterPage);

});

backToChapterFour.addEventListener("click", () => {

    if (birthdaySong) {
        birthdaySong.pause();
        updateMusicButtons(false);
    }

    showPage(openLetterPage, birthdayLetter);

});


// =====================================
// MUSIC
// =====================================

const birthdaySong = document.getElementById("birthdaySong");
const playSong = document.getElementById("playSong");
const pauseSong = document.getElementById("pauseSong");
const songVolume = document.getElementById("songVolume");
const songNote = document.getElementById("songNote");


function updateMusicButtons(isPlaying) {

    playSong.textContent = isPlaying
        ? "Song Playing"
        : "Play Our Song";

    pauseSong.disabled = !isPlaying;

}


birthdaySong.volume = 0.5;


// PLAY SONG

playSong.addEventListener("click", async () => {

    try {

        await birthdaySong.play();

        updateMusicButtons(true);

        songNote.textContent =
            "Take your time and enjoy this little song.";

    } catch (error) {

        songNote.textContent =
            "The song couldn't be played. Please check your music file.";

    }

});


// PAUSE SONG

pauseSong.addEventListener("click", () => {

    birthdaySong.pause();

    updateMusicButtons(false);

    songNote.textContent =
        "The music is paused. You can play it again anytime.";

});


// SONG FINISHED

birthdaySong.addEventListener("ended", () => {

    updateMusicButtons(false);

    songNote.textContent =
        "Hope you enjoyed this little song.";

});


// VOLUME

songVolume.addEventListener("input", () => {

    birthdaySong.volume = Number(songVolume.value);

});


// =====================================
// FINAL PAGE
// =====================================

document.getElementById("finalButton").addEventListener("click", () => {

    showPage(openLetterPage, finalPage);

});


// =====================================
// READ AGAIN
// =====================================

document.getElementById("restartBook").addEventListener("click", () => {

    showPage(finalPage, cover);

});


// =====================================
// PHOTO LIGHTBOX
// =====================================

const photoLightbox = document.getElementById("photoLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const closeLightbox = document.getElementById("closeLightbox");

const memoryPhotos = document.querySelectorAll(".polaroid img");


function openPhoto(image, caption) {

    if (!image.complete || image.naturalWidth === 0) {
        return;
    }

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = caption;

    photoLightbox.classList.add("active");
    photoLightbox.setAttribute("aria-hidden", "false");

    document.body.classList.add("lightbox-open");

    closeLightbox.focus();

}


function closePhoto() {

    photoLightbox.classList.remove("active");
    photoLightbox.setAttribute("aria-hidden", "true");

    document.body.classList.remove("lightbox-open");

    lightboxImage.src = "";

}


// CLICK PHOTO

memoryPhotos.forEach((image) => {

    image.addEventListener("click", () => {

        const polaroid = image.closest(".polaroid");
        const caption = polaroid.querySelector(".photo-caption p");

        openPhoto(image, caption.textContent);

    });

});


// CLOSE BUTTON

closeLightbox.addEventListener("click", closePhoto);


// CLICK DARK AREA

photoLightbox.addEventListener("click", (event) => {

    if (event.target === photoLightbox) {
        closePhoto();
    }

});


// ESCAPE BUTTON

document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        photoLightbox.classList.contains("active")
    ) {
        closePhoto();
    }

});
document.addEventListener("keydown", (event) => {

    if (photoLightbox.classList.contains("active")) return;
    if (event.target.matches("input, audio")) return;

    const page = document.querySelector(".page:not(.hidden)");
    if (!page) return;

    let button = null;

    if (event.key === "ArrowRight") {
        button = page.querySelector(
            ".page-footer button:not(.secondary-button), .cover-content button, #revealLetter"
        );
    } else if (event.key === "ArrowLeft") {
        button = page.querySelector(".secondary-button");
    }

    if (button) button.click();

});