// Meu Blog - posts renderizados por JavaScript, com busca simples.

const posts = [
  {
    titulo: "Minha primeira aula de Node.js",
    data: "2026-12-10",
    tags: ["JavaScript", "Node"],
    texto: "Variáveis, funções, arrays e objetos: os primeiros passos " +
      "para rodar JavaScript fora do navegador.",
  },
  {
    titulo: "Dominando a IDE Java",
    data: "2026-12-10",
    tags: ["Java", "DIO"],
    texto: "Arrays, ordenação e programação orientada a objetos com a " +
      "classe Aluno: média e situação de cada aluno da turma.",
  },
  {
    titulo: "Segurança de dados com ciência de dados",
    data: "2026-12-10",
    tags: ["Python", "Segurança"],
    texto: "Uma trilha em 6 passos: detecção de ataques em logs, pandas, " +
      "Isolation Forest, séries temporais, alertas e classificação.",
  },
  {
    titulo: "Programas em C++ para segurança",
    data: "2026-12-10",
    tags: ["C++", "Segurança"],
    texto: "Monitor de integridade de arquivos, rate limiter anti-brute " +
      "force e sinalizador de banco de dados exposto.",
  },
];

function formatarData(iso) {
  const [ano, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
}

function renderizar(lista) {
  const secao = document.getElementById("posts");
  const aviso = document.getElementById("sem-resultado");
  secao.innerHTML = "";
  aviso.hidden = lista.length > 0;

  for (const post of lista) {
    const artigo = document.createElement("article");
    artigo.className = "post";
    const tags = post.tags.map((t) => `<span class="tag">${t}</span>`).join("");
    artigo.innerHTML =
      `<h2>${post.titulo}</h2>` +
      `<p class="data">${formatarData(post.data)}</p>` +
      `<p>${post.texto}</p><p>${tags}</p>`;
    secao.appendChild(artigo);
  }
}

function buscar(termo) {
  const t = termo.trim().toLowerCase();
  if (!t) return posts;
  return posts.filter((p) =>
    p.titulo.toLowerCase().includes(t) ||
    p.texto.toLowerCase().includes(t) ||
    p.tags.some((tag) => tag.toLowerCase().includes(t))
  );
}

// So roda no navegador (no Node, serve para o teste de sintaxe).
if (typeof document !== "undefined") {
  renderizar(posts);
  document.getElementById("busca").addEventListener("input", (evento) => {
    renderizar(buscar(evento.target.value));
  });
}
