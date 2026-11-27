// ============================================================
// UPPGIFT 4 – Skapa variabler (med fyra olika DOM-funktioner)
// ============================================================

// Variabel 1: Checkboxen (hämtas via id)
const checkbox = document.getElementById('divStyle');

// Variabel 2: Alla textfält som en samling via deras klassnamn
const textfields = document.getElementsByClassName('textfield');

// Variabel 3: Knappen (hämtas via taggnamn, index 0 ger första knappen)
const removeBtn = document.getElementsByTagName('button')[0];

// Variabel 4: Div-elementet (hämtas via CSS-selektor)
const outputBox = document.querySelector('#outputBox');


// ============================================================
// UPPGIFT 5 – Skapa en fördefinierad funktion (funktionsdeklaration)
// ============================================================

function handleInput(e) {
  // Skriv ut avsändaren (target) till konsolen
  console.log(e.target);

  // Kontrollera om avsändaren är fältet med id "content"
  if (e.target.id === 'content') {
    // Skriv ut fältets värde i div-elementet
    outputBox.innerHTML = e.target.value;
  }
}


// ============================================================
// UPPGIFT 6 – Koppla eventlyssnare
// ============================================================

// 1. Eventlyssnare till checkboxen (anonym funktion)
checkbox.addEventListener('change', function () {
  // Hitta textfältet med id "color" i samlingen och använd dess värde som bakgrundsfärg
  for (const field of textfields) {
    if (field.id === 'color') {
      outputBox.style.backgroundColor = field.value;
    }
  }
});

// 2. Eventlyssnare till varje textfält (använder funktionen från Uppgift 5)
// Eventtypen 'input' körs direkt när någon skriver i fälten
for (const field of textfields) {
  field.addEventListener('input', handleInput);
}

// 3. Eventlyssnare till knappen (anonym funktion)
// .remove() tar bort div-elementet helt ur DOM-trädet
removeBtn.addEventListener('click', function () {
  outputBox.remove();
});