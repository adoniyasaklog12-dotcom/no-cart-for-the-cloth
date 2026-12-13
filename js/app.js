const items = document.querySelectorAll(".item, .highlight");
const sections = document.querySelectorAll(".collection-products [id]");
const links = document.querySelectorAll(".chips a");
const year = document.querySelector("[data-year]");
const productImages = document.querySelectorAll(".product-art img");

if (year) {
  year.textContent = new Date().getFullYear();
}

function openImageLightbox(image) {
  const overlay = document.createElement("div");
  const dialog = document.createElement("div");
  const enlargedImage = document.createElement("img");
  const closeButton = document.createElement("button");
  const previousOverflow = document.body.style.overflow;

  overlay.className = "image-lightbox";
  dialog.className = "image-lightbox-dialog";
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-label", "Product image");
  enlargedImage.className = "image-lightbox-image";
  enlargedImage.src = image.currentSrc || image.src;
  enlargedImage.alt = image.alt;
  closeButton.className = "image-lightbox-close";
  closeButton.type = "button";
  closeButton.textContent = "×";
  closeButton.setAttribute("aria-label", "Close image");
  dialog.append(enlargedImage, closeButton);
  overlay.append(dialog);
  document.body.append(overlay);
  document.body.style.overflow = "hidden";
  closeButton.focus();

  function closeLightbox() {
    overlay.remove();
    document.body.style.overflow = previousOverflow;
    image.focus();
    document.removeEventListener("keydown", handleKeydown);
  }

  function handleKeydown(event) {
    if (event.key === "Escape") {
      closeLightbox();
    }
  }

  closeButton.addEventListener("click", closeLightbox);
  overlay.addEventListener("click", function (event) {
    if (event.target === overlay) {
      closeLightbox();
    }
  });
  document.addEventListener("keydown", handleKeydown);
}

productImages.forEach(function (image) {
  image.tabIndex = 0;
  image.setAttribute("role", "button");
  image.setAttribute("aria-haspopup", "dialog");
  image.setAttribute("aria-label", "Enlarge image: " + image.alt);

  image.addEventListener("click", function () {
    openImageLightbox(image);
  });
  image.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openImageLightbox(image);
    }
  });
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(function (item) {
    item.classList.add("reveal");
    revealObserver.observe(item);
  });

  const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        links.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  }, { rootMargin: "-20% 0px -70% 0px" });

  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });
}