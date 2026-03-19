import { Titulo } from "../componentes/Titulo";
import { Campo } from "../componentes/Campo";
import { Conteudo } from "../componentes/Conteudo";

import pessoa1 from "../assets/pessoa1.jpg";
import pessoa2 from "../assets/pessoa2.jpg";
import pessoa3 from "../assets/pessoa3.jpg";

export function Inicio() {
  return (
    <>
      <Titulo nome="Mergulhando no React!" />

      <Campo>
        <Conteudo
          foto={pessoa1}
          nome="@pessoa1"
          descricao="Lorem ipsum dolor sit amet consectetur adipisicing elit."
        />

        <Conteudo
          foto={pessoa2}
          nome="@pessoa2"
          descricao="Lorem ipsum dolor sit amet consectetur adipisicing elit."
        />

        <Conteudo
          foto={pessoa3}
          nome="@pessoa3"
          descricao="Lorem ipsum dolor sit amet consectetur adipisicing elit."
        />
      </Campo>
    </>
  );
}