document.addEventListener("DOMContentLoaded", () => {
  // Select all products (the cards)
  const products = document.querySelectorAll(".card-body");
  const totalPriceEl = document.querySelector(".total");

  // Function to update total price
  function updateTotal() {
    let total = 0;

    // Loop through all current cards
    document.querySelectorAll(".card-body .card").forEach(card => {
      const quantityEl = card.querySelector(".quantity");
      const unitPriceEl = card.querySelector(".unit-price");
      const quantity = parseInt(quantityEl.textContent);
      const price = parseFloat(unitPriceEl.textContent.replace(" $", ""));
      total += quantity * price;
    });

    totalPriceEl.textContent = total + " $";
  }

  // Attach event listeners to each product card
  products.forEach(product => {
    const card = product.querySelector(".card");
    if (!card) return; // Skip if card is missing

    const plusBtn = card.querySelector(".fa-plus-circle");
    const minusBtn = card.querySelector(".fa-minus-circle");
    const deleteBtn = card.querySelector(".fa-trash-alt");
    const likeBtn = card.querySelector(".fa-heart");
    const quantityEl = card.querySelector(".quantity");

    // Increase quantity
    plusBtn.addEventListener("click", () => {
      quantityEl.textContent = parseInt(quantityEl.textContent) + 1;
      updateTotal();
    });

    // Decrease quantity
    minusBtn.addEventListener("click", () => {
      const qty = parseInt(quantityEl.textContent);
      if (qty > 0) {
        quantityEl.textContent = qty - 1;
        updateTotal();
      }
    });

    // Delete product (removes the entire card)
    deleteBtn.addEventListener("click", () => {
      card.remove();
      updateTotal();
    });

    // Toggle heart color
    likeBtn.addEventListener("click", () => {
      likeBtn.classList.toggle("liked");
    });
  });

  // Initialize total price
  updateTotal();
});