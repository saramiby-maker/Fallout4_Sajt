const nextButton = document.querySelector('.next-btn');
const video = document.querySelector('.fallout-video');

const movieList = ['videos/fvideo.mp4', 'videos/fvideo2.mp4'];

let index = 0; 

nextButton.addEventListener('click', function() {
    index += 1;
    video.src = movieList[index];

    if (index === 1) {
        index = -1;
    }
});




