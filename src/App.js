import logo from './logo.svg';
import './App.css';

function App(){
  const name = "Кирило";
  const text = "Ласкаво просимо до нашого сайту!";
  const url = "https://cdn.pixabay.com/photo/2017/07/31/22/05/feathers-2561511_1280.jpg";
  const title = "Feathers. Art abstract";
const favoriteSite = {
  name: "Figma",
  url: "https://www.Figma.com/"
};
  const a = 10;
  const b = 5;
  const sum = a + b;

  
  const colors = ["Червоний", "Синій", "Зелений"];

  return(
   <div>
      <h1>Моє ім'я: {name}</h1>
      <p>{text}</p>

       <img src={url} alt={title} width={200} />

      <a href={favoriteSite.url}>{favoriteSite.name}</a>

  <p>Сума: {sum}</p>

      <ul>
        {colors.map((color, index) => (
          <li key={index}>{color}</li>
        ))}
      </ul>
    </div>
  );
}




export default App;
