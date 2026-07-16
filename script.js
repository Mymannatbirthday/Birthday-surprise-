const app = document.getElementById("app");

showHomePage();

function showHomePage() {
  app.innerHTML = `
    <div class="page">
      <h1>🎂 Happy Birthday Mannat 🎂</h1>

      <div class="teddies">🧸🎂🧸</div>

      <p>Are you excited about what's next?</p>

      <div class="buttons">
        <button onclick="showBalloonPage()">Yes 💖</button>
        <button onclick="showNoPage()">No 🙈</button>
      </div>
    </div>
  `;
}

function showNoPage() {
  app.innerHTML = `
    <div class="page">
      <div style="font-size:90px;">🧸💥🧸</div>

      <h2>Why you click this? 😭</h2>

      <p>Try Again ❤️</p>

      <button onclick="showHomePage()">Try Again</button>
    </div>
  `;
}

function showBalloonPage() {

  app.innerHTML = `
    <div class="page">

      <h1>🎈 Pop 4 Balloons 🎈</h1>

      <h3 id="sentence"></h3>

      <div class="balloon-box">

        <div class="balloon" onclick="popBalloon(this,'You')">🎈</div>

        <div class="balloon" onclick="popBalloon(this,'Are')">🎈</div>

        <div class="balloon" onclick="popBalloon(this,'So')">🎈</div>

        <div class="balloon" onclick="popBalloon(this,'Special')">🎈</div>

      </div>

    </div>
  `;

  words = [];

}

function createHeart() {
  const heart = document.createElement("div");

  heart.className = "heart";

  heart.innerHTML = "❤";

  heart.style.left = Math.random() * 100 + "vw";

  heart.style.animationDuration = (3 + Math.random() * 3) + "s";

  document.getElementById("hearts").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

setInterval(createHeart, 300);
let words = [];

function popBalloon(balloon, word) {

  balloon.innerHTML = "💥";

  balloon.style.pointerEvents = "none";

  words.push(word);

  document.getElementById("sentence").innerHTML =
      words.join(" ");

  if(words.length === 4){

    setTimeout(()=>{

showCakePage();

      // Next page baad me banayenge

    },600);

  }

}
function showCakePage(){

app.innerHTML=`

<div class="page">

<h1>🕯️ Blow the Candle Mannat 🕯️</h1>

<div id="cake" onclick="blowCandle()">

🎂🕯️

</div>

<p>Tap the cake to blow the candle</p>

<h2 id="wish"></h2>

</div>

`;

}

function blowCandle(){

document.getElementById("cake").innerHTML="🎂";

document.getElementById("wish").innerHTML=
"✨ Close your eyes and make a wish ✨";

setTimeout(()=>{

showRosePage();

},2000);

}
function showRosePage(){

app.innerHTML=`

<div class="page">

<h1>🌹 Here is your Rose Bouquet 🌹</h1>

<div id="bouquet">

💐

</div>

<p>This bouquet is specially for you ❤️</p>

<button onclick="showLetterPage()">

Continue 💖

</button>

</div>

`;

}
function showLetterPage(){

app.innerHTML=`

<div class="page">

<h1>💌 A Letter For You 💌</h1>

<div class="letter-box">

<p id="letterText"></p>

</div>

<button onclick="showGiftPage()">

Continue 🎁

</button>

</div>

`;

startLetter();

}
const letterMessage = `Happy Birthday My Cute Bunny! 🐰💖

You are one of the most precious people in my life.

May your smile always stay bright,
your dreams come true,
and your life be filled with happiness.

Once again,
Happy Birthday Mannat! 🎂💖

— Your Best Friend,
Anisha ❤️`;

function startLetter() {

let i = 0;
const text = document.getElementById("letterText");

const typing = setInterval(() => {

if (i < letterMessage.length) {
text.innerHTML += letterMessage.charAt(i);
i++;
} else {
clearInterval(typing);
}

}, 40);

}
function showGiftPage(){

app.innerHTML=`

<div class="page">

<h1>🎁 A Small Gift For You 🎁</h1>

<div class="gift-box">

🎀🎁

</div>

<p>
The biggest gift is having a best friend like you. ❤️
</p>

<button onclick="showEndingPage()">
Continue ✨
</button>

</div>

`;

}
function showEndingPage(){

app.innerHTML=`

<div class="page">

<h1>🎉 Happy Birthday Once Again! 🎉</h1>

<h2>💖 Stay Happy, Stay Blessed 💖</h2>

<p>
May this year bring you endless happiness,
success, laughter and beautiful memories.
You deserve all the love in the world. 🥰
</p>

<h3>Made with ❤️ by Anisha</h3>

<div style="font-size:60px;margin:20px 0;">
🎂🎈🎁🌸✨💖
</div>

<button onclick="showHomePage()">
🔄 Watch Again
</button>

</div>

`;

}