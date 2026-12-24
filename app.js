const records = new Set(["001", "893", "052", "531", "970", "319", "725"]);
const form = document.querySelector("#code-form");
const input = document.querySelector("#location-code");
const feedback = document.querySelector("#feedback");

input.addEventListener("input", () => {
  input.value = input.value.replace(/\\D/g, "").slice(0, 3);
  feedback.hidden = true;
});

function showFeedback(title, message, detail = "", isError = false) {
  feedback.hidden = false;
  feedback.className = isError ? "feedback error" : "feedback";
  feedback.replaceChildren();
  const heading = document.createElement("strong");
  heading.textContent = title;
  const body = document.createElement("div");
  body.textContent = message;
  feedback.append(heading, body);
  if (detail) {
    const sub = document.createElement("div");
    sub.className = "sub";
    sub.textContent = detail;
    feedback.append(sub);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const code = input.value.trim();

  if (!/^\\d{3}$/.test(code)) {
    showFeedback("INVALID CODE FORMAT", "Please enter the three digits printed on your postcard.", "LOCATION RECORDS REQUIRE EXACTLY THREE DIGITS.", true);
    input.focus();
    return;
  }

  if (code === "404") {
    showFeedback("ANOMALY RECORD RECOGNIZED", "FOREST NOT FOUND.", "This record is known to the archive. Its destination remains classified.", true);
    return;
  }

  if (!records.has(code)) {
    showFeedback("ERROR 404 // RECORD NOT FOUND", "No location record matches this code.", "Check the number on your postcard and try again.", true);
    return;
  }

  showFeedback("RECORD FOUND // " + code, "Location data verified. Your journey is being prepared.", "The destination name will remain hidden until you reach it.");
});
