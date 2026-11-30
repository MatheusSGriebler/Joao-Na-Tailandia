const donationArea = document.getElementById("doar");
const message = document.getElementById("msg");
const pixKey = "joaogabi.lr@gmail.com";
const defaultMessage = "Clique para copiar a chave PIX.";
let resetMessageTimer;

async function copyPixKey() {
  let copied = false;

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(pixKey);
      copied = true;
    } else {
      const field = document.createElement("textarea");
      field.value = pixKey;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.append(field);
      field.select();
      copied = document.execCommand("copy");
      field.remove();
    }
  } catch {
    copied = false;
  }

  message.textContent = copied
    ? "Chave Pix copiada! Obrigado por ajudar 🙏"
    : `Não foi possível copiar. Chave Pix: ${pixKey}`;
  message.classList.toggle("pix-copiado", copied);
  message.classList.toggle("pix-erro", !copied);

  clearTimeout(resetMessageTimer);
  resetMessageTimer = setTimeout(() => {
    message.textContent = defaultMessage;
    message.classList.remove("pix-copiado", "pix-erro");
  }, 5000);
}

donationArea.addEventListener("click", copyPixKey);
donationArea.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    copyPixKey();
  }
});
