// Screen definitions and local drawing helpers from the Signal Light Quiet prototype.
const ink="313F3C",dim="5C6A66",line="D5DCD5",paper="FBF9F4",pine="344E48",milk="FFFDF8";
const tones=[
['Happiness','EAA347','B7CCD1','F9CE9D','E8AB76','FFEEAF','Happy'],
['Surprise','71ACCD','B8CFDE','CDE8E9','88AFD5','D9FBFF','Surprised'],
['Sadness','9D8ABF','B9C3DA','E6D9F3','AA9FCC','F0E8FF','Sad'],
['Fear','72A589','ACCCC3','DFE7BC','86B397','E7F6D6','Afraid'],
['Anger','D87562','DBBDB6','F9D5BB','E99680','FFE3CF','Angry'],
['Disgust','D280A0','D5BDD2','F9DEDE','D69AB7','FFE8F2','Disgusted'],
['Quiet','87ACB3','B4C7D2','D3E1DE','97AEB7','FAF7E9','Quiet'],
['Company','E3966F','DBBCCE','FFDCB8','E89371','FFF1BB','Company']
];
const shots={}, parts={},sheet=[];
function n(p,t,name,x,y,w,h,col,opt){const a=Object.assign({t,name,x,y,w,h,col,children:[]},opt||{});if(p)p.children.push(a);return a}
const f=(p,name,x,y,w,h,col,r=0,opt)=>n(p,'frame',name,x,y,w,h,col,Object.assign({r},opt||{}));
const box=(p,name,x,y,w,h,col,r=0,a=1)=>n(p,'rect',name,x,y,w,h,col,{r,a});
const circ=(p,name,cx,cy,w,h,col,a=1,blur=0)=>n(p,'ellipse',name,cx-w/2,cy-h/2,w,h,col,{a,blur});
const lin=(...stops)=>({stops}),rad=(...stops)=>({rad:true,stops});
const halo=(p,name,x,y,w,h,c,a=1)=>circ(p,name,x,y,w,h,rad([0,c,a],[.4,c,a*.68],[.75,c,a*.22],[1,c,0]));
const rim=(p,name,x,y,w,h,c,a,rot=0,sw=1)=>Object.assign(circ(p,name,x,y,w,h,null,a),{stroke:c,sw,rot});
const link=(a,d)=>{if(d)a.to=d;return a};
const txt=(p,s,x,y,w,sz,lh,face='sans',c=ink,align='center',space=0)=>n(p,'txt',s.replace(/\n/g,' ').slice(0,60),x,y,w,lh*s.split('\n').length,c,{s,sz,lh,face,align,space});
const title=(p,s,y,sz=35,lh=43,c=ink)=>txt(p,s,16,y,358,sz,lh,'serif',c,'center',-sz*.038);
const para=(p,s,y,sz=15,lh=23,c=dim)=>txt(p,s,22,y,346,sz,lh,'sans',c);
const tag=(p,s,y,c=dim)=>txt(p,s.toUpperCase(),18,y,354,10.5,16,'medium',c,'center',2);
const icon=(p,key,x,y,size=22,color=ink)=>n(p,'icon',key,x,y,size,size,color,{key});
const rule=(p,y,x=28,w=334)=>box(p,'Divider',x,y,w,1,line);
function hit(p,name,x,y,w,h,to){return link(f(p,name,x,y,w,h),to)}
function part(id,name,w,h,col,r){return parts[id]=f(null,name,0,0,w,h,col,r)}
function use(p,id,x,y,to){let a=parts[id];return link(n(p,'instance',a.name,x,y,a.w,a.h,null,{ref:id}),to)}
function grain(p,x,y,w,h,a){return n(p,'grain','Fine grain',x,y,w,h,null,{a})}
function orb(p,x,y,d,i,lit=true){
 const t=tones[i],q=f(p,'Light / '+t[0],x-d/2,y-d/2,d,d);
 if(lit){halo(q,'Bloom',d*.5,d*.5,2.7*d,2.7*d,t[4],.63);halo(q,'Light spill',d*.5,d*.56,1.68*d,1.64*d,t[5],.95)}
 circ(q,'Diffusion',d*.5,d*.5,d*1.05,d*1.05,t[5],.63,d*.06);
 circ(q,'Opaline glass',d*.5,d*.5,d,d,lin([0,'FFFEF5',.99],[.42,t[5],.96],[.87,t[4],.82],[1,t[5],.96]),1,d*.013);
 halo(q,'Frost',d*.48,d*.26,1.12*d,.92*d,'FFFEF5',.74);
 rim(q,'Porcelain edge',d*.5,d*.5,d,d,'FFFFFF',.58,0,.85);
 return q
}
function landscape(p,i,mode){
 const t=tones[i],b=f(p,'Light over water / '+t[0],0,0,390,534,lin([0,paper],[.21,t[2],.23],[.46,t[2],.96],[.63,t[3]],[.74,t[3],.52],[.95,paper],[1,paper]),0,{clip:true});
 halo(b,'Sky',82,188,475,410,t[2],.52);halo(b,'Haze',322,272,500,400,t[3],.86);
 halo(b,'Daylight',174,328,476,150,'FFF2D7',.92);
 const twin=mode==='two',quiet=mode==='still';
 const cy=quiet?284:297;
 if(twin){orb(b,159,cy-12,121,6);orb(b,230,cy+3,131,i).a=.88}
 else orb(b,195,cy,quiet?104:126,i);
 const far=circ(b,'Distant shore',38,370,482,62,t[2],.66,12);far.rot=-7;
 const near=circ(b,'Evening mist',344,383,420,73,t[2],.59,9);near.rot=8;
 box(b,'Water',0,352,390,182,lin([0,'FFFBEC',.18],[.06,'FFFFFF',.46],[.25,t[2],.61],[.74,paper],[1,paper]));
 halo(b,'Diffused reflection',192,352,242,105,t[5],.88);
 halo(b,'Reflection',195,374,89,129,t[5],.85);
 halo(b,'Horizon',195,353,393,11,'FFFDF0',.94);
 for(const v of [[195,354,304,27,.62],[195,356,217,19,.74],[194,362,135,11,.62]])rim(b,'Echo of the lamp rail',v[0],v[1],v[2],v[3],'FFFDF2',v[4],0,.9);
 for(let j=0;j<17;j++){const row=355+j*3.3;const w=(1-j/20)*(24+37*(1+Math.sin(j*9)));halo(b,'Ripple',191+8*Math.cos(9*j),row,w,2.4,'FFFEEE',.88-j*.044)}
 grain(b,0,0,390,511,.049);
 box(b,'Fade into paper',0,387,390,130,lin([0,paper,0],[.44,paper,.22],[1,paper]));
 box(b,'Warm top edge',0,0,390,150,lin([0,paper,.48],[1,paper,0]));
}
{
 const p=part('status','System / Evening',390,48);txt(p,'18:30',26,13,60,14,20,'medium',ink,'left',.1);icon(p,'Signal',290,13,18);icon(p,'Wifi',314,14,17);icon(p,'BatteryFull',337,11,23)
 const h=part('homebar','System / Gesture bar',134,5,ink,6);
 const back=part('back','Navigation / Back',44,44);icon(back,'ArrowLeft',10,11,22);
 const bell=part('bell','Navigation / Notes',44,44);icon(bell,'Bell',11,11,21);circ(bell,'New',29,13,7,7,'C17F55')
 for(let i=0;i<8;i++)landscape(part('scene'+i,'Atmosphere / '+tones[i][0],390,534),i,i===7?'two':i===6?'still':'one');
 const brand=part('pair','Two people / original mark',66,32);circ(brand,'Kim',16,16,32,32,'789590',.74);circ(brand,'Shared',33,16,32,32,'E4C6A0',.76);circ(brand,'Vicky',50,16,32,32,'F6BA74',.86);
}
function phone(id,name,theme,back,kicker){const p=shots[id]=f(null,name,0,0,390,844,paper,34,{clip:true});sheet.push(id);if(theme!=null)use(p,'scene'+theme,0,0);
 use(p,'status',0,0);use(p,'homebar',128,828);if(back)use(p,'back',13,57,back);if(kicker)tag(p,kicker,71);return p}
