window.addEventListener('scroll', ()=>{
    if(window.pageYOffset > 100){
        document.getElementById('header')
        .style.backgroundColor='red'
    }else{
        document.getElementById('header')
        .style.backgroundColor='aqua'
    }
});

/*window.addEventListener('beforeunload', (event) => {
    event.preventDefault();
    event.returnValue = 'Are you sure you want to leave?'; 
});

window.onbeforeunload = function() {
    return 'are you crazy?';
};
*/
window.onbeforeunload = function(event) {
    event.returnValue = "Write something clever here..";
};