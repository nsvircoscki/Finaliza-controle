import { useEffect, useState, useCallback, useMemo } from "react";
import { Topbar } from "./components/Topbar";
import { ResumoCards } from "./components/ResumoCards";
import { OSSection } from "./components/OSSection";
import { OSForm } from "./components/OSForm";
import { osService } from "./services/osService";
import { gerarRelatorio } from "./relatorio";

export default function App() {
  const [busca, setBusca] = useState("");
  const [aba, setAba] = useState("abertas");
  const [statusOpcoes, setStatusOpcoes] = useState([]);
  const [resultados, setResultados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [formAberto, setFormAberto] = useState(false);
  const [idEditando, setIdEditando] = useState(null);

  const carregarLista = useCallback(async () => {
    setCarregando(true);
    const dados = await osService.listar(busca, "Todos");
    setResultados(dados);
    setCarregando(false);
  }, [busca]);

  useEffect(() => {
    osService.statusOpcoes().then(setStatusOpcoes);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(carregarLista, 250);
    return () => clearTimeout(timeout);
  }, [carregarLista]);

  const abertas = useMemo(() => resultados.filter((os) => os.status === "Aberta"), [resultados]);
  const concluidas = useMemo(() => resultados.filter((os) => os.status === "Concluída"), [resultados]);

  function abrirNova() {
    setIdEditando(null);
    setFormAberto(true);
  }

  function abrirEdicao(id) {
    setIdEditando(id);
    setFormAberto(true);
  }

  function fecharForm() {
    setFormAberto(false);
  }

  function aoSalvar() {
    setFormAberto(false);
    carregarLista();
  }

  async function concluirRapido(id) {
    await osService.atualizarStatus(id, "Concluída");
    carregarLista();
  }

  async function excluirRegistro(id) {
    await osService.excluir(id);
    carregarLista();
  }

  function aoGerarRelatorio(tipo) {
    if (tipo === "abertas") gerarRelatorio("abertas", abertas);
    else if (tipo === "concluidas") gerarRelatorio("concluidas", concluidas);
    else gerarRelatorio("todos", resultados);
  }

  return (
    <>
      <Topbar
        aba={aba}
        setAba={setAba}
        contadorAbertas={abertas.length}
        contadorConcluidas={concluidas.length}
        busca={busca}
        setBusca={setBusca}
        onNovo={abrirNova}
        onRelatorio={aoGerarRelatorio}
      />
      <div className="container">
        <ResumoCards abertas={abertas.length} concluidas={concluidas.length} carregando={carregando} />

        {aba === "abertas" ? (
          <OSSection
            titulo="Em aberto"
            resultados={abertas}
            carregando={carregando}
            onEditar={abrirEdicao}
            onConcluir={concluirRapido}
            onExcluir={excluirRegistro}
          />
        ) : (
          <OSSection
            titulo="Concluídas"
            resultados={concluidas}
            carregando={carregando}
            onEditar={abrirEdicao}
            onExcluir={excluirRegistro}
          />
        )}
      </div>
      {formAberto && (
        <OSForm id={idEditando} statusOpcoes={statusOpcoes} onFechar={fecharForm} onSalvar={aoSalvar} />
      )}
    </>
  );
}
