
document.addEventListener("DOMContentLoaded", function () {

  const homepage = document.getElementById("homepage");
  const portal = document.getElementById("access-portal");

  const accessButton = document.getElementById("access-button");
  const registerButton = document.getElementById("register-button");
  const loginButton = document.getElementById("login-button");
  const returnButton = document.getElementById("return-button");

  const portalMessage = document.getElementById("portal-message");

  if (!homepage || !portal || !accessButton) {
    console.error("RAZIEL: Required interface elements are missing.");
    return;
  }

  accessButton.addEventListener("click", function () {
    homepage.hidden = true;
    portal.hidden = false;

    portalMessage.innerHTML = `
      <span>INCOMING TRANSMISSION // RAZIEL</span>
      <p>"Welcome to the identity verification terminal."</p>
      <p>"How shall we identify you?"</p>
    `;
  });

  registerButton.addEventListener("click", function () {
    portalMessage.innerHTML = `
      <span>RAZIEL // REGISTRATION</span>
      <p>"A new identity, then. Interesting."</p>
      <p>"Registration protocols are being prepared."</p>
    `;
  });

  loginButton.addEventListener("click", function () {
    portalMessage.innerHTML = `
      <span>RAZIEL // IDENTIFICATION</span>
      <p>"Returning, are we?"</p>
      <p>"Identity verification is not yet connected."</p>
    `;
  });

  returnButton.addEventListener("click", function () {
    portal.hidden = true;
    homepage.hidden = false;
  });

});
