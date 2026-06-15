
import { useState } from 'react'
import './App.css'

function App() {
const [color, setColor] = useState('');
const [nota1, setNota1] = useState('');
const [nota2, setNota2] = useState('');
const[resultado, setResultado] = useState('');
const manejarCalculo = (e) => {
  e.preventDefault();
  const num1 = Number(nota1);
  const num2 = Number(nota2);
  const promedio = (num1 + num2) / 2;
if(promedio >= 4.0){
  setResultado(`El promedio es ${promedio}. ¡Aprobado!`);
  setColor('green');
} else {
  setResultado(`El promedio es ${promedio}. ¡Reprobado!`);
  setColor('red');
};
}

  return (
    <>
    
     <div style={{padding: '30px', fontFamily: 'sans-serif'}}>
      <h1>Calculadora de notas</h1>
      <form onSubmit={manejarCalculo}>

        <div>
          <label>Nota 1:</label>
          <input
          type='number'
          value={nota1}
          onChange={(e)=> setNota1(e.target.value)}
          />
          <label>Nota 2:</label>
          <input
          type='number'
          value={nota2}
          onChange={(e)=> setNota2(e.target.value)}
          />
          <button type='submit'>Calculando Promedio</button>
      
          </div>
        </form>
        {resultado && <p style={{fontWeight: 'bold', marginTop: '20px', color: color}}>{resultado}</p>}
      </div> 
    </>
  )
}

export default App
