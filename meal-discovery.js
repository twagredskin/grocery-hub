
(() => {

  let queue = [];
  let history = [];
  let current = null;
  let startX = 0;
  let startY = 0;

  const panel = document.getElementById(
    "discoveryPanel"
  );

  if (!panel || !window.MealUI) return;

  const styles = document.createElement("style");

  styles.textContent = `
    .discover-card {
      border-radius: 20px;
      overflow: hidden;
      border: 1px solid #dce5df;
      background: white;
      margin: 16px 0;
      touch-action: pan-y;
      transition: transform .2s;
    }

    .discover-photo {
      height: 220px;
      background: linear-gradient(
        135deg, #e4eee5, #b8d4bd
      );
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-size: 85px;
    }

    .discover-photo small {
      font-size: 12px;
      color: #42664b;
      margin-top: 10px;
    }

    .discover-content {
      padding: 20px;
    }

    .discover-content h2 {
      font-size: 25px;
      margin: 8px 0;
    }

    .discover-buttons {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin: 16px 0;
    }

    .discover-buttons button {
      padding: 18px 5px;
      border-radius: 15px;
      font-size: 15px;
      font-weight: bold;
    }

    .discover-no {
      background: #fbe4e4 !important;
      color: #b52e2e !important;
    }

    .discover-maybe {
      background: #fff0d0 !important;
      color: #946400 !important;
    }

    .discover-love {
      background: #dcefe1 !important;
      color: #216b45 !important;
    }

    .discover-icon {
      display: block;
      font-size: 28px;
      margin-bottom: 6px;
    }

    .discover-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 12px 0;
    }

    .discover-meta span {
      background: #edf3ee;
      padding: 7px 10px;
      border-radius: 20px;
      font-size: 12px;
    }

    .discover-price {
      font-size: 26px;
      color: #216b45;
      font-weight: bold;
    }

    .discover-hint {
      text-align: center;
      color: #777;
      font-size: 12px;
    }

    .discover-tools {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .discover-tools button {
      flex: 1;
    }
  `;

  document.head.appendChild(styles);

  function shuffle(items) {
    const result = [...items];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(
        Math.random() * (i + 1)
      );

      [result[i], result[j]] =
        [result[j], result[i]];
    }

    return result;
  }

  function mealIcon(meal) {
    const name = meal.name.toLowerCase();
    const protein = meal.protein.toLowerCase();

    if (name.includes("burger")) return "🍔";
    if (name.includes("pizza")) return "🍕";
    if (name.includes("taco")) return "🌮";
    if (name.includes("burrito")) return "🌯";
    if (name.includes("soup")) return "🍲";
    if (name.includes("salad")) return "🥗";
    if (name.includes("pasta")) return "🍝";
    if (name.includes("spaghetti")) return "🍝";
    if (name.includes("alfredo")) return "🍝";
    if (name.includes("sandwich")) return "🥪";
    if (protein.includes("chicken")) return "🍗";
    if (protein.includes("beef")) return "🥩";
    if (protein.includes("pork")) return "🍖";
    if (protein.includes("seafood")) return "🐟";
    if (protein.includes("shrimp")) return "🍤";
    if (protein.includes("salmon")) return "🐟";

    return "🍽️";
  }

  function portionCost(meal) {
    let total = 0;

    for (const [id, qty] of
      Object.entries(meal.ingredients)) {

      const product = SmartPlanner.getProduct(id);

      total +=
        qty / product.packageSize * product.price;
    }

    return total;
  }

  function open() {

    const preferencesPanel =
      document.getElementById("preferencesPanel");

    if (preferencesPanel) {
      preferencesPanel.style.display = "none";
    }

    queue = shuffle(
      SmartPlanner.availableMeals().filter(
        meal =>
          SmartPlanner.getRating(meal.id)
          === "unrated"
      )
    );

    history = [];
    current = queue.shift() || null;

    panel.style.display = "block";

    draw();

    panel.scrollIntoView({
      behavior: "smooth"
    });
  }

  function draw() {

    const rated = mealDatabase.filter(
      meal =>
        SmartPlanner.getRating(meal.id)
        !== "unrated"
    ).length;

    const progress =
      rated / mealDatabase.length * 100;

    panel.innerHTML = `
      <h2>Discover Meals</h2>

      <p>
        ${rated} of ${mealDatabase.length}
        meals rated
      </p>

      <div class="meal-progress">
        <div style="width:${progress}%"></div>
      </div>

      ${current ? `
        <div class="discover-card"
          id="swipeMealCard">

          <div class="discover-photo">
            ${mealIcon(current)}
            <small>Meal illustration</small>
          </div>

          <div class="discover-content">

            <h2>${esc(current.name)}</h2>

            <div class="discover-meta">
              <span>⏱ ${current.minutes} min</span>
              <span>${esc(current.cuisine)}</span>
              <span>👥 Serves ${current.servings}</span>
            </div>

            <p>
              ${esc(
                current.sides.join(", ")
                || "Complete meal"
              )}
            </p>

            <div class="discover-price">
              ${money(portionCost(current))}
            </div>

            <small>
              Estimated cost of ingredients used.
              Full grocery packages may cost more.
            </small>

            <details class="meal-details">
              <summary>View recipe</summary>

              <h4>Ingredients</h4>

              <ul>
                ${Object.entries(current.ingredients)
                  .map(([id, qty]) => {
                    const p =
                      SmartPlanner.getProduct(id);

                    return `
                      <li>
                        ${esc(p.name)}:
                        ${qty} ${esc(p.unit)}
                      </li>
                    `;
                  }).join("")}
              </ul>

              <h4>Instructions</h4>

              <ol>
                ${current.instructions.map(step =>
                  `<li>${esc(step)}</li>`
                ).join("")}
              </ol>
            </details>

          </div>
        </div>

        <div class="discover-hint">
          ← Swipe left to dislike ·
          Swipe right to love →
        </div>

        <div class="discover-buttons">

          <button class="discover-no"
            onclick="MealDiscovery.rate('dislike')">
            <span class="discover-icon">✕</span>
            Dislike
          </button>

          <button class="discover-maybe"
            onclick="MealDiscovery.rate('maybe')">
            <span class="discover-icon">−</span>
            Maybe
          </button>

          <button class="discover-love"
            onclick="MealDiscovery.rate('love')">
            <span class="discover-icon">♥</span>
            Love
          </button>

        </div>

      ` : `
        <div class="meal-card">
          <h3>You're all caught up!</h3>
          <p>No more unrated meals match
            your current preferences.</p>
        </div>
      `}

      <div class="discover-tools">

        <button class="secondary"
          ${history.length ? "" : "disabled"}
          onclick="MealDiscovery.undo()">
          ↶ Undo
        </button>

        <button class="secondary"
          ${current ? "" : "disabled"}
          onclick="MealDiscovery.skip()">
          Skip →
        </button>

        <button class="secondary"
          onclick="MealDiscovery.close()">
          Close
        </button>

      </div>
    `;

    attachSwipe();
  }

  function rate(rating) {
    if (!current) return;

    history.push({
      meal: current,
      previous: SmartPlanner.getRating(current.id)
    });

    MealUI.rate(current.id, rating);

    current = queue.shift() || null;

    draw();
  }

  function undo() {
    const previous = history.pop();

    if (!previous) return;

    if (previous.previous === "unrated") {
      MealUI.clearRating(previous.meal.id);
    } else {
      MealUI.rate(
        previous.meal.id,
        previous.previous
      );
    }

    if (current) queue.unshift(current);

    current = previous.meal;

    draw();
  }

  function skip() {
    if (!current || !queue.length) return;

    queue.push(current);
    current = queue.shift();

    draw();
  }

  function close() {
    panel.style.display = "none";
  }

  function attachSwipe() {

    const card =
      document.getElementById("swipeMealCard");

    if (!card) return;

    card.addEventListener("touchstart", event => {
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
    }, { passive: true });

    card.addEventListener("touchmove", event => {

      const dx =
        event.touches[0].clientX - startX;

      const dy =
        event.touches[0].clientY - startY;

      if (Math.abs(dx) > Math.abs(dy) &&
          Math.abs(dx) > 20) {

        card.style.transform =
          `translateX(${dx * 0.4}px)
           rotate(${dx * 0.025}deg)`;
      }
    }, { passive: true });

    card.addEventListener("touchend", event => {

      const dx =
        event.changedTouches[0].clientX - startX;

      const dy =
        event.changedTouches[0].clientY - startY;

      card.style.transform = "";

      if (Math.abs(dx) < Math.abs(dy)) return;

      if (dx > 85) rate("love");
      if (dx < -85) rate("dislike");

    }, { passive: true });

    // Desktop mouse drag: mirror touch swipes without interfering with phone gestures.
    let mouseStart = null;
    card.addEventListener("pointerdown", event => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      mouseStart = event.clientX;
      card.setPointerCapture(event.pointerId);
    });
    card.addEventListener("pointermove", event => {
      if (mouseStart === null || event.pointerType !== "mouse") return;
      const dx = event.clientX - mouseStart;
      card.style.transform = "translateX(" + (dx * .4) + "px) rotate(" + (dx * .025) + "deg)";
    });
    card.addEventListener("pointerup", event => {
      if (mouseStart === null || event.pointerType !== "mouse") return;
      const dx = event.clientX - mouseStart;
      mouseStart = null;
      card.style.transform = "";
      if (dx > 85) rate("love");
      else if (dx < -85) rate("dislike");
    });
    card.addEventListener("pointercancel", () => {
      mouseStart = null;
      card.style.transform = "";
    });

    card.addEventListener("touchcancel", () => {
      card.style.transform = "";
    });
  }

  window.MealDiscovery = {
    open,
    rate,
    undo,
    skip,
    close
  };

  window.MealUI.openDiscovery = open;

})();
