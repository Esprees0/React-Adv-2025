import Contact from './assets/Contact';
import Counter from './assets/counter';
import Hello from './assets/Hello';

function App() {
  const helloData = [
    {name: 'Kanchaya', message: 'Hi there'},
    {name: 'Tom', message: 'Hello...'}
  ];

  return (
    <div className='App'>
      <Counter/>
      {helloData.map((data,index)=> (
        <Hello key={index} name={data.name} message={data.message}/>
      ))}
      <Contact emaol="Kornas2@gmail.com" phone="0990022178"/>
    </div>
  );
}

export default App
