const cor = document.querySelector('[data-js="mudar-cor"]');
const cores = ["bg-green", "bg-yellow", "bg-white", "bg-blue"];
let corAtual = null;

const mudarCor = () => {
  let novaCor;

  do {
    novaCor = cores[Math.floor(Math.random() * cores.length)];
  } while (novaCor === corAtual);

  if (corAtual) {
    document.body.classList.remove(corAtual);
  }
  document.body.classList.add(novaCor);
  corAtual = novaCor;

  document.body.style.backgroundColor = `${corAtual}`;
  cor.textContent = `A cor atual é: ${corAtual.toUpperCase().slice(3)}`;
  console.log(novaCor, corAtual);
  setTimeout(mudarCor, 2000);
};
mudarCor();
