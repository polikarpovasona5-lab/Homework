function createCard() {
  const name_post = document.getElementById("name_post").value;
  const about = document.getElementById("about").value;

  if (!name_post || !about) {
    alert("Заполните название и описание поста!");
    return;
  }

  const template = document.getElementById("cardTemplate");
  const card = template.content.cloneNode(true);
  document.getElementById("cards").appendChild(card);

  const newBigCards = document.querySelectorAll(".card");
  const newBigCard = newBigCards[newBigCards.length - 1];

  newBigCard.querySelector("h5").textContent = name_post;
  newBigCard.querySelector("p").textContent = about;

  const uploadBtn = newBigCard.querySelector(".upload-btn");
  const fileInput = newBigCard.querySelector(".file-input");
  const cardImage = newBigCard.querySelector(".card-image");
  const placeholder = newBigCard.querySelector(".card-placeholder");

  uploadBtn.onclick = () => fileInput.click();

  fileInput.onchange = (input) => {
    const file = input.target.files[0];
    if (file && file.type.startsWith("image/")) {
      cardImage.src = URL.createObjectURL(file);
      cardImage.style.display = "block";
      placeholder.style.display = "none";
    }
  };

  document.getElementById("name_post").value = "";
  document.getElementById("about").value = "";
}

const generalButton = document.getElementById("createBtn");
generalButton.addEventListener("click", createCard);
