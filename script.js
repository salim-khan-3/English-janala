const createDynamicSynonymsBtn = (arr) =>{
  const htmlElements = arr.map((el)=>`<span class="btn">${el}</span>`);
  return htmlElements.join(' ');
}


const manageSpinner = (status) =>{
  if(status == true){
    document.getElementById('spin-loader').classList.remove('hidden');
    document.getElementById('card-container').classList.add('hidden')
  }else{
    document.getElementById('card-container').classList.remove('hidden');
    document.getElementById('spin-loader').classList.add('hidden')
  }
}

const labelData = () => {
  const url = "https://openapi.programming-hero.com/api/levels/all";
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayLabel(data.data));
};


const removeButton = () =>{
  const removeLessonButton = document.querySelectorAll('.lesson-button');
  removeLessonButton.forEach(btn=> btn.classList.remove('active'));
}

const getCardData = (id) => {
  manageSpinner(true)
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeButton()
      const lessonButton = document.getElementById(`lesson-button-${id}`)
      lessonButton.classList.add('active');
      displayCardData(data.data)
    });
};

const loadWordDetails = async(id) =>{
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  
  const res = await fetch(url);
  const details = await res.json();
  displayLoadwordDetails(details.data);

}

const displayLoadwordDetails = (word) =>{
  console.log(word);
  const detailsContainer = document.getElementById('details-container');
  detailsContainer.innerHTML = `
    <div class="">
              <h2 class="text-4xl font-semibold">${word.word}(<i class="fa-solid fa-microphone-lines"></i>:${word.pronunciation})</h2>
            </div>
            <div class="">
              <h2 class="text-2xl font-semibold">Meaning</h2>
              <p class="text-2xl font-medium">${word.meaning}</p>
            </div>
            <div class="">
              <h2 class="text-2xl font-semibold">Example</h2>
              <p class="text-2xl">${word.sentence}</p>
            </div>
            <div class="">
              <h2 class="text-2xl font-semibold">সমার্থক শব্দ গুলো</h2>
              <div>${createDynamicSynonymsBtn(word.synonyms)}</div>
            </div>
  `;

  document.getElementById('word_modal').showModal();
}

const displayCardData = (cardData) => {
  const cardContainer = document.getElementById("card-container");
  cardContainer.innerHTML = "";

  if (cardData.length == 0) {
    const emptyDiv = document.createElement("div");
    emptyDiv.classList = "col-span-3 text-center space-y-5";
    emptyDiv.innerHTML = `
        <img class="mx-auto" src="./assets/alert-error.png" alt="">
        <p class="text-[#79716B]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
          <h2 class="text-[#292524] text-[34.31px] font-medium">নেক্সট Lesson এ যান।</h2>`;
    cardContainer.appendChild(emptyDiv);
    manageSpinner(false)
    return;
  }

  cardData.forEach((cardElement) => {
    const card = document.createElement("div");
    card.classList =
      "bg-[#fff] shadow-sm p-[56px] text-center space-y-8 rounded-[12px]";

    card.innerHTML = `
        <h3 class="text-[32px] font-bold">${cardElement.word}</h3>
        <p class="text-xl font-medium">Meaning /Pronounciation</p>
        <h3 class="text-[32px] font-semibold">"${
          cardElement.meaning ? cardElement.meaning : "অর্থ পাওয়া যায়নি"
        } / ${cardElement.pronunciation}"</h3>
        <div class="flex justify-between">
          <button onclick="loadWordDetails(${cardElement.id})" class="btn btn-sm"><i class="fa-solid fa-circle-info"></i></button>
          <button class="btn btn-sm"><i class="fa-solid fa-volume-high"></i></button>
        </div>
        `;
    cardContainer.appendChild(card);
  });
  manageSpinner(false)
};

const displayLabel = (label) => {
  const buttonContainer = document.getElementById("button-container");
  buttonContainer.innerHTML = "";

  label.forEach((element) => {
    const buttons = document.createElement("div");
    buttons.innerHTML = `
            <button id="lesson-button-${element.level_no}" onclick="getCardData(${element.level_no})" class="btn btn-outline btn-primary lesson-button" href="#"><i class="fa-solid fa-book-open"></i> Lesson-${element.level_no}</button >
        `;
    buttonContainer.appendChild(buttons);
  });
};



labelData();
