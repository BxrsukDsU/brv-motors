import { Link } from 'react-router-dom';
import CartaoModelo from '../components/CartaoModelo';
import BuscaCarros from '../components/BuscaCarros';

const PaginaEstoque = (props) => {
  const limparFiltros = () => {
    props.setBusca('');
    props.setCategoriaAtiva('TODOS');
    props.setOrdenacao('destaque');
  };

  return (
    <section className="secao-modelos" id="estoque">
      <Link to="/" className="botao-voltar">
        ← Voltar para o início
      </Link>

      <div className="cabecalho-secao">
        <h1 className="titulo-secao">ESTOQUE COMPLETO</h1>
        <p className="descricao-secao">
          Explore toda a nossa coleção de superesportivos e filtre por modelo, marca ou categoria.
        </p>
      </div>

      <BuscaCarros
        busca={props.busca}
        setBusca={props.setBusca}
        categoriaAtiva={props.categoriaAtiva}
        setCategoriaAtiva={props.setCategoriaAtiva}
        ordenacao={props.ordenacao}
        setOrdenacao={props.setOrdenacao}
      />

      {!props.carregando && !props.erro && (
        <p className="contagem-resultados">
          Exibindo <strong>{props.carros.length}</strong> de{' '}
          <strong>{props.totalCarros}</strong> veículos
        </p>
      )}

      {props.carregando && (
        <div className="estado-catalogo">
          <p>Carregando estoque completo...</p>
        </div>
      )}

      {!props.carregando && props.erro && (
        <div className="estado-catalogo estado-erro">
          <p>{props.erro}</p>
        </div>
      )}

      {!props.carregando && !props.erro && props.carros.length === 0 && (
        <div className="estado-catalogo estado-vazio">
          <p>Nenhum veículo encontrado com os filtros selecionados.</p>
          <button
            type="button"
            className="botao-limpar-filtros"
            onClick={limparFiltros}
          >
            LIMPAR FILTROS
          </button>
        </div>
      )}

      {!props.carregando && !props.erro && props.carros.length > 0 && (
        <div className="grade-modelos">
          {props.carros.map((modelo) => (
            <CartaoModelo
              key={modelo.id}
              titulo={modelo.titulo}
              subtitulo={modelo.subtitulo}
              categoria={modelo.categoria}
              preco={modelo.preco}
              especificacoes={modelo.especificacoes}
              descricao={modelo.descricao}
              imagem={modelo.imagem}
              onClick={() => props.aoSelecionarCarro(modelo)}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default PaginaEstoque;