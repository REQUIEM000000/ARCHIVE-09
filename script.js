
const accessButton = document.querySelector("button");

accessButton.addEventListener("click", () => {
  const message = document.querySelector(".message");

  message.innerHTML = `
    <span>INCOMING TRANSMISSION // RAZIEL</span>
    <p>"Identity verification protocols are currently unavailable."</p>
    <p>"Please remain patient. I am examining your request."</p>
  `;

  accessButton.textContent = "REQUEST PENDING...";
  accessButton.disabled = true;
});

