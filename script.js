document.addEventListener("DOMContentLoaded", () => {

  function clamp(v) {
    return Math.max(0, Math.min(100, v));
  }

  function createCharacter() {
    let water = 100;
    let food = 100;
    let energy = 100;
    let alive = true;

    return {
      getWater: () => water,
      getFood: () => food,
      getEnergy: () => energy,
      isAlive: () => alive,

      drink() {
        if (!alive) return;
        water = clamp(water + 15);
      },

      eat() {
        if (!alive) return;
        food = clamp(food + 12);
      },

      rest() {
        if (!alive) return;
        energy = clamp(energy + 18);
      },

      tick() {
        if (!alive) return;

        water = clamp(water - 8);
        food = clamp(food - 7);
        energy = clamp(energy - 6);

        if (water === 0 || food === 0 || energy === 0) {
          alive = false;
        }
      }
    };
  }

  const character = createCharacter();

  const waterEl = document.querySelector("#water .count");
  const foodEl = document.querySelector("#food .count");
  const energyEl = document.querySelector("#energy .count");

  const drinkBtn = document.getElementById("drink");
  const eatBtn = document.getElementById("eat");
  const restBtn = document.getElementById("rest");

  function updateUI() {
    waterEl.textContent = character.getWater();
    foodEl.textContent = character.getFood();
    energyEl.textContent = character.getEnergy();

    if (!character.isAlive()) {
      alert("Shadow Fiend умер 💀");
      clearInterval(gameInterval);
    }
  }

  drinkBtn.onclick = () => { character.drink(); updateUI(); };
  eatBtn.onclick = () => { character.eat(); updateUI(); };
  restBtn.onclick = () => { character.rest(); updateUI(); };

  function gameTick() {
    character.tick();
    updateUI();
  }

  const gameInterval = setInterval(gameTick, 1000);

  updateUI();
});