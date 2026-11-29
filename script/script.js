let date;
let reaction = 0;
const ball = document.getElementById('ball');
const field = document.getElementById('field');
const submit = document.getElementById('submit');
const timer = document.getElementById('timer');
let fieldX = field.clientWidth - ball.offsetWidth;
let fieldY = field.clientHeight - ball.offsetHeight;
let ballCoords = ball.getBoundingClientRect();
let grades = {bestTime:0, attempts :0};


function randomInt(max) {
	return Math.floor(Math.random() * (max + 1));
}

function ballAppearience(){
	ball.style.left = randomInt(fieldX) + 'px';
	ball.style.top = randomInt(fieldY) + 'px';
	ball.style.display = '';
	date = new Date();
}



submit.addEventListener("click",function(event) {
  ball.style.display = 'none';
  setTimeout(ballAppearience,1000 + randomInt(1000));
})
ball.addEventListener("click",function(event) {
	reaction = new Date() - date;
	if (grades.bestTime > reaction || grades.bestTime === 0) {
		grades.bestTime = reaction;
	} else {
		
	}
	ball.style.display = '';
	timer.innerHTML = `Your best: ${grades.bestTime}
	 Your current: ${reaction}`
})