import { useState, useEffect } from "react";

function App() {
  const [nome, setNome] = useState("");
  const [busca, setBusca] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [favoritos, setFavoritos] = useState(() => {
  const favoritosSalvos = localStorage.getItem("pokedex-favoritos");

  return favoritosSalvos ? JSON.parse(favoritosSalvos) : [];
});

  function favoritar() {
  if (!pokemon) return;

  const jaExiste = favoritos.some(
    (item) => item.id === pokemon.id
  );

  if (!jaExiste) {
    setFavoritos([
      ...favoritos,
      {
        id: pokemon.id,
        nome: pokemon.name,
        imagem: pokemon.sprites.front_default
      }
    ]);
  }
}

function removerFavorito(id) {
  setFavoritos((listaAtual) =>
    listaAtual.filter((item) => item.id !== id)
  );
}

  function pesquisarPokemon() {
  const nomeFormatado = nome.trim().toLowerCase();

  if (nomeFormatado !== "") {
    setCarregando(true);
    setErro("");
    setPokemon(null);
    setBusca(nomeFormatado);
  }
}


useEffect(() => {
  if (!busca) return;


  fetch(`https://pokeapi.co/api/v2/pokemon/${busca}`)
    .then((resposta) => {
      if (!resposta.ok) {
        throw new Error("Pokémon não encontrado");
      }

      return resposta.json();
    })
    .then((dados) => {
      setPokemon(dados);
    })
    .catch(() => {
      setErro("Pokémon não encontrado. Tente novamente.");
    })
    .finally(() => {
      setCarregando(false);
    });
}, [busca]);

useEffect(() => {
  localStorage.setItem(
    "pokedex-favoritos",
    JSON.stringify(favoritos)
  );
}, [favoritos]);


  return (
    <div>
      <div
    style={{
    textAlign: "center",
    padding: "30px",
    maxWidth: "500px",
    margin: "0 auto",
    fontFamily: "Arial, sans-serif"
  }}
></div>
      <h1 style={{ color: "#e63946", fontSize: "32px" }}>Minha Pokédex</h1>

      <input
        type="text"
        value={nome}
        onChange={(evento) => setNome(evento.target.value)}
        onKeyDown={(evento) => {
          if (evento.key === "Enter") {
            pesquisarPokemon();
          }
        }}
        placeholder="Digite o nome ou número do Pokémon"

        style={{
        padding: "10px",
        borderRadius: "8px",
        border: "1px solid #ccc",
        fontSize: "14px"
        }}
      />

      <button
    onClick={pesquisarPokemon}
    style={{
    backgroundColor: "#e63946",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "10px 16px",
    cursor: "pointer",
    marginLeft: "5px"
  }}
>
  Buscar
</button>

      {carregando && <p>Carregando...</p>}

      {erro && <p>{erro}</p>}

      <p>Você digitou: {nome}</p>
      <p>Buscando: {busca}</p>



{pokemon && (
  <div
    style={{
      backgroundColor: "#25252d",
      borderRadius: "15px",
      padding: "20px",
      margin: "20px auto",
      maxWidth: "300px",
      border: "1px solid #444"
    }}
  >
    <h2>{pokemon.name}</h2>

    <img
      src={pokemon.sprites.front_default}
      alt={pokemon.name}
      style={{
        width: "120px",
        height: "120px",
        objectFit: "contain"
      }}
    />

    <p>Número: {pokemon.id}</p>

    <p>
      Tipo: {pokemon.types.map((item) => item.type.name).join(", ")}
    </p>

    <p>Altura: {pokemon.height / 10} m</p>

    <p>Peso: {pokemon.weight / 10} kg</p>
    
    <h3>Atributos base</h3>

    {pokemon.stats.map((atributo) => (
      <p key={atributo.stat.name}>
        {atributo.stat.name}: {atributo.base_stat}
      </p>
    ))}

    <button
  onClick={favoritar}
  style={{
    backgroundColor: "#e63946",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "10px 16px",
    cursor: "pointer",
    marginTop: "15px"
  }}
>
  Favoritar
</button>

  </div>
)}

<h2>Meus favoritos</h2>

{favoritos.length === 0 ? (
  <p>Você ainda não tem Pokémon favoritos.</p>
) : (
  favoritos.map((item) => (
    <div key={item.id}>
      <h3>{item.nome}</h3>

      <img
        src={item.imagem}
        alt={item.nome}
        width="100"
      />

      <button onClick={() => removerFavorito(item.id)}>
        Remover
      </button>
    </div>
  ))
)}

    </div>

    
  );
}

export default App;
