const words1 =document.getElementById('あ');let あ='hi!';words1.textContent=あ;
const canvas = document.getElementById('aaa');
const HP = document.getElementById('life');
const HP2 = document.getElementById('elife');
const A = document.getElementById('tekigazou');A.src="";
let elife=18;
const gridSize = 40; 
let rectX = 40;  
let rectY = 200;
let speed = 0;
let battle =0;
let numberofword=0;
let level= 1;
let life=20;
let lifemax=20;
let atc=10;

    

function ability(){
     level= 1;
     life=20;
     atc=10;
    }



const batto =document.getElementById('battleA');let battleA='';batto.textContent=battleA;
const batto2 =document.getElementById('battleB');let battleB='';batto2.textContent=battleB;
const Lifebar =document.getElementsByClassName('lifebar');Lifebar[1];
for(let i=0;i<10;i++){Lifebar[i].textContent='';};

const openDialog = () => {
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden'
}

function word() {
    
    
    numberofword++;
    if (numberofword>17){numberofword=16;}
    if (numberofword==17){あ='start!';}
    if (numberofword==11){
                        battle=0; 
                        HP.textContent='';
                        HP2.textContent='';
                        speed = 40;
                        }
    if (numberofword==10){numberofword=9;}
    if (numberofword>=8 && battle<=8 && numberofword<=14){numberofword=7;}
    if (numberofword==1){あ='Hi!'}
    if (numberofword==2){あ='My name is Baka.NIce to meet you.'}
    if (numberofword==3){あ='Actually,the castle which is located east of here'}
    if (numberofword==4){あ='has been occupied by an enemy.'}
    if (numberofword==5){あ='So,'}
    if (numberofword==6){あ='please take back it!'}
    if (numberofword==7){あ='Good luck!(Please move the -red- square.)'}
    words1.textContent=あ;

}


function bt(){battleA='ATACK';batto.textContent=battleA;batto.classList.add('kaishi');speed = 0;
              battleB='DEFENCE';batto2.textContent=battleB;batto2.classList.add('kaishi');speed = 0;
              A.src="新しいフォルダー/ダウンロード (3).png";
              elife= Math.floor(Math.random() * (25 - 18 + 1)) + 18;
              for(let s=0;s<10;s++){Lifebar[s].textContent='■';}
}
function word2(){if(numberofword<=15){elife=200;battle=0;あ='battle!';numberofword=15;words1.textContent=あ;}}

function battl(strength){
    if(strength==20 || numberofword==16){
    HP2.textContent='HP:'+ life;
    lifemax=life;
    
    batto.onclick=function(){
    this.textContent=''
    
    setTimeout(() => {
                elife-=atc;
                this.textContent='ATACK'
   
    
    if(elife<=0){
                 HP2.textContent='';
                 HP.textContent='';
                 battleA='';batto.textContent=battleA;batto.classList.remove('kaishi');
                 battleB='';batto2.textContent=battleB;batto2.classList.remove('kaishi');
                 numberofword=10;
                 あ='勝利した！';
                 words1.textContent=あ;
                 atc++;life+=15;
                 if(strength==50){rectX = 40;  
                                  rectY = 200;}
                 for(let t=0;t<10;t++){Lifebar[t].textContent='';}
                 A.src="";

                }
    else{       A.src="新しいフォルダー/ダウンロード (5).png";
                setTimeout(() => {
                    A.src="新しいフォルダー/ダウンロード (3).png";
                    life-=strength/2; HP2.textContent='HP:'+ life;
                    for(let l=0;l<10;l++){if(life/lifemax>l/10){Lifebar[l].textContent='■';}else{Lifebar[l].textContent='';}}
                }, 100);
                
                }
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
                            for(let t=0;t<10;t++){Lifebar[t].textContent='';}
                            A.src="";
                            
                }}, 500);}
    }
    batto2.onclick=function(){A.src="新しいフォルダー/ダウンロード (5).png";
                setTimeout(() => {
                    A.src="新しいフォルダー/ダウンロード (3).png";
                    life-=5; HP2.textContent='HP:'+ life;
                    for(let m=0;m<10;m++){if(life/lifemax>m/10){Lifebar[m].textContent='■';}else{Lifebar[m].textContent='';}}
                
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
                            for(let t=0;t<10;t++){Lifebar[t].textContent='';
                            A.src="";
                            };
                            
        }
        else{elife-=atc/2;HP.textContent=elife;

            if(elife<=0){
                 HP2.textContent='';
                 HP.textContent='';
                 battleA='';batto.textContent=battleA;batto.classList.remove('kaishi');
                 battleB='';batto2.textContent=battleB;batto2.classList.remove('kaishi');
                 numberofword=10;
                 あ='勝利した！';
                 words1.textContent=あ;
                atc++;life+=15;
                if(strength==50){rectX = 40;  
                                  rectY = 200;}
                 
                for(let t=0;t<10;t++){Lifebar[t].textContent='';};
                A.src="";}

        }}, 100);


    }
}


