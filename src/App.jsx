import React, { useState } from "react";
import CardProduto from "./components/CardProduto";

function App() {
  const  [adicionado, setAdicionado] =  useState(false);

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh"
    }}>

      <CardProduto
        nome="Tênis de Corrida"
        preco={299.99}
        adicionado={adicionado}
        />

        <button
        style={{
          marginLeft: "20px",
          padding: "10px 20px",
          cursor: "pointer"
        }}
        onClick={() => setAdicionado(!adicionado)}
        >
          {adicionado ? "Remover do carrinho" : "Adicionar ao carrinho"}
        </button>
    </div>
  );
}

export default App;
        