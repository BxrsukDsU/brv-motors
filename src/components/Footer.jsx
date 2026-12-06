import { montarUrlImagem } from '../App';

const Footer = () => {
  return (
    <div className="rodape">
      <div className="conteudo-rodape">
        <div className="logo-footer">
          <img
            src={montarUrlImagem('logo-png.png')}
            alt="BRV Motors"
            className="imagem-logo"
          />
          <span className="texto-logo">BRV <strong>MOTORS</strong></span>
        </div>
        <p className="creditos-rodape">
          PROJETO DESENVOLVIDO POR: EMANUEL BORSUK HORT, JOÃO PEDRO BRITO DE LIMA E JOÃO VITOR VIEIRA DE SOUZA
        </p>
      </div>
    </div>
  );
};

export default Footer;