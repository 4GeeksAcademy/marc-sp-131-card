import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";

window.onload = () => {
  // 1. Definimos los datos
  const values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  const suits = ["hearts", "spades", "diamonds", "clubs"];
  const symbols = { hearts: "♥", spades: "♠", diamonds: "♦", clubs: "♣" };

  // 2. Función para generar la carta
  const generateCard = () => {
    const randomValue = values[Math.floor(Math.random() * values.length)];
    const randomSuit = suits[Math.floor(Math.random() * suits.length)];

    // 3. Selección de elementos del DOM
    const card = document.querySelector(".poker-card");
    const valueElements = document.querySelectorAll(".card-value");
    const suitElements = document.querySelectorAll(".suit");
    const centerSuit = document.querySelector(".center-suit");

    // 4. Aplicar cambios
    //card.className = `poker-card ${randomSuit}`; // Cambia la clase para el color
    
    valueElements.forEach(el => el.textContent = randomValue);
    suitElements.forEach(el => el.textContent = symbols[randomSuit]);
    centerSuit.textContent = symbols[randomSuit];
  };

  // Ejecutar al cargar
  generateCard();

  
  const btn = document.querySelector("#draw-btn");
  if (btn) btn.addEventListener("click", generateCard);
  
  
  const card = document.querySelector(".poker-card")
  document.querySelector("#ancho").oninput = (e) => {
  card.style.width = e.target.value + "px";
};

   document.querySelector("#alto").oninput = (e) => {
  card.style.height = e.target.value + "px";
};
};


//crear una ntrada de datos para el alto y otra para el ancho
//crear una funcion que tome el valor de los inputs y cambie el tamaño de la carta
//llamar a la funcion al hacer click en el boton
//agregar los inputs al html
//obterner los valores de los inputs dentro de la funcion



