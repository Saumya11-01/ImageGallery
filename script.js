// ====== FILTER BUTTON FUNCTIONALITY ======
const filterButtons = document.querySelectorAll(".filter-btn");
const imageItems = document.querySelectorAll(".img-item");

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        // remove active if exists
        const currentActive = document.querySelector(".filter-btn.active");
        if (currentActive) currentActive.classList.remove("active");

        // set clicked as active
        btn.classList.add("active");

        let filter = btn.getAttribute("data-filter");

        imageItems.forEach(item => {
            // show/hide based on class match
            if (filter === "all" || item.classList.contains(filter)) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });
});



// ====== LIGHTBOX FUNCTIONALITY ======
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const caption = document.getElementById("lightbox-caption");
const closeBtn = document.querySelector(".close-btn");

let currentIndex = 0;
let images = [...document.querySelectorAll(".img-item img")];

// Open lightbox
images.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentIndex = index;
        showLightbox();
    });
});

function showLightbox() {
    lightbox.style.display = "flex";
    lightboxImg.src = images[currentIndex].src;
    caption.textContent = images[currentIndex].dataset.caption;
}

// Close lightbox
closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
});


// Next / Prev buttons
document.getElementById("light-next").onclick = () => {
    currentIndex = (currentIndex + 1) % images.length;
    showLightbox();
};

document.getElementById("light-prev").onclick = () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showLightbox();
};
