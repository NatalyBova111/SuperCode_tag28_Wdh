// import './style.css'

// Находим форму с id="weightForm" и вешаем обработчик события "submit"
document.getElementById("weightForm")!.addEventListener("submit", function(e) {
    // Отменяем стандартное поведение формы (чтобы страница не перезагружалась)
  e.preventDefault();
 // Получаем введённое значение роста, переводим его в число
    const height = Number((document.getElementById("height") as HTMLInputElement).value);
    // Получаем введённый возраст, переводим его в число
    const age = Number((document.getElementById("age") as HTMLInputElement).value);
    
    // Получаем значение выбранной радиокнопки "build" (телосложение)
    const build = (document.querySelector('input[name="build"]:checked') as HTMLInputElement).value;
    // Объявляем переменную для хранения результата
    let idealWeight: number;
 // Если выбрано "schmal" (узкое телосложение), применяем первую формулу
    if (build === "schmal") {
        idealWeight = (height - 100) + (age / 10) * 0.9 * 0.9;
  // Иначе — широкое телосложение, применяем вторую формулу
    } else {
        idealWeight = (height - 100) + (age / 10) * 0.9 * 1.1;
    }
  // Находим элемент с id="result" и выводим туда результат,
    // округляя его до 1 знака после запятой
    (document.getElementById("result") as HTMLElement).innerText =
        `Dein Idealgewicht ist: ${idealWeight.toFixed(1)} kg`;
});