window.addEventListener('keyup', (event) => {
    switch(event.key) {
        case 'ArrowUp': ;battle= Math.floor(Math.random() * 10);if(battle==9 && numberofword==7){bt();};rectY -= speed;if(rectY<=-40||t1==1){rectY=rectY+40};if(rectX==1200 && rectY==40){battle=9;bt();word2();word();};break;
        case 'ArrowDown': word();battle= Math.floor(Math.random() * 10);if(battle==9 && numberofword==7){bt();}rectY += speed;if(rectY>=720||t2==1){rectY=rectY-40};if(rectX==1200 && rectY==40){battle=9;bt();word2();word();};break;
        case 'ArrowLeft': ;battle= Math.floor(Math.random() * 10);if(battle==9 && numberofword==7){bt();}rectX -= speed;if(rectX<=-40||t3==1){rectX=rectX+40};if(rectX==1200 && rectY==40){battle=9;bt();word2();word();};break;
        case 'ArrowRight': ;battle= Math.floor(Math.random() * 10);if(battle==9 && numberofword==7){bt();};rectX += speed;if(rectX>=1480||t4==1){rectX=rectX-40};if(rectX==1200 && rectY==40){battle=9;bt();word2();word();}break;
    if(rectX==1200 &&rectY==40){}
    }

});


const ctx = canvas.getContext('2d');

    
function draw() {

document.addEventListener('keyup',(event)=>{if (event.key === 'ArrowUp'|| event.key === 'ArrowRight'){event.preventDefault();}});


  if(rectX==1200 && rectY==40){canvas.style.display = 'none';bt();battl(50);}
  else{if(battle==9 && speed==0 || batto.classList.contains('kaishi') && speed==0){
        canvas.style.display = 'none';
 if(numberofword==11||numberofword<=6){}else{numberofword=9;あ='敵が現れた';words1.textContent=あ;battl(20);}}
  else{canvas.style.display='block'}}

ctx.clearRect(0, 0, canvas.width, canvas.height);

if(numberofword==7){
    speed=40;A.src="";
    if(rectX==40 && rectY==200){
        ctx.fillStyle = '#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height); 
    for (let x = 0; x <= canvas.width; x += gridSize) 
        {ctx.strokeStyle = '#000000';
         ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();}
    
    for (let y = 0; y <= canvas.height; y += gridSize)
        {ctx.strokeStyle = '#000000';
        ctx.beginPath(); ctx.moveTo(0, y);ctx.lineTo(canvas.width, y);ctx.stroke();ctx.fillStyle = 'red';ctx.fillRect(40, 40 ,480, 40);ctx.fillRect(40, 640 ,480, 40);ctx.fillRect(280, 360 ,200, 40);ctx.fillRect(40, 40 ,80, 640);ctx.fillRect(440, 360 ,80, 320);
        ctx.fillRect(560, 40 ,480, 40);ctx.fillRect(560, 640 ,480, 40);ctx.fillRect(560, 40 ,80, 640);ctx.fillRect(1040, 40 ,80, 640);ctx.fillRect(1200, 40 ,80, 480);ctx.fillRect(1200, 560,80, 120);ctx.fillRect(1320, 40 ,80, 480);ctx.fillRect(1320, 560,80, 120);}
    }
    else{
        ctx.fillStyle = '#237d23';ctx.fillRect(0,0,canvas.width,canvas.height); 
    for (let x = 0; x <= canvas.width; x += gridSize) 
        {ctx.strokeStyle = '#acf7ab';
         ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();}
    
    for (let y = 0; y <= canvas.height; y += gridSize)
        {ctx.beginPath(); ctx.moveTo(0, y);
        if(y/40<=5){if(y/40>=4){ctx.strokeStyle = '#acf7ab';ctx.lineTo(canvas.width, y);ctx.fillStyle = 'blue';ctx.fillRect(40, 200 ,40, 40);ctx.fillStyle = '#700060';ctx.fillRect(1200,40 ,40, 40)}
        else{ctx.strokeStyle = '#acf7ab';ctx.lineTo(canvas.width, y);}}else{if(y/40>=18){ctx.fillStyle = '#a0a0a0';ctx.fillRect(360,120,320,240);ctx.fillRect(680,560,200,160);ctx.fillRect(280,0,320,160);}else{ctx.strokeStyle = '#ddd';ctx.lineTo(canvas.width, y);}}
        ctx.stroke();
        ctx.fillStyle = 'red';
        ctx.fillRect(rectX, rectY, gridSize, gridSize);}}}

  


    requestAnimationFrame(draw);
    if(rectX==600 && 0<=rectY && rectY<=80 || rectX==680 && 120<=rectY && rectY<=320 || rectX==880 && 560<=rectY||80==rectX && rectY==200){t3=1}else{t3=0}

    if(rectX==640 && 560<=rectY || rectY<=120 && 240==rectX || 120<=rectY && rectY<=320 && 320==rectX||0==rectX && rectY==200){t4=1}else{t4=0}


    if(360<=rectX && rectX <=640){if(rectY==360){t1=1}else{t1=0}}else{t1=0}
    if(t1==0){if(280<=rectX && rectX<=360){if(rectY==160){t1=1}}else{if(40==rectX && rectY==240){t1=1}}};
    
    if(680<=rectX && rectX <=840 && rectY==520 || 600<=rectX && rectX<=640 && rectY==80||40==rectX && rectY==160){t2=1}else{t2=0}
    }

draw();

