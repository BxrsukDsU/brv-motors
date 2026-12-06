const ItemEstatistica = (props) => {
  return (
    <div className="item-estatistica">
      <span className="rotulo-estatistica">{props.rotulo}</span>
      <div className="valor-estatistica">
        <strong className="banner-estatistica">{props.valor}</strong> {props.destaque}
      </div>
    </div>
  );
};

export default ItemEstatistica;