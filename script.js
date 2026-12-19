const botao = document.getElementById("botao");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", () => {
  botao.style.display = "none";
  mensagem.classList.add("visivel");
  setInterval(criarCoracao, 300);
});

function criarCoracao() {
  const coracao = document.createElement("div");
  coracao.textContent = "❤️";
  coracao.classList.add("coracao");
  coracao.style.left = Math.random() * 100 + "vw";
  coracao.style.animationDuration = 3 + Math.random() * 3 + "s";
  document.body.appendChild(coracao);
  setTimeout(() => coracao.remove(), 6000);
}