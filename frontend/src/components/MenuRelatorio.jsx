import { useEffect, useRef, useState } from "react";

const OPCOES = [
  { tipo: "todos", rotulo: "Relatório geral (tudo)" },
  { tipo: "abertas", rotulo: "Somente em aberto" },
  { tipo: "concluidas", rotulo: "Somente concluídas" },
];

export function MenuRelatorio({ onGerar }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function aoClicarFora(evento) {
      if (ref.current && !ref.current.contains(evento.target)) {
        setAberto(false);
      }
    }
    document.addEventListener("mousedown", aoClicarFora);
    return () => document.removeEventListener("mousedown", aoClicarFora);
  }, []);

  return (
    <div className="menu-relatorio" ref={ref}>
      <button className="btn btn-secundario" onClick={() => setAberto((valor) => !valor)}>
        Relatório ▾
      </button>
      {aberto && (
        <div className="menu-relatorio-lista">
          {OPCOES.map((opcao) => (
            <button
              key={opcao.tipo}
              onClick={() => {
                onGerar(opcao.tipo);
                setAberto(false);
              }}
            >
              {opcao.rotulo}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