function centerButton(p,s,y,to,kind='solid'){
 const id=kind+'–'+s;
 if(!parts[id]){const b=part(id,'Action / '+s,322,54,kind==='solid'?pine:kind==='ghost'?null:milk,40);
 if(kind==='linen'){b.stroke=line;b.sw=1}
 b.flow='HORIZONTAL';txt(b,s,0,15,322,15.5,24,'medium',kind==='solid'?milk:pine)}
 return use(p,id,34,y,to)
}
function textLink(p,s,y,to){const r=hit(p,s,30,y,330,46,to);txt(r,s,0,12,330,14,21,'medium',dim);return r}
function nav(p,at){const a=f(p,'Main navigation',0,739,390,76);rule(a,0,24,342);
 ['Home','My day','Rooms','You'].forEach((s,j)=>{const active=j===at,id='tab'+j+active;if(!parts[id]){const cell=part(id,'Tab / '+s+(active?' • here':''),83,58);cell.flow='VERTICAL';cell.gap=4;icon(cell,['House','Sun','DoorOpen','UserRound'][j],31,6,21,active?pine:'7A8580');txt(cell,s,0,34,83,11.5,16,active?'medium':'sans',active?pine:dim)}
 use(a,id,18+j*90,10,active?null:['home','day','rooms','you'][j]);if(active)box(a,'Here',18+j*90+28,0,27,2,pine,3)})}
