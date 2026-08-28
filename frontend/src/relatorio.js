function formatarMoeda(valor) {
  if (valor === null || valor === undefined) return "-";
  return "R$ " + Number(valor).toLocaleString("pt-BR", { minimumFractionDigits: 2 });
}

function formatarData(valor) {
  if (!valor) return "-";
  return new Date(valor).toLocaleDateString("pt-BR");
}

const TITULOS = {
  todos: "Relatório Geral",
  abertas: "Relatório - Ordens em Aberto",
  concluidas: "Relatório - Ordens Concluídas",
};

function montarLinhas(dados) {
  if (dados.length === 0) {
    return `<tr><td colspan="10" class="vazio">Nenhum registro encontrado.</td></tr>`;
  }
  return dados
    .map(
      (os) => `
      <tr>
        <td>#${os.id}</td>
        <td>${os.cliente || ""}</td>
        <td>${os.contato || "-"}</td>
        <td>${os.movel_desejado || "-"}</td>
        <td>${os.tecido_f || "-"}</td>
        <td>${os.tecido_t || "-"}</td>
        <td>${os.status}</td>
        <td>${formatarMoeda(os.valor_total)}</td>
        <td>${formatarMoeda(os.sinal_pago)}</td>
        <td>${formatarData(os.data_entrada)}</td>
      </tr>`
    )
    .join("");
}

export function gerarRelatorio(tipo, dados) {
  const geradoEm = new Date().toLocaleString("pt-BR");
  const totalValor = dados.reduce((soma, os) => soma + Number(os.valor_total || 0), 0);
  const totalSinal = dados.reduce((soma, os) => soma + Number(os.sinal_pago || 0), 0);

  const html = `<!doctype html>
<html lang="pt-br">
<head>
<meta charset="utf-8">
<title>${TITULOS[tipo]}</title>
<style>
  * { font-family: "Segoe UI", Arial, Helvetica, sans-serif; box-sizing: border-box; }
  body { padding: 30px; color: #222; }
  h1 { font-size: 18px; margin-bottom: 2px; }
  .subtitulo { color: #666; font-size: 12px; margin-bottom: 20px; }
  table { width: 100%; border-collapse: collapse; margin-top: 10px; }
  th, td { text-align: left; padding: 8px 10px; font-size: 12px; border-bottom: 1px solid #ddd; }
  th { text-transform: uppercase; color: #666; font-size: 10px; }
  .vazio { text-align: center; color: #999; padding: 20px !important; }
  .resumo { display: flex; gap: 40px; margin-bottom: 16px; }
  .resumo div { font-size: 12px; color: #666; }
  .resumo b { display: block; font-size: 18px; color: #222; }
  .botao-imprimir {
    margin-bottom: 20px; padding: 8px 16px; border-radius: 6px; border: none;
    background: #333; color: white; cursor: pointer; font-weight: bold; font-size: 13px;
  }
  @media print {
    .botao-imprimir { display: none; }
  }
</style>
</head>
<body>
  <button class="botao-imprimir" onclick="window.print()">Imprimir / Salvar PDF</button>
  <h1>Finaliza · ${TITULOS[tipo]}</h1>
  <div class="subtitulo">Gerado em ${geradoEm}</div>
  <div class="resumo">
    <div>Quantidade<b>${dados.length}</b></div>
    <div>Valor Total<b>${formatarMoeda(totalValor)}</b></div>
    <div>Sinal Recebido<b>${formatarMoeda(totalSinal)}</b></div>
  </div>
  <table>
    <thead>
      <tr>
        <th>Nº</th><th>Cliente</th><th>Contato</th><th>Móvel</th><th>Tecido F</th><th>Tecido T</th>
        <th>Status</th><th>Valor Total</th><th>Sinal Pago</th><th>Entrada</th>
      </tr>
    </thead>
    <tbody>${montarLinhas(dados)}</tbody>
  </table>
</body>
</html>`;

  const janela = window.open("", "_blank");
  if (!janela) {
    alert("Não foi possível abrir o relatório. Verifique se o navegador bloqueou o pop-up.");
    return;
  }
  janela.document.write(html);
  janela.document.close();
}
