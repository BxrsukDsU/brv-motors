const categorias = ['TODOS', 'DISPONÍVEL', 'EM ESTOQUE', 'LANÇAMENTO', 'EXCLUSIVO'];

const BuscaCarros = (props) => {
  return (
    <div className="barra-filtros">
      <div className="filtros-topo">
        <div className="grupo-busca">
          <label htmlFor="campo-busca" className="rotulo-filtro">
            BUSCAR VEÍCULO
          </label>
          <input
            id="campo-busca"
            type="search"
            className="input-busca"
            placeholder="Buscar por modelo, marca ou motor..."
            value={props.busca}
            onChange={(event) => props.setBusca(event.target.value)}
          />
        </div>

        <div className="grupo-ordenacao">
          <label htmlFor="campo-ordenacao" className="rotulo-filtro">
            ORDENAR POR
          </label>
          <select
            id="campo-ordenacao"
            className="select-ordenacao"
            value={props.ordenacao}
            onChange={(event) => props.setOrdenacao(event.target.value)}
          >
            <option value="destaque">Destaque</option>
            <option value="menor-preco">Menor Preço</option>
            <option value="maior-preco">Maior Preço</option>
          </select>
        </div>
      </div>

      <div className="filtros-categorias" role="group" aria-label="Filtrar por categoria">
        {categorias.map((categoria) => (
          <button
            key={categoria}
            type="button"
            className={`botao-categoria ${props.categoriaAtiva === categoria ? 'ativo' : ''}`}
            aria-pressed={props.categoriaAtiva === categoria}
            onClick={() => props.setCategoriaAtiva(categoria)}
          >
            {categoria}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BuscaCarros;