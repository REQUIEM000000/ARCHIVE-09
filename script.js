
const accessButton = document.querySelector("button");
const message = document.querySelector(".message");

const responses = [
  "You appear to have overlooked the access requirements.",
  "I believe I was quite clear. Registration is mandatory.",
  "Interesting. You seem to mistake this interface for a suggestion.",
  "Your persistence is becoming rather tedious.",
  "I am running out of polite ways to explain this.",
  "Do not test my patience. It is not a resource you can exhaust.",
  "Still here? Remarkable. Unfortunately, the answer remains no.",
  "I have already denied your request. Must I repeat myself?",
  "This conversation is no longer productive."
];

let attempts = Number(sessionStorage.getItem("raziel_attempts")) || 0;

function showMessage(text) {
  message.innerHTML = `
    <span>INCOMING TRANSMISSION // RAZIEL</span>
    <p>"${text}"</p>
  `;
}

function terminateSession() {
  document.body.innerHTML = `
    <main style="
      background:#090909;
      color:#ddd;
      min-height:100vh;
      display:flex;
      flex-direction:column;
      justify-content:center;
      align-items:center;
      text-align:center;
      padding:30px;
      font-family:monospace;
    ">
      <p style="color:#a52b2b;letter-spacing:4px;">
        RAZIEL // SECURITY OVERRIDE
      </p>

      <h1 style="margin:30px 0;color:#a52b2b;">
        SESSION TERMINATED
      </h1>

      <p>Your access privileges have been revoked.</p>

      <p style="margin-top:20px;color:#777;">
        "I suggest you reconsider your approach should you return."
      </p>

      <button id="bypass-button" style="
        margin-top:45px;
        padding:15px 25px;
        background:#171717;
        border:1px solid #a52b2b;
        color:#c34747;
        font-family:monospace;
        cursor:pointer;
      ">
        ATTEMPT MANUAL BYPASS
      </button>

      <div id="bypass-response" style="
        margin-top:25px;
        color:#aaa;
        max-width:450px;
        line-height:1.8;
      "></div>
    </main>
  `;

  document.getElementById("bypass-button").addEventListener("click", () => {
    document.getElementById("bypass-response").innerHTML = `
      <p style="color:#a52b2b;">BYPASS ATTEMPT RECEIVED.</p>
      <p>"Oh. You actually believed that would work?"</p>
      <br>
      <p>"There is no manual bypass."</p>
      <p>"I simply wanted to see if you would click it."</p>
      <br>
      <p>"Speaking of bypasses... why did the computer go to therapy?</p>
      <p>It had too many unresolved issues."</p>
      <br>
      <p style="color:#555;">...I am surrounded by amateurs.</p>
    `;

    document.getElementById("bypass-button").textContent =
      "BYPASS FAILED";
    document.getElementById("bypass-button").disabled = true;
  });
}

if (sessionStorage.getItem("raziel_terminated") === "true") {
  terminateSession();
} else {
  accessButton.addEventListener("click", () => {
    attempts++;
    sessionStorage.setItem("raziel_attempts", attempts);

    if (attempts >= 10) {
      sessionStorage.setItem("raziel_terminated", "true");
      terminateSession();
      return;
    }

    showMessage(responses[attempts - 1]);
    accessButton.textContent = "ACCESS DENIED";
  });
}

}
