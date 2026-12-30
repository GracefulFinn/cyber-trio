// Logical pixels keep the sprites crisp at any device scale.
const Art = (() => {
  let c;
  const {sin,cos,PI,round,floor,abs,sqrt,pow,max,min} = Math;
  const accents=['#bd9bff','#ffc356','#6ce9ac'];
  const ink='#120f20';
  const hash=(x,y)=>{const z=sin(x*33.87+y*117.45)*43583.87;return z-floor(z)};
  function rect(x,y,w,h,color){
    c.fillStyle=color;c.fillRect(round(x),round(y),round(w),round(h));
  }
  function dot(x,y,color,size=1){rect(x,y,size,size,color)}
  function oval(x,y,w,h,col){
    for(let j=-h;j<=h;j++){
      const l=round(w*sqrt(1-j*j/(h*h)));
      rect(x-l,y+j,2*l+1,1,col);
    }
  }
  function line(x,y,u,v,col,n=1){
    const steps=max(abs(u-x),abs(v-y),1);
    for(let i=0;i<=steps;i++)dot(x+(u-x)*i/steps,y+(v-y)*i/steps,col,n);
  }
  function spark(x,y,col,r=2){
    rect(x-r,y,2*r+1,1,col);rect(x,y-r,1,2*r+1,col);
    if(r>2)dot(x-1,y-1,col,3);
    dot(x,y,'#fffcee');
  }
  function ground(id,t,color=accents[id]){
    const stars=[[22,52,2],[116,39,1],[36,95,1],[106,96,2],[43,28,1],[123,76,1],[28,77,0],[94,22,0],[54,16,0],[16,90,0],[107,57,0],[50,106,0],[112,84,0],[32,40,0]];
    stars.forEach(([x,y,r],k)=>{
      c.globalAlpha=.65+.28*sin(t*2.3+k*19+id);
      if(r)spark(x,y,color,r);else dot(x,y,color);
    });
    c.globalAlpha=1;
    oval(72,124,37,5,color+'10');
    oval(72,124,28,3,color+'20');
    oval(72,124,21,2,'#090715aa');
    for(let i=0;i<210;i++){
      const a=i/210*PI*2;
      if((i>30&&i<62)||(i>112&&i<151)||i%61<3)continue;
      dot(72+40*cos(a),124+6*sin(a),color+(i>100?'45':'83'));
    }
    rect(49,129,8,1,color+'aa');rect(90,129,4,1,color+'cc');
  }
  // Every package has a dark edge, printed face, highlight, foil and short name.
  // Keep saved IDs stable. 2 and 3 are retired, 5–9 are cocktails.
  const lager=['#aa400c','#da6109','#f78b06','#ffb110','#ffd52d','#fff28f'];
  const pale=['#bc6211','#df8514','#ffa51b','#ffc436','#ffe161','#fff6a5'];
  const amber=['#92320a','#b44b0b','#dc6a08','#f58f11','#ffbd3a','#ffe082'];
  const drinks={
    1:{name:'酱香白酒',cap:100,note:'小酒盅',hues:['#6579b3','#95abdc','#a8ccf7','#cde7fc','#dff5ff','#ffffff'],bottle:['#737791','#e5d9bc','#ffffed','#a62323','小酱']},
    10:{name:'青岛经典',cap:500,hues:lager,bottle:['#063522','#137340','#65ca66','#fff2cb','青岛','#b6231e']},
    11:{name:'雪花勇闯天涯',cap:500,hues:pale,bottle:['#104437','#278a55','#75df95','#2077c6','雪花','#ffffff']},
    12:{name:'哈尔滨冰纯',cap:500,hues:pale,bottle:['#246578','#94d5e5','#ebffff','#f0faff','哈啤','#155399']},
    13:{name:'燕京 U8',cap:500,hues:lager,bottle:['#53271b','#8c4716','#d58332','#fff2c6','U8','#b21821']},
    14:{name:'红乌苏',cap:500,hues:amber,bottle:['#412510','#713916','#b8732c','#b72025','乌苏','#ffedaa']},
    15:{name:'百威',cap:330,hues:lager,bottle:['#492011','#733413','#be6822','#fdf7ed','百威','#c31c34']},
    17:{name:'1664 白啤',cap:330,hues:['#b07121','#d69529','#eaae40','#f9cc61','#ffe398','#fff9ce'],bottle:['#0c265c','#1449ac','#4ca3ed','#ffffff','1664','#0c397d']}
  };
  const nutWrappers=[
      ['#084533','#0e8152','#75d55e','#ffe386','老青果'],
      ['#064768','#089eb7','#78f4ee','#efffff','冰薄荷'],
      ['#261922','#593039','#bb6041','#ffbf64','老烟果'],
      ['#731c27','#c73533','#ff9261','#ffeaac','杞香果'],
      ['#27551b','#69a825','#caf667','#fcffcb','海南鲜']
  ];
  function print(text,x,y,size,color){
    c.font='900 '+size+'px "PingFang SC","Microsoft YaHei",sans-serif';
    c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.fillText(text,x,y);
  }
  // Persisted flavor numbers follow this list. Display order is independent.
  const cigarettes={
    0:{title:'黑贵',brand:'贵烟',width:4,filter:['#8a3c1a','#be6b27','#ed993a','#ffcf82','#ffb958'],pack:['#16141d','#262634','#636275','#f4d392']},
    1:{title:'黑中支',brand:'兰州',width:5,filter:['#181923','#343744','#5e616d','#a9adbc','#757986'],pack:['#161821','#28303b','#9298a5','#f8f9ff']},
    2:{title:'贵中支',note:'贵烟（贵中支）',brand:'贵烟',width:5,filter:['#645644','#bd9d75','#e5cda7','#fff3d4','#f9e7c2'],pack:['#0c1324','#15243e','#455b7c','#ffe29c'],quip:'“贵”在坚持，我坚持到周五。'},
    4:{title:'硬中华',brand:'中华',width:6,filter:['#8e3616','#d9661c','#f88e2a','#fed785','#ffb33c'],pack:['#8d1528','#d5252f','#ff6657','#ffe291']},
    5:{title:'炫赫门',brand:'南京',width:4,filter:['#999382','#d1c4a6','#ede4c7','#fffdf2','#fff5dc'],pack:['#164d60','#30aaaf','#96e8e4','#ffe79a']},
    6:{title:'软中华',brand:'中华',width:6,soft:true,filter:['#82361b','#c25b20','#eb8532','#ffd486','#ffac4f'],pack:['#a01f20','#ed3b32','#ff8260','#ffe6a2']},
    7:{title:'金中支',brand:'中华',width:5,filter:['#804715','#cd8c37','#e7b854','#fff4ac','#ffd779'],pack:['#a8221e','#d82c20','#fda357','#ffe48a']},
    8:{title:'利群',brand:'利群',width:6,filter:['#79401d','#b66d31','#e79040','#ffda92','#f8b060'],pack:['#b0262a','#fff2d7','#fffdf5','#b81e26']},
    10:{title:'芙蓉王',brand:'芙蓉王',width:6,filter:['#985320','#c47d2c','#e79c43','#ffdda2','#f5b963'],pack:['#7a4423','#e9b95b','#fff1a2','#713419']},
    11:{title:'黄鹤楼',brand:'黄鹤楼',width:6,soft:true,filter:['#877755','#c9ae7d','#e7ce9a','#fff2c9','#fee4ae'],pack:['#1e3b70','#275a98','#719bd2','#ffe6a4']},
  };
  function box(f,lift){
    const {brand,filter,width,soft,pack:[edge,base,hi,gold]}=cigarettes[f];
    c.save();
    if(width===4){c.translate(13,-6);c.scale(.82,1.05)}
    else if(width===5){c.translate(6,-3);c.scale(.92,1.025)}
    // Foil and visible tips beneath the rising lid.
    if(lift){
      rect(44,45,56,18,ink);rect(46,46,52,15,'#dbd6cb');
      for(let k=0;k<6;k++){
        const x=48+k*8,y=49-(k===3?round(lift*30):0);
        rect(x,y,7,47,filter[0]);rect(x+1,y,5,44,'#fffbe1');
        rect(x+1,y,5,12,filter[2]);rect(x+2,y,2,11,filter[3]);
      }
    }
    function section(y,h){
      rect(40,y-2,64,h+4,ink);rect(42,y,60,h,edge);
      rect(42,y,52,h-1,base);rect(43,y+1,2,h-3,hi);
      rect(95,y,2,h-1,hi);rect(97,y,4,h-1,edge);
      rect(42,y,52,1,hi);
      if(f===1){
        for(let j=0;j<h-2;j+=3)for(let x=46;x<93;x+=3){
          rect(x,y+j,3,min(3,h-1-j),((x-46+j)/3)%2?'#595e65':'#262831');
        }
      }
    }
    section(57,57);
    if(f===0||f===2){
      for(let j=0;j<44;j++)dot(46+hash(2,j)*46,58+hash(0,j)*30,j%2?hi:'#b3c6e2');
      for(let x=46;x<=92;x++){
        const y=round(80-(x-46)*.35+sin((x-46)*.079)*4);
        rect(x,y,1,4,f===0?'#433e38':'#11447b');
        dot(x,y,f===0?'#e3d0a1':'#89c8ff');
        dot(x,y+1,f===0?'#af8852':'#4187d4');
      }
      oval(76,71,6,6,edge);oval(76,71,5,5,f===0?'#d7801c':'#da3436');
      oval(75,70,3,3,f===0?'#ffb839':'#ff6951');dot(74,68,'#fff7ca',2);
      spark(55,64,gold,2);spark(87,61,'#e6eaff',1);
    }else if(f===1){
      // Flowing silver ribbons across the checked front.
      for(let x=0;x<44;x++){
        const y=70+sin(x*.15)*4;
        dot(46+x,y,gold,2);dot(46+x,y+5,hi);
      }
      oval(71,65,3,3,ink);oval(70,64,2,2,gold);
      line(69,67,61,74,gold,3);line(62,75,54,72,gold,2);
      line(65,69,79,62,gold,1);
    }else if(brand==='中华'){
      if(f===7){rect(42,57,52,30,'#ffcd71');rect(45,59,46,26,edge)}
      for(let k=0;k<2;k++){
        const y=63+k*6;
        rect(54-k*4,y,29+8*k,3,gold);
        rect(57-k*4,y+3,23+8*k,3,edge);
        for(let x=59-k*4;x<81+k*4;x+=4)rect(x,y+3,1,3,gold);
        for(const x of [53-k*4,82+k*4])rect(x,y-1,3,2,gold);
      }
      rect(47,75,44,6,gold);
      for(let k=0;k<5;k++)rect(51+k*8,77,3,4,edge);
    }else if(f===8){
      rect(42,64,52,21,edge);
      for(const y of [62,84])rect(42,y,52,2,'#f9bf5c');
      print('利群',68,75,14,'#ffe08a');
    }else if(f===11){
      rect(42,57,52,30,'#ffc667');
      const tower=edge;
      rect(68,59,1,24,tower);
      for(let k=0;k<4;k++){
        const w=5+k*2,y=61+5*k;
        rect(68-w,y,w*2+1,2,tower);rect(71-w,y+2,w*2-5,3,tower);
        dot(68-w,y-1,tower);dot(68+w,y-1,tower);
        rect(68,y+2,1,3,hi);
      }
      rect(53,81,31,2,tower);
    }else if(f===10){
      for(let k=-2;k<=2;k++){
        const color=k%2?'#de4d24':'#a72827';
        for(let j=0;j<16;j++){
          const w=round(4*sin(PI*j/16));
          const x=68+k*(7-j*.34),y=60+j+abs(k)*3;
          rect(x-w,y,2*w+1,1,color);dot(x-w,y,'#fff5b1');
        }
      }
      oval(68,77,7,2,'#ffd264');
    }else{
      for(let j=0;j<4;j++)for(let x=46;x<=92;x++)dot(x,78+j*2+sin(x*.25)*1.7,hi);
      for(let y=0;y<16;y++)rect(68-y,61+y,2*y+1,1,y%4?edge:gold);
      rect(51,77,35,3,gold);
    }
    rect(42,88,52,1,gold);rect(45,90,48,21,edge);
    print('吸烟有害',69,96,9,'#ffffff');print('健康',69,106,9,'#ffffff');
    c.translate(0,-round(lift*18));
    section(30,25);
    rect(42,53,52,1,gold);
    if(f===1)rect(49,32,39,20,'#242631');
    if(soft){
      rect(42,28,60,5,'#c6ada2');rect(43,29,50,2,'#fff2c0');rect(64,28,10,6,'#c23622');
    }
    if(f===7){rect(42,30,52,3,gold);rect(88,30,6,24,gold)}
    print(brand,68,43,brand.length>2?14:17,gold);
    c.restore();
  }
  function bottle(f,pop){
    const [edge,base,hi,foil,name,accent=edge]=drinks[f].bottle;
    const white=f===1;
    const top=white?32:19,neck=white?10:7,w=white?27:20;
    for(let y=top;y<=116;y++){
      const r=round(neck+(w-neck)*max(0,min(1,(y-(white?48:44))/14)))-max(0,y-111);
      rect(70-r,y,r*2+5,1,ink);
      if(y>=114)continue;
      rect(72-r,y,r*2+1,1,edge);
      rect(74-r,y,r*2-5,1,base);
      rect(75-r,y,3,1,hi);rect(70+r,y,1,1,hi);
      if(y<92&&y%22>4)rect(76-r,y,1,1,'#fffce0');
    }
    rect(71-neck,top+2,neck*2+3,4,edge);
    rect(71-neck,top+2,neck*2+3,1,hi);
    rect(71-neck,top+10,neck*2+3,9,foil);
    rect(71-neck,top+12,neck*2+3,4,white?'#e24526':accent);
    if(pop<1){
      c.save();c.translate(round(72+pop*28),round(top-3-pop*21));c.rotate(pop*2);
      rect(-neck-4,-4,neck*2+9,9,ink);rect(-neck-2,-3,neck*2+5,6,'#f59c2d');
      rect(-neck-2,-3,neck*2+5,2,'#fff7b2');
      for(let j=-neck;j<=neck;j+=3)rect(j,0,1,3,'#aa5226');
      c.restore();
    }
    const label=white?'#b62e22':foil,letter=white?'#fff2b3':accent;
    rect(72-w,67,w*2+1,33,edge);rect(73-w,68,w*2-1,31,label);
    for(const y of [70,95])rect(74-w,y,w*2-3,2,white?'#ffc64d':'#d89b35');
    oval(72,70,10,10,letter);oval(72,70,8,8,label);
    if(f===16){
      for(let k=0;k<5;k++){
        const a=2*PI*k/5-PI/2;
        line(72,70,72+6*cos(a),70+6*sin(a),'#ef2429',2);
      }
      oval(72,70,3,3,'#ef2429');
    }else if(f===11||f===12){
      for(let k=0;k<3;k++)line(72-6*cos(k*PI/3),70-6*sin(k*PI/3),72+6*cos(k*PI/3),70+6*sin(k*PI/3),letter,2);
    }else if(f===10){
      rect(66,73,13,2,letter);rect(69,68,7,5,letter);
      for(let k=0;k<4;k++)rect(71-k,64+k,k*2+3,1,letter);
    }else if(f===0||f===4||f===14){
      rect(72,64,1,12,letter);
      for(let y=65;y<=72;y+=3){line(68,y,71,y+3,letter,2);line(75,y,72,y+3,letter,2)}
    }else spark(72,70,letter,4);
    print(name,72,87,name.length>2?12:13,letter);
    rect(75-w,109,w*2-5,2,hi);
  }
  function bag(f,tear){
    if(f===gumFlavor)return gumPack(tear);
    const [edge,base,hi,gold,name]=nutWrappers[f];
    for(let y=37;y<114;y++){
      const r=34-round(3*cos((y-37)*.081));
      rect(70-r,y,5+2*r,1,ink);rect(72-r,y,1+2*r,1,edge);
      rect(74-r,y,2*r-6,1,base);rect(76-r,y,2,1,hi);
      if(y%23<14)rect(67+r,y,1,1,hi);
      if(y>83)rect(75-r,y,2*r-7,1,edge);
    }
    for(const y of [38,106]){
      rect(39,y,67,7,edge);rect(40,y,65,1,hi);
      for(let j=42;j<105;j+=3)rect(j,y+2,1,4,base);
    }
    c.save();c.translate(round(tear*55),-round(tear*16));c.translate(40,35);c.rotate(-tear*.55);
    rect(-2,-9,69,12,ink);rect(0,-7,65,8,base);
    for(let j=2;j<65;j+=3)rect(j,-7,1,5,hi);
    rect(1,-1,63,1,gold);c.restore();
    rect(44,47,57,20,edge);rect(45,47,55,1,gold);rect(45,66,55,1,gold);
    print(name,72,57,15,gold);
    for(let k=0;k<3;k++){
      const x=58+k*14;
      for(let j=-10;j<=10;j++){
        const r=round(6*(1-(j/11)**2)),a=x-round(j*.6);
        rect(a-r-1,85+j,2*r+3,1,ink);rect(a-r,85+j,2*r+1,1,f===4?'#92d449':f===2?'#69352d':'#bc5922');
        rect(a-r,85+j,2,1,'#ffc253');rect(a-floor(r/2),85+j,r,1,f===4?'#fffdd1':f===3?'#ff442a':'#4f241d');
      }
    }
    for(let i=0;i<3;i++)rect(48+i*17,100,14,1,gold);
    line(42,101,50,93,hi);line(93,74,104,69,hi);
    line(42,74,49,77,gold);line(93,96,101,101,gold);
  }
  const cocktails=[
    {name:'威士忌酸',cap:120,note:'柠檬 · 绵密泡沫',rim:54,bottom:112,width:34,colors:['#cc6516','#f39821','#ffbc37','#ffd868','#ffeb97']},
    {name:'莫吉托',cap:250,note:'薄荷 · 青柠',rim:34,bottom:112,width:23,colors:['#399a45','#83c84d','#b7e273','#d4ee99','#e9ffbf']},
    {name:'玛格丽特',cap:100,note:'盐边 · 青柠',rim:40,bottom:77,width:39,colors:['#afb741','#cad750','#e6e875','#ffeeb2','#fff7cf']},
    {name:'龙舌兰日出',cap:240,note:'石榴红 · 橙黄',rim:35,bottom:112,width:25,colors:['#c51542','#ed2c3b','#ff6731','#ffa525','#ffd355']},
    {name:'蓝色夏威夷',cap:220,note:'菠萝 · 椰香',rim:30,bottom:96,width:29,colors:['#0559b6','#0483ed','#18b3fb','#4fdefa','#9ffdf8']}
  ];
  cocktails.forEach((d,i)=>{drinks[5+i]={...d,cocktail:true}});
  function citrus(x,y,r,lime){
    oval(x,y,r+2,r+2,ink);oval(x,y,r+1,r+1,lime?'#619e19':'#ff8a0c');
    oval(x,y,r-1,r-1,'#fffedb');oval(x,y,r-3,r-3,lime?'#bdea48':'#ffc234');
    for(let k=0;k<8;k++)line(x,y,x+(r-2)*cos(k*PI/4),y+(r-2)*sin(k*PI/4),'#fffedb');
    oval(x,y,2,2,'#fffbe2');
  }
  function cherry(x,y){
    line(x,y,x+4,y-12,'#7cb842',2);line(x+4,y-12,x+11,y-16,'#a6e74d',2);
    oval(x,y,7,7,'#670d32');oval(x,y-1,6,5,'#ed1d49');dot(x-3,y-4,'#ffe0b7',3);
  }
  // In the glass's own coordinates the surface slopes against the tilt.
  // At low levels the remaining liquid pools on one side of the base.
  function liquidSurface(level,center,radius,fill,slope){
    const rise=radius*slope;
    const offset=fill<rise?(sqrt(rise)-sqrt(fill))**2:0;
    return x=>round(level+offset+(x-center)*slope);
  }
  function cocktail(s,t,slope){
    const f=s.flavor-5,{rim,bottom,width,colors}=cocktails[f];
    const qty=s.left/s.cap,fill=round((bottom-rim-13)*qty),level=bottom-6-fill;
    const radius=width-4-(f===2?34*(level-rim)/(bottom-rim):0);
    const surface=liquidSurface(level,72,radius,fill,slope);
    const stem=f===2||f===4;
    if(stem){
      rect(67,bottom-4,11,116-bottom,ink);rect(69,bottom,7,112-bottom,'#7b90bb');rect(70,bottom,3,110-bottom,'#e2faff');
      oval(72,112,24,5,ink);oval(72,111,22,3,'#9bb3d8');oval(72,110,17,1,'#edffff');
    }
    if(f===1||f===4){
      line(71,rim+15,89,rim-15,ink,5);line(72,rim+16,90,rim-14,'#ff7799',3);
      line(90,rim-14,102,rim-16,'#ff7799',3);
    }
    if(f===1){
      const mint=['#0e632c','#178d44','#31ab38','#60c943','#a6f36e','#e6ffc5'];
      leaf(71,42,44,22,7,mint);leaf(69,36,64,12,6,mint);leaf(65,43,81,20,6,mint);
    }
    for(let y=rim-2;y<=bottom+2;y++){
      const v=max(0,min(1,(y-rim)/(bottom-rim)));
      let r=width-2*v;
      if(f===2)r=width-34*v;
      if(f===4)r=width-12*sin(v*PI*1.6)-25*v**6;
      r=round(r)-max(0,y-bottom+1);
      rect(70-r,y,2*r+5,1,ink);
      if(y<rim||y>bottom)continue;
      rect(72-r,y,2*r+1,1,'#9fb1d3');rect(73-r,y,2*r-1,1,'#edfbff');
      rect(75-r,y,2*r-5,1,y>bottom-6?'#a7bfdc':'#384052');
      if(y===rim||y===bottom-3)rect(72-r,y,r*2+1,1,'#ffffff');
      if(y>=rim+2&&y<bottom-5){
        if(fill&&y>=surface(76-r)){
          for(let x=76-r;x<=68+r;x++){
            const depth=y-surface(x);
            if(depth<0)break;
            const k=min(4,max(0,floor(5*(fill-depth)/fill)));
            const shade=x<78-r||x>=66+r?max(0,k-1):k;
            dot(x,y,depth<2?'#ffffcd':colors[shade]);
          }
        }
        if(r>15&&v<.68)rect(79-r,y,3,1,'#ffffff9c');
        if(v<.4)rect(70+r,y,1,1,'white');
      }
    }
    if(s.left){
      if(f===0){
        for(let x=43;x<102;x++){
          const h=4+round(hash(x,5)*2),y=surface(x);
          if(y>bottom-6)continue;
          rect(x,y-h,1,h+1,'#fff8cf');dot(x,y-h,'white',1);
          if(x%7===0)dot(x,y-2,'#ebd7a1');
        }
      }
      if(f===1){
        for(let j=0;j<22;j++){
          const x=59+hash(j,5)*25;
          if(surface(x)>104)continue;
          const y=104-((hash(j,9)+t*.22)%1)*(104-surface(x));
          dot(x,y,j%3?'#ffffff':'#549437',j%3?1:3);
        }
        if(fill>20)citrus(77,min(surface(77)+14,94),9,true);
      }
      if(s.ice){
        for(let k=0;k<2;k++){
          const x=59+k*13,y=min(bottom-17,surface(x+5)+sin(t+k)*2+(f===0?4:-3));
          c.globalAlpha=.84;rect(x,y,11,10,'#eaffff');rect(x+2,y+2,8,7,'#97cff7');
          rect(x+2,y+2,2,4,'#fff');c.globalAlpha=1;
        }
      }
      if(s.berry)for(let k=0;k<4;k++){
        const x=62+k*6,y=min(bottom-10,surface(x)+sin(t+k)*2);
        oval(x,y,3,2,'#be2035');oval(x,y-1,2,1,'#ff6945');
      }
    }
    if(f===2)for(let x=34;x<110;x+=2)dot(x,rim-hash(x,4)*3,'#ffffff',2);
    if(f===0||f===3){
      citrus(72+width-4,rim-5,14,false);cherry(72-width+12,rim-3);
    }else if(f===1||f===2)citrus(73-width,rim-2,13,true);
    else{
      for(let j=0;j<22;j++){
        rect(32+j,13+j,24-j,1,'#ffde49');rect(32+j,13+j,3,1,'#d0831b');
      }
      cherry(55,26);
    }
  }
  function mixDrink(s,t,u){
    const drink=cocktails[s.flavor-5];
    const tilt=phase(u,.32,.53),pour=phase(u,.52,.9),away=phase(u,.9,1);
    const shake=sin(10*PI*min(1,u/.32))*(1-tilt);
    c.save();
    c.translate(72+shake*13,30+shake*6-away*60);
    c.rotate(-tilt*2.07+shake*.34);c.scale(1-tilt*.43,1-tilt*.43);
    for(let j=0;j<76;j++){
      const w=j<10?10:j<23?10+round((j-10)*1.12):25-round((j-23)*.15);
      rect(-w-2,j,2*w+5,2,ink);rect(-w,j,2*w+1,2,'#8191bc');
      rect(-w+2,j,w-5,2,'#c7d5eb');rect(-w+5,j,4,2,'#fff');rect(w-6,j,4,2,'#505b80');
      if(j===9||j===26||j===73)rect(-w,j,2*w+1,1,ink);
      if(j>=34&&j<=41)rect(-w,j,2*w+1,2,drink.colors[2]);
    }
    c.restore();
    if(tilt>0){
      const scale=tilt*(.68+.32*away);
      c.save();c.translate(72,112);c.scale(scale,scale);c.translate(-72,-112);
      cocktail({...s,left:pour*s.cap},t,0);c.restore();
      if(pour>0&&pour<1){
        const target=112+scale*(drink.bottom-118-(drink.bottom-drink.rim-13)*pour);
        for(let j=29;j<=target;j++)rect(70+sin(t*20+j*.08),j,4,1,drink.colors[3]);
      }
    }
  }

  const gumFlavor=5;
  const gumGold='#f7bc79';
  function gumPack(tear){
    // Stand-up pouch with a tear strip, foil seams and a gusseted base.
    const edge='#2b1514',foil='#d39d5c',cream='#ffdc9a';
    for(let y=35;y<=115;y++){
      const w=round(36-2*sin((y-35)*PI/72)-max(0,y-111)**2*.4);
      rect(70-w,y,2*w+5,1,ink);
      rect(72-w,y,2*w+1,1,edge);
      rect(73-w,y,2*w-3,1,'#583022');
      rect(76-w,y,2*w-10,1,'#70412e');
      rect(81-w,y,2*w-17,1,'#51291e');
      rect(85-w,y,2*w-26,1,y<40?'#75402a':'#613120');
      if(y<100)rect(75-w,y,2,1,'#ae7045');
      if(y>103)rect(74-w,y,2*w-3,1,y<110?'#341b17':'#4c281f');
    }
    rect(36,35,73,3,'#271316');rect(40,38,65,1,foil);
    rect(41,40,63,1,'#aa7549');
    for(let k=0;k<4;k++){
      line(39,46+k*16,47-k,53+k*16,'#875237');
      line(104,41+k*19,101-k,49+k*19,'#8a5330');
    }
    // Lettering is painted at the same resolution as the pixel art.
    c.save();
    c.font='900 29px "STKaiti","Kaiti SC","Songti SC","PingFang SC",serif';
    c.textAlign='center';c.textBaseline='middle';
    for(const [letter,y] of [['槟',57],['氣',86]]){
      c.fillStyle=edge;c.fillText(letter,72,y+1);
      c.fillStyle=cream;c.fillText(letter,71,y);
      c.fillStyle=foil;c.fillText(letter,70,y);
    }
    c.restore();
    line(48,49,54,46,'#e64530',2);line(54,46,57,42,'#e64530',2);
    rect(90,70,9,12,foil);rect(91,71,7,10,edge);
    for(let k=0;k<3;k++)rect(92,73+k*2,4,1,foil);
    print('BING QI',72,106,7,cream);
    rect(40,111,64,1,'#a26b39');
    c.save();c.translate(36+round(tear*44),35-round(tear*17));c.rotate(-tear*.46);
    rect(-2,-18,77,18,ink);rect(0,-16,73,15,'#613325');
    rect(1,-15,71,1,'#ab7048');rect(1,-3,71,1,foil);
    rect(30,-12,13,3,'#241b22');rect(35,-13,3,4,'#241b22');
    rect(4,-9,17,2,'#d3a160');rect(4,-6,11,1,'#b88050');
    print('50',64,-9,8,cream);c.restore();
  }
  // One sprite per chew level. Keep the shading as the shell fades.
  const gumTiles=new Map();
  function gumTile(left){
    if(gumTiles.has(left))return gumTiles.get(left);
    const tile=document.createElement('canvas'),target=c;
    tile.width=96;tile.height=70;c=tile.getContext('2d');
    const wear=1-left/100;
    const dark=[0x241011,0x351812,0x482116,0x59291a,0x6e351f,0x87482b,0xa46439,0xb57548];
    const pale=[0x94694a,0xb28259,0xc69468,0xd4a677,0xe0b589,0xedc59a,0xf2d2ac,0xfbe2c0];
    function blend(a,b){
      const channel=shift=>round(((a>>shift)&255)*(1-wear)+((b>>shift)&255)*wear);
      return 'rgb('+channel(16)+','+channel(8)+','+channel(0)+')';
    }
    const tones=dark.map((color,i)=>blend(color,pale[i]));
    const rim=blend(0xac6840,0xffe7c0),shine=blend(0xda975c,0xffe9ce);
    for(let y=-31;y<=31;y++)for(let x=-44;x<=44;x++){
      const u=x/41,v=y/28+wear*.07*sin(x*.16);
      const r=u*u+v*v*(1+wear*.13*cos(x*.25));
      if(r>1.13)continue;
      let color='#170c0d';
      if(r<1){
        const z=sqrt(1-r),light=.6*z-.51*v-.32*u;
        color=tones[min(7,max(0,floor(1.4+5.8*light+hash(x,y)*.5)))];
        if(r>.89&&u>.2&&v<.22)color=rim;
        if(r>.94&&v<-.15)color=shine;
        const gloss=((u+.3)/.44)**2+((v+.6)/.16)**2;
        if(gloss<1-wear*.55)color=gloss<.43?'#fff1cf':shine;
        if((u+.79)**2+(v+.36)**2<.005)color='#fff2d1';
        if(v>.58&&r>.75&&r<.85)color=tones[4];
      }
      dot(48+x,35+y,color);
    }
    c=target;gumTiles.set(left,tile);return tile;
  }
  function piece(x,y,w,h,angle,left=100){
    c.save();c.imageSmoothingEnabled=false;c.translate(round(x),round(y));c.rotate(angle);
    c.drawImage(gumTile(left),-round(w/2),-round(h/2),round(w),round(h));c.restore();
  }
  function gumPreview(canvas){
    c=canvas.getContext('2d');c.clearRect(0,0,144,144);ground(2,0,gumGold);
    c.save();c.translate(-8,0);gumPack(0);c.restore();
    piece(103,103,51,38,-.48);
    spark(20,66,gumGold,2);spark(118,52,'#ffe09f',3);
  }
  function gum(s,t,p){
    const bite=sin(PI*p),wear=1-s.left/100;
    piece(72,72+3*bite,103+10*bite-6*wear,75-22*bite-13*wear,-.43+.21*wear,s.left);
    spark(36,48+sin(t),gumGold,2);spark(108,93,'#ffd999',2);
  }
  const packages=[box,bottle,bag];
  function thumbnail(canvas,id,f){
    c=canvas.getContext('2d');c.save();c.translate(-26,-9);
    if(id===1&&drinks[f].cocktail)cocktail({flavor:f,cap:1,left:1},0,0);
    else packages[id](f,0);
    c.restore();
  }
  function phase(u,start,end){return min(1,max(0,(u-start)/(end-start)))}
  function opening(i,s,t,u){
    const f=s.flavor;
    if(i===1&&drinks[f].cocktail)return mixDrink(s,t,u);
    if(u===0){packages[i](f,0);return}
    if(i===1){
      const move=phase(u,.12,.43),pour=phase(u,.41,.91),exit=phase(u,.87,1);
      c.save();
      c.translate(72+round(move*7),round(19+move*15-exit*65));
      c.rotate(-2.05*move);c.scale(1-.52*move,1-.52*move);
      c.translate(-72,-(f===1?32:19));
      bottle(f,phase(u,0,.18));c.restore();
      if(move>0){
        c.save();c.translate(72,112);
        const scale=move*(.67+.33*exit);
        c.scale(scale,scale);c.translate(-72,-112);
        beer({...s,left:s.cap*pour},t,0);c.restore();
      }
      if(pour>0&&pour<1){
        const color=drinks[f].hues[3];
        const y=108-39*pour;
        for(let j=34;j<y;j++){
          const x=79-round(9*(1-Math.exp(-(j-34)/9)))+sin(t*22+j*.21);
          rect(x,j,4,1,color);dot(x,j,'#ffffef');
        }
        for(let k=0;k<5;k++)dot(70+sin(k*5+t*17)*9,y-abs(cos(t*14+k))*7,color,2);
      }
      return;
    }
    const slide=phase(u,.28,.69);
    if(i===2&&slide>0){
      c.save();c.translate(72,72-round(sin(slide*PI)*19));c.scale(slide,slide);c.translate(-72,-72);nut(s,t,0);c.restore();
    }
    if(slide<1){
      c.save();c.translate(0,round(slide*122));
      packages[i](f,phase(u,0,.35));c.restore();
    }
    if(i===0&&slide>0){
      c.save();c.translate(0,round(40*(1-slide)));
      cigarette(s,t,0,!s.strikes&&u>.76);c.restore();
      if(u>.55){
        const exit=s.strikes?0:phase(u,.89,1);
        const x=round(88+(1-phase(u,.55,.7)+exit)*65);
        rect(x-9,42,20,32,ink);rect(x-7,44,16,28,'#e7432a');rect(x-6,46,3,23,'#ff9863');
        rect(x-9,39,20,10,ink);rect(x-7,41,16,6,'#a1a3be');rect(x-5,41,4,6,'#fafbff');
        if(s.strikes&&u>.69&&u<.84){
          const spread=phase(u,.69,.84);
          for(let j=0;j<9;j++){
            dot(x-5+sin(j*17)*spread*14,39-spread*(6+j*2),j%2?'#fff4b8':'#ff9935');
          }
        }else if(!s.strikes&&u>.69&&u<.93){
          const h=round(7+sin(u*45)*2);
          oval(x-5,33,5,h,'#ff7519');oval(x-5,35,3,5,'#ffdc46');oval(x-5,37,2,2,'#ffffff');
          for(let j=0;j<8;j++)dot(x-6+sin(j*17)*12,32-(u-.69)*j*11,'#ffae2f');
        }
      }
    }
  }
  function smoke(x,y,t,p){
    for(let k=0;k<2;k++){
      const h=min(y-3,35+k*3);
      for(let j=0;j<h;j++){
        const a=j/h;
        const wave=sin(a*8-t*1.45+k*.7);
        const dx=round(x-(k?1:5)*a+wave*(a*9+1.4)+k*3);
        const w=round((1.2+sin(a*PI)*2+p)*(k?.52:1));
        c.globalAlpha=(1-a)*.78;
        rect(dx-w,y-j,w*2+1,1,k?'#ecebff':'#afa2cf');
        if(!k)rect(dx-w,y-j,1,1,'#f3ecff');
      }
    }
    c.globalAlpha=1;
  }
  // Separate from the ten packs. IDs 0–17 have been used in saved games.
  const cigarFlavor=18,cigarGold='#ffd27c',angle=-.67;
  const cigarLength=amount=>40+round(amount*.58);
  function cigarTip(s){
    const length=cigarLength(s.left+s.ash);
    return [34+cos(angle)*length,105+sin(angle)*length];
  }
  // Draw the leaf and foil once, then crop the roll as it burns.
  let roll;
  function cigarRoll(){
    if(roll)return roll;
    const target=c;
    roll=document.createElement('canvas');roll.width=110;roll.height=32;
    c=roll.getContext('2d');c.translate(6,16);
    const leaf=['#351a19','#52241b','#74331f','#914123','#aa542c','#bd6939','#d7894d'];
    for(let x=-5;x<=100;x++){
      const radius=x<3?round(12*sqrt(1-((x-3)/8)**2)):12;
      rect(x,-radius-1,1,2*radius+3,ink);
      for(let y=-radius;y<=radius;y++){
        const a=hash(x,y),seam=(x+40+round(y*.58+y*y*.016))%21;
        let level=5.5-abs(y+6)*.32+(a-.5)*1.6;
        if(x<2||abs(y)===radius)level-=2;
        if(seam===0||x===6-round(y*y*.025))level-=1.7;
        if(seam===1)level+=.8;
        dot(x,y,leaf[max(0,min(6,round(level)))]);
      }
    }
    for(let k=0;k<15;k++){
      const x=8+hash(2,k)*76,y=hash(4,k)*18-9;
      line(x,y,x+7,y-2,'#48211655');
    }
    // Gilt band, ruby medallion and a three-point crown.
    for(let y=-12;y<=12;y++){
      const gold=y>8?'#a5581e':y>0?'#ed9d31':y< -9?'#d9912d':'#ffe088';
      rect(16,y,19,1,'#41151b');rect(17,y,17,1,gold);
      rect(19,y,13,1,y>4?'#791624':'#b92229');
      if(y%3===0)rect(20,y,11,1,gold);
    }
    oval(25,-1,12,11,'#4f2018');oval(25,-1,11,10,'#ffce5d');
    oval(25,-1,10,9,'#a66024');oval(25,-1,9,8,'#821928');
    oval(25,-2,8,6,'#b62527');
    for(let k=0;k<3;k++){
      const x=20+5*k,y=k===1?-6:-4;
      line(x,y,22+3*k,0,'#ffdb61',2);dot(x,y,'#fff7b9',2);
    }
    rect(21,0,10,2,'#ffdf62');rect(22,3,8,1,'#fff5b0');
    spark(17,-8,'#fff6a7',2);
    c=target;return roll;
  }
  function cigar(s,t,p){
    const fire=cigarLength(s.left),end=cigarLength(s.left+s.ash);
    const [tx,ty]=cigarTip(s);
    if(s.left)smoke(tx,ty-7,t,p);
    c.save();c.translate(34,105);c.rotate(angle);
    c.drawImage(cigarRoll(),0,0,fire+6,32,-6,-16,fire+6,32);
    for(let x=fire;x<end;x++){
      const r=round(10+hash(x,1)*1.5);
      rect(x,-r-1,1,2*r+3,ink);
      for(let y=-r;y<=r;y++){
        const v=hash(x,y)*2+hash(x+round(y*y*.025),8)*2.5-y*.085;
        dot(x,y,['#39303c','#57505b','#756d70','#9e9792','#c7bfb1','#eee5d7'][max(0,min(5,floor(v)))]);
      }
    }
    oval(end,0,4,12,ink);oval(end,0,3,11,end===fire?'#602119':'#554952');
    const heat=['#822016','#d13b14','#ff6b15','#ffae27','#fff39c'];
    for(let y=-11;y<=11;y++){
      const curve=round(3*sqrt(1-y*y/121));
      for(let x=-3;x<=curve;x++){
        const a=hash(x,y);
        const color=s.left?heat[min(4,floor(a*3.7+p*2))]:'#46343a';
        dot(fire+x,y,x< -1&&a<.45?'#392024':color);
        if(end>fire+3)dot(end+x,y,a>.66?'#998c87':'#564953');
      }
    }
    if(s.left){
      const glow=c.createRadialGradient(fire,0,1,fire,0,18+p*6);
      glow.addColorStop(0,'#ff852887');glow.addColorStop(1,'#ff431000');
      rect(fire-24,-24,48,48,glow);
    }
    c.restore();
  }
  function cigarette(s,t,p,lit=true){
    if(s.flavor===cigarFlavor)return cigar(s,t,p);
    const {width,filter}=cigarettes[s.flavor];
    const baseX=61,baseY=114;
    const h=round(53*s.left/100),ash=round(53*(s.left+s.ash)/100)-h;
    const center=j=>baseX+round(j*.235),fire=24+h;
    if(lit&&s.left)smoke(center(fire+ash),baseY-fire-ash-2,t,p);
    // Scan across the tilted paper, filter, ember and ash in local space.
    for(let y=-5;y<=fire+ash+5;y++)for(let x=-11;x<=32;x++){
      const j=round((y+x*.235)/1.055),i=x-round(j*.235),a=hash(i,j);
      if(j< -2||j>fire+ash+2||abs(i)>width+2)continue;
      let col=ink;
      if(j>=0&&j<=fire+ash&&abs(i)<=width){
        const b=round(i*6/width),band=b<=-5?1:b<=-3?3:b<=1?4:b<=4?2:b<=5?1:0;
        if(j<21){
          col=filter[band];
          if(a<.09)col=filter[max(0,band-1)];
          if(a>.91)col=filter[3];
          if(s.flavor===1&&j%4<2&&i%3===0)col=filter[1];
          if(s.flavor===2&&j>11)col=j===13?'#e4bd75':'#24222d';
          if(s.flavor===5&&j>14)col=j===16?'#fed277':'#27949c';
          if((s.flavor===4||s.flavor===6)&&j===17)col='#b82820';
          if(s.flavor>=7&&j>=15&&j<=18)col=j===15?'#ffdc88':cigarettes[s.flavor].pack[0];
          if(j===0)col=filter[0];
        }else if(j===21||j===24)col='#834a20';
        else if(j===22||j===23)col=band===3?'#fffacd':'#f8ba4b';
        else {
          col=['#817ca3','#b3b0ca','#e1dff0','#ffffff','#f5f5ff'][band];
          if(j%6===0&&i>0)col=i>4?'#9793b5':'#d2cfe7';
          if(lit&&fire-j<3+a*2)col=a>.5?'#674037':'#4e3040';
          if(lit&&j>=fire-2&&j<=fire)col=s.left?['#d63821','#ff611c','#ff9631','#ffce50','#fff2a8'][min(4,floor(a*4+p*2))]:'#553a40';
          if(j>fire)col=['#3a3248','#65576b','#948796','#aaa1b3','#ccc3cf'][floor(a*4+(i<0?.99:0))];
        }
      }
      dot(baseX+x,baseY-y,col);
    }
    if(s.flavor===0){
      oval(64,103,3,3,'#784118');oval(64,103,2,2,'#ff9b1c');dot(63,102,'#fff7ac',2);
    }
    if(!s.left||!lit)return;
    const ember=24+53*s.left/100;
    const x=baseX+ember*.235,y=baseY-ember;
    const glow=c.createRadialGradient(x,y,1,x,y,13+5*p);
    glow.addColorStop(0,'#ff692b96');glow.addColorStop(1,'#ff441100');
    rect(x-19,y-19,38,38,glow);
    for(let n=0;n<8;n++){
      const age=(t*.64+hash(n,2))%1;
      c.globalAlpha=1-age;
      dot(x+(n%2?1:-1)*(7+age*8)+sin(t+n)*2,y-age*17,'#ff9d43',n%3?1:2);
    }
    c.globalAlpha=1;
  }
  function beer(s,t,slope){
    const drink=drinks[s.flavor];
    if(drink.cocktail)return cocktail(s,t,slope);
    const beer=s.flavor!==1,hues=drink.hues;
    const rim=beer?46:50,bottom=111,left=beer?41:49,right=beer?92:95;
    const fill=round((beer?60:51)*s.left/s.cap),level=bottom-5-fill;
    const radius=(right-left)/2-4;
    const surface=liquidSurface(level,(left+right)/2,radius,fill,slope);
    if(beer){
      for(const [pad,col] of [[0,ink],[2,'#8793b9'],[4,'#f4fdff'],[6,'#bfdae8'],[9,'#7182a4'],[11,ink],[13,'#28242b']]){
        const x=86+pad,y=57+pad,w=27-pad*2,h=44-pad*2;
        rect(x,y+4,w,h-8,col);rect(x+2,y+2,w-4,h-4,col);rect(x+4,y,w-8,h,col);
      }
      rect(107,64,3,14,'#ffffff');rect(103,94,4,2,'#faffff');
    }
    for(let y=rim-4;y<=bottom+2;y++){
      const inset=beer?0:round(10*(y-rim)/61);
      const a=left+inset,b=right-inset;
      const cut=y>bottom-2?y-bottom+2:y===rim-4?2:0;
      for(let x=a-2+cut;x<=b+2-cut;x++){
        const i=x-a,j=b-x,edge=min(i,j);
        let col=ink;
        if(edge>=0&&y<=bottom&&y>=rim-2){
          col=edge===0?'#657292':edge===1?'#c1daef':edge<=3?'#e3f6ff':'#394055';
          if(i===4||j===4||i===7||j===8)col='#606478';
          if(y<rim+2)col=y===rim?'#fff':'#b5c4de';
          if(y>=bottom-5)col=['#7988ad','#a6bddd','#ecfaff','#d7eafe','#bed6f1','#8794ad'][y-bottom+5];
          if(edge>3&&y>=bottom-3&&(i%13<3||j<4))col='#8b9ec2';
          if(fill>0&&edge>=4&&y>=rim+1&&y<=bottom-6){
            const depth=y-surface(x);
            if(depth>=0){
              const f=(fill+5-depth)/fill;
              let n=f<.17?1:f<.5?2:3;
              if(j<9||i<6)n--;
              if(i>=9&&i<=13||beer&&i>=22&&i<=24)n++;
              if(beer&&j>=11&&j<=14)n--;
              if(depth<2)n=4;
              if(depth===0)n=5;
              col=hues[min(5,max(0,n))];
            }
          }
          if(i===2||i===3||j===2&&y<bottom-12)col='#fcffff';
          if(i===6&&y<bottom-6)col='#ffffff73';
        }
        dot(x,y,col);
      }
    }
    if(beer&&fill>4){
      for(let k=0;k<35;k++){
        const age=(hash(k,31)+t*(.13+hash(k,1)*.25))%1;
        const x=round(left+14+hash(k,12)*(right-left-27)+sin(k+t*2)*.75);
        const height=bottom-9-surface(x);
        if(height<=0)continue;
        const y=bottom-7-round(age*height);
        c.globalAlpha=.42+hash(k,11)*.58;
        if(k%5===0&&fill>11){
          oval(x,y,1,1,hues[5]);dot(x,y,hues[3]);
        }else dot(x,y,hues[5],k%4?1:2);
      }
      c.globalAlpha=1;
    }
    if(beer&&fill){
      if(s.left/s.cap>.86){
        const y=level+1;
        c.save();c.translate(67,y);c.rotate(Math.atan(slope));c.translate(-67,-y);
        const foam=[[44,-3,7],[51,-8,9],[60,-11,9],[69,-10,8],[77,-6,10],[87,-6,7],[92,-2,6],[51,3,6],[67,1,8],[82,1,7],[44,5,5],[45,13,4],[45,20,4],[54,7,3],[86,5,4],[86,10,3]];
        for(const [extra,col,off] of [[2,ink,0],[0,'#edb45c',0],[0,'#fff2c5',-2],[-1,'#fffff2',-4]]){
          rect(43,y-8+off,49,12,col);
          for(const [x,j,r] of foam)oval(x,y+j+off,r+extra,r+extra,col);
        }
        for(let k=0;k<23;k++){
          dot(46+hash(7,k)*40,y-7+hash(k,24)*8,k%2?'#ffdc91':'#fff8cf',k%3?1:2);
        }
        rect(43,y+7,2,11,'#fff');dot(48,y-15,'#fff',3);
        c.restore();
      }else{
        for(let x=left+4;x<=right-4;x++){
          const y=surface(x)+1;
          if(y>bottom-5)continue;
          const h=3+round(sin(x*.38+t)*1.3)+round(hash(x,1)*2);
          rect(x,y-h,1,h,'#fff4c7');rect(x,y-h,1,2,'#fff');
        }
      }
    }
    if(fill&&s.ice)for(let k=0;k<2;k++){
      const x=60+k*13,y=max(rim+2,min(bottom-20,surface(x+5)+(beer?7:-3)))+round(sin(t+k));
      c.globalAlpha=.85;rect(x,y+1,11,9,'#e0faff');rect(x+1,y,9,11,'#fff');rect(x+2,y+2,8,8,'#99d5f7');rect(x+2,y+2,2,5,'#fff');c.globalAlpha=1;
    }
    if(fill&&s.berry)for(let k=0;k<5;k++){
      const x=62+k*5,y=min(bottom-10,max(rim,surface(x))+(beer?9:1)+sin(t*2+k)*2);
      oval(x,y,3,2,'#9d2025');oval(x,y-1,2,1,'#ff4239');dot(x-1,y-2,'#ffd692');
    }
    rect(left+10,rim+10,3,15,'#ffffffb0');
    rect(left+10,rim+27,3,3,'#ffffffaf');
    if(beer){rect(73,57,2,18,'#fffcb990');rect(84,87,2,12,'#fff4a98c')}
  }
  function leaf(x,y,X,Y,width,colors){
    const len=Math.hypot(X-x,Y-y),ux=(X-x)/len,uy=(Y-y)/len;
    for(let j=-width*2;j<=width*2;j++)for(let i=-width*2;i<=len+width;i++){
      const u=x+round(i*ux-j*uy),v=y+round(i*uy+j*ux);
      // Fill missing pixels along diagonals with a second point.
      for(let d=0;d<=1;d++){
        const a=(u+d-x)*ux+(v-y)*uy,b=-(u+d-x)*uy+(v-y)*ux;
        if(a<0||a>len)continue;
        const w=width*pow(sin(a/len*PI),.85);
        const h=b+w*.45,r=abs(h);
        if(r>w+1.6)continue;
        let color=ink;
        if(r<w){
          let shade=h>0?1:3;
          if(r>w*.75)shade++;
          if(a<len*.35)shade--;
          if((a-r*.93+10)%9<1.45)shade++;
          if(r<1)shade=5;
          color=colors[max(0,min(5,shade))];
        }
        dot(u+d,v,color);
      }
    }
  }
  const nutSprites=new Map();
  function nutSprite(s){
    const wear=floor((100-s.left)/10),key=s.flavor*11+wear;
    if(nutSprites.has(key))return nutSprites.get(key);
    const target=c,layer=document.createElement('canvas');
    layer.width=layer.height=144;c=layer.getContext('2d');
    const green=[['#0b4932','#11623b','#239352','#49be54','#8ce655','#caf784'],['#134239','#096050','#118375','#30bab2','#69e0cb','#c7ffe0'],['#4c431b','#796528','#a28a22','#c1a239','#e3cb59','#fff8a1']][s.flavor%3];
    leaf(78,70,61,26,10,green);
    leaf(76,61,113,31,12,green);
    leaf(74,66,123,59,10,green);
    const fresh=s.flavor===4,smoked=s.flavor===2;
    const shell=fresh?['#155631','#3e832c','#66a62b','#a0ca44','#d2ed74','#f5ffae']:
      smoked?['#1b1215','#331720','#4c2424','#6f3527','#9b4e33','#d2834e']:['#431b23','#722b1c','#983d1d','#c25b25','#e7873d','#ffb95b'];
    const flesh=fresh?['#9e6a40','#b88859','#dea481','#fcdaae','#fff4d0','#ffffef']:
      smoked?['#381c1f','#5b2526','#8f3c23','#a8522d','#cc7a39','#e8aa65']:['#9f4221','#c36526','#e98733','#ffa94a','#ffd57b','#fff0a5'];
    for(let y=24;y<120;y++)for(let x=19;x<119;x++){
      const ax=x-67,ay=y-75;
      const u=ax*.768-ay*.64,v=ax*.64+ay*.768;
      const z=u/(44-wear*.9);
      if(abs(z)>1.04)continue;
      const w=((fresh?29:smoked?18:22)-wear*.95)*pow(max(0,1-z*z),.93);
      const r=v+3.5,noise=hash(x,y),side=abs(r);
      if(r< -w-1.8||r>w*1.31+2)continue;
      let col=ink;
      if(r>=-w&&r<=w*1.31&&abs(z)<1){
        const q=side/max(1,w);
        const grain=sin(u*.3+v*1.8)+sin(v*3.1+z*4)+noise;
        let n=round(2.5+grain*.74);
        if(q>.79){
          if(r>0)n-=1;
          if(q>1.17)n-=1;
          if(q>.79&&q<.88)n+=2;
          if(r<0&&q>.9)n+=1;
          col=shell[max(0,min(5,n))];
        }else{
          const vein=sin(u*1.95+sin(v*.4)*1.3+side*1.5)+sin(u*.63+side*.5);
          n=round(3.4+vein*.78+noise*1.1-q*.8);
          if(q>.71)n=5;
          if(q<.49+noise*.09)n-=1;
          col=flesh[max(0,min(5,n))];
          const seed=(10-wear*.43)*max(0,1-(z/.76)**2);
          if(side<seed+.9){
            n=round(noise*2+grain*.61+(r>0?1:0));
            col=shell[max(0,min(4,n))];
            if(side<seed*.55)col=noise>.68?'#4a2122':'#2b1622';
            if(side<seed*.25&&noise>.8)col='#9b4322';
          }
        }
        if(noise<wear*.027)col=hash(y,x)>.5?'#58231b':'#a94d23';
        if(q>.67&&noise<wear*.038)continue;
      }
      dot(x,y,col);
    }
    if(s.flavor===3){
      for(let j=-9;j<=9;j++){
        const r=round(sqrt(1-(j/10)**2)*(6-wear*.4));
        rect(66-j-r,73+j,2*r+1,1,'#8a191a');
        rect(66-j-r,72+j,2*r,1,'#fa3820');
        rect(66-j-r,72+j,2,1,'#ff9d42');
      }
      line(63,72,68,68,'#ffdd89',2);
    }
    // Loose fibres remain after repeated bites.
    for(let i=0;i<wear*5;i++){
      let x=39+hash(i,2)*58,y=98-(x-39)*.8+(hash(i,6)-.5)*31;
      line(x,y,x+hash(i,3)*7,y-hash(i,4)*6,i%3?'#9e4524':'#ffb652');
    }
    c=target;nutSprites.set(key,layer);return layer;
  }
  function nut(s,t,p){
    if(s.empty)return;
    if(s.flavor===gumFlavor)return gum(s,t,p);
    const img=nutSprite(s),h=round(144-p*17);
    c.drawImage(img,0,round((144-h)*.59),144,h);
    for(const [x,y] of [[35,79],[52,101],[95,88],[101,81],[65,106],[30,94],[109,75]]){
      dot(x,y+sin(t+x)*1.4,x%2?'#dc7936':'#ffd26f',x%2?1:2);
    }
  }
  // Rotate a complete pixel layer to keep seams out of the glass and handle.
  let sipLayer;
  function sip(s,t,p){
    if(p<=0)return beer(s,t,0);
    if(!sipLayer){
      sipLayer=document.createElement('canvas');
      sipLayer.width=sipLayer.height=144;
    }
    const lift=sin(PI*p)**2;
    const slope=lift*(.19+.68*(1-s.left/s.cap));
    const remaining=min(s.cap,s.left+s.cap*.1*(1-lift)*(p>.5?1:0));
    const target=c;
    c=sipLayer.getContext('2d');c.clearRect(0,0,144,144);
    beer({...s,left:remaining},t,slope);
    c=target;
    c.save();
    c.translate(72-4*lift,72-(drinks[s.flavor].cocktail?3:9)*lift);
    c.rotate(-Math.atan(slope));
    c.drawImage(sipLayer,-72,-72);
    c.restore();
  }
  const drawers=[cigarette,sip,nut];
  function draw(canvas,id,s,t,p,particles,progress){
    c=canvas.getContext('2d');
    c.clearRect(0,0,144,144);c.imageSmoothingEnabled=false;
    ground(id,t,id===0&&s.flavor===cigarFlavor?cigarGold:id===2&&s.flavor===gumFlavor?gumGold:accents[id]);
    c.save();
    if(id!==0)c.translate(0,round(sin(t*1.8+id)*1.2));
    if(s.sealed||progress<1||s.strikes)opening(id,s,t,s.sealed?0:progress);
    else drawers[id](s,t,p);
    c.restore();
    for(const a of particles){
      c.globalAlpha=min(1,a.life*2);
      dot(a.x,a.y,a.color,a.size);
    }
    c.globalAlpha=1;
  }
  function icon(canvas,id){
    c=canvas.getContext('2d');
    const col=accents[id];
    if(id===0){
      line(2,9,12,9,col,4);rect(3,10,9,1,'#ede7ff');rect(2,9,4,4,'#ffb450');rect(14,9,2,4,'#ff7745');
      line(14,7,11,4,col,1);line(11,4,13,2,col);dot(13,1,col);
    }else if(id===1){
      rect(2,4,10,10,col);rect(4,14,7,1,'#cf7b25');rect(12,6,3,6,'#ffe6ac');rect(12,7,2,4,'#4f3542');
      rect(3,3,8,3,'#fff3cc');rect(4,2,3,2,'#fff');rect(8,2,2,2,'#fff');
      rect(4,7,1,5,'#fff2c7');rect(8,7,2,6,'#e98815');
    }else{
      const leaves=['................','.........gggggg.','.......gggggggg.','.....ggggggggg..','....gggggggwgg..','...gggggggwggg..','..gggggggwgggg..','..ggggggwgggg...','..gggggwggggg...','..ggggwggggg....','..gggwggggg.....','...gwgggg.......','...wggg.........','..w.............','.w..............'];
      leaves.forEach((row,y)=>[...row].forEach((a,x)=>{if(a!=='.')dot(x,y,a==='w'?'#1b7855':x+y>12?'#37bb82':col)}));
    }
  }
  return {draw,icon,thumbnail,cigarettes,drinks,gumFlavor,gumPreview,cigarFlavor,cigarTip};
})();
