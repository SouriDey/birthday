const btn = document.getElementById('surprise-btn');
const surprise = document.getElementById('surprise');
const song = document.getElementById('song');
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
const countdown = document.getElementById('countdown-timer');

// 🎈 Balloons
const balloonContainer = document.querySelector('.balloons');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// 🎁 Surprise Button
btn.addEventListener('click', () => {
  surprise.classList.toggle('hidden');
  song.play();
  startConfetti();
  balloonContainer.style.display = 'block';
});

// 🎊 Confetti
const confettis = [];
for (let i=0;i<200;i++){
  confettis.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height-canvas.height,r:Math.random()*6+2,d:Math.random()*10+5,color:`hsl(${Math.random()*360},100%,70%)`});
}
function drawConfetti(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  confettis.forEach(c=>{
    ctx.beginPath();
    ctx.arc(c.x,c.y,c.r,0,Math.PI*2);
    ctx.fillStyle=c.color;
    ctx.fill();
  });
  updateConfetti();
}
function updateConfetti(){
  confettis.forEach(c=>{
    c.y+=Math.random()*3+2;
    if(c.y>canvas.height){c.y=-10;c.x=Math.random()*canvas.width;}
  });
}
function startConfetti(){setInterval(drawConfetti,20);}

// 🌌 Stars
const starCanvas = document.getElementById('stars');
const starCtx = starCanvas.getContext('2d');
starCanvas.width = window.innerWidth;
starCanvas.height = window.innerHeight;

let stars=[];
for(let i=0;i<150;i++){
  stars.push({x:Math.random()*starCanvas.width,y:Math.random()*starCanvas.height,r:Math.random()*1.5,d:Math.random()*0.5});
}
function drawStars(){
  starCtx.clearRect(0,0,starCanvas.width,starCanvas.height);
  starCtx.fillStyle="#ffffff";
  stars.forEach(s=>{
    starCtx.beginPath();
    starCtx.arc(s.x,s.y,s.r,0,Math.PI*2);
    starCtx.fill();
  });
  updateStars();
}
function updateStars(){
  stars.forEach(s=>{
    s.y+=s.d;
    if(s.y>starCanvas.height){s.y=0;s.x=Math.random()*starCanvas.width;}
  });
}
function animateStars(){drawStars();requestAnimationFrame(animateStars);}
animateStars();

// 🎂 Countdown Timer
function updateCountdown(){
  const birthday=new Date("2025-10-24T00:00:00");
  const now=new Date();
  const diff=birthday-now;
  if(diff<=0){countdown.innerText="🎉 It's Our Birthday Today! 🎂"; return;}
  const days=Math.floor(diff/(1000*60*60*24));
  const hours=Math.floor((diff/(1000*60*60))%24);
  const minutes=Math.floor((diff/(1000*60))%60);
  const seconds=Math.floor((diff/1000)%60);
  countdown.innerText=`${days}d ${hours}h ${minutes}m ${seconds}s`;
}
setInterval(updateCountdown,1000);
updateCountdown();
