import { useState } from 'react'

function App() {
  const [nome, setNome] = useState('Ginetta');

  const saluta = event => {
    event.preventDefault(); // $ tale e quale 
    alert("Ciao a tutte e a tutti!");
  }

  return (
    <>
      <form onSubmit={saluta}>
        <input
          type="text"
          value={nome}
          onChange={event => {
            setNome(event.target.value);
            console.log(event);
            console.log(event.target);
            console.log(event.target.type);
          }} // $ ogni volta che il valore in questo input muta
        // * ALLORA => recupera il valore che e' stato scritto al suo interno e consegnalo al  setNome()
        // ( gli sto passando come argomento: prendi l'elemento che ha triggerato l'evento e recuperane il valore ) 
        />

        <button type="submit">
          Invia
        </button>
      </form>
    </>
  )
}

export default App
