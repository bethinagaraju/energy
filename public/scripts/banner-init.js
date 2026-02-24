(function(){
  function ensureBannerSwiper(){
    var el = document.querySelector('.banner-new-bg .banner-slider');
    if(!el) return;
    if(el.classList.contains('swiper-initialized')) return;
    var slides = el.querySelectorAll('.swiper-slide');
    if(slides.length>1){
      try{
        new Swiper(el,{slidesPerView:1,effect:'fade',autoplay:{delay:3000,disableOnInteraction:true},speed:1000,loop:true});
      }catch(e){}
    }else if(slides.length===1){
      slides[0].classList.add('swiper-slide-active');
    }
  }
  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',ensureBannerSwiper);
    window.addEventListener('load',ensureBannerSwiper);
  }else{
    ensureBannerSwiper();
    window.addEventListener('load',ensureBannerSwiper);
  }
  setTimeout(ensureBannerSwiper,1500);
})();
