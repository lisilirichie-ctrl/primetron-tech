const sendBtn = document.querySelector("#send-btn");
const formMsg = document.querySelector("#form-msg");

sendBtn.addEventListener("click", function() {
  const name = document.querySelector("#name").value;
  const email = document.querySelector("#email").value;
  const message = document.querySelector("#message").value;

  if (name === "" || email === "" || message === "") {
    formMsg.style.color = "red";
    formMsg.textContent = "❌ Please fill in all fields!";
    return;
  }

  formMsg.style.color = "cyan";
  formMsg.textContent = " Message sent! We'll get back to you soon.";

  document.querySelector("#name").value = "";
  document.querySelector("#email").value = "";
  document.querySelector("#message").value = "";
});