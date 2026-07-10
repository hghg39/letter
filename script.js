const letter = `Hiiiiiiiii...

Soooo hiiiiii againnnnnnnn.

Iiiii hopeeee you like this gifttttt.

I know it isn't much...

but I wanted to make something that would make you smile.

(We'll paste the entire letter here later ❤️)
`;

const intro=document.getElementById("intro");
const letterDiv=document.getElementById("letter");
const openBtn=document.getElementById("openBtn");
const text=document.getElementById("text");

openBtn.onclick=()=>{

intro.style.display="none";

letterDiv.classList.remove("hidden");

typeWriter();

}

let i=0;

function typeWriter(){

if(i<letter.length){

text.innerHTML+=letter.charAt(i);

i++;

setTimeout(typeWriter,18);

}

}

setInterval(()=>{

const heart=document.createElement("div");

heart.className="floatingHeart";

heart.innerHTML="❤";

heart.style.left=Math.random()*100+"vw";

heart.style.bottom="-30px";

heart.style.fontSize=(14+Math.random()*18)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

},900);
