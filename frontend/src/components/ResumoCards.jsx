import { IconeRelogio, IconeCheck, IconeLista } from "../icons";

function CardResumo({ rotulo, valor, corTexto, corFundo, Icone, carregando }) {
  return (
    <div className="card-resumo">
      <div className="card-resumo-icone" style={{ background: corFundo, color: corTexto }}>
        <Icone width={20} height={20} />
      </div>
      <div>
        <div className="card-resumo-valor">{carregando ? "-" : valor}</div>
        <div className="card-resumo-rotulo">{rotulo}</div>
      </div>
    </div>
  );
}

export function ResumoCards({ abertas, concluidas, carregando }) {
  return (
    <div className="resumo-cards">
      <CardResumo
        rotulo="Em aberto"
        valor={abertas}
        Icone={IconeRelogio}
        corTexto="#B45309"
        corFundo="#FEF3C7"
        carregando={carregando}
      />
      <CardResumo
        rotulo="Concluídas"
        valor={concluidas}
        Icone={IconeCheck}
        corTexto="#15803D"
        corFundo="#DCFCE7"
        carregando={carregando}
      />
      <CardResumo
        rotulo="Total"
        valor={abertas + concluidas}
        Icone={IconeLista}
        corTexto="#1E3A8A"
        corFundo="#DBEAFE"
        carregando={carregando}
      />
    </div>
  );
}
