let p = document.querySelectorAll('p');
let color = document.querySelector('#color');
let bold = document.querySelector('#bold');
let hide = document.querySelector('#hide');
color.addEventListener('click', ()=> {
    p.forEach(sentence => {
        let r = Math.floor(Math.random() * 256);
        let g = Math.floor(Math.random() * 256);     
        let b = Math.floor(Math.random() * 256);
        sentence.style.color = `rgb(${r}, ${g}, ${b})`;             
    });
});
bold.addEventListener('click', ()=>{
    p.forEach(sentence => {
        sentence.style.fontWeight = 'bold';
    })
});
hide.addEventListener('click', ()=>{
    p.forEach(sentence => {
        if(sentence.style.display == 'block') {
            sentence.style.display = 'none';
        }
        else {
            sentence.style.display = 'block';
        }
    })
});