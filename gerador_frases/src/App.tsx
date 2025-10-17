import { useState, useEffect } from "react";

function App() {
  const [frase, setFrase] = useState("");
  const [autor, setAutor] = useState("");

  const gerarFrase = async () => {
    try {
      const resposta = await fetch("https://api.adviceslip.com/advice");
      const dados = await resposta.json();
      setFrase(dados.slip.advice);
      setAutor(dados.slip.id);
    } catch (erro) {
      console.error("Erro ao buscar frase:", erro);
    }
  };

  useEffect(() => {
    gerarFrase();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Gerador de Frases</h1>
      <p style={{ fontSize: "1.5rem", fontStyle: "italic" }}>{frase}</p>
      <p> - {autor}</p>
      <button onClick={gerarFrase}>Gerar Nova Frase</button>
    </div>
  );
}
export default App;
