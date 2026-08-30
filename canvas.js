// console.log("r/place")

const canvas = document.querySelector("canvas");
c = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;


// c.fillStyle = 'rgba(255, 0, 0, 0.2)'
// c.fillRect(100, 100, 100, 100)
// c.fillStyle = 'rgba(0, 0, 255, 0.2)'
// c.fillRect(400, 200, 100, 100)
// c.fillRect(200, 400, 100, 100)
// c.fillStyle = 'rgba(0, 255, 0, 0.2)'
// c.fillRect(300, 300, 100, 100)

// console.log(canvas);


// Line

// c.beginPath();
// c.moveTo(50, 300);
// c.lineTo(300, 100);
// c.lineTo(400, 300)
// c.strokeStyle = "#fa34a3"
// c.stroke();

// Arc

// c.beginPath();
// c.arc(300, 300, 30, 0, Math.PI * 2, false);
// c.strokeStyle = "blue";
// c.stroke()

// for(let i = 0; i < 10; i++) {
// 	let x = Math.random() * (window.innerWidth - 60) + 30;
// 	let y = Math.random() * (window.innerHeight - 60) + 30;
// 	c.beginPath();
// 	c.arc(x, y, 30, 0, Math.PI * 2, false);
// 	c.strokeStyle = "blue";
// 	c.stroke()
// }

// let radius = 30;
// console.log(window.innerWidth);

// let circlesX = Array.from(Array(window.innerWidth - 60)).map((e,i)=> i + radius)
// let circlesY = Array.from(Array(window.innerHeight - 60)).map((e,i)=> i + radius)

// for(let i = 0; i < 1000; i++) {
// 	let arrayXElement = Math.floor(Math.random() * (circlesX.length - 1))
// 	let arrayYElement = Math.floor(Math.random() * (circlesY.length - 1))
// 	let x = circlesX[arrayXElement];
// 	let y = circlesY[arrayYElement];

// 	circlesX.splice(arrayXElement, 30)
// 	circlesX.splice(arrayYElement, 30)

// 	c.beginPath();
// 	c.arc(x, y, 30, 0, Math.PI * 2, false);
// 	c.strokeStyle = "blue";
// 	c.stroke()
// }

// console.log(circlesX);
// console.log(circlesX.splice(10 - 60, 5))
// console.log(circlesX);


// let x = Math.random() * (window.innerWidth - 60) + 30;
// let y = Math.random() * (window.innerHeight - 60) + 30;
// let dx = Math.random() - 0.5 * 20;
// let dy = Math.random() - 0.5 * 20;
// var radius = 30;
let mouse = {
	x: undefined,
	y: undefined,
	up: false,
	down: false,
	clickCount: 0,
	over: false,
}
let maxRadius = 40;

let colorArray = [
	'#012030',
	'#13678A',
	'#45C4B0',
	'#9AEBA3',
	'#DAFDBA'
]

window.addEventListener('mousemove', function(event) {
	mouse.x = event.x
	mouse.y = event.y
	// console.log(mouse);
});

let audioPull = new Audio("audios/bubbles.mp3")
let audioPull2 = new Audio("audios/bubbles.mp3")
let audioPull3 = new Audio("audios/bubbles2.mp3")
let audioPull4 = new Audio("audios/bubbles2.mp3")

audioPull.load()
audioPull2.load()
audioPull3.load()
audioPull4.load()
audioPull.loop = true;
audioPull2.loop = true;
audioPull3.loop = true;
audioPull4.loop = true;
audioPull.volume = 0.03
audioPull2.volume = 0.03
audioPull3.volume = 0.02
audioPull4.volume = 0.02

// this.setTimeout(()=> {
// 	audioPull.play()
// 	audioPull3.play()
// },100)
// this.setTimeout(()=> {
// 	audioPull2.play()
// },2500)
// this.setTimeout(()=> {
// 	audioPull4.play()
// },300)

window.addEventListener('mouseup', function(event) {
	mouse.up = true;
	let explosionAudio = new Audio('audios/fast_explosion.mp3')
	mouse.clickCount++;
	if(mouse.clickCount == 20 || mouse.clickCount % 50 == 0) {
		console.log("gostrogonocoff", mouse.clickCount);
		let gostrogonocoff = new Audio('audios/gostrogonocoff.mp3')
		gostrogonocoff.play()
	}
	explosionAudio.play();

	this.setTimeout(()=> {
		audioPull.playbackRate = 1
		audioPull2.playbackRate = 1
		audioPull.volume = 0.03
		audioPull2.volume = 0.03

		audioPull3.playbackRate = 1
	},200)

	
	mouse.down = false;
	//console.log(mouse);
});

window.addEventListener('mouseover', function(event){
	mouse.over = true;
		
	// necessario, pois navegadores só deixam audio tocar após interação do usuário

	audioPull.loop = true;
	audioPull2.loop = true;
	audioPull3.loop = true;
	audioPull4.loop = true;
	audioPull.play()
	audioPull3.play()
	this.setTimeout(()=> {
		if(mouse.over) audioPull2.play()
	},2400)
	this.setTimeout(()=> {
		if(mouse.over) audioPull4.play()
	},200)
})

