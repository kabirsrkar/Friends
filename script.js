const stage = document.getElementById("stage");
const text = document.getElementById("text");
const controls = document.getElementById("controls");
const music = document.getElementById("music");
const blossoms = document.getElementById("blossoms");

let musicStarted = false;

/* Scenes */
const scenes = {
    thinking: "images.jpeg",
    smile: "5f274f6630ab9581c7e4aeaa490034e6.jpg",
    blush: "d5b5607f3fb912ebf0ae90dd29a9679d.jpg",
    serious: "hq720.jpg",
    cute: "nasa-yuzaki-is-such-a-cute-boy-im-in-love-v0-itn3npxc2jc91.jpg",
    excited: "PYES8yx.png",
    holding: "st,small,507x507-pad,600x600,f8f8f8.jpg"
};

showScene(scenes.thinking);

/* Inline SVG petal */
function createPetalSVG(size) {
    return `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24">
        <path fill="#ffb7c5" d="M12 2c2 3 5 4 7 6s1 6-3 8-8 2-10-1 0-7 3-9 2-2 3-4z"/>
    </svg>`;
}

/* Create petal */
function createPetal(layer="mid") {

    const petal = document.createElement("div");
    petal.className = `petal ${layer}`;

    let size;
    if(layer==="front") size = 22 + Math.random()*10;
    else if(layer==="mid") size = 16 + Math.random()*8;
    else size = 12 + Math.random()*6;

    petal.innerHTML = createPetalSVG(size);

    petal.style.left = Math.random() * window.innerWidth + "px";

    const duration = layer==="front"
        ? 9 + Math.random()*5
        : 12 + Math.random()*7;

    petal.style.animationDuration = duration + "s";

    blossoms.appendChild(petal);

    setTimeout(()=>petal.remove(), duration*1000);
}

/* Continuous cinematic flow */
setInterval(()=>createPetal("back"), 600);
setInterval(()=>createPetal("mid"), 900);
setInterval(()=>createPetal("front"), 1600);

/* Music */
function startMusic() {
    if(!musicStarted){
        music.volume=0;
        music.currentTime=35;
        music.play();

        let fade=setInterval(()=>{
            if(music.volume<0.35) music.volume+=0.02;
            else clearInterval(fade);
        },100);

        musicStarted=true;
    }
}

document.body.addEventListener("click", startMusic);

function showScene(src){
    stage.innerHTML="";
    const img=document.createElement("img");
    img.src=src;
    stage.appendChild(img);
}

function sequence(arr,callback){
    let i=0;
    function next(){
        if(i<arr.length){
            showScene(arr[i][0]);
            text.innerText=arr[i][1];
            i++;
            setTimeout(next,arr[i-1][2]);
        } else if(callback) callback();
    }
    next();
}

function startFlow(){
    controls.style.display="none";

    sequence([
        [scenes.thinking,"so I wanted to ask you something",1600],
        [scenes.blush,"we actually vibe kinda well",1800],
        [scenes.smile,"like suspiciously well",1800],
        [scenes.serious,"so be honest",1700],
        [scenes.excited,"what are we?",1600]
    ], showChoices);
}

function showNo(){
    showScene(scenes.thinking);
    text.innerText="hmm that feels questionable";
}

function showChoices(){
    controls.innerHTML=`
        <button id="friendsBtn">friends</button>
        <button onclick="choose('more')">more than friends</button>
    `;
    controls.style.display="block";

    const friendsBtn=document.getElementById("friendsBtn");
    friendsBtn.addEventListener("mouseenter",()=>moveButtonRandom(friendsBtn));
    friendsBtn.addEventListener("click",()=>moveButtonRandom(friendsBtn));
}

function moveButtonRandom(btn){
    const x=Math.random()*400-200;
    const y=Math.random()*200-100;
    btn.style.transform=`translate(${x}px,${y}px)`;
}

function choose(choice){
    controls.style.display="none";

    if(choice==="more"){
        sequence([
            [scenes.holding,"oh that’s a bold answer",1800],
            [scenes.blush,"confidence level high",1800],
            [scenes.smile,"interesting timeline",1800],
            [scenes.cute,"not gonna lie that was smooth",2000]
        ]);
    }
}
