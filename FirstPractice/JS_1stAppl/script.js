let main = document.getElementById('main')
let first = document.getElementById('first')
let second = document.getElementById('second')
let third = document.getElementById('third')

first.addEventListener('click',()=>{
  main.setAttribute('src',first.getAttribute('src'));
  first.classList.add('active');
  second.classList.remove('active');
  third.classList.remove('active');
})
second.addEventListener('click',()=>{
  main.setAttribute('src',second.getAttribute('src'));
  second.classList.add('active');
  first.classList.remove('active');
  third.classList.remove('active');
})
third.addEventListener('click',()=>{
  main.setAttribute('src',third.getAttribute('src'));
  third.classList.add('active');
  second.classList.remove('active');
  first.classList.remove('active');
})

first.addEventListener('mouseover',()=>{
  first.classList.add('hovered');
  first.classList.add('active');
  
})
first.addEventListener('mouseout',()=>{
  first.classList.remove('active');
  first.classList.remove('hovered');
})
second.addEventListener('mouseover',()=>{
  second.classList.add('hovered');
  second.classList.add('active');
})
second.addEventListener('mouseout',()=>{
  second.classList.remove('active');
  second.classList.remove('hovered');
})
third.addEventListener('mouseover',()=>{
  third.classList.add('hovered');
  third.classList.add('active');
})
third.addEventListener('mouseout',()=>{
  third.classList.remove('active');
  third.classList.remove('hovered');
})

