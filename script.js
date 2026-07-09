const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

const mouse = {
    x: innerWidth / 2,
    y: innerHeight / 2
};

const particles = [];

window.addEventListener("mousemove", e => {

    mouse.x = e.clientX;
    mouse.y = e.clientY;

    for(let i=0;i<4;i++){

        particles.push({

            x:mouse.x,

            y:mouse.y,

            vx:(Math.random()-0.5)*3,

            vy:(Math.random()-0.5)*3,

            life:80,

            size:Math.random()*3+2

        });

    }

});

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    for(let i=particles.length-1;i>=0;i--){

        const p=particles[i];

        p.x+=p.vx;
        p.y+=p.vy;

        p.life--;

        ctx.beginPath();

        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);

        ctx.fillStyle=`rgba(90,170,255,${p.life/80})`;

        ctx.fill();

        if(p.life<=0){

            particles.splice(i,1);

        }

    }

    requestAnimationFrame(animate);

}

animate();

window.onresize=()=>{

canvas.width=innerWidth;
canvas.height=innerHeight;

};