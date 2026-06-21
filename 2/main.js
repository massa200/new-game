const words1 =document.getElementById('あ');let あ='どうもこんにちは';words1.textContent=あ;
const leftarrow =document.getElementById('left');
const rightarrow =document.getElementById('right');
const uparrow =document.getElementById('up');
const downarrow =document.getElementById('down');
const canvas = document.getElementById('aaa');
const ctx = canvas.getContext('2d');
const gridSize = 40; 
let rectX = 40;  
let rectY = 200;
const speed = 40;
let battle =0;
let numberofword=0;
const batto =document.getElementById('battleA');let battleA='';batto.textContent=battleA;

downarrow.onclick=function(){
    numberofword=numberofword+1;
    if (numberofword==1){あ='Hi!'}
    if (numberofword==2){あ='My name is Baka.NIce to meet you.'}
    if (numberofword==3){あ='By the way,recentry,the castle which is located eastern'}
    if (numberofword==4){あ='has been occupied by an enemy.'}
    if (numberofword==5){あ='So that'}
    if (numberofword==6){あ='Please take back it!'}
    if (numberofword>=7){あ='Good luck!(Please move the -red- square.)'}
    words1.textContent=あ;
}





window.addEventListener('keyup', (event) => {
    switch(event.key) {
        case 'ArrowUp':  battle= Math.floor(Math.random() * 10);if(battle==9){battleA='ATACK';batto.textContent=battleA;batto.classList.add('kaishi');};rectY -= speed;if(rectY<=-40||t1==1){rectY=rectY+40};break;if(battle=9){batto.textContent='atack';}
        case 'ArrowDown': battle= Math.floor(Math.random() * 10);if(battle==9){battleA='ATACK';batto.textContent=battleA;batto.classList.add('kaishi');}; rectY += speed;if(rectY>=720||t2==1){rectY=rectY-40};break;if(battle=9){batto.textContent='atack';}
        case 'ArrowLeft': battle= Math.floor(Math.random() * 10);if(battle==9){battleA='ATACK';batto.textContent=battleA;batto.classList.add('kaishi');};rectX -= speed;if(rectX<=-40||t3==1){rectX=rectX+40};break;
        case 'ArrowRight': battle= Math.floor(Math.random() * 10);if(battle==9){battleA='ATACK';batto.textContent=battleA;batto.classList.add('kaishi');}; rectX += speed;if(rectX>=1480||t4==1){rectX=rectX-40}; break;if(battle=9){batto.textContent='atack';}
    }

});



function draw() {
document.addEventListener('keydown',(event)=>{if (event.key === 'ArrowUp'|| event.key === 'ArrowRight'){event.preventDefault();}});
ctx.clearRect(0, 0, canvas.width, canvas.height);

if(numberofword>=7 && battle<9){
    ctx.fillStyle = '#237d23';ctx.fillRect(0,0,canvas.width,canvas.height); 
    for (let x = 0; x <= canvas.width; x += gridSize) 
        {ctx.strokeStyle = '#ddd';
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();}
    
    for (let y = 0; y <= canvas.height; y += gridSize)
        {ctx.beginPath(); ctx.moveTo(0, y);
        if(y/40<=5){if(y/40>=4){ctx.strokeStyle = '#ddd';ctx.lineTo(canvas.width, y);ctx.fillStyle = 'blue';ctx.fillRect(40, 200 ,40, 40);ctx.fillStyle = '#700060';ctx.fillRect(1200,40 ,40, 40)}
        else{ctx.strokeStyle = '#ddd';ctx.lineTo(canvas.width, y);}}else{if(y/40>=18){ctx.fillStyle = '#204020';ctx.fillRect(360,120,320,240);ctx.fillRect(680,560,200,160);ctx.fillRect(280,0,320,160);}else{ctx.strokeStyle = '#ddd';ctx.lineTo(canvas.width, y);}}
        ctx.stroke();
    }

     
    ctx.fillStyle = 'red';
    ctx.fillRect(rectX, rectY, gridSize, gridSize);}

    requestAnimationFrame(draw);
    if(rectX==600 && 0<=rectY && rectY<=80 || rectX==680 && 120<=rectY && rectY<=320 || rectX==880 && 560<=rectY){t3=1}else{t3=0}

    if(rectX==640 && 560<=rectY || rectY<=120 && 240==rectX || 120<=rectY && rectY<=320 && 320==rectX){t4=1}else{t4=0}


    if(360<=rectX && rectX <=640){if(rectY==360){t1=1}else{t1=0}}else{t1=0}
    if(t1==0){if(280<=rectX && rectX<=360){if(rectY==160){t1=1}}};
    
    if(640<=rectX && rectX <=880 && rectY==520 || 600<=rectX && rectX<=640 && rectY==80){t2=1}else{t2=0}
    
}
  

  


draw();

