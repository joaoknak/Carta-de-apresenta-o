const dateElement = document.querySelector("#current-date");
const printButton = document.querySelector(".print-button");

const formattedDate = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric"
}).format(new Date());

dateElement.textContent = `Carta de apresentação - ${formattedDate}`;

printButton.addEventListener("click", () => {
  window.print();
});