window.addEventListener('mouseout', function(event){
	mouse.over = false;
	audioPull.loop = false;
	audioPull2.loop = false;
	audioPull3.loop = false;
	audioPull4.loop = false;
	audioPull.pause()
	audioPull2.pause()
	audioPull3.pause()
	audioPull4.pause()
})


window.addEventListener('mousedown', function(event){
	mouse.down = true;



	//console.log(mouse);

	audioPull.playbackRate = 1.25
	audioPull2.playbackRate = 1.5
	audioPull.volume = 0.2
	audioPull2.volume = 0.1

	audioPull3.playbackRate = 2

})

let circleQuantity = Math.floor(window.innerWidth * window.innerHeight / 800);
// console.log(circleQuantity);

window.addEventListener('resize', function(event) {
	canvas.width = window.innerWidth;
	canvas.height = window.innerHeight;
	circleQuantity = Math.floor(window.innerWidth * window.innerHeight / 800);
	// console.log(circleQuantity);

	init();
})


function Circle(x, y, dx, dy, radius) {
	this.x = x;
	this.y = y;
	this.dx = dx;
	this.dy = dy;
	this.radius = radius;
	this.minRadius = radius;
	this.initialAbsDx = Math.abs(dx);
	this.initialAbsDy = Math.abs(dy);
	this.explosionAcceleration = 18;
	this.returnAcceleration = 0.5;
	this.color = colorArray[Math.floor(Math.random() * (colorArray.length))];

	this.draw = function() {
		c.beginPath();
		c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
		c.fillStyle = this.color;
		c.fill()
	}

	this.update = function() {
		//quicando nas bordas
		if(this.x + this.radius > innerWidth || this.x - this.radius < 0) {
			this.dx = -this.dx;
		}
		if(this.y + this.radius > innerHeight || this.y - this.radius < 0) {
			this.dy = -this.dy;
		}
		this.x += this.dx;
		this.y += this.dy;

		// interatividade
		let distance = Math.sqrt(Math.pow(this.x - mouse.x, 2) + Math.pow(this.y - mouse.y, 2));
		if(distance < 60) {
			if(mouse.up == true) this.explode();
			if(this.radius < maxRadius) this.radius += 1;
		} else {
			if(distance < 120 && mouse.down == true) {
				this.pull()
			}
			if(this.radius > this.minRadius) this.radius -= 1;
			this.return()
		}

		this.draw();
	}

	this.explode = function() {
		// if(mouse.x - this.x < 0) {
		// 	this.dx = this.explosionAcceleration * Math.abs(dx);
		// }
		// else {
		// 	this.dx = -this.explosionAcceleration * Math.abs(dx);
		// }
		// if(mouse.y - this.y < 0) {
		// 	this.dy = this.explosionAcceleration * Math.abs(dy);
		// }
		// else {
		// 	this.dy = -this.explosionAcceleration * Math.abs(dy);
		// }
		this.dx = (Math.random() - 0.5) * 4 * this.explosionAcceleration;
		this.dy = (Math.random() - 0.5) * 4 * this.explosionAcceleration;

		//console.log("blow");
	}

	this.return = function() {
		if(Math.abs(this.dx) >= (this.initialAbsDx + this.returnAcceleration)){
			if(this.dx >= 0) this.dx -= this.returnAcceleration;
			else this.dx += this.returnAcceleration;
		} else {
			if(this.dx >= 0) this.dx = this.initialAbsDx;
			else this.dx = -this.initialAbsDx;
		}
		if(Math.abs(this.dy) >= (this.initialAbsDy + this.returnAcceleration)){
			if(this.dy >= 0) this.dy -= this.returnAcceleration;
			else this.dy += this.returnAcceleration;
		} else {
			if(this.dy >= 0) this.dy = this.initialAbsDy;
			else this.dy = -this.initialAbsDy;
		}
	}

	this.pull = function() {
		console.log("pull");
		// if(Math.sqrt(Math.pow(this.x - mouse.x, 2) + Math.pow(this.y - mouse.y, 2)) == 50) {
		// 	this.dx = -this.dx;
		// 	this.dy = -this.dy;
		// }
		this.dx = -(this.x - mouse.x)/10;
		this.dy = -(this.y - mouse.y)/10;
		// this.x = mouse.x;
		// this.y = mouse.y;
	}
}



//console.log(circleArray);

let circleArray = []


function init() {

	circleArray = [];
	for (let i = 0; i < circleQuantity; i++) {
		let radius = (Math.random() * 3 + 1);
		let x = Math.random() * (window.innerWidth - 2 * radius) + radius;
		let y = Math.random() * (window.innerHeight - 2 * radius) + radius;
		let dx = (Math.random() - 0.5) * 4;
		let dy = (Math.random() - 0.5) * 4;
		circleArray.push(new Circle(x, y, dx, dy, radius))
	}
}

function animate() {
	requestAnimationFrame(animate);
	c.clearRect(0, 0, innerWidth, innerHeight);

	for(let i = 0; i < circleArray.length; i++) {
		circleArray[i].update()
	}
	mouse.up = false
}


animate()
init()