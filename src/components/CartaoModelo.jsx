const CartaoModelo = (props) => {
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && event.target === event.currentTarget) {
      event.preventDefault();
      if (props.onClick) {
        props.onClick();
      }
    }
  };

  const handleBotaoClick = (event) => {
    event.stopPropagation();
    if (props.onClick) {
      props.onClick();
    }
  };

  return (
    <div
      className="cartao-modelo"
      tabIndex={0}
      role="button"
      onClick={props.onClick}
      onKeyDown={handleKeyDown}
    >
      <div className="contorno-imagem-cartao">
        <span className="tag-cartao">{props.categoria}</span>
        <img src={props.imagem} alt={props.titulo} className="imagem-cartao" />
      </div>
      <div className="conteudo-cartao">
        <h3 className="titulo-cartao">{props.titulo}</h3>
        <p className="subtitulo-cartao">{props.subtitulo}</p>
        <div className="preco-cartao">{props.preco}</div>

        <div className="especificacoes-cartao">
          <div className="item-especificacao">
            <span className="valor-especificacao">{props.especificacoes?.potencia || '—'}</span>
            <span className="rotulo-especificacao">Potência e torque</span>
          </div>
          <div className="item-especificacao">
            <span className="valor-especificacao">{props.especificacoes?.zeroACem || '—'}</span>
            <span className="rotulo-especificacao">0-100 Km/h</span>
          </div>
          <div className="item-especificacao">
            <span className="valor-especificacao">{props.especificacoes?.velocidadeMaxima || '—'}</span>
            <span className="rotulo-especificacao">Velocidade máxima</span>
          </div>
        </div>

        <p className="descricao-cartao">{props.descricao}</p>
        <button type="button" className="botao-cartao" onClick={handleBotaoClick}>
          CONFIGURAR
        </button>
      </div>
    </div>
  );
};

export default CartaoModelo;