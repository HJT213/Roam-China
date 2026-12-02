function drawLandscape() {
  const canvas = document.getElementById('landscape');
  const ctx = canvas.getContext('2d');
  ctx.scale(1.5, 1.52);
  const fill = (color, draw) => {
    ctx.beginPath();
    draw();
    ctx.fillStyle = color;
    ctx.fill();
  };
  const stroke = (color, width, draw) => {
    ctx.beginPath();
    draw();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  };
  const circle = (x,y,r,color) => fill(color, () => ctx.arc(x,y,r,0,Math.PI*2));
  const rect = (x,y,w,h,r,color) => fill(color, () => ctx.roundRect(x,y,w,h,r));
  const shape = (color, points) => fill(color, () => {
    ctx.moveTo(...points[0]);
    for (const point of points.slice(1)) ctx.lineTo(...point);
    ctx.closePath();
  });
  const sky = ctx.createLinearGradient(0,0,380,480);
  sky.addColorStop(0,'#e4efd9');
  sky.addColorStop(1,'#c3e5cc');
  rect(0,0,1000,500,0,sky);
  circle(768,111,67,'#efc878');
  circle(768,111,54,'#f3d58d');
  function cloud(x,y,s) {
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(s,s);
    fill('#f5f1d9', () => {
      ctx.moveTo(-60,10); ctx.bezierCurveTo(-52,-1,-41,1,-32,2);
      ctx.bezierCurveTo(-22,-24,1,-24,13,-7);
      ctx.bezierCurveTo(28,-15,46,-10,49,3);
      ctx.bezierCurveTo(67,1,71,6,77,12);
      ctx.quadraticCurveTo(6,20,-60,10);
    });
    ctx.restore();
  }
  cloud(553,100,1.04);
  cloud(920,157,.91);
  cloud(663,191,.61);
  stroke('#6d9d7d',2.5,() => {
    ctx.moveTo(846,79); ctx.quadraticCurveTo(852,74,857,82); ctx.quadraticCurveTo(861,74,868,78);
    ctx.moveTo(873,91); ctx.quadraticCurveTo(878,85,885,92); ctx.quadraticCurveTo(890,85,896,90);
  });
  fill('#a9c8a7', () => {
    ctx.moveTo(165,346); ctx.quadraticCurveTo(310,226,340,203);
    ctx.bezierCurveTo(388,161,427,213,487,263);
    ctx.lineTo(557,195); ctx.bezierCurveTo(577,172,591,151,623,184);
    ctx.lineTo(751,309); ctx.lineTo(843,259); ctx.lineTo(1000,315);
    ctx.lineTo(1000,500); ctx.lineTo(165,500);
  });
  fill('#80ac91', () => {
    ctx.moveTo(342,348); ctx.bezierCurveTo(432,311,473,278,534,253);
    ctx.bezierCurveTo(572,241,597,282,643,299);
    ctx.lineTo(770,202); ctx.bezierCurveTo(806,173,820,162,852,196);
    ctx.bezierCurveTo(912,264,935,252,1000,224); ctx.lineTo(1000,500); ctx.lineTo(342,500);
  });
  fill('#bad6b2', () => {
    ctx.moveTo(683,274); ctx.lineTo(769,202); ctx.bezierCurveTo(808,171,822,161,853,197);
    ctx.lineTo(901,242); ctx.lineTo(857,224); ctx.lineTo(830,215); ctx.lineTo(802,225);
    ctx.lineTo(781,215); ctx.lineTo(759,236); ctx.lineTo(730,238);
  });
  fill('#669881', () => {
    ctx.moveTo(225,410); ctx.bezierCurveTo(339,378,369,286,437,299);
    ctx.bezierCurveTo(503,313,509,358,578,351);
    ctx.bezierCurveTo(689,330,786,248,854,276);
    ctx.bezierCurveTo(912,304,947,316,1000,310); ctx.lineTo(1000,500); ctx.lineTo(225,500);
  });
  fill('#80ad81', () => {
    ctx.moveTo(0,445); ctx.bezierCurveTo(187,429,223,403,347,403);
    ctx.bezierCurveTo(462,405,561,420,693,368); ctx.bezierCurveTo(805,326,899,352,1000,360);
    ctx.lineTo(1000,500); ctx.lineTo(0,500);
  });
  fill('#9fc5a3', () => {
    ctx.moveTo(344,500); ctx.bezierCurveTo(533,475,593,411,733,392);
    ctx.bezierCurveTo(861,375,943,393,1000,429); ctx.lineTo(1000,500);
  });
  fill('#d4e3ae', () => {
    ctx.moveTo(0,500); ctx.lineTo(0,445); ctx.bezierCurveTo(175,438,311,447,452,469);
    ctx.bezierCurveTo(538,483,600,484,663,500);
  });
  const lines = [[342,366,457,340,510,362],[551,328,599,306,634,317],[733,323,802,289,863,311],[906,336,936,337,969,343],[766,429,835,414,891,427],[733,457,823,432,893,451],[162,470,274,454,347,469]];
  lines.forEach(([x,y,cx,cy,ex,ey]) => stroke('#eff5d459',2,()=>{ctx.moveTo(x,y);ctx.quadraticCurveTo(cx,cy,ex,ey)}));
  function pine(x,y,s,shade) {
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(s,s);
    stroke('#3e6b57',2,()=>{ctx.moveTo(0,-4);ctx.lineTo(0,13)});
    shape(shade,[[0,-49],[13,-28],[9,-27],[20,-11],[14,-11],[23,1],[-21,1],[-14,-11],[-19,-11],[-9,-28],[-13,-28]]);
    ctx.restore();
  }
  [[491,391,.44],[512,391,.33],[940,377,.67],[968,391,.53],[989,405,.53],[923,483,.88],[955,494,1.1],[983,477,.81],[442,491,.59],[404,487,.46],[383,493,.36],[603,380,.41],[619,381,.27]].forEach(([x,y,s])=>pine(x,y,s,s>.5?'#3d775f':'#508773'));
  stroke('#2d5a4d',13,()=>{ctx.moveTo(437,461);ctx.quadraticCurveTo(623,414,902,362)});
  stroke('#f1dcad',7,()=>{ctx.moveTo(437,461);ctx.quadraticCurveTo(623,414,902,362)});
  stroke('#2d5a4d',2,()=>{ctx.moveTo(437,459);ctx.quadraticCurveTo(623,412,902,360)});
  ctx.setLineDash([2,9]);
  stroke('#af8965',3,()=>{ctx.moveTo(440,464);ctx.quadraticCurveTo(623,417,902,365)});
  ctx.setLineDash([]);
  ctx.save();
  ctx.translate(540,404);
  ctx.rotate(-.2);
  const carriage = (x,len,main) => {
    rect(x-2,0,len+4,43,12,'#315c50');
    rect(x,2,len,34,9,main?'#dd744b':'#e2a357');
    rect(x,29,len,7,3,'#b76743');
    [x+13,x+len-15].forEach(wheel => circle(wheel,39,5.5,'#2b5147'));
    for (let n=0;n<(main?3:4);n++) {
      rect(x+7+n*18,9,14,12,3,'#f9ecd0');
      rect(x+8+n*18,10,12,8,2,'#a9c7b9');
    }
  };
  carriage(0,81,false);
  carriage(87,81,false);
  carriage(174,75,true);
  fill('#e5784b',()=>{ctx.moveTo(228,2);ctx.bezierCurveTo(246,2,255,13,263,30);ctx.quadraticCurveTo(263,35,255,35);ctx.lineTo(228,35)});
  shape('#355d54',[[233,7],[246,12],[255,22],[234,20]]);
  rect(252,28,9,4,2,'#f8e3a0');
  stroke('#f6d196',1.8,()=>{ctx.moveTo(3,26);ctx.lineTo(260,26)});
  ctx.restore();
  const dots = [[529,178],[712,82],[894,195],[464,133],[975,92],[618,116]];
  dots.forEach(([x,y]) => {
    stroke('#fff0be',2,()=>{ctx.moveTo(x-5,y);ctx.lineTo(x+5,y);ctx.moveTo(x,y-5);ctx.lineTo(x,y+5)});
  });
  let seed = 15973;
  const random = () => {
    seed = (Math.imul(1664525,seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for(let dot=0;dot<21000;dot++) {
    ctx.fillStyle = random() > .5 ? '#fcf0c618' : '#2251440f';
    ctx.fillRect(random()*1000, random()*500, .5+random()*2, .5+random()*1.5);
  }
}
drawLandscape();
