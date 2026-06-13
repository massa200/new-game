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
let numberofword=0;


downarrow.onclick=function(){
    numberofword=numberofword+6;
    if (numberofword==1){あ='私の名前は？？？？です'}
    if (numberofword==2){あ='よろしくお願いします。'}
    if (numberofword==3){あ='...ところで、最近ここから東の城が'}
    if (numberofword==4){あ='ある敵に占領されてしまったのです'}
    if (numberofword==5){あ='というわけで'}
    if (numberofword==6){あ='取り返してきてください！'}
    if (numberofword>=7){あ='上の矢印で操作'}
    words1.textContent=あ;
}





window.addEventListener('keyup', (event) => {
    switch(event.key) {
        case 'ArrowUp':    rectY -= speed;if(rectY<=-40||t1==1){rectY=rectY+40}; break;
        case 'ArrowDown':  rectY += speed;if(rectY>=720||t2==1){rectY=rectY-40};break;
        case 'ArrowLeft':  rectX -= speed;if(rectX<=-40||t3==1){rectX=rectX+40};break;
        case 'ArrowRight': rectX += speed;if(rectX>=1480||t4==1){rectX=rectX-40}; break;
    }

});


function draw() {
document.addEventListener('keydown',(event)=>{if (event.key === 'ArrowUp'|| event.key === 'ArrowRight'){event.preventDefault();}});
ctx.clearRect(0, 0, canvas.width, canvas.height);
 
if(numberofword>=7){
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
    if(rectx=600){if(0<=rectY && rectY<=120){t3=1}else{t3=0}}else{t3=0}
    if(t3=0){if(rectX==680){if(120<=rectY && rectY<=320){t3=1}else{t3=0}}else{t3=0}}

    if(rectX==640){if(560<=rectY){t4=1}else{t4=0}}else{t4=0}
    if(t4=0){if(rectY<=320){if(rectY<=120){if(240==rectX){t4=1}else{t4=0}}else{if(320==rectX){t4=1}else{t4=0}}}}else{t4=0}

    if(360<=rectX && rectX <=640){if(rectY==360){t1=1}else{t1=0}}else{t1=0}
    if(t1==0){if(280<=rectX && rectX<=360){if(rectY==160){t1=1}}};
    
    if(640<=rectX && rectX <=920){if(rectY==240){t2=1}else{t2=0}}else{t2=0}
    if(t2==0){if(600<=rectX && rectX<=640){if(rectY==80){t2=1}}};
}
  

  


draw();

