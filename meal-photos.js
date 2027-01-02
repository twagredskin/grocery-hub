
(() => {

  const photoMap = {
    "Garlic Butter Steak Bites": "steak-bites.jpg",
    "Homemade Smash Burgers": "smash-burgers.jpg",
    "Chicken Alfredo": "chicken-alfredo.jpg",
    "Honey Garlic Chicken": "honey-garlic-chicken.jpg"
  };

  const styles = document.createElement("style");

  styles.textContent = `
    .meal-food-photo {
      width: 100%;
      height: 200px;
      object-fit: cover;
      border-radius: 12px;
      display: block;
      margin-bottom: 12px;
    }

    .discover-photo {
      position: relative;
      overflow: hidden;
    }

    .discover-photo .meal-food-photo {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border-radius: 0;
      margin: 0;
    }

    @media (min-width: 700px) {
      .meal-food-photo {
        height: 260px;
      }

      .discover-photo {
        height: 300px;
      }
    }
  `;

  document.head.appendChild(styles);

  function getPhoto(name) {
    const filename = photoMap[name];

    return filename
      ? "./images/" + filename
      : null;
  }

  function addPhoto(container, name, discovery) {

    if (!container || !name) return;

    const url = getPhoto(name);

    if (!url) return;

    if (container.dataset.photoAttempt === url || container.dataset.photoAttempt === "missing:" + url) {
      return;
    }

    container.dataset.photoAttempt = url;

    const image = document.createElement("img");

    image.className = "meal-food-photo";
    image.alt = name;
    image.loading = discovery ? "eager" : "lazy";
    image.decoding = "async";

    image.addEventListener("error", () => {
      image.remove();
      container.dataset.photoAttempt = "missing:" + url;
    });

    image.src = url;

    container.prepend(image);
  }

  function updatePhotos() {

    document.querySelectorAll(
      "#recipeList .meal-card, " +
      "#planResult .meal-card"
    ).forEach(card => {

      const heading = card.querySelector("h3");

      if (!heading) return;

      addPhoto(
        card,
        heading.textContent.trim(),
        false
      );
    });

    const discoveryCard =
      document.getElementById("swipeMealCard");

    if (discoveryCard) {

      const heading =
        discoveryCard.querySelector(
          ".discover-content h2"
        );

      const photoArea =
        discoveryCard.querySelector(
          ".discover-photo"
        );

      if (heading && photoArea) {
        addPhoto(
          photoArea,
          heading.textContent.trim(),
          true
        );
      }
    }
  }

  let scheduled = false;

  const observer = new MutationObserver(() => {

    if (scheduled) return;

    scheduled = true;

    requestAnimationFrame(() => {
      scheduled = false;
      updatePhotos();
    });
  });

  [
    "recipeList",
    "planResult",
    "discoveryPanel"
  ].forEach(id => {

    const target = document.getElementById(id);

    if (target) {
      observer.observe(target, {
        childList: true,
        subtree: true
      });
    }
  });

  window.MealPhotos = {
    photoMap,
    getPhoto,
    updatePhotos
  };

  updatePhotos();

})();
