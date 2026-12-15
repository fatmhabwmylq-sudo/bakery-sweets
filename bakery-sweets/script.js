const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".card[data-category]");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.category;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    menuCards.forEach((card) => {
      const matches = selected === "all" || card.dataset.category === selected;
      card.classList.toggle("hidden", !matches);
    });
  });
});

const orderForm = document.getElementById("order-form");
const formMessage = document.getElementById("form-message");

if (orderForm && formMessage) {
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent = "تم استلام طلبك بنجاح، سنتواصل معك قريباً.";
    orderForm.reset();
  });
}