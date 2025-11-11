const iconShare = document.querySelector('.icon-share-js');
const iconShare2 = document.querySelector('.icon-share-js2');
const sharePopup = document.querySelector('.share-popup');
const footerMain = document.querySelector('.footer-main');

iconShare.addEventListener('click', ()=>{
    console.log("Icon");
    iconShareFunc();
})

iconShare2.addEventListener('click', ()=>{
    console.log("Icon2");
    iconShareFunc2();
})

function iconShareFunc(){
    sharePopup.classList.toggle('share-popup-active');
    
    // Only hide footer on mobile (screen width < 768px)
    if (window.innerWidth < 768) {
        footerMain.classList.toggle('footer-main-disable');
    }
    iconShare.classList.toggle('icon-share-color')
}

function iconShareFunc2(){
    sharePopup.classList.toggle('share-popup-active');
    
    // Only hide footer on mobile (screen width < 768px)
    if (window.innerWidth < 768) {
        footerMain.classList.toggle('footer-main-disable');
    }
}