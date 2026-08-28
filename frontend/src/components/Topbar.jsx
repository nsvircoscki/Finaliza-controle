import { MenuRelatorio } from "./MenuRelatorio";
import { IconeBusca, IconePlus } from "../icons";

export function Topbar({ aba, setAba, contadorAbertas, contadorConcluidas, busca, setBusca, onNovo, onRelatorio }) {
  return (
    <div className="topbar">
      <div className="topbar-esquerda">
        <div className="marca">
          <div>
            <h1>Finaliza</h1>
            <div className="topbar-subtitulo">Controle de Ordens de Serviço</div>
          </div>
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
        <div className="campo-busca">
          <IconeBusca />
          <input
            type="text"
            placeholder="Buscar por número ou cliente"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>
        <MenuRelatorio onGerar={onRelatorio} />
        <button className="btn btn-primario" onClick={onNovo}>
          <IconePlus /> Nova OS
        </button>
      </div>
    </div>
  );
}
