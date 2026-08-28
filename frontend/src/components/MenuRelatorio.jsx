import { useEffect, useRef, useState } from "react";
import { IconeRelatorio, IconeLista, IconeRelogio, IconeCheck } from "../icons";

const OPCOES = [
  { tipo: "todos", rotulo: "Relatório geral (tudo)", Icone: IconeLista },
  { tipo: "abertas", rotulo: "Somente em aberto", Icone: IconeRelogio },
  { tipo: "concluidas", rotulo: "Somente concluídas", Icone: IconeCheck },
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
        <IconeRelatorio /> Relatório
      </button>
      {aberto && (
        <div className="menu-relatorio-lista">
          {OPCOES.map(({ tipo, rotulo, Icone }) => (
            <button
              key={tipo}
              onClick={() => {
                onGerar(tipo);
                setAberto(false);
              }}
            >
              <Icone /> {rotulo}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
