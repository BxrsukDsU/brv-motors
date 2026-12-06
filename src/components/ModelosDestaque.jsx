import { Link } from 'react-router-dom';
import CartaoModelo from './CartaoModelo';

const ModelosDestaque = (props) => {
  return (
    <div className="secao-modelos" id="modelos">
      <div className="cabecalho-secao">
        <h2 className="titulo-secao">MODELOS EM DESTAQUE</h2>
        <p className="descricao-secao">
          Seleção exclusiva elaborada com alta precisão técnica e performance inigualável para você.
        </p>
      </div>

      {props.carregando && (
        <div className="estado-catalogo">
          <p>Carregando veículos exclusivos...</p>
        </div>
      )}

      {!props.carregando && props.erro && (
        <div className="estado-catalogo estado-erro">
          <p>{props.erro}</p>
        </div>
      )}

      {!props.carregando && !props.erro && props.carros.length > 0 && (
        <>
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

          <div className="area-ver-mais">
            <Link to="/estoque" className="botao-ver-mais">
              VER ESTOQUE COMPLETO</Link>
          </div>
        </>
      )}
    </div>
  );
};

export default ModelosDestaque;