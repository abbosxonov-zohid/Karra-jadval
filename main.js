let number = Number(
  prompt("Karra jadvalini o'rganish uchun sonni kiriting ! "),
);

function addCard(number) {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `<h3>${number} ning karra jadvali</h3>`;

  const table = document.createElement("table");

  for (let i = 1; i <= 10; i++) {
    const row = document.createElement("tr");
    row.innerHTML = `
    <td>${number} x ${i} = ${number * i} </td>
    `;
    table.appendChild(row);
  }

  card.appendChild(table);
  document.getElementById("container").appendChild(card);
}

if (number && !isNaN(number)) {
  addCard(Number(number));
} else {
  alert("Iltimos, to'g'ri son kiriting ");
}
