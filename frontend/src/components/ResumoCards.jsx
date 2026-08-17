function CardResumo({ rotulo, valor, cor, carregando }) {
  return (
    <div className="card-resumo">
      <div className="card-resumo-pinta" style={{ background: cor }} />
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
      <CardResumo rotulo="Em aberto" valor={abertas} cor="#F57F17" carregando={carregando} />
      <CardResumo rotulo="Concluídas" valor={concluidas} cor="#2E7D32" carregando={carregando} />
      <CardResumo rotulo="Total" valor={abertas + concluidas} cor="#333" carregando={carregando} />
    </div>
  );
}
