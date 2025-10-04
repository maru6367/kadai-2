
let zikan = document.getElementById("zikan");

let start = document.getElementById("start");

let reset = document.getElementById("reset")

let timer = null; //セットインターバルの戻り値を格納

let centi = 0

function hiyouzi() {
    const cs = Math.floor((centi % 100)/ 10) ;  //ミリビョウ
    const sec = Math.floor(centi/100);
    const s = sec % 60; 
    const min = Math.floor(sec/60)%60;
    const h = Math.floor(sec/3600);


    zikan.innerText = `${h}:${min}:${s}:${cs}`;


}

start.addEventListener("click",function(){

if(timer!== null) return;

start.classList.add('active');
start.disabled = true;
stop.classList.remove('stopped')

timer = setInterval(function(){
centi++;
hiyouzi()
}
,10);
}
)


let stop = document.getElementById("stop")

//以下はストップの処理を記載



stop.addEventListener("click",function(){
clearInterval(timer);
timer = null;
start.classList.remove('active');
start.disabled = false;
}

);

//以下、リセットの処理

reset.addEventListener("click",function(){
clearInterval(timer);
timer = null;
centi = 0 ;
zikan.innerText = 0 ;
hiyouzi();
})
