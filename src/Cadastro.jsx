import { Menu } from "../componentes/Menu";

export function Cadastro() {
  return (
    <div style={{ padding: 16 }}>
      <Menu />
      <h1>Cadastro</h1>

      <form style={{ display: "grid", gap: 12, maxWidth: 360, marginTop: 12 }}>
        <label>
          Nome:
          <input type="text" placeholder="Seu nome" style={{ width: "100%", padding: 8 }} />
        </label>

        <label>
          E-mail:
          <input type="email" placeholder="seuemail@exemplo.com" style={{ width: "100%", padding: 8 }} />
        </label>

        <button type="button" style={{ padding: "8px 12px" }}>
          Enviar (simulado)
        </button>
      </form>
    </div>
  );
}