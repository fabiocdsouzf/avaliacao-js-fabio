function arredondar(v) {
  return Math.round((v + Number.EPSILON) * 100) / 100;
}

function converterPreco(texto) {
  let t = texto.replace(/R\$/gi, "").replace(/\u00a0/g, " ").replace(/\s/g, "").trim();
  if (t.includes(",")) t = t.replace(/\./g, "").replace(",", ".");
  return Number(t);
}

function formatarReais(v) {
  return "R$ " + arredondar(v).toFixed(2).replace(".", ",");
}

function formatarData(d) {
  return String(d.getDate()).padStart(2, "0") + "/" +
         String(d.getMonth() + 1).padStart(2, "0") + "/" +
         d.getFullYear();
}

function mostrarErro(msg) {
  document.getElementById("erro").textContent = msg;
  document.getElementById("resultado").innerHTML = "";
}

function criarLinha(rotulo, valor, classe) {
  const p = document.createElement("p");
  if (classe) p.className = classe;
  p.innerHTML = `<strong>${rotulo}</strong><span>${valor}</span>`;
  return p;
}

function gerarResumo(cliente, cpf, produto, qtd, subtotal, desconto, frete, total) {
  const hoje = new Date();
  const venc = new Date(hoje);
  venc.setDate(hoje.getDate() + 30);

  const res = document.getElementById("resultado");
  res.innerHTML = "";
  res.appendChild(Object.assign(document.createElement("h2"), { textContent: "Resumo do pedido" }));

  res.appendChild(criarLinha("Cliente", cliente));
  res.appendChild(criarLinha("CPF", cpf));
  res.appendChild(criarLinha("Produto", produto));
  res.appendChild(criarLinha("Quantidade", qtd));
  res.appendChild(criarLinha("Subtotal", formatarReais(subtotal)));
  res.appendChild(criarLinha("Desconto", formatarReais(desconto)));
  res.appendChild(criarLinha("Frete", frete === 0 ? "Grátis" : formatarReais(frete)));
  res.appendChild(criarLinha("Total a pagar", formatarReais(total), "total"));
  res.appendChild(criarLinha("Emissão", formatarData(hoje)));
  res.appendChild(criarLinha("Vencimento", formatarData(venc)));
}

document.getElementById("form-pedido").addEventListener("submit", e => {
  e.preventDefault();

  const cliente = document.getElementById("cliente").value.trim();
  const cpf = document.getElementById("cpf").value.trim();
  const produto = document.getElementById("produto").value.trim();
  const precoTexto = document.getElementById("preco").value.trim();
  const qtd = Number(document.getElementById("quantidade").value);

  if (!cliente || !cpf || !produto || !precoTexto) {
    return mostrarErro("Preencha todos os campos.");
  }

  if (cpf.length !== 14 || !cpf.includes("-")) {
    return mostrarErro("CPF inválido.");
  }

  if (qtd <= 0) {
    return mostrarErro("A quantidade deve ser maior que zero.");
  }

  const preco = converterPreco(precoTexto);
  if (!isFinite(preco)) {
    return mostrarErro("Preencha todos os campos.");
  }

  const subtotal = arredondar(preco * qtd);
  const desconto = qtd >= 10 ? arredondar(subtotal * 0.1) : 0;
  const liquido = arredondar(subtotal - desconto);
  const frete = liquido >= 200 ? 0 : 15;
  const total = arredondar(liquido + frete);

  document.getElementById("erro").textContent = "";
  gerarResumo(cliente.toUpperCase(), cpf, produto, qtd, subtotal, desconto, frete, total);
});