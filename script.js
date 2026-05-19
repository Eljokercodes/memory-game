let theBox = document.querySelectorAll('.container .boxs .the-box');
let boxContainer = document.querySelector('.container .boxs');
let btn =document.querySelector('.splash span');
let splash =document.querySelector('.splash');
let names = document.querySelector('.hello span');
let faults = document.querySelector('.container .game-info  .tries span');
let fail = document.querySelector('#fail');
let success = document.querySelector('#success');
let duration = 700;
btn.addEventListener('click' , ()=>{
    let theName = prompt('What is your name');
    if(theName===null || theName===''){
        names.innerHTML = 'unknown'
    }else{
        names.innerHTML = theName;
    }
    splash.remove()
})


let arrayBoxs = Array.from(theBox);
let theOrderRange = Array.from(Array(arrayBoxs.length).keys());
let randomArray = shuffle(theOrderRange)

arrayBoxs.forEach((box , index) =>{
    box.style.order = randomArray[index]
})



function shuffle(array){
    let currentIndex = array.length;
    let temp; 
    while( currentIndex > 0 ){
        let random = Math.floor(Math.random()*currentIndex);
        currentIndex--;
        temp = array[currentIndex];
        array[currentIndex] = array[random];
        array[random] = temp;
    }
    return array
}

arrayBoxs.forEach((tbox , index) =>{
    tbox.addEventListener('click' , ()=>{
        tbox.classList.add('active');
        let allActiveBoxs = arrayBoxs.filter(box => box.classList.contains('active'));
        if(allActiveBoxs.length ===2){
            boxContainer.classList.add('stop');
            theActiveBoxs(allActiveBoxs[0],allActiveBoxs[1])
        }
    })
})


function theActiveBoxs(box1 , box2){
    
    if(box1.dataset.car === box2.dataset.car){
        box1.classList.remove('active');
        box2.classList.remove('active');
        box1.classList.add('rotate');
        box2.classList.add('rotate');
        boxContainer.classList.remove('stop');
        success.playbackRate  = 1.5
        
        success.play()
    }else{
        setTimeout(()=>{
            box1.classList.remove('active');
            box2.classList.remove('active');
            boxContainer.classList.remove('stop');
            faults.innerHTML = parseInt(faults.innerHTML) + 1 ; 
            
            fail.playbackRate  = 5.0
                fail.play()
        }, duration)
    }
}