function item(p,y,ico,a,b,to,tail){
 const row=hit(p,a,26,y,338,76,to);icon(row,ico,3,25,22,pine);txt(row,a,42,14,244,16.5,23,'medium',ink,'left',-.3);txt(row,b,42,39,260,13.5,20,'sans',dim,'left');
 if(tail)txt(row,tail,251,25,86,14,23,'medium',pine,'right');
 else if(to)icon(row,'ChevronRight',317,29,17,dim);
 return row}

{
const p=phone('home','01   Home',0,null,'Tuesday, 8 February');use(p,'bell',330,57,'inbox');
title(p,'Good evening, Kim.',113,35);para(p,'Your light is just for you.',167,14.5,21);
title(p,'What would feel good?',475,28,36);
item(p,536,'Moon','A little quiet','Take some time to yourself.','quiet');rule(p,614);
item(p,619,'Coffee','Some company','Invite Vicky to sit with you.','ask');nav(p,0)
}
{
const p=phone('day','02   My day',2,'home','Only you');
title(p,'A moment from today',115,31);para(p,'6:00 pm',160,15);
const time=hit(p,'The colours of today',24,447,342,70,'edit');
box(time,'Daylight silk',4,15,334,6,lin([0,'DDE9EA'],[1,'F6D8B1']),8);
[1,3,0,5,4,2].forEach((i,j)=>{const x=[8,68,146,213,262,331][j];const d=j===5?20:11;const k=tones[i][1];halo(time,'Moment',x,18,d*2.6,d*2.6,k,.47);circ(time,'Colour',x,18,d,d,k);if(j===5)rim(time,'Chosen time',x,18,28,28,k,.8)});
txt(time,'Morning',1,41,80,12,16,'sans',dim,'left');txt(time,'6 pm',263,41,76,12,16,'medium',dim,'right');
title(p,'Did you feel sad?',534,29,38);para(p,'You can change this suggestion.',579,14);centerButton(p,'Choose a feeling',637,'edit');nav(p,1)
}
{
const p=phone('edit','03   Choose a feeling',null,'day','Today  ·  6 pm');
title(p,'How did you feel?',137,35);para(p,'Choose what felt true for you.',193);
for(let i=0;i<6;i++){const t=tones[i],id='colour'+i;const m=part(id,'Colour / '+t[0],152,140);
halo(m,'Tint',76,52,144,122,t[3],.87);orb(m,76,52,62,i,false);txt(m,t[6],0,103,152,16,24,'medium');
use(p,id,33+(i%2)*172,260+Math.floor(i/2)*149,'rev'+i)}
textLink(p,'Keep this moment private',746,'home')
}
const words=['I felt happy.','I felt surprised.','I felt sad.','I felt afraid.','I felt angry.','I felt disgusted.'];
for(let i=0;i<6;i++){
let p=phone('rev'+i,'04   Preview  /  '+tones[i][0],i,'edit','Just for Vicky');
title(p,words[i],119,34);para(p,'Today at 6 pm',168,15);
title(p,'Share this moment?',488,29);para(p,'Vicky will see this feeling and its colour\nuntil 7 pm. The rest of your day is private.',549);
centerButton(p,'Share with Vicky',676,'live'+i);textLink(p,'Keep it to myself',746,'home');
p=phone('live'+i,'05   Shared  /  '+tones[i][0],i,null,'Shared with Vicky');
title(p,'A little light for Vicky',123,32);para(p,'Until 7 pm',174);
title(p,tones[i][6]+' at 6 pm',495,29);
para(p,'Just this moment is visible.\nYour light will turn off on its own.',552);
centerButton(p,'End sharing',709,'home','linen');
}
{
const p=phone('quiet','06   A little quiet',6,'home','A little quiet');
title(p,'“I’d like some quiet\nuntil 7 pm.”',115,32,38);
title(p,'Just a little space',492,29);
para(p,'Only Vicky will see your request.\nYour light stays off.',551);
centerButton(p,'Let Vicky know',676,'quietOn');textLink(p,'Keep it to myself',746,'home')
}
{
const p=phone('quietOn','07   Time alone',6,null,'Quiet time');title(p,'Time for yourself',125,34);
title(p,'Until 7 pm',489,31);para(p,'Vicky knows you’d like some space.\nThere’s nothing else you need to do.',550);
centerButton(p,'End quiet time',709,'home','linen')
}
{
const p=phone('vQuiet','08   Vicky  /  A quiet request',6,'vHome','From Kim');
title(p,'“I’d like some quiet\nuntil 7 pm.”',115,32,38);
title(p,'Give Kim some space',488,29);
para(p,'You can close this quietly.\nKim won’t get a notification.',550);
centerButton(p,'Close quietly',710,'vRest')
}
{
const p=phone('vRest','09   Vicky  /  Quiet home',6,'vHome','Tuesday, 8 February');
title(p,'Good evening, Vicky.',117,32);
title(p,'A quiet evening',489,29);
para(p,'Kim is taking a little time alone.\nYou’ve given him space until 7 pm.',550);
textLink(p,'Switch resident',751,'intro')
}
{
const p=phone('vHome','10   Vicky  /  Notes from Kim',null,'intro','Household stories');
title(p,'For Vicky',120,37);para(p,'Choose a moment to explore.',176);
for(const [j,s,t,go] of [[0,'An invitation','Kim would like some company.','vInvite'],[1,'A little quiet','Kim has asked for space.','vQuiet'],[2,'A shared moment','A colour from Kim’s day.','vColour']]){
const y=278+j*137;const x=hit(p,s,24,y,342,122,go);orb(x,40,56,46,[7,6,0][j]);txt(x,s,86,29,228,22,29,'serif',ink,'left',-.65);txt(x,t,86,66,245,14,20,'sans',dim,'left');icon(x,'ChevronRight',322,46,16,dim);if(j<2)rule(p,y+122)}
textLink(p,'Switch resident',748,'intro')
}
{
const p=phone('ask','11   Some company',7,'home','Some company');
title(p,'“I’d love a little\ncompany.”',109,34,40);
title(p,'A note for Vicky',486,29);para(p,'Share this invitation until 7 pm.\nYour feelings stay private.',547);
centerButton(p,'Invite Vicky',676,'askOn');textLink(p,'Maybe another time',746,'home')
}
{
const p=phone('askOn','12   An open invitation',7,null,'Some company');
title(p,'Vicky’s invited.',128,35);
title(p,'The door is open',483,30);
para(p,'Your invitation is there until 7 pm.\nYou can change your mind anytime.',543);
centerButton(p,'Read Vicky’s note',675,'inbox');textLink(p,'End invitation',746,'home')
}
{
const p=phone('vInvite','13   Vicky  /  Invitation',7,'vHome','From Kim');
title(p,'“I’d love a little\ncompany.”',109,34,40);
title(p,'Tea for two?',479,31);para(p,'“I’m making tea. Come sit with me\nif you like.”',537,16,25);
centerButton(p,'Send this to Kim',676,'vSent');textLink(p,'Maybe later',746,'vHome')
}
{
const p=phone('vSent','14   Vicky  /  Tea offered',7,null,'To Kim');title(p,'An offer of tea',117,35);
title(p,'Your note is with Kim.',480,28);
para(p,'He can join you when he’s ready.\nNo reply needed.',542);
centerButton(p,'Done',705,'vHome','linen')
}
{
const p=phone('inbox','15   A note from Vicky',7,'home','From Vicky');
title(p,'A cup of tea',123,35);
title(p,'“I’m making tea.\nCome sit with me if you like.”',458,26.5,36);
para(p,'No need to reply.',582,15);
centerButton(p,'Close',707,'home','linen')
}

