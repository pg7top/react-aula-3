import { Menu } from "../componentes/Menu";

export function Home() {
  return (
    <div style={{ padding: 16 }}>
      <Menu />
      <h1>Home</h1>
      <p>Bem-vindo! Esta é a página inicial da nossa aplicação de rotas.</p>
    </div>
  );
}