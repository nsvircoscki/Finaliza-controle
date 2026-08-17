import { MenuRelatorio } from "./MenuRelatorio";

export function Topbar({ aba, setAba, contadorAbertas, contadorConcluidas, busca, setBusca, onNovo, onRelatorio }) {
  return (
    <div className="topbar">
      <div className="topbar-esquerda">
        <div>
          <h1>Finaliza</h1>
          <span className="topbar-subtitulo">Controle de Ordens de Serviço</span>
        </div>

        <div className="abas">
          <button
            className={`aba ${aba === "abertas" ? "aba-ativa" : ""}`}
            onClick={() => setAba("abertas")}
          >
            Em aberto <span className="aba-contador">{contadorAbertas}</span>
          </button>
          <button
            className={`aba ${aba === "concluidas" ? "aba-ativa" : ""}`}
            onClick={() => setAba("concluidas")}
          >
            Concluídas <span className="aba-contador">{contadorConcluidas}</span>
          </button>
        </div>
      </div>

      <div className="busca-topbar">
        <input
          type="text"
          placeholder="Buscar por número ou cliente"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
        <MenuRelatorio onGerar={onRelatorio} />
        <button className="btn btn-primario" onClick={onNovo}>+ Nova OS</button>
      </div>
    </div>
  );
}