{
const p=phone('intro','16   Welcome',7,null,'Signal Light');title(p,'A light between us',111,34);
title(p,'A shared home',480,28);para(p,'Choose whose evening to explore.',535);
centerButton(p,'Continue as Kim',644,'home');centerButton(p,'Continue as Vicky',716,'vHome','linen')
}
{
const p=phone('rooms','17   Rooms',null,'home','Shared home');title(p,'Rooms',120,36);para(p,'A quiet evening at home.',174);
const card=hit(p,'Bedroom',22,236,346,211,'bed');card.clip=true;card.r=24;card.col=lin([0,'DFE5E5'],[.55,'F3DFC8'],[1,'F8ECCF']);halo(card,'Light',258,93,250,225,'FBCE98',.75);
orb(card,255,104,83,0);rim(card,'Ring',246,135,225,32,'FFF9E8',.96,9,1.4);grain(card,0,0,346,211,.041);
txt(card,'Bedroom',23,30,185,26,35,'serif',ink,'left',-.9);txt(card,'23°C  ·  55% humidity',25,78,190,13.5,20,'sans',dim,'left');icon(card,'ArrowRight',25,158,23);
item(p,480,'Sofa','Living room','All lights off',null,'22°C');rule(p,567);item(p,579,'CookingPot','Kitchen','Air purifier on',null,'24°C');nav(p,2)
}
for(const on of [true,false]){
const p=phone(on?'bed':'bedOff',on?'18   Bedroom':'19   Bedroom  /  Lamp off',null,'rooms','Rooms');title(p,'Bedroom',113);
para(p,'23°C    ·    55% humidity',173);
const t=on?0:6;halo(p,'Soft light',195,320,430,234,tones[t][3],.93);halo(p,'Cast shadow',194,368,240,26,tones[t][4],.48);
orb(p,195,304,100,t,on);rim(p,'Rail',195,348,262,37,on?'FCF3D6':'C7D7CE',1,8,1.5);
item(p,430,'LampDesk','Table lamp',on?'On':'Off',on?'bedOff':'bed',' ');
const sw=hit(p,'Table lamp switch',313,454,49,28,on?'bedOff':'bed');sw.col=on?pine:line;sw.r=21;circ(sw,'Thumb',on?35:14,14,22,22,milk);
rule(p,515);item(p,522,'Wind','Air purifier','Automatic',null,'On');rule(p,606);item(p,612,'Sun','Signal Light','Private','day');nav(p,2)
}
{
const p=phone('you','20   Kim',null,'home','Your home');use(p,'pair',162,136);title(p,'Kim',194,37);para(p,'At home with Vicky',250);
item(p,323,'LockKeyhole','Your day','Only you can see your full timeline.','day');rule(p,410);
item(p,418,'Clock3','Time together','Shared moments last 30 minutes.');rule(p,503);
item(p,510,'Bell','Notes','An invitation from Vicky','inbox');centerButton(p,'Switch resident',638,'intro','linen');nav(p,3)
}
{
const p=phone('vColour','21   Vicky  /  A shared colour',0,'vHome','From Kim');title(p,'“I felt happy.”',120,36);para(p,'Today at 6 pm',176);
title(p,'“I’m here.”',483,32);para(p,'Send a single glow to Kim’s lamp.\nNo message, no sound.',545);
centerButton(p,'Send a glow',676,'vGlow');textLink(p,'Close quietly',746,'vHome')
}
{
const p=phone('vGlow','22   Vicky  /  I’m here',7,null,'To Kim');
title(p,'“I’m here.”',123,36);
title(p,'One soft glow',483,29);
para(p,'Kim’s lamp lights up once, then fades.\nThere’s nothing to answer.',545);
centerButton(p,'Done',708,'vHome','linen')
}
export const rows=[
['An evening at home','01','Kim chooses what to share. The rest of the day stays private.',['home','day','edit','rev0','live0']],
['A little quiet','02','A quiet request can be received without sending a notification back.',['quiet','quietOn','vQuiet','vRest','vHome']],
['An invitation','03','A note from one room to another. No reply needed.',['ask','askOn','vInvite','vSent','inbox']],
['Shared home','04','Start with either resident, or explore the everyday room controls.',['intro','rooms','bed','bedOff','you']],
['Six feelings','05','Five other colours for the same moment at six.',['rev1','rev2','rev3','rev4','rev5']],
['Light and time','06','A single feeling is shared for half an hour. It can be withdrawn at any time.',['live1','live2','live3','live4','live5']],
['What Vicky sees','07','A shared colour and an optional reply in light.',['vColour','vGlow']]
];

