// const changingText = document.querySelector('.js-bored-text');
const generateLessonText = document.querySelector('.js-generate-lesson');
const goBtn = document.querySelector('.js-btn');
const BORED_TEXT  = 'Ура, теперь не скучно 🔥'

function checkBtn() {
    if (!changingText || !generateLessonText || !goBtn) {
        console.error('Один из нескольких элементов DOM не найдены!');
    }
}

function changeText() {
    const changingText = document.querySelector('.js-bored-text');
    changingText.innerHTML = `<p>${BORED_TEXT}</p>`;

}

function changeBackground() {
    const body = document.body;
    body.classList.add('body_green');
}

    goBtn.addEventListener('click', function () {

        console.log('click works');

        changeText();
        
        changeBackground();

        fetch('https://bored-api.appbrewery.com/random')
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP-ошибка: ${response.status}`);
                }
                return response.json();
            })
            .then(res => {
                generateLessonText.innerHTML = `<p>${res.activity}</p>`;
            })
            .catch(error => {
                console.error('Ошибка при запросе к API:', error);
                generateLessonText.innerHTML = `<p>Ошибка: не удалось загрузить активность</p>`;
            });
    });







// fetch('https://dog.ceo/api/breeds/image/random')
//     .then(data => data.json())
//     .then((res) => {
//         if (res.status !== 'success') {
//             return;
//         }

//         document.querySelector('.js-img').innerHTML = `
//             <img
//                 src='${res.message}'
//                 width='500'
//                 alt='dog'>
//         `;
//     });




// .then(response => response.json())
//     .then(res => console.log(res.message));
