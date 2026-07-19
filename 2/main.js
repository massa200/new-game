const words1 =document.getElementById('あ');let あ='hi!';words1.textContent=あ;
const leftarrow =document.getElementById('left');
const rightarrow =document.getElementById('right');
const uparrow =document.getElementById('up');
const downarrow =document.getElementById('down');
const canvas = document.getElementById('aaa');
const HP = document.getElementById('life');
const HP2 = document.getElementById('elife');
let elife=20;
const gridSize = 40; 
let rectX = 40;  
let rectY = 200;
let speed = 40;
let battle =0;
let numberofword=0;
let level= 1;
let life=20;
let atc=10;

    

function ability(){
     level= 1;
     life=20;
     atc=10;
    }



const batto =document.getElementById('battleA');let battleA='';batto.textContent=battleA;
const batto2 =document.getElementById('battleB');let battleB='';batto2.textContent=battleB;

const openDialog = () => {
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden'
}

function word() {
    
downarrow.onclick=function(){
    numberofword++;

    if (numberofword==11){
                        battle=0; 
                        HP.textContent='';
                        HP2.textContent='';
                        speed = 40;
                        }
                        
    if (numberofword==10){numberofword=9;}
    if (numberofword>=8 && battle<=8){numberofword=7;}
    if (numberofword==1){あ='Hi!'}
    if (numberofword==2){あ='My name is Baka.NIce to meet you.'}
    if (numberofword==3){あ='Actually,the castle which is located east of here'}
    if (numberofword==4){あ='has been occupied by an enemy.'}
    if (numberofword==5){あ='So,'}
    if (numberofword==6){あ='please take back it!'}
    if (numberofword==7){あ='Good luck!(Please move the -red- square.)'}
    words1.textContent=あ;
}
}

word();

function bt(){battleA='ATACK';batto.textContent=battleA;batto.classList.add('kaishi');speed = 0;
              battleB='DEFENCE';batto2.textContent=battleB;batto2.classList.add('kaishi');speed = 0;
}


function battl(strength){
    
    HP2.textContent=elife;
    
    batto.onclick=function(){
    elife-=atc;
    HP2.textContent=elife;
    
    if(elife<=strength-18){
                 numberofword=10;
                 あ='勝利した！';
                 HP2.textContent='';
                 HP.textContent='';
                 battleA='';batto.textContent=battleA;batto.classList.remove('kaishi');
                 battleB='';batto2.textContent=battleB;batto2.classList.remove('kaishi');
                 words1.textContent=あ;
                 word();
                }
    else{life-=strength/2; HP.textContent=life;
                if(life<=0){numberofword=7;ability();

                            battleA='';batto.textContent=battleA;batto.classList.remove('kaishi');
                            battleB='';batto2.textContent=battleB;batto2.classList.remove('kaishi');
                            battle=0; 
                            HP.textContent='';
                            HP2.textContent='';
                            speed = 40;
                            numberofword=7;
                            あ='Good luck!(Please move the -red- square.)';words1.textContent=あ;
                            rectX = 40;  
                            rectY = 200;
                }}
                }
    
            }


window.addEventListener('keyup', (event) => {
    switch(event.key) {
        case 'ArrowUp':  battle= Math.floor(Math.random() * 10);if(battle==9){bt();};rectY -= speed;if(rectY<=-40||t1==1){rectY=rectY+40};break;if(battle=9){batto.textContent='atack';}
        case 'ArrowDown': battle= Math.floor(Math.random() * 10);if(battle==9){bt();}; rectY += speed;if(rectY>=720||t2==1){rectY=rectY-40};break;if(battle=9){batto.textContent='atack';}
        case 'ArrowLeft': battle= Math.floor(Math.random() * 10);if(battle==9){bt();};rectX -= speed;if(rectX<=-40||t3==1){rectX=rectX+40};break;
        case 'ArrowRight': battle= Math.floor(Math.random() * 10);if(battle==9){bt();}; rectX += speed;if(rectX>=1480||t4==1){rectX=rectX-40}; break;if(battle=9){batto.textContent='atack';}
    if(rectX==1200 &&rectY==40){}
    }

});


const ctx = canvas.getContext('2d');

    
function draw() {

document.addEventListener('keyup',(event)=>{if (event.key === 'ArrowUp'|| event.key === 'ArrowRight'){event.preventDefault();}});

  if (battle==9 && speed==0 || batto.classList.contains('kaishi') && speed==0) {
    canvas.style.display = 'none';
    if(numberofword==11){}else{elife=18;numberofword=9;あ='敵が現れた';words1.textContent=あ;
                               speed=0;battl(elife);}
    
  }
else{canvas.style.display='block'}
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
        ctx.fillStyle = 'red';
        ctx.fillRect(rectX, rectY, gridSize, gridSize);}}

  


    requestAnimationFrame(draw);
    if(rectX==600 && 0<=rectY && rectY<=80 || rectX==680 && 120<=rectY && rectY<=320 || rectX==880 && 560<=rectY){t3=1}else{t3=0}

    if(rectX==640 && 560<=rectY || rectY<=120 && 240==rectX || 120<=rectY && rectY<=320 && 320==rectX){t4=1}else{t4=0}


    if(360<=rectX && rectX <=640){if(rectY==360){t1=1}else{t1=0}}else{t1=0}
    if(t1==0){if(280<=rectX && rectX<=360){if(rectY==160){t1=1}}};
    
    if(680<=rectX && rectX <=840 && rectY==520 || 600<=rectX && rectX<=640 && rectY==80){t2=1}else{t2=0}
    }

draw();