const svgs={"Moon":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"></path></svg>","House":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"></path><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"></path></svg>","Signal":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 20h.01\"></path><path d=\"M7 20v-4\"></path><path d=\"M12 20v-8\"></path><path d=\"M17 20V8\"></path><path d=\"M22 4v16\"></path></svg>","BatteryFull":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10 10v4\"></path><path d=\"M14 10v4\"></path><path d=\"M22 14v-4\"></path><path d=\"M6 10v4\"></path><rect x=\"2\" y=\"6\" width=\"16\" height=\"12\" rx=\"2\"></rect></svg>","Wifi":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 20h.01\"></path><path d=\"M2 8.82a15 15 0 0 1 20 0\"></path><path d=\"M5 12.859a10 10 0 0 1 14 0\"></path><path d=\"M8.5 16.429a5 5 0 0 1 7 0\"></path></svg>","ArrowRight":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14\"></path><path d=\"m12 5 7 7-7 7\"></path></svg>","DoorOpen":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M11 20H2\"></path><path d=\"M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z\"></path><path d=\"M11 4H8a2 2 0 0 0-2 2v14\"></path><path d=\"M14 12h.01\"></path><path d=\"M22 20h-3\"></path></svg>","ArrowLeft":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m12 19-7-7 7-7\"></path><path d=\"M19 12H5\"></path></svg>","Bell":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10.268 21a2 2 0 0 0 3.464 0\"></path><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"></path></svg>","LockKeyhole":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"16\" r=\"1\"></circle><rect x=\"3\" y=\"10\" width=\"18\" height=\"12\" rx=\"2\"></rect><path d=\"M7 10V7a5 5 0 0 1 10 0v3\"></path></svg>","Sun":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><path d=\"M12 2v2\"></path><path d=\"M12 20v2\"></path><path d=\"m4.93 4.93 1.41 1.41\"></path><path d=\"m17.66 17.66 1.41 1.41\"></path><path d=\"M2 12h2\"></path><path d=\"M20 12h2\"></path><path d=\"m6.34 17.66-1.41 1.41\"></path><path d=\"m19.07 4.93-1.41 1.41\"></path></svg>","UserRound":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"5\"></circle><path d=\"M20 21a8 8 0 0 0-16 0\"></path></svg>","ChevronRight":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m9 18 6-6-6-6\"></path></svg>","Coffee":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10 2v2\"></path><path d=\"M14 2v2\"></path><path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\"></path><path d=\"M6 2v2\"></path></svg>","Sofa":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3\"></path><path d=\"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z\"></path><path d=\"M4 18v2\"></path><path d=\"M20 18v2\"></path><path d=\"M12 4v9\"></path></svg>","CookingPot":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 12h20\"></path><path d=\"M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8\"></path><path d=\"m4 8 16-4\"></path><path d=\"m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8\"></path></svg>","LampDesk":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z\"></path><path d=\"m14.207 4.793-3.414 3.414\"></path><path d=\"M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z\"></path><path d=\"m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18\"></path></svg>","Wind":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12.8 19.6A2 2 0 1 0 14 16H2\"></path><path d=\"M17.5 8a2.5 2.5 0 1 1 2 4H2\"></path><path d=\"M9.8 4.4A2 2 0 1 1 11 8H2\"></path></svg>","Clock3":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 6v6h4\"></path><circle cx=\"12\" cy=\"12\" r=\"10\"></circle></svg>"};

