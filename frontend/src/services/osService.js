const BASE_URL = "/api/os";

async function tratarResposta(resposta) {
  const dados = await resposta.json();
  if (!resposta.ok) {
    throw new Error(dados.erro || "Erro ao comunicar com o servidor.");
  }
  return dados;
}

export const osService = {
  async listar(busca = "", status = "Todos") {
    const parametros = new URLSearchParams({ busca, status });
    const resposta = await fetch(`${BASE_URL}?${parametros}`);
    return tratarResposta(resposta);
  },

  async buscarPorId(id) {
    const resposta = await fetch(`${BASE_URL}/${id}`);
    return tratarResposta(resposta);
  },

  async criar(dados) {
    const resposta = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });
    return tratarResposta(resposta);
  },

  async atualizar(id, dados) {
    const resposta = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });
    return tratarResposta(resposta);
  },

  async atualizarStatus(id, status) {
    const resposta = await fetch(`${BASE_URL}/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    return tratarResposta(resposta);
  },

  async statusOpcoes() {
    const resposta = await fetch(`${BASE_URL}/status-opcoes`);
    return tratarResposta(resposta);
  },

  async excluir(id) {
    const resposta = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
    if (!resposta.ok) {
      const dados = await resposta.json().catch(() => ({}));
      throw new Error(dados.erro || "Erro ao excluir.");
    }
  },
};
