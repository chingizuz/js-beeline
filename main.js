let helpbuttons = document.querySelector('.helpbuttons');
let helpbutton1 = document.querySelector('.helpbutton1');
let helpbutton2 = document.querySelector('.helpbutton2');
let helpbox = document.querySelector('.helpbox');
let helpclose = document.querySelector('.helpclose');

helpbutton1.addEventListener('click', function(){
    helpbox.classList.add('showhelpbox');
    helpbuttons.classList.add('hidehelpbuttons');
});

helpbutton2.addEventListener('click', function(){
    helpbox.classList.add('showhelpbox');
    helpbuttons.classList.add('hidehelpbuttons');
});

helpclose.addEventListener('click', function(){
    helpbox.classList.remove('showhelpbox');
    helpbuttons.classList.remove('hidehelpbuttons');
});