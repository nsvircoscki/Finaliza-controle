import { useEffect, useState } from "react";
import { osService } from "../services/osService";
import { IconeAlerta } from "../icons";

const VAZIO = {
  numero: "",
  cliente: "",
  contato: "",
  movel_desejado: "",
  tecido_f: "",
  tecido_t: "",
  status: "Aberta",
  valor_total: "",
  sinal_pago: "",
  observacoes: "",
};

export function OSForm({ id, statusOpcoes, onFechar, onSalvar }) {
  const [valores, setValores] = useState(VAZIO);
  const [erro, setErro] = useState(null);
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    if (id) {
      osService.buscarPorId(id).then((os) => {
        setValores({
          numero: os.id,
          cliente: os.cliente || "",
          contato: os.contato || "",
          movel_desejado: os.movel_desejado || "",
          tecido_f: os.tecido_f || "",
          tecido_t: os.tecido_t || "",
          status: os.status,
          valor_total: os.valor_total ?? "",
          sinal_pago: os.sinal_pago ?? "",
          observacoes: os.observacoes || "",
        });
      });
    }
  }, [id]);

  function atualizarCampo(campo, valor) {
    setValores((atual) => ({ ...atual, [campo]: valor }));
  }

  async function salvar(evento) {
    evento.preventDefault();
    setErro(null);

    if (!id && !valores.numero) {
      setErro("O número da OS é obrigatório.");
      return;
    }

    setCarregando(true);

    const { numero, ...resto } = valores;
    const dados = {
      ...resto,
      id: Number(numero),
      valor_total: valores.valor_total === "" ? null : Number(String(valores.valor_total).replace(",", ".")),
      sinal_pago: valores.sinal_pago === "" ? null : Number(String(valores.sinal_pago).replace(",", ".")),
    };

    try {
      if (id) {
        await osService.atualizar(id, dados);
      } else {
        await osService.criar(dados);
      }
      onSalvar();
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="overlay" onClick={onFechar}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{id ? `Editar OS #${id}` : "Nova Ordem de Serviço"}</h2>

        {erro && <div className="alerta"><IconeAlerta width={16} height={16} /> {erro}</div>}

        <form onSubmit={salvar}>
          <div className="campo">
            <label>Número da OS</label>
            <input
              type="number"
              value={valores.numero}
              onChange={(e) => atualizarCampo("numero", e.target.value)}
              disabled={Boolean(id)}
              required
            />
          </div>

          <div className="campo">
            <label>Cliente</label>
            <input
              type="text"
              value={valores.cliente}
              onChange={(e) => atualizarCampo("cliente", e.target.value)}
              required
            />
          </div>

          <div className="campo">
            <label>Contato</label>
            <input
              type="text"
              value={valores.contato}
              onChange={(e) => atualizarCampo("contato", e.target.value)}
            />
          </div>

          <div className="campo">
            <label>Móvel desejado (tipo, medidas, material, cor)</label>
            <input
              type="text"
              value={valores.movel_desejado}
              onChange={(e) => atualizarCampo("movel_desejado", e.target.value)}
            />
          </div>

          <div className="campo">
            <label>Tipo de tecido</label>
            <div className="linha-dupla">
              <div className="campo">
                <label>F</label>
                <input
                  type="text"
                  value={valores.tecido_f}
                  onChange={(e) => atualizarCampo("tecido_f", e.target.value)}
                />
              </div>
              <div className="campo">
                <label>T</label>
                <input
                  type="text"
                  value={valores.tecido_t}
                  onChange={(e) => atualizarCampo("tecido_t", e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="campo">
            <label>Status</label>
            <select value={valores.status} onChange={(e) => atualizarCampo("status", e.target.value)}>
              {statusOpcoes.map((opcao) => (
                <option key={opcao} value={opcao}>{opcao}</option>
              ))}
            </select>
          </div>

          <div className="linha-dupla">
            <div className="campo">
              <label>Valor total (R$)</label>
              <input
                type="text"
                value={valores.valor_total}
                onChange={(e) => atualizarCampo("valor_total", e.target.value)}
              />
            </div>
            <div className="campo">
              <label>Sinal pago (R$)</label>
              <input
                type="text"
                value={valores.sinal_pago}
                onChange={(e) => atualizarCampo("sinal_pago", e.target.value)}
              />
            </div>
          </div>

          <div className="campo">
            <label>Observações</label>
            <textarea
              rows={3}
              value={valores.observacoes}
              onChange={(e) => atualizarCampo("observacoes", e.target.value)}
            />
          </div>

          <div className="acoes-modal">
            <button type="button" className="btn btn-secundario" onClick={onFechar}>Cancelar</button>
            <button type="submit" className="btn btn-primario" disabled={carregando}>
              {carregando ? "Salvando..." : "Salvar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
