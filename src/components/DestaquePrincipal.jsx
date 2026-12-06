import ItemEstatistica from './ItemEstatistica';
import { montarUrlImagem } from '../App';

const DestaquePrincipal = () => {
  const estatisticas = [
    { rotulo: 'ACELERAÇÃO', valor: '2.9s', destaque: '0-100 Km/h' },
    { rotulo: 'POTÊNCIA E TORQUE', valor: '864 cv', destaque: ' / 112.2 kgfm' },
    { rotulo: 'MOTOR', valor: 'V12', destaque: '6.0 Litros Biturbo' },
    { rotulo: 'VELOCIDADE MÁXIMA', valor: '350', destaque: 'Km/h *Limitada' }
  ];

  return (
    <div className="banner-site">
      <div className="conteudo-banner">
        <span className="subtitulo-vermelho">PERFORMANCE E EXCLUSIVIDADE</span>
        <h1 className="titulo">
          EXCLUSIVIDADE PARA POUCOS.<br />
          DESEJO PARA MUITOS.
        </h1>
        <p className="descricao">
          Desempenho extraordinário, engenharia de precisão e garantia exclusiva com o mais alto padrão da indústria automobilística mundial.
        </p>
        <div className="botoes-visita">
          <a href="#modelos" className="botao-estoque">EXPLORAR ESTOQUE →</a>
          <a href="#contato" className="botao-contato">AGENDAR VISITA</a>
        </div>
      </div>

      <div className="container-imagem-banner">
        <img
          src={montarUrlImagem('pagani-aberto.png')}
          alt="Carro BRV Motors em Destaque"
          className="imagem-carro-banner"
        />
      </div>

      <div className="barra-estatisticas">
        {estatisticas.map((item) => (
          <ItemEstatistica
            key={item.rotulo}
            rotulo={item.rotulo}
            valor={item.valor}
            destaque={item.destaque}
          />
        ))}
      </div>
    </div>
  );
};

export default DestaquePrincipal;