let grainURL;
function grainTexture() { return grainURL ??= (()=>{const c=document.createElement('canvas');c.height=c.width=254;const ctx=c.getContext('2d');const img=ctx.createImageData(254,254);let seed=726;for(let j=0;j<img.data.length;j+=4){seed=seed*16807%2147483647;img.data[j]=img.data[j+1]=img.data[j+2]=seed%256;img.data[j+3]=255}ctx.putImageData(img,0,0);return c.toDataURL()})(); }
function fill(k){if(!k)return 'none';if(typeof k==='string')return '#'+k;return (k.rad?'radial-gradient(ellipse closest-side,':'linear-gradient(to bottom,')+k.stops.map(([s,c,a=1])=>'#'+c+Math.round(255*a).toString(16).padStart(2,'0')+' '+(100*s)+'%').join(',')+')'}
function dom(a,p,show){
 const c=a.ref?parts[a.ref]:a,el=document.createElement(a.to?'button':'div');p.appendChild(el);el.dataset.name=a.name;
 Object.assign(el.style,{left:a.x+'px',top:a.y+'px',width:a.w+'px',height:a.h+'px',borderRadius:c.t==='ellipse'?'50%':(c.r||0)+'px',background:fill(c.col),opacity:c.a??1,overflow:c.clip?'hidden':'visible',boxShadow:c.stroke?'inset 0 0 0 '+(c.sw||1)+'px #'+c.stroke:'',transform:c.rot?'rotate('+(-c.rot)+'deg)':'',filter:c.blur?'blur('+c.blur+'px)':''});
 if(c.t==='grain')el.style.background='url('+grainTexture()+')';
 if(c.t==='icon'){el.innerHTML=svgs[c.key].replace(/currentColor/g,'#'+c.col);el.style.background='none'}
 if(c.t==='txt'){Object.assign(el.style,{fontSize:c.sz+'px',fontFamily:c.face==='serif'?'Georgia,serif':'"Segoe UI",sans-serif',fontWeight:c.face==='medium'?'600':'400',textAlign:c.align,letterSpacing:c.space+'px',lineHeight:c.lh+'px',color:'#'+c.col,background:'none',whiteSpace:'pre'});el.textContent=c.s;el.className='txt'}
 if(a.to){el.type='button';el.setAttribute('aria-label',a.name);el.dataset.target=a.to;el.onclick=()=>show(a.to)}
 let gap=c.gap||0,vert=c.flow==='VERTICAL',start=c.flow?((vert?c.h:c.w)-c.children.reduce((s,b)=>s+(vert?b.h:b.w),0)-(c.children.length-1)*gap)/2:0;
 for(const b of c.children){let item=b;if(c.flow){item={...b,x:vert?(c.w-b.w)/2:start,y:vert?start:(c.h-b.h)/2};start+=gap+(vert?b.h:b.w)}
 dom(item,el,show)}
 return el
}

export const labels = Object.fromEntries(Object.entries(shots).map(([id, shot]) => [id,shot.name.replace(/^\d+\s+/, '')]));
export function renderQuiet(host, id, navigate) {
  host.replaceChildren();
  dom(shots[id],host,navigate);
}
