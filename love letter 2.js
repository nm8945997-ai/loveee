$(document).ready(function () {
  var envelope = $("#envelope");
  var btn_open = $("#open");
  var btn_reset = $("#reset");
  var animationInterval;

  const catImages = [
    '60c99df55775f91151f8959f4f844de8.jpg',
    'b328d2289fec578b4670e5c6bf8f7f0b.jpg',
    'cute-valentine-s-day-animal-couple_23-2148405759.avif',
    'desktop-wallpaper-elisa-bautista-on-gatito-cute-cartoon-love-cartoon-animals.jpg'
  ];

  function createFallingCat() {
    const container = $('#animation-container');
    const cat = $('<img class="falling-cat">');
    const randomImg = catImages[Math.floor(Math.random() * catImages.length)];
    cat.attr('src', randomImg);
    const startLeft = Math.random() * 90; 
    const duration = (Math.random() * 3) + 5; 
    cat.css({ left: startLeft + '%', animation: `fall ${duration}s linear forwards` });
    container.append(cat);
    setTimeout(() => { cat.remove(); }, duration * 1000);
  }

  function createRisingHeart() {
    const container = $('#animation-container');
    const heart = $('<div class="rising-heart"></div>');
    const startLeft = Math.random() * 95; 
    const duration = (Math.random() * 2) + 4; 
    heart.css({ 
        left: startLeft + '%', 
        animation: `floatUp ${duration}s ease-in forwards`,
        backgroundColor: Math.random() > 0.5 ? '#e60073' : '#ff4d4d'
    });
    container.append(heart);
    setTimeout(() => { heart.remove(); }, duration * 1000);
  }

  function startAnimations() {
    if (!animationInterval) {
      animationInterval = setInterval(() => {
        createFallingCat();
        createRisingHeart();
        createRisingHeart();
        createRisingHeart();
      }, 400);
    }
  }

  function stopAnimations() {
    clearInterval(animationInterval);
    animationInterval = null;
    $('.falling-cat, .rising-heart').fadeOut(500, function(){ $(this).remove(); });
  }

  function open() {
    envelope.addClass("open").removeClass("close");
    startAnimations();
  }

  function close() {
    envelope.addClass("close").removeClass("open");
    stopAnimations();
  }

  btn_open.click(open);
  btn_reset.click(close);
  envelope.click(open);
});