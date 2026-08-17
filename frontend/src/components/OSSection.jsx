const CLASSE_POR_STATUS = {
  "Aberta": "status-aberta",
  "Concluída": "status-concluida",
};

function classeStatus(status) {
  return CLASSE_POR_STATUS[status] || "status-aberta";
}

function formatarMoeda(valor) {
  if (valor === null || valor === undefined) return "-";
  return "R$ " + Number(valor).toLocaleString("pt-BR", { minimumFractionDigits: 2 });
}

export function OSSection({ titulo, resultados, carregando, onEditar, onConcluir }) {
  return (
    <section className="secao">
      <div className="secao-cabecalho">
        <h2>{titulo}</h2>
        <span className="contador">{resultados.length}</span>
      </div>

      <div className="cartao">
        {carregando ? (
          <div className="carregando">Carregando...</div>
        ) : (
          <table className="tabela">
            <thead>
              <tr>
                <th>Nº</th>
                <th>Cliente</th>
                <th>Móvel</th>
                <th>Vendedor</th>
                <th>Status</th>
                <th>Valor Total</th>
                <th>Sinal Pago</th>
                {onConcluir && <th></th>}
              </tr>
            </thead>
            <tbody>
              {resultados.length === 0 && (
                <tr>
                  <td colSpan={onConcluir ? 8 : 7} className="vazio">Nenhuma ordem de serviço aqui.</td>
                </tr>
              )}
              {resultados.map((os) => (
                <tr key={os.id} onClick={() => onEditar(os.id)}>
                  <td>#{os.id}</td>
                  <td>{os.cliente}</td>
                  <td>{os.movel_desejado}</td>
                  <td>{os.vendedor}</td>
                  <td><span className={`status ${classeStatus(os.status)}`}>{os.status}</span></td>
                  <td>{formatarMoeda(os.valor_total)}</td>
                  <td>{formatarMoeda(os.sinal_pago)}</td>
                  {onConcluir && (
                    <td>
                      <button
                        className="btn btn-concluir"
                        onClick={(e) => {
                          e.stopPropagation();
                          onConcluir(os.id);
                        }}
                      >
                        Concluir
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
