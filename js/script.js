class CalculadoraIMC {
  constructor(peso, altura) {
    this.peso = peso;
    this.altura = altura;
  }

  calcularIMC() {
    return this.peso / (this.altura ** 2);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formIMC");
  const pesoInput = document.getElementById("peso");
  const alturaInput = document.getElementById("altura");
  const resultadoIMC = document.getElementById("resultadoIMC");
  const categoria = document.getElementById("categoria");
  const imagen = document.getElementById("myImg");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const peso = parseFloat(pesoInput.value);
    const altura = parseFloat(alturaInput.value);

    if (peso <= 0 || altura <= 0) {
      alert("Por favor ingresa valores válidos.");
      return;
    }

    const persona = new CalculadoraIMC(peso, altura);
    const resultado = persona.calcularIMC();

    resultadoIMC.textContent = `Tu IMC es: ${resultado.toFixed(2)}`;

    
    if (resultado < 18.5) {
      categoria.innerText = "Tu categoría es: Bajo peso";
      imagen.src = "images/pesoBajo.png";
    } else if (resultado >= 18.5 && resultado <= 24.9) {
      categoria.innerText = "Tu categoría es: Peso normal";
      imagen.src = "images/pesoNormal.png";
    } else if (resultado >= 25 && resultado <= 29.9) {
      categoria.innerText = "Tu categoría es: Sobrepeso";
      imagen.src = "images/sobrePeso.png";
    } else {
      categoria.innerText = "Tu categoría es: Obesidad";
      imagen.src = "images/obesidad.png";
    }

    imagen.classList.remove("imagen-oculta");
  });
});
