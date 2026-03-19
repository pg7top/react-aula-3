import { useParams } from "react-router-dom";

import { Titulo } from "../componentes/Titulo";
import { Campo } from "../componentes/Campo";
import { Conteudo } from "../componentes/Conteudo";

import pessoa3 from "../assets/pessoa3.jpg";

export function Postagem() {
  const { nome, descricao } = useParams();

  return (
    <>
      <Titulo nome="Nova Postagem" />
      <Campo>
        <Conteudo
          foto={pessoa3}
          nome={"@" + nome}
          descricao={descricao}
        />
      </Campo>
    </>
  );
}