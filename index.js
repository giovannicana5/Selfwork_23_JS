let p = document.querySelector('p');
let tree = document.querySelector('.tree');
let found = document.querySelector('.found');
let find = document.querySelector('#find');
let christmas = document.querySelector('#christmas');
let open = document.querySelector('#open');
let check = false;
find.addEventListener('click', ()=>{
    if(check == false) {
        p.style.color = `rgb(173, 255, 47)`;
        tree.style.color = 'rgb(135, 206, 235)';
        found.style.color = 'rgb(238, 130, 238)';
        check = true;
    }
    else {
        p.style.color = 'rgb(0, 0, 0)';
        tree.style.color = 'rgb(0, 0, 0)';
        found.style.color = 'rgb(0, 0, 0)';
        check = false;
    }
});
christmas.addEventListener('click', ()=>{
    if(check == false) {
        p.style.fontWeight = 'bold'
        tree.style.fontWeight = 'bold';
        found.style.fontWeight = 'bold';
        check = true;
    }
    else {
        p.style.fontWeight = 'normal';
        tree.style.fontWeight = 'normal';
        found.style.fontWeight = 'normal';
        check = false;
    }
});
open.addEventListener('click', ()=>{
    if(check == false) {
        p.style.opacity = '0';
        tree.style.opacity = '0';
        found.style.opacity = '0';
        check = true;
    }
    else {
        p.style.opacity = '1';
        tree.style.opacity = '1';
        found.style.opacity = '1';
        check = false;
    }
});