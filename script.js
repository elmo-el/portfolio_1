const menuIcon=document.querySelector('#menu-icon');
const navlinks=document.querySelector('.nav-links');

menuIcon.onclick=function(){
    navlinks.classList.toggle('active');
}