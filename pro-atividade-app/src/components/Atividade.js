export default function Atividade(props) {

  function prioridadeLabel(param) {
    switch (param) {
      case "1":
        return "Baixa";
      case "2":
        return "Normal";
      case "3":
        return "Alta";
      default:
        return "Não definido";
    }
  }

  function prioridadeIcon(param, icone) {
    switch (param) {
      case "1":
        return icone ? "smile" : "success";
      case "2":
        return icone ? "meh" : "secondary";
      case "3":
        return icone ? "frown" : "danger";
      default:
        return "Não definido";
    }
  }

  return (
    <div
      key={props.ativ.id}
      className={
        "card mb-2 shadow-sm border-" + prioridadeIcon(props.ativ.prioridade)
      }
    >
      <div className="card-body">
        <div className="d-flex justify-content-between">
          <h5 className="card-title">
            <span className="badge bg-secondary me-1">{props.ativ.id}</span>-
            {props.ativ.titulo}
          </h5>
          <h6>
            Prioridade:
            <span className={"ms-1 text-" + prioridadeIcon(props.ativ.prioridade)}>
              <i
                className={
                  "me-1 fa-regular fa-face-" +
                  prioridadeIcon(props.ativ.prioridade, true)
                }
              ></i>
              {prioridadeLabel(props.ativ.prioridade)}
            </span>
          </h6>
        </div>
        <p className="me-1 card-text">{props.ativ.descricao}</p>
        <div className="d-flex justify-content-end pt-2 m-0 border-top">
          <button className="btn btn-sm btn-outline-primary me-2"
          onClick={() => props.pegarAtividade(props.ativ.id)}>
            <i className="fas fa-pen me-2"></i>
            Editar
          </button>
          <button
            className="btn btn-sm btn-outline-danger"
            onClick={() => props.deletarAtividade(props.ativ.id)}
          > 
            <i className="fas fa-trash me-2"></i>
            Deletar
          </button>
        </div>
      </div>
    </div>
  );
}
