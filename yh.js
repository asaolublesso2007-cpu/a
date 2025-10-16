document.addEventListener(`DOMContentLoaded`, () => {
    const slides = document.querySelectorAll(`.slide .words`);
    const slider = document.querySelector(`.slide`);
    let current = 0;
    let autoPlayInterval;

    function showSLide (index){
     index = (index + slides.length) % slides.length;

     slides.forEach((s, i) => {
        s.classList.toggle(`active`, i === index)
     } );
      current = index;
    }
   function nextSlide(){
     showSLide(current + 1);
    }
   function prevSlide(){
     showSLide(current - 1);
    }
    function startAutoPlayInterval(){
        autoPlayInterval = setInterval(nextSlide, 4000);
    }
    function stopAutoPlayInterval() {
        clearInterval(autoPlayInterval);
    }
   document.querySelector(`.prev`).addEventListener(`click`, () => 
    {
        prevSlide();
        startAutoPlayInterval();
    });
   document.querySelector(`.next`).addEventListener(`click`, () => 
    {
        nextSlide();
        startAutoPlayInterval();
    });
    slider.addEventListener(`mouseenter`, stopAutoPlayInterval);
    slider.addEventListener(`mouseleave`, startAutoPlayInterval);

   showSLide(0);
   startAutoPlayInterval();
});

