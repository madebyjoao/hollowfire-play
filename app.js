(()=>{var Hx=Object.defineProperty;var hc=(i,e)=>{for(var t in e)Hx(i,t,{get:e[t],enumerable:!0})};var uc="0.2.1";var Fr={easy:{name:"Easy",hp:.65,dmg:.7,count:.8,drain:.7,reward:.7},normal:{name:"Normal",hp:1,dmg:1,count:1,drain:1,reward:1},hard:{name:"Hard",hp:1.3,dmg:1.25,count:1.15,drain:1.2,reward:1.6}},Mh=i=>i===1?40:28,rm=i=>46+Math.min(i,7)*4,Qt={hp:220,speed:4.3,dmg:18,rate:1.6,range:6.2,regen:4,respawn:6,nova:{cd:13,dmg:70,r:3.8,push:2.2,slow:2.5}},en={hut:{name:"Hut",desc:"Room for more villagers. They hide inside at night.",cost:[[20,0],[30,10],[50,25]],hp:[140,220,320],cap:[2,3,4]},torch:{name:"Lantern",desc:"Spreads light around it. Light burns and slows monsters.",cost:[[12,0],[20,8],[32,20]],hp:[70,110,160],light:[3.2,3.8,4.4]},tower:{name:"Watchtower",desc:"An archer shoots monsters in range.",cost:[[30,0],[35,15],[55,35]],hp:[160,240,340],dmg:[15,24,36],rate:[1,1.2,1.45],range:[7,7.6,8.2]},totem:{name:"Spirit Shrine",desc:"Chain lightning jumps between monsters.",cost:[[25,12],[35,25],[55,45]],hp:[130,200,290],dmg:[30,46,66],jumps:[3,4,5],every:[2.6,2.3,2],range:[5.5,6,6.5]},lodge:{name:"Lumber Mill",desc:"Villagers chop faster.",cost:[[25,0],[30,10],[45,25]],hp:[110,170,240],chop:[.3,.5,.75]},well:{name:"Ember Well",desc:"Slowly feeds the fire by itself.",cost:[[40,20],[45,35],[60,55]],hp:[120,180,260],fuel:[.25,.45,.7]}},am=["hut","torch","tower","totem","lodge","well"],ze=(()=>{let i=[];for(let e=0;e<6;e++){let t=e/6*Math.PI*2+Math.PI/6;i.push({x:Math.cos(t)*3.8,z:Math.sin(t)*3.8})}for(let e=0;e<10;e++){let t=e/10*Math.PI*2;i.push({x:Math.cos(t)*7.2,z:Math.sin(t)*7.2})}return i})(),Pn={hp:40,speed:2.3,chop:2.6,carry:4},wh=20,om=70,it={spider:{name:"Gloom Spider",hp:34,speed:3,dmg:5,rate:1.2,drain:.7,souls:1,r:.35,burn:1},husk:{name:"Ghoul",hp:110,speed:1.6,dmg:12,rate:.9,drain:1.4,souls:2,r:.45,burn:1},rogue:{name:"Bone Stalker",hp:75,speed:3.2,dmg:9,rate:1.4,drain:1.2,souls:2,r:.4,burn:1},caster:{name:"Grave Caster",hp:95,speed:1.7,dmg:13,rate:.6,drain:1.5,souls:3,r:.45,burn:1,ranged:5},shade:{name:"Shade",hp:62,speed:2.5,dmg:0,rate:0,drain:2.6,souls:3,r:.45,burn:2,fly:!0},wolf:{name:"Dire Wolf",hp:150,speed:3.7,dmg:14,rate:1.1,drain:2,souls:4,r:.55,burn:.8},brute:{name:"Bone Brute",hp:480,speed:1.25,dmg:28,rate:.8,drain:4,souls:8,r:.7,burn:.6,wreck:!0},fiend:{name:"Hollow Fiend",hp:300,speed:1.6,dmg:18,rate:.6,drain:3,souls:6,r:.8,burn:.6,ranged:4.4},colossus:{name:"Bone Colossus",hp:2300,speed:1,dmg:55,rate:.5,drain:10,souls:60,r:1.2,burn:.3,boss:!0,slam:2.2,wreck:!0},necro:{name:"The Pale Necromancer",hp:2600,speed:1.1,dmg:26,rate:.7,drain:10,souls:80,r:.8,burn:.3,boss:!0,ranged:5.5,raise:7},frost:{name:"Frostfang Golem",hp:3800,speed:.95,dmg:60,rate:.5,drain:12,souls:100,r:1.3,burn:.3,boss:!0,slam:2.6,chill:!0,wreck:!0},brood:{name:"Brood Mother",hp:4200,speed:1.05,dmg:45,rate:.6,drain:14,souls:150,r:1.5,burn:.3,boss:!0,spawn:6}},cm=3,lm=.68,Va=[{name:"Hollow Wood",theme:"wood",pool:["spider","husk","shade","brute","fiend"],bosses:{5:["colossus"],10:["brood"]}},{name:"Bone Marsh",theme:"marsh",pool:["spider","husk","rogue","caster","shade","wolf","brute"],bosses:{5:["necro"],10:["necro","colossus"]}},{name:"Frostfang",theme:"frost",pool:["wolf","rogue","caster","husk","shade","brute","fiend"],bosses:{5:["frost"],10:["frost","necro"]}}],Wa=Va.length*10,Gx=[0,3,3,4,4,4,5,5,6,6,7];function Nt(i){let e=Math.ceil(i/10),t=(i-1)%10+1,n=Va[e-1];return{n:i,c:e,k:t,chapter:n,name:`${e}-${t}`,nights:Gx[t],boss:n.bosses[t]||null,hpK:Math.pow(1.075,i-1),dmgK:Math.pow(1.05,i-1),countK:Math.min(1.35,1+.012*(i-1)),theme:n.theme}}var Vx={spider:1,husk:2.5,rogue:2,caster:3,shade:2.5,wolf:4,brute:10,fiend:8},Wx={spider:0,husk:0,rogue:0,caster:1.5,shade:2,wolf:2,brute:3,fiend:4},Xx=[{spider:.4,husk:.3,shade:.15,brute:.1,fiend:.05},{spider:.2,husk:.2,rogue:.2,caster:.1,shade:.1,wolf:.1,brute:.1},{wolf:.2,rogue:.2,caster:.15,husk:.15,shade:.1,brute:.1,fiend:.1}],sm={spider:[0,.75],husk:[.1,.8],rogue:[.05,.75],caster:[.2,.8],shade:[.2,.85],wolf:[.15,.8],brute:[.35,.8],fiend:[.25,.85]};function hm(i,e){let t=Nt(i),n=e+(t.k-1)*.1+(t.c-1)*.2,s=(14+24*n)*t.countK,r=[],a=Object.entries(Xx[t.c-1]).filter(([c])=>n>=Wx[c]),o=a.reduce((c,[,l])=>c+l,0);for(let[c,l]of a){let u=Math.round(s*l/o/Vx[c]);u>=1&&r.push({type:c,n:u,t0:sm[c][0],t1:sm[c][1]})}return t.boss&&e===t.nights&&t.boss.forEach((c,l)=>r.push({type:c,n:1,t0:.3+l*.15,t1:.3+l*.15})),r}var xt={bran:{name:"Bran",title:"the Woodsman",rar:"R",role:"melee",hp:420,dmg:24,rate:1.1,range:1.5,speed:3.4,cleave:1.3,skill:{id:"whirl",name:"Timber Whirl",desc:"Spins his axe, hitting everything close for 2.2x damage.",cd:9,k:2.2,r:2.3}},wren:{name:"Wren",title:"the Ranger",rar:"R",role:"ranged",hp:220,dmg:19,rate:1.3,range:7,speed:3.8,skill:{id:"volley",name:"Volley",desc:"Looses 5 arrows at once.",cd:8,n:5}},sly:{name:"Sly",title:"the Cutpurse",rar:"R",role:"melee",hp:260,dmg:12,rate:2.4,range:1.3,speed:4.2,crit:.25,skill:{id:"step",name:"Shadow Step",desc:"Vanishes and strikes the weakest monster in reach for 5x damage.",cd:7,k:5}},garrick:{name:"Garrick",title:"Shieldbearer",rar:"R",role:"tank",hp:700,dmg:18,rate:1,range:1.5,speed:3.2,cleave:1,skill:{id:"wall",name:"Shield Wall",desc:"Taunts monsters nearby and takes 40% less damage for 3 s.",cd:11,r:3.5,dur:3,cut:.4}},mira:{name:"Mira",title:"the Cleric",rar:"SR",role:"healer",hp:270,dmg:13,rate:1,range:6,speed:3.6,heal:28,skill:{id:"bless",name:"Blessing",desc:"Heals everyone nearby and feeds the fire 6 fuel.",cd:12,heal:60,fuel:6,r:4}},sable:{name:"Sable",title:"the Hexer",rar:"SR",role:"mage",hp:220,dmg:17,rate:.9,range:6.5,speed:3.5,splash:1.3,skill:{id:"hex",name:"Withering Hex",desc:"Curses an area: monsters are slowed 45% and take 30% more damage.",cd:11,r:3,dur:4.5}},corvin:{name:"Corvin",title:"Deadeye",rar:"SR",role:"ranged",hp:230,dmg:42,rate:.6,range:9,speed:3.6,pierce:!0,skill:{id:"deadeye",name:"Deadeye",desc:"A charged bolt that hits the toughest monster for 6x damage.",cd:9,k:6}},thorne:{name:"Thorne",title:"the Bramble Knight",rar:"SR",role:"melee",hp:520,dmg:18,rate:1,range:1.5,speed:3.3,cleave:1.1,poison:8,skill:{id:"bramble",name:"Bramble Field",desc:"Thorns spring up: monsters in them are slowed and poisoned.",cd:11,r:2.8,dur:5,dps:22}},elder:{name:"Elder Vael",title:"the Lorekeeper",rar:"SR",role:"mage",hp:240,dmg:16,rate:1,range:6.5,speed:3.4,splash:.9,skill:{id:"lore",name:"Old Lore",desc:"All heroes and the shaman attack 40% faster for 5 s.",cd:14,k:.4,dur:5}},kael:{name:"Kael",title:"the Black Knight",rar:"SSR",role:"tank",hp:980,dmg:32,rate:.9,range:1.7,speed:3.2,cleave:1.3,skill:{id:"oath",name:"Grave Oath",desc:"Taunts monsters nearby and takes half damage for 4 s.",cd:12,r:4.5,dur:4,cut:.5}},ember:{name:"Ember",title:"the Pyre Mage",rar:"SSR",role:"mage",hp:240,dmg:22,rate:1,range:7,speed:3.6,splash:1,burn:6,skill:{id:"meteor",name:"Cinder Meteor",desc:"Drops a meteor on the thickest crowd for 7x damage.",cd:12,k:7,r:2.6}},seraph:{name:"Seraph",title:"the Dawn Paladin",rar:"SSR",role:"tank",hp:820,dmg:26,rate:1,range:1.6,speed:3.3,cleave:1.2,aura:6,skill:{id:"holy",name:"Holy Light",desc:"Heals every ally 30% and burns undead nearby for 4x damage.",cd:13,k:4,r:4.2,heal:.3}},fenrir:{name:"Fenrir",title:"the Moon Wolf",rar:"SSR",role:"melee",hp:620,dmg:30,rate:1.6,range:1.5,speed:4.4,cleave:.9,steal:.2,skill:{id:"leap",name:"Savage Leap",desc:"Leaps onto the farthest monster and mauls everything around it for 3x.",cd:8,k:3,r:2.2}},mordra:{name:"Mordra",title:"the Necromancer",rar:"SSR",role:"summoner",hp:260,dmg:18,rate:1,range:6.5,speed:3.5,skill:{id:"raise",name:"Raise Dead",desc:"Raises 3 skeletons that fight for you for 14 s.",cd:14,n:3,dur:14,hp:140,dmg:14}},vex:{name:"Vex",title:"the Hellborn",rar:"SSR",role:"mage",hp:250,dmg:20,rate:1.1,range:7,speed:3.7,bounce:2,skill:{id:"hellfire",name:"Hellfire Rain",desc:"Eight fire strikes fall on monsters in the light for 3x damage each.",cd:11,n:8,k:3}}},gi=Object.keys(xt),um=10,xi=60,cs=6,Xa=[0,10,20,40,80,120],fc={R:10,SR:15,SSR:25},Or=(i=1,e=1)=>(1+.075*(i-1))*(1+.18*(e-1)),$a=i=>Math.round(40+18*Math.pow(i,1.45)),fm=new Set(["husk","rogue","caster","brute","colossus","necro","shade"]),qa=["C","R","E","L","M"],ja={C:"Common",R:"Rare",E:"Epic",L:"Legendary",M:"Mythic"},dc={C:"#9aa6b8",R:"#4aa3ff",E:"#b46bff",L:"#ffb020",M:"#ff4a6a"},zr={C:10,R:15,E:20,L:30,M:40},bi={weapon:{name:"Weapon",main:"dmg",vals:{C:8,R:15,E:25,L:40,M:60},names:["Rusted Blade","Hunter Steel","Moonsilver Edge","Hollowfire Fang","Eclipse Reaver"]},armor:{name:"Armor",main:"hp",vals:{C:10,R:18,E:30,L:48,M:70},names:["Patched Leather","Ringmail","Warden Plate","Spiritbark Mail","Starforged Aegis"]},helm:{name:"Shield",main:"hp",vals:{C:6,R:11,E:18,L:28,M:40},sub:"dmg",subv:{C:3,R:6,E:10,L:15,M:22},names:["Plank Shield","Iron Buckler","Warden Kite","Spiritbark Ward","Aegis of Ash"]},charm:{name:"Charm",main:"rate",vals:{C:4,R:7,E:11,L:16,M:22},sub:"cd",subv:{C:3,R:5,E:8,L:12,M:16},names:["Bone Charm","Ember Ring","Wisp Locket","Heart of the Hollow","Eye of Night"]}},Ya=i=>({gold:Math.round(120*Math.pow(i,1.35)),stones:2+Math.floor(i*1.2)});function pc(i){let e=bi[i.slot],t=1+.08*(i.lv-1),n={dmg:0,hp:0,rate:0,cd:0};return n[e.main]+=e.vals[i.rar]*t,e.sub&&(n[e.sub]+=e.subv[i.rar]*t),n}var gn={gems:300,gems10:2700,rates:{R:.62,SR:.31,SSR:.07},pity:30};function dm(i,e,t,n={dmg:0,hp:0,rate:0}){let s=xt[i],r=Or(e,t);return Math.round((s.hp*r*(1+n.hp/100)*.35+s.dmg*r*(1+n.dmg/100)*s.rate*(1+n.rate/100)*9)*{R:1,SR:1.12,SSR:1.25}[s.rar])}var Br=i=>{let e=(i-1)%10+1;return Math.round(600*Math.pow(1.115,i-1)*(e===10?1.4:e===5?1.1:1)/10)*10},Zs={roots:{name:"Deep Roots",desc:"+10 max fuel",max:5,base:600,grow:1.7},kindle:{name:"Kindling",desc:"+15 starting wood",max:5,base:400,grow:1.6},kin:{name:"Kinfolk",desc:"+1 starting villager",max:3,base:1200,grow:2.2},mastery:{name:"Spirit Mastery",desc:"+10% shaman damage",max:10,base:500,grow:1.45},axes:{name:"Sharp Axes",desc:"+8% chopping speed",max:5,base:450,grow:1.6},wards:{name:"Hearth Wards",desc:"+12% building health",max:5,base:450,grow:1.6},slot3:{name:"Third Hero",desc:"Bring a third hero",max:1,base:6e3,grow:1}},Ka=(i,e)=>Math.round(Zs[i].base*Math.pow(Zs[i].grow,e)/10)*10;function pm(i,e,t,n,s,r,a){let o=Fr[e].reward,c=t?1:.35*n/s,l={gold:Math.round((150+40*i)*o*c/5)*5,stones:Math.round((3+i*.4)*o*c),passXp:t?20+2*i:5,gems:0,scrolls:0,gear:0};return t&&r&&(l.gems=Nt(i).boss?120:40,Nt(i).k===10&&(l.scrolls=2)),t&&r&&e==="hard"&&(l.gems+=60),t&&(l.gear=1+(a>=3?1:0)),l}var Dh={};hc(Dh,{build:()=>Vr,canAfford:()=>vi,d2:()=>yn,debugSpawn:()=>lb,demolish:()=>Th,deserialize:()=>Lh,dist:()=>Mt,feed:()=>Gr,fireR:()=>ir,lights:()=>xc,newRun:()=>gc,nova:()=>Za,serialize:()=>Ih,setFollow:()=>Rh,skipDay:()=>Ah,starsOf:()=>Ch,update:()=>Ph,upgrade:()=>Ja,villagerCap:()=>bc});var tr=Math.PI*2,yn=(i,e,t,n)=>(i-t)*(i-t)+(e-n)*(e-n),Mt=(i,e,t,n)=>Math.sqrt(yn(i,e,t,n));function Ft(i){let e=i.rng=i.rng+1831565813|0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gc(i){let e=i.ups||{},t=i.stage||1,n=Nt(t),s={v:2,rng:(i.seed??Math.random()*1e9)|0,t:0,diff:i.diff||"normal",stage:t,nights:n.nights,theme:n.theme,night:1,phase:"day",pt:0,plen:Mh(1),fuelMax:100+10*(e.roots||0),fuel:0,wood:30+15*(e.kindle||0),souls:0,kills:0,mods:{sdmg:1+.1*(e.mastery||0),chop:1+.08*(e.axes||0),bhp:1+.12*(e.wards||0)},baseCap:3+(e.kin||0),haste:0,minFuelPct:1,ruins:0,campK:1,sh:{x:0,z:2.2,hp:Qt.hp,max:Qt.hp,at:0,nova:0,dead:0,vx:0,vz:0,face:0,hurtT:0,inv:0,chill:0},heroes:[],allies:[],vill:[],trees:[],plots:ze.map(()=>({b:null})),en:[],shots:[],zones:[],spawnQ:[],paths:[],won:!1,lost:!1,over:!1,nextId:1,ev:[]};s.fuel=Math.min(s.fuelMax,85);let r=(i.heroes||[]).reduce((o,c)=>o+(c.lv||1),0)/Math.max(1,(i.heroes||[]).length)||1;s.campK=1+.05*(r-1),s.mods.sdmg*=s.campK,s.sh.max=s.sh.hp=Qt.hp*s.campK,s.mods.bhp*=1+.03*(r-1),(i.heroes||[]).forEach((o,c)=>{let l=xt[o.id],u=Or(o.lv,o.stars),h=o.gm||{dmg:0,hp:0,rate:0,cd:0},f=c/Math.max(1,i.heroes.length)*tr+.6,m=l.hp*u*(1+h.hp/100);s.heroes.push({id:o.id,lv:o.lv||1,stars:o.stars||1,dm:u*(1+h.dmg/100),rk:1+h.rate/100,ck:1-h.cd/100,x:Math.cos(f)*2.2,z:Math.sin(f)*2.2,hp:m,max:m,at:0,cd:l.skill.cd*.5,ht:0,dead:0,follow:!1,taunt:0,face:f,st:"idle",slot:c,chill:0})});for(let o=0;o<s.baseCap;o++)xm(s,Math.cos(o*2.1)*1.8,Math.sin(o*2.1)*1.8);let a=0;for(;s.trees.length<150&&a++<4e3;){let o=5.2+Math.pow(Ft(s),.8)*(24-5.2),c=Ft(s)*tr,l=Math.cos(c)*o,u=Math.sin(c)*o;ze.some(h=>yn(h.x,h.z,l,u)<1.7*1.7)||s.trees.some(h=>yn(h.x,h.z,l,u)<1.3*1.3)||s.trees.push({x:l,z:u,wood:wh,regrow:0,s:.8+Ft(s)*.5,v:Math.floor(Ft(s)*6)})}return s}function xm(i,e,t){i.vill.push({id:i.nextId++,x:e,z:t,hp:Pn.hp,st:"idle",tree:-1,carry:0,t:0,home:-1,face:0,look:Math.floor(Ft(i)*3)})}var ir=i=>4.2+7*Math.max(0,i.fuel)/100;function xc(i){let e=[{x:0,z:0,r:ir(i),k:1}];return i.plots.forEach((t,n)=>{let s=t.b;s&&s.type==="torch"&&e.push({x:ze[n].x,z:ze[n].z,r:en.torch.light[s.lv-1],k:1.5})}),e}function nr(i,e,t){let n=0;for(let s of i)yn(s.x,s.z,e,t)<s.r*s.r&&s.k>n&&(n=s.k);return n}function bc(i){let e=i.baseCap;return i.plots.forEach(t=>{t.b&&t.b.type==="hut"&&(e+=en.hut.cap[t.b.lv-1])}),e}function Yx(i){let e=0;return i.plots.forEach(t=>{t.b&&t.b.type==="lodge"&&(e+=en.lodge.chop[t.b.lv-1])}),(1+e)*i.mods.chop}var Eh=i=>Fr[i.diff];function Gr(i){return i.over||i.wood<10||i.fuel>=i.fuelMax-.5?!1:(i.wood-=10,i.fuel=Math.min(i.fuelMax,i.fuel+10*1.5),i.ev.push({t:"feed"}),!0)}function vi(i,e){return i.wood>=e[0]&&i.souls>=e[1]}function Vr(i,e,t){let n=i.plots[e],s=en[t];if(!n||n.b||!s||i.over)return!1;let r=s.cost[0];if(!vi(i,r))return!1;i.wood-=r[0],i.souls-=r[1];let a=s.hp[0]*i.mods.bhp;return n.b={type:t,lv:1,hp:a,max:a,t:0,spent:r[0]},i.ev.push({t:"build",i:e,type:t}),!0}function Ja(i,e){let t=i.plots[e],n=t&&t.b;if(!n||n.lv>=3||i.over)return!1;let s=en[n.type],r=s.cost[n.lv];if(!vi(i,r))return!1;i.wood-=r[0],i.souls-=r[1],n.spent+=r[0],n.lv++;let a=s.hp[n.lv-1]*i.mods.bhp;return n.hp+=a-n.max,n.max=a,i.ev.push({t:"upgrade",i:e,type:n.type,lv:n.lv}),!0}function Th(i,e){let t=i.plots[e];return!t||!t.b?!1:(i.wood+=Math.floor(t.b.spent*.5),bm(i,e),t.b=null,i.ev.push({t:"demolish",i:e}),!0)}function Za(i){let e=i.sh,t=Qt.nova;if(e.dead>0||e.nova>0||i.over)return!1;e.nova=t.cd;for(let n of i.en){let s=Mt(e.x,e.z,n.x,n.z);if(!(s>t.r+n.r)){if(cn(i,n,t.dmg*i.mods.sdmg,"nova"),!it[n.type].boss&&s>.01){let r=t.push*(1-s/(t.r+n.r))+.6;n.x+=(n.x-e.x)/s*r,n.z+=(n.z-e.z)/s*r}n.slow=Math.max(n.slow,t.slow)}}return i.ev.push({t:"nova",x:e.x,z:e.z,r:t.r}),!0}function Ah(i){if(i.phase!=="day"||i.over)return!1;let e=i.plen-i.pt;return i.souls+=Math.floor(e/3),i.pt=i.plen,!0}function Rh(i,e,t){let n=i.heroes[e];n&&(n.follow=t)}function cn(i,e,t,n){if(!(e.hp<=0)&&(e.hex>0&&(t*=1.3),e.hp-=t,n!=="light"&&n!=="burn"&&n!=="poison"&&(e.flash=.1),e.hp<=0)){let s=it[e.type];i.souls+=s.souls,i.kills++,i.ev.push({t:"die",id:e.id,type:e.type,x:e.x,z:e.z,boss:!!s.boss,souls:s.souls})}}function Hr(i,e,t,n){if(e.k==="s"){let s=i.sh;if(s.dead>0||s.inv>0)return;s.hp-=t,s.hurtT=2,n&&(s.chill=2.5),i.ev.push({t:"hurt",k:"s"}),s.hp<=0&&(s.hp=0,s.dead=Qt.respawn,i.ev.push({t:"down",k:"s"}))}else if(e.k==="h"){let s=i.heroes[e.i];if(!s||s.dead>0)return;s.taunt>0&&(t*=1-(xt[s.id].skill.cut||0)),s.hp-=t,n&&(s.chill=2.5),i.ev.push({t:"hhurt",i:e.i}),s.hp<=0&&(s.hp=0,s.dead=um,i.ev.push({t:"down",k:"h",i:e.i}))}else if(e.k==="a"){let s=i.allies.find(r=>r.id===e.id);if(!s)return;s.hp-=t}else if(e.k==="v"){let s=i.vill.find(r=>r.id===e.id);if(!s)return;s.hp-=t,s.hp<=0&&(i.vill.splice(i.vill.indexOf(s),1),i.ev.push({t:"vdie",id:s.id,x:s.x,z:s.z}))}else if(e.k==="b"){let s=i.plots[e.p];if(!s.b)return;s.b.hp-=t,s.b.hitT=.15,s.b.hp<=0&&(bm(i,e.p),i.ruins++,i.ev.push({t:"ruin",i:e.p,type:s.b.type}),s.b=null)}else e.k==="f"&&(i.fuel-=t)}function bm(i,e){for(let t of i.vill)t.home===e&&(t.home=-1,t.st="idle",t.x=ze[e].x,t.z=ze[e].z)}function Sh(i,e){if(!e)return null;if(e.k==="s")return i.sh.dead>0?null:{x:i.sh.x,z:i.sh.z,r:.4};if(e.k==="h"){let t=i.heroes[e.i];return!t||t.dead>0?null:{x:t.x,z:t.z,r:.45}}if(e.k==="a"){let t=i.allies.find(n=>n.id===e.id);return!t||t.hp<=0?null:{x:t.x,z:t.z,r:.4}}if(e.k==="v"){let t=i.vill.find(n=>n.id===e.id);return!t||t.st==="home"?null:{x:t.x,z:t.z,r:.3}}return e.k==="b"?i.plots[e.p].b?{x:ze[e.p].x,z:ze[e.p].z,r:.9}:null:e.k==="f"?{x:0,z:0,r:1.1}:null}function Kx(i){i.phase="night",i.pt=0,i.plen=rm(i.night+(Nt(i.stage).k-1)*.3);let e=Eh(i);i.spawnQ=[];let t=i.night>=4||i.stage>10?3:2;i.paths=[];let n=Ft(i)*tr;for(let s=0;s<t;s++)i.paths.push(n+s/t*tr+(Ft(i)-.5)*.8);for(let s of hm(i.stage,i.night)){let r=it[s.type].boss?s.n:Math.max(1,Math.round(s.n*e.count));for(let a=0;a<r;a++){let o=r===1?s.t0:s.t0+(s.t1-s.t0)*(a/(r-1))+(Ft(i)-.5)*.03;i.spawnQ.push({type:s.type,at:Math.max(0,o)*i.plen,p:Math.floor(Ft(i)*i.paths.length)})}}i.spawnQ.sort((s,r)=>s.at-r.at),i.ev.push({t:"night",n:i.night,of:i.nights,paths:i.paths.slice(),boss:Nt(i.stage).boss&&i.night===i.nights?Nt(i.stage).boss:null})}function mc(i,e,t,n){let s=it[e],r=Eh(i),a=Nt(i.stage),o=s.hp*r.hp*(s.boss?Math.pow(a.hpK,.75):a.hpK),c={id:i.nextId++,type:e,x:t,z:n,r:s.r,hp:o,max:o,dk:a.dmgK,at:Ft(i),tgt:null,rt:Ft(i)*.5,slow:0,hex:0,burn:0,taunt:0,tauntBy:-1,sp:0,face:Math.atan2(-n,-t),flash:0,act:0};return i.en.push(c),s.boss&&i.ev.push({t:"boss",type:e,id:c.id}),c}function Jx(i){for(let n of i.en)it[n.type].boss||i.ev.push({t:"burnup",id:n.id,x:n.x,z:n.z,type:n.type});if(i.en=i.en.filter(n=>it[n.type].boss),i.shots=i.shots.filter(n=>n.team!=="e"),i.night>=i.nights){i.won=!0,i.over=!0,i.ev.push({t:"win"});return}i.night++,i.phase="day",i.pt=0,i.plen=Mh(i.night);for(let n of i.plots)n.b&&(n.b.hp=n.b.max);let e=bc(i),t=Math.min(2,e-i.vill.length);for(let n=0;n<t;n++)xm(i,(Ft(i)-.5)*2,(Ft(i)-.5)*2);t>0&&i.ev.push({t:"recruit",n:t});for(let n of i.vill)n.st==="home"&&(n.st="idle",n.home=-1);i.ev.push({t:"dawn",n:i.night,of:i.nights})}var Ch=i=>i.won?1+(i.minFuelPct>=.4?1:0)+(i.ruins===0?1:0):0;function Ph(i,e){if(i.over)return;i.t+=e,i.pt+=e;let t=xc(i),n=t[0].r;if(i.fuel-=(i.phase==="night"?.4:.22)*e,i.plots.forEach(s=>{s.b&&s.b.type==="well"&&(i.fuel=Math.min(i.fuelMax,i.fuel+en.well.fuel[s.b.lv-1]*e))}),i.fuel<=0){i.fuel=0,i.lost=!0,i.over=!0,i.ev.push({t:"lose"});return}if(i.phase==="night"&&(i.minFuelPct=Math.min(i.minFuelPct,i.fuel/i.fuelMax)),i.haste>0&&(i.haste-=e),i.phase==="day"&&i.pt>=i.plen)Kx(i);else if(i.phase==="night"){for(;i.spawnQ.length&&i.spawnQ[0].at<=i.pt;){let s=i.spawnQ.shift(),r=i.paths[s.p]+(Ft(i)-.5)*.7,a=21+Ft(i)*1.5;mc(i,s.type,Math.cos(r)*a,Math.sin(r)*a)}if(i.pt>=i.plen&&!i.spawnQ.length&&!i.en.some(s=>it[s.type].boss)&&(Jx(i),i.over))return}Zx(i,e,t),Qx(i,e,t,n),tb(i,e),nb(i,e,t),ib(i,e),rb(i,e,t),ob(i,e),cb(i,e);for(let s of i.trees)s.wood<=0&&(s.regrow+=e,s.regrow>=om&&(s.wood=wh,s.regrow=0));i.en.length&&(i.en=i.en.filter(s=>s.hp>0))}function er(i,e,t,n,s){let r=null,a=n*n;for(let o of i.en){if(o.hp<=0||s&&!s(o))continue;let c=yn(e,t,o.x,o.z);c<a&&(a=c,r=o)}return r}function ls(i,e,t,n,s,r){i.shots.push(Object.assign({x:e.x,z:e.z,tid:t.id,tx:t.x,tz:t.z,dmg:n,k:s,team:"p",spd:14,id:i.nextId++},r||{}))}function Zx(i,e,t){let n=i.sh;if(n.nova>0&&(n.nova-=e),n.dead>0){n.dead-=e,n.dead<=0&&(n.dead=0,n.hp=n.max,n.x=0,n.z=1.6,n.inv=2.5,i.ev.push({t:"respawn",k:"s"}));return}n.inv>0&&(n.inv-=e),n.chill>0&&(n.chill-=e);let s=Math.hypot(n.vx,n.vz);if(s>.01){let r=Math.min(1,s)*(n.chill>0?.6:1);n.x+=n.vx/s*r*Qt.speed*e,n.z+=n.vz/s*r*Qt.speed*e;let a=Math.hypot(n.x,n.z);a>20&&(n.x*=20/a,n.z*=20/a),a<1&&(n.x*=1/(a||1),n.z*=1/(a||1)),n.face=Math.atan2(n.vz,n.vx),n.moving=!0}else n.moving=!1;if(n.hurtT>0&&(n.hurtT-=e),nr(t,n.x,n.z)>0&&n.hurtT<=0&&(n.hp=Math.min(n.max,n.hp+Qt.regen*e)),n.at-=e*(i.haste>0?1.4:1),n.at<=0){let r=er(i,n.x,n.z,Qt.range);r&&(n.at=1/Qt.rate,ls(i,n,r,Qt.dmg*i.mods.sdmg,"skull"),n.moving||(n.face=Math.atan2(r.z-n.z,r.x-n.x)),n.cast=.3,i.ev.push({t:"cast",k:"s"}))}n.cast>0&&(n.cast-=e)}var mm=i=>i==="melee"||i==="tank";function Qx(i,e,t,n){let s=i.sh;i.heroes.forEach((r,a)=>{let o=xt[r.id];if(r.dead>0){r.dead-=e,r.dead<=0&&(r.dead=0,r.hp=r.max,r.x=Math.cos(a*2)*1.5,r.z=Math.sin(a*2)*1.5,i.ev.push({t:"respawn",k:"h",i:a}));return}if(r.taunt>0&&(r.taunt-=e),r.chill>0&&(r.chill-=e),nr(t,r.x,r.z)>0&&(r.hp=Math.min(r.max,r.hp+r.max*.012*e)),o.aura)for(let _ of[...i.heroes,s])_.dead<=0&&_!==r&&Mt(r.x,r.z,_.x,_.z)<3&&(_.hp=Math.min(_.max,_.hp+o.aura*r.dm*.3*e));let c,l;if(r.follow&&s.dead<=0){let _=s.face+Math.PI+(a-(i.heroes.length-1)/2)*.9;c=s.x+Math.cos(_)*1.4,l=s.z+Math.sin(_)*1.4}else{let _=a/i.heroes.length*tr+.6;c=Math.cos(_)*2.3,l=Math.sin(_)*2.3}let u=r.follow?c:0,h=r.follow?l:0,f=r.follow?7:n+2.5,m=er(i,r.x,r.z,30,_=>yn(u,h,_.x,_.z)<f*f),g=c,x=l,d=.15;m&&(g=m.x,x=m.z,d=mm(o.role)?o.range+m.r*.6:o.range*.85);let p=Mt(r.x,r.z,g,x);if(r.st="idle",p>d){let _=o.speed*(r.chill>0?.6:1)*e,v=Math.min(_,p-d)/p;r.x+=(g-r.x)*v,r.z+=(x-r.z)*v,r.face=Math.atan2(x-r.z,g-r.x),r.st="run"}if(o.role==="healer"&&(r.ht-=e,r.ht<=0)){let _=null,v=.92;for(let b of[...i.heroes,s]){if(b.dead>0||Mt(r.x,r.z,b.x,b.z)>o.range+1)continue;let R=b.hp/b.max;R<v&&(v=R,_=b)}_&&(_.hp=Math.min(_.max,_.hp+o.heal*r.dm),r.ht=3,i.ev.push({t:"heal",x:_.x,z:_.z}),r.act=.4)}if(r.at-=e*r.rk*(i.haste>0?1.4:1),m&&r.at<=0&&Mt(r.x,r.z,m.x,m.z)<=o.range+m.r+.1){r.at=1/o.rate,r.face=Math.atan2(m.z-r.z,m.x-r.x);let v=o.dmg*r.dm;if(o.crit&&Ft(i)<o.crit&&(v*=2),mm(o.role)){let b=0;for(let R of i.en)if(R===m||Mt(m.x,m.z,R.x,R.z)<(o.cleave||0)+R.r){let S=R===m?v:v*.6;cn(i,R,S,r.id),b+=S,o.poison&&(R.poison=3,R.poisonDps=o.poison*r.dm)}o.steal&&(r.hp=Math.min(r.max,r.hp+b*o.steal)),i.ev.push({t:"swing",i:a,x:m.x,z:m.z})}else o.role==="mage"?ls(i,r,m,v,r.id==="ember"||r.id==="vex"?"fire":r.id==="elder"?"arcane":"hex",{splash:o.splash,burn:o.burn||0,bounce:o.bounce||0}):o.role==="healer"?ls(i,r,m,v,"holy"):o.role==="summoner"?ls(i,r,m,v,"soul"):ls(i,r,m,v,r.id==="corvin"?"bolt":"arrow",{pierce:!!o.pierce,spd:18});i.ev.push({t:"hattack",i:a})}r.cd-=e,r.cd<=0&&(eb(i,r,a,m,t)?(r.cd=o.skill.cd*r.ck,i.ev.push({t:"skill",i:a,id:r.id,name:o.skill.name})):r.cd=.5)})}function eb(i,e,t,n,s){let r=xt[e.id],a=r.skill,o=e.dm,c=(u,h,f)=>i.en.filter(m=>m.hp>0&&Mt(u,h,m.x,m.z)<f+m.r),l=u=>u&&it[u.type].boss;switch(a.id){case"whirl":{let u=c(e.x,e.z,a.r);if(u.length<2&&!l(u[0]))return!1;for(let h of u)cn(i,h,r.dmg*o*a.k,e.id);return i.ev.push({t:"whirl",i:t,x:e.x,z:e.z,r:a.r}),!0}case"volley":{if(!n||Mt(e.x,e.z,n.x,n.z)>r.range+1)return!1;let u=c(e.x,e.z,r.range+1).sort((h,f)=>yn(e.x,e.z,h.x,h.z)-yn(e.x,e.z,f.x,f.z));for(let h=0;h<a.n;h++)ls(i,e,u[h%u.length],r.dmg*o,"arrow",{spd:18});return!0}case"step":{let u=c(e.x,e.z,5);if(!u.length)return!1;let h=u.sort((f,m)=>f.hp-m.hp)[0];return e.x=h.x-Math.cos(e.face)*.6,e.z=h.z-Math.sin(e.face)*.6,cn(i,h,r.dmg*o*a.k,e.id),i.ev.push({t:"blink",i:t,x:h.x,z:h.z}),!0}case"wall":case"oath":{let u=c(e.x,e.z,a.r);if(u.length<2&&!l(u[0]))return!1;e.taunt=a.dur;for(let h of u)h.taunt=a.dur,h.tauntBy=t;return i.ev.push({t:"oath",i:t,x:e.x,z:e.z,r:a.r}),!0}case"bless":{if(!(i.heroes.some(h=>h.dead<=0&&h.hp<h.max*.8)||i.sh.hp<i.sh.max*.8||i.fuel<i.fuelMax-8))return!1;for(let h of[...i.heroes,i.sh])h.dead<=0&&Mt(e.x,e.z,h.x,h.z)<a.r&&(h.hp=Math.min(h.max,h.hp+a.heal*o));for(let h of i.vill)Mt(e.x,e.z,h.x,h.z)<a.r&&(h.hp=Math.min(Pn.hp,h.hp+a.heal));return i.fuel=Math.min(i.fuelMax,i.fuel+a.fuel),i.ev.push({t:"grove",i:t,x:e.x,z:e.z,r:a.r}),!0}case"hex":return!n||c(n.x,n.z,a.r).length<2&&!l(n)?!1:(i.zones.push({k:"hex",x:n.x,z:n.z,r:a.r,t:a.dur}),i.ev.push({t:"hexzone",i:t,x:n.x,z:n.z,r:a.r,dur:a.dur}),!0);case"deadeye":{let u=c(e.x,e.z,r.range+1);if(!u.length)return!1;let h=u.sort((f,m)=>m.hp-f.hp)[0];return ls(i,e,h,r.dmg*o*a.k,"deadeye",{spd:26}),i.ev.push({t:"charge",i:t}),!0}case"bramble":return!n||c(n.x,n.z,a.r).length<2&&!l(n)?!1:(i.zones.push({k:"bramble",x:n.x,z:n.z,r:a.r,t:a.dur,dps:a.dps*o}),i.ev.push({t:"bramble",i:t,x:n.x,z:n.z,r:a.r,dur:a.dur}),!0);case"lore":return n?(i.haste=a.dur,i.ev.push({t:"lore",i:t,x:e.x,z:e.z}),!0):!1;case"meteor":{let u=null,h=0;for(let f of i.en){if(f.hp<=0||nr(s,f.x,f.z)===0&&Mt(e.x,e.z,f.x,f.z)>r.range+2)continue;let m=c(f.x,f.z,a.r).length+(l(f)?4:0);m>h&&(h=m,u=f)}return!u||h<3?!1:(i.zones.push({k:"meteor",x:u.x,z:u.z,r:a.r,t:.7,dmg:r.dmg*o*a.k}),i.ev.push({t:"meteor",i:t,x:u.x,z:u.z,r:a.r}),!0)}case"holy":{let u=i.heroes.some(f=>f.dead<=0&&f.hp<f.max*.75)||i.sh.hp<i.sh.max*.75,h=c(e.x,e.z,a.r).filter(f=>fm.has(f.type));if(!u&&h.length<3)return!1;for(let f of[...i.heroes,i.sh])f.dead<=0&&(f.hp=Math.min(f.max,f.hp+f.max*a.heal));for(let f of h)cn(i,f,r.dmg*o*a.k,e.id);return i.ev.push({t:"holy",i:t,x:e.x,z:e.z,r:a.r}),!0}case"leap":{let u=c(e.x,e.z,8);if(!u.length)return!1;let h=u.sort((f,m)=>yn(e.x,e.z,m.x,m.z)-yn(e.x,e.z,f.x,f.z))[0];e.x=h.x,e.z=h.z;for(let f of c(h.x,h.z,a.r))cn(i,f,r.dmg*o*a.k,e.id);return i.ev.push({t:"leap",i:t,x:h.x,z:h.z,r:a.r}),!0}case"raise":{if(!n)return!1;for(let u=0;u<a.n;u++){let h=e.face+(u-1)*.9;i.allies.push({id:i.nextId++,x:e.x+Math.cos(h)*1.2,z:e.z+Math.sin(h)*1.2,hp:a.hp*o,max:a.hp*o,dmg:a.dmg*o,t:a.dur,at:0,face:h,owner:t})}return i.ev.push({t:"raise",i:t,x:e.x,z:e.z}),!0}case"hellfire":{let u=i.en.filter(h=>h.hp>0&&nr(s,h.x,h.z)>0);if(u.length<2)return!1;for(let h=0;h<a.n;h++){let f=u[Math.floor(Ft(i)*u.length)];i.zones.push({k:"strike",x:f.x+(Ft(i)-.5),z:f.z+(Ft(i)-.5),r:1.2,t:.25+h*.12,dmg:r.dmg*o*a.k})}return i.ev.push({t:"hellfire",i:t}),!0}}return!1}function tb(i,e){for(let t of i.allies){if(t.t-=e,t.t<=0||t.hp<=0){t.hp=0,i.ev.push({t:"adie",id:t.id,x:t.x,z:t.z});continue}let n=er(i,t.x,t.z,9);if(t.moving=!1,n){let s=Mt(t.x,t.z,n.x,n.z),r=.8+n.r*.5;if(t.face=Math.atan2(n.z-t.z,n.x-t.x),s>r){let a=Math.min(2.8*e,s-r)/s;t.x+=(n.x-t.x)*a,t.z+=(n.z-t.z)*a,t.moving=!0}else t.at-=e,t.at<=0&&(t.at=1,cn(i,n,t.dmg,"ally"),i.ev.push({t:"aattack",id:t.id}))}}i.allies=i.allies.filter(t=>t.hp>0)}function nb(i,e,t){let n=i.phase==="night",s=Pn.chop/Yx(i),r=i.plots.map(a=>a.b&&a.b.type==="hut"?en.hut.cap[a.b.lv-1]:0);for(let a of i.vill)a.home>=0&&r[a.home]--;for(let a of i.vill){if(a.st==="home")continue;let o=(c,l,u)=>{let h=Mt(a.x,a.z,c,l);if(h<.15)return!0;let f=Math.min(u*e,h)/h;return a.x+=(c-a.x)*f,a.z+=(l-a.z)*f,a.face=Math.atan2(l-a.z,c-a.x),a.moving=!0,h<.3};if(a.moving=!1,n){if(a.carry>0&&(i.wood+=a.carry,a.carry=0),a.home<0){let c=r.findIndex(l=>l>0);c>=0&&(a.home=c,r[c]--)}if(a.home>=0){let c=ze[a.home];o(c.x,c.z,Pn.speed*1.4)?a.st="home":a.st="flee"}else{let c=a.id*2.4;a.st="flee",o(Math.cos(c)*1.5,Math.sin(c)*1.5,Pn.speed*1.4)}continue}if((a.st==="flee"||a.st==="home")&&(a.st="idle"),a.st==="idle"){if(a.carry>=Pn.carry){a.st="back";continue}let c=-1,l=1e9;if(i.trees.forEach((u,h)=>{if(u.wood<=0||nr(t,u.x,u.z)===0)return;let f=0;for(let g of i.vill)g.tree===h&&g!==a&&f++;if(f>=2)return;let m=yn(a.x,a.z,u.x,u.z)+f*9;m<l&&(l=m,c=h)}),c>=0)a.tree=c,a.st="go";else if(a.carry>0)a.st="back";else{let u=a.id*2.4;o(Math.cos(u)*1.7,Math.sin(u)*1.7,Pn.speed*.5)}}if(a.st==="go"){let c=i.trees[a.tree];if(!c||c.wood<=0||nr(t,c.x,c.z)===0){a.st="idle",a.tree=-1;continue}let l=Mt(a.x,a.z,c.x,c.z),u=c.x+(a.x-c.x)/(l||1)*.6,h=c.z+(a.z-c.z)/(l||1)*.6;o(u,h,Pn.speed)&&(a.st="chop",a.t=0)}if(a.st==="chop"){let c=i.trees[a.tree];if(!c||c.wood<=0){a.st=a.carry>0?"back":"idle",a.tree=-1;continue}a.face=Math.atan2(c.z-a.z,c.x-a.x),a.t+=e;let l=s/Pn.carry;for(;a.t>=l&&a.carry<Pn.carry&&c.wood>0;)a.t-=l,a.carry++,c.wood--,i.ev.push({t:"chop",j:a.tree}),c.wood<=0&&i.ev.push({t:"fell",j:a.tree});(a.carry>=Pn.carry||c.wood<=0)&&(a.st="back",a.tree=-1)}if(a.st==="back"){let c=Math.hypot(a.x,a.z)||1,l=a.x/c*1.7,u=a.z/c*1.7;o(l,u,Pn.speed)&&(i.wood+=a.carry,i.ev.push({t:"wood",n:a.carry,x:a.x,z:a.z}),a.carry=0,a.st="idle")}}}function ib(i,e){i.plots.forEach((t,n)=>{let s=t.b;if(!s)return;let r=ze[n],a=en[s.type],o=s.lv-1;if(s.hitT>0&&(s.hitT-=e),s.t-=e,!(s.t>0)){if(s.type==="tower"){let c=er(i,r.x,r.z,a.range[o]);c&&(s.t=1/a.rate[o],ls(i,{x:r.x,z:r.z},c,a.dmg[o]*i.campK,"tarrow",{spd:18,y:2.6}),s.face=Math.atan2(c.z-r.z,c.x-r.x),i.ev.push({t:"tshot",i:n}))}else if(s.type==="totem"){let c=er(i,r.x,r.z,a.range[o]);if(!c)return;s.t=a.every[o];let l=[{x:r.x,z:r.z}],u=new Set;for(let h=0;h<a.jumps[o]&&c;h++){u.add(c),l.push({x:c.x,z:c.z}),cn(i,c,a.dmg[o]*i.campK,"totem");let f=c;c=er(i,f.x,f.z,3.2,m=>!u.has(m))}i.ev.push({t:"chain",pts:l})}}})}function sb(i,e,t){if(t.fly)return{k:"f"};if(e.taunt>0&&e.tauntBy>=0){let o=i.heroes[e.tauntBy];if(o&&o.dead<=0)return{k:"h",i:e.tauntBy}}let n=t.boss?3.5:t.ranged?t.ranged:3,s=null,r=n*n,a=(o,c,l,u)=>{let h=yn(e.x,e.z,c,l)*u;h<r&&(r=h,s=o)};i.sh.dead<=0&&a({k:"s"},i.sh.x,i.sh.z,1),i.heroes.forEach((o,c)=>{o.dead<=0&&a({k:"h",i:c},o.x,o.z,o.taunt>0?.4:1)});for(let o of i.allies)a({k:"a",id:o.id},o.x,o.z,.9);for(let o of i.vill)o.st!=="home"&&a({k:"v",id:o.id},o.x,o.z,.8);return i.plots.forEach((o,c)=>{o.b&&a({k:"b",p:c},ze[c].x,ze[c].z,t.wreck?.35:1.1)}),s||{k:"f"}}function rb(i,e,t){let n=Eh(i);for(let r of i.en){if(r.hp<=0)continue;let a=it[r.type];r.flash>0&&(r.flash-=e),r.slow>0&&(r.slow-=e),r.taunt>0&&(r.taunt-=e),r.act>0&&(r.act-=e),r.hex=0;let o=0;for(let m of i.zones)yn(m.x,m.z,r.x,r.z)>=m.r*m.r||(m.k==="hex"?r.hex=1:m.k==="bramble"&&(o=1,cn(i,r,m.dps*e,"poison")));if(r.hp<=0)continue;let c=nr(t,r.x,r.z);if(c>0&&(cn(i,r,cm*c*a.burn*e,"light"),r.hp<=0)||r.burn>0&&(r.burn-=e,cn(i,r,(r.burnDps||5)*e,"burn"),r.hp<=0)||r.poison>0&&(r.poison-=e,cn(i,r,(r.poisonDps||4)*e,"poison"),r.hp<=0))continue;if(a.spawn&&(r.sp+=e,r.sp>=a.spawn)){r.sp=0;for(let m=0;m<4;m++){let g=Ft(i)*tr;mc(i,"spider",r.x+Math.cos(g)*1.6,r.z+Math.sin(g)*1.6)}i.ev.push({t:"brood",x:r.x,z:r.z})}if(a.raise&&(r.sp+=e,r.sp>=a.raise)){r.sp=0;for(let m=0;m<2;m++){let g=Ft(i)*tr;mc(i,"husk",r.x+Math.cos(g)*1.5,r.z+Math.sin(g)*1.5)}i.ev.push({t:"raiseE",id:r.id,x:r.x,z:r.z})}r.rt-=e,(r.rt<=0||!Sh(i,r.tgt))&&(r.rt=.5,r.tgt=sb(i,r,a));let l=Sh(i,r.tgt)||{x:0,z:0,r:1.1},u=a.ranged&&r.tgt.k!=="f"?a.ranged:r.r+l.r+.25,h=Mt(r.x,r.z,l.x,l.z),f=a.speed*(c>0?a.boss?.85:lm:1)*(r.slow>0?.6:1)*(r.hex?.55:1)*(o?.6:1);if(r.moving=!1,h>u){let m=Math.min(f*e,h-u)/h;r.x+=(l.x-r.x)*m,r.z+=(l.z-r.z)*m,r.face=Math.atan2(l.z-r.z,l.x-r.x),r.moving=!0}else if(r.face=Math.atan2(l.z-r.z,l.x-r.x),r.tgt.k==="f"?(i.fuel-=a.drain*n.drain*e,r.draining=!0):r.draining=!1,r.at-=e,a.rate>0&&r.at<=0&&r.tgt.k!=="f"){r.at=1/a.rate,r.act=.4;let m=a.dmg*n.dmg*r.dk;a.ranged?i.shots.push({x:r.x,z:r.z,tx:l.x,tz:l.z,ref:r.tgt,dmg:m,k:r.type==="necro"||r.type==="caster"?"esoul":"efire",team:"e",spd:9,id:i.nextId++}):a.slam?(i.ev.push({t:"slam",x:l.x,z:l.z,r:a.slam,chill:!!a.chill}),ab(i,l.x,l.z,a.slam,m,a.chill)):Hr(i,r.tgt,m),i.ev.push({t:"eattack",id:r.id})}}let s=i.en.length;for(let r=0;r<s;r++){let a=i.en[r];if(!it[a.type].fly)for(let o=r+1;o<s;o++){let c=i.en[o];if(it[c.type].fly)continue;let l=c.x-a.x,u=c.z-a.z,h=a.r+c.r,f=l*l+u*u;if(f>h*h||f<1e-6)continue;let m=Math.sqrt(f),g=(h-m)*.5,x=it[a.type].boss?.05:.5,d=it[c.type].boss?.05:.5;a.x-=l/m*g*x*2,a.z-=u/m*g*x*2,c.x+=l/m*g*d*2,c.z+=u/m*g*d*2}}}function ab(i,e,t,n,s,r){i.sh.dead<=0&&Mt(e,t,i.sh.x,i.sh.z)<n&&Hr(i,{k:"s"},s,r),i.heroes.forEach((a,o)=>{a.dead<=0&&Mt(e,t,a.x,a.z)<n&&Hr(i,{k:"h",i:o},s,r)});for(let a of i.allies)Mt(e,t,a.x,a.z)<n&&(a.hp-=s);for(let a of i.vill.slice())a.st!=="home"&&Mt(e,t,a.x,a.z)<n&&Hr(i,{k:"v",id:a.id},s);i.plots.forEach((a,o)=>{a.b&&Mt(e,t,ze[o].x,ze[o].z)<n+.6&&Hr(i,{k:"b",p:o},s)})}function ob(i,e){let t=[];for(let n of i.shots){if(n.team==="p"){let o=i.en.find(c=>c.id===n.tid&&c.hp>0);o&&(n.tx=o.x,n.tz=o.z)}else{let o=Sh(i,n.ref);o&&(n.tx=o.x,n.tz=o.z)}let s=Mt(n.x,n.z,n.tx,n.tz),r=n.spd*e;if(s>r+.05){n.x+=(n.tx-n.x)/s*r,n.z+=(n.tz-n.z)/s*r,t.push(n);continue}if(n.x=n.tx,n.z=n.tz,n.team==="e"){Hr(i,n.ref,n.dmg),i.ev.push({t:"ehit",x:n.x,z:n.z,k:n.k});continue}let a=i.en.find(o=>o.id===n.tid&&o.hp>0);if(n.splash)for(let o of i.en)o.hp>0&&Mt(n.x,n.z,o.x,o.z)<n.splash+o.r&&(cn(i,o,o===a?n.dmg:n.dmg*.6,n.k),n.burn&&(o.burn=3,o.burnDps=n.burn));else if(a&&(cn(i,a,n.dmg,n.k),n.pierce)){let o=0;for(let c of i.en)c===a||c.hp<=0||o>=2||Mt(a.x,a.z,c.x,c.z)<1.8&&(cn(i,c,n.dmg*.7,n.k),o++)}if(n.bounce>0&&a){let o=er(i,n.x,n.z,3.5,c=>c!==a);o&&t.push(Object.assign({},n,{tid:o.id,tx:o.x,tz:o.z,bounce:n.bounce-1,dmg:n.dmg*.8,splash:0,id:i.nextId++}))}i.ev.push({t:"hit",x:n.x,z:n.z,k:n.k})}i.shots=t}function cb(i,e){for(let t of i.zones)if(t.t-=e,(t.k==="meteor"||t.k==="strike")&&t.t<=0&&!t.done){t.done=!0;for(let n of i.en)n.hp>0&&Mt(t.x,t.z,n.x,n.z)<t.r+n.r&&(cn(i,n,t.dmg,t.k),t.k==="meteor"&&(n.burn=3,n.burnDps=8));i.ev.push({t:"boom",x:t.x,z:t.z,r:t.r,small:t.k==="strike"})}i.zones=i.zones.filter(t=>t.t>0)}function lb(i,e,t,n){return mc(i,e,t,n)}function Ih(i){let e=Object.assign({},i);return e.ev=[],JSON.stringify(e)}function Lh(i){let e=JSON.parse(i);return e.ev=[],e.v!==2?null:e}var Kd={};hc(Kd,{HERO_LOOK:()=>zs,_debug:()=>wS,charsFor:()=>Kl,events:()=>$d,getZoom:()=>Ql,heroChar:()=>aS,heroRig:()=>V0,info:()=>MS,init:()=>Xd,pick:()=>Yd,prepare:()=>zo,render:()=>qd,select:()=>Jl,setQuality:()=>jd,setState:()=>Bo,setZoom:()=>Zl,shamanRig:()=>W0,toScreen:()=>eh});var hb=0,vm=1,ub=2;var Fg=1,Af=2,Fi=3,wi=0,Mn=1,ii=2,Mi=0,bs=1,pr=2,_m=3,ym=4,fb=5,ur=100,db=101,pb=102,mb=103,gb=104,xb=200,bb=201,vb=202,_b=203,fu=204,du=205,yb=206,Mb=207,wb=208,Sb=209,Eb=210,Tb=211,Ab=212,Rb=213,Cb=214,pu=0,mu=1,gu=2,fa=3,xu=4,bu=5,vu=6,_u=7,Rf=0,Pb=1,Ib=2,vs=0,Cf=1,Pf=2,If=3,Ao=4,Lb=5,Lf=6,Df=7,Mm="attached",Db="detached",Og=300,da=301,pa=302,yu=303,Mu=304,Cl=306,Hi=1e3,Oi=1001,po=1002,jt=1003,kf=1004;var ra=1005;var fn=1006,lo=1007;var yi=1008;var Gi=1009,zg=1010,Bg=1011,mo=1012,Uf=1013,mr=1014,ri=1015,Nn=1016,Nf=1017,Ff=1018,ma=1020,Hg=35902,Gg=1021,Vg=1022,Wn=1023,Wg=1024,Xg=1025,la=1026,ga=1027,Of=1028,zf=1029,$g=1030,Bf=1031;var Hf=1033,$c=33776,qc=33777,jc=33778,Yc=33779,wu=35840,Su=35841,Eu=35842,Tu=35843,Au=36196,Ru=37492,Cu=37496,Pu=37808,Iu=37809,Lu=37810,Du=37811,ku=37812,Uu=37813,Nu=37814,Fu=37815,Ou=37816,zu=37817,Bu=37818,Hu=37819,Gu=37820,Vu=37821,Kc=36492,Wu=36494,Xu=36495,qg=36283,$u=36284,qu=36285,ju=36286,Pl=2200,kb=2201,Ub=2202,xa=2300,ba=2301,kh=2302,aa=2400,oa=2401,Jc=2402,Gf=2500,Nb=2501,jg=0,Il=1,Ro=2,Fb=3200,Ob=3201;var Vf=0,zb=1,gs="",Tt="srgb",pn="srgb-linear",Ll="linear",at="srgb";var Wr=7680;var wm=519,Bb=512,Hb=513,Gb=514,Yg=515,Vb=516,Wb=517,Xb=518,$b=519,Yu=35044,Kg=35048;var Sm="300 es",zi=2e3,Zc=2001,Vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Em=1234567,ho=Math.PI/180,va=180/Math.PI;function ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function un(i,e,t){return Math.max(e,Math.min(t,i))}function Wf(i,e){return(i%e+e)%e}function qb(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function jb(i,e,t){return i!==e?(t-i)/(e-i):0}function uo(i,e,t){return(1-t)*i+t*e}function Yb(i,e,t,n){return uo(i,e,1-Math.exp(-t*n))}function Kb(i,e=1){return e-Math.abs(Wf(i,e*2)-e)}function Jb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Zb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ev(i,e){return i+Math.random()*(e-i)}function tv(i){return i*(.5-Math.random())}function nv(i){i!==void 0&&(Em=i);let e=Em+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function iv(i){return i*ho}function sv(i){return i*va}function rv(i){return(i&i-1)===0&&i!==0}function av(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ov(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cv(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*f,o*l);break;case"YZY":i.set(c*f,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*f,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*m,o*l);break;case"YXY":i.set(c*m,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*m,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function si(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Jg={DEG2RAD:ho,RAD2DEG:va,generateUUID:ai,clamp:un,euclideanModulo:Wf,mapLinear:qb,inverseLerp:jb,lerp:uo,damp:Yb,pingpong:Kb,smoothstep:Jb,smootherstep:Zb,randInt:Qb,randFloat:ev,randFloatSpread:tv,seededRandom:nv,degToRad:iv,radToDeg:sv,isPowerOfTwo:rv,ceilPowerOfTwo:av,floorPowerOfTwo:ov,setQuaternionFromProperEuler:cv,normalize:lt,denormalize:si},Se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],m=n[5],g=n[8],x=s[0],d=s[3],p=s[6],_=s[1],v=s[4],b=s[7],R=s[2],S=s[5],A=s[8];return r[0]=a*x+o*_+c*R,r[3]=a*d+o*v+c*S,r[6]=a*p+o*b+c*A,r[1]=l*x+u*_+h*R,r[4]=l*d+u*v+h*S,r[7]=l*p+u*b+h*A,r[2]=f*x+m*_+g*R,r[5]=f*d+m*v+g*S,r[8]=f*p+m*b+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,m=l*r-a*c,g=t*h+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=m*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Uh.makeScale(e,t)),this}rotate(e){return this.premultiply(Uh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uh=new Ne;function Zg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lv(){let i=go("canvas");return i.style.display="block",i}var Tm={};function oo(i){i in Tm||(Tm[i]=!0,console.warn(i))}function hv(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function uv(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function fv(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var He={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===at&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===at&&(i.r=ha(i.r),i.g=ha(i.g),i.b=ha(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gs?Ll:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ha(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Am=[.64,.33,.3,.6,.15,.06],Rm=[.2126,.7152,.0722],Cm=[.3127,.329],Pm=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Im=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);He.define({[pn]:{primaries:Am,whitePoint:Cm,transfer:Ll,toXYZ:Pm,fromXYZ:Im,luminanceCoefficients:Rm,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:Am,whitePoint:Cm,transfer:at,toXYZ:Pm,fromXYZ:Im,luminanceCoefficients:Rm,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}});var Xr,Ku=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Xr===void 0&&(Xr=go("canvas")),Xr.width=e.width,Xr.height=e.height;let n=Xr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Xr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=go("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dv=0,Qc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nh(s[a].image)):r.push(Nh(s[a]))}else r=Nh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ku.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pv=0,Yt=class i extends Vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=fn,a=yi,o=Wn,c=Gi,l=i.DEFAULT_ANISOTROPY,u=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=ai(),this.name="",this.source=new Qc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Og)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hi:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hi:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Og;Yt.DEFAULT_ANISOTROPY=1;var et=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],m=c[5],g=c[9],x=c[2],d=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+d)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,b=(m+1)/2,R=(p+1)/2,S=(u+f)/4,A=(h+x)/4,C=(g+d)/4;return v>b&&v>R?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=A/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=C/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=C/r),this.set(n,s,r,t),this}let _=Math.sqrt((d-g)*(d-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ju=class extends Vi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Yt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Qc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Ju{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},el=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zu=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],m=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==f||l!==m||u!==g){let d=1-o,p=c*f+l*m+u*g+h*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let R=Math.sqrt(v),S=Math.atan2(R,p*_);d=Math.sin(d*S)/R,o=Math.sin(o*S)/R}let b=o*_;if(c=c*d+f*b,l=l*d+m*b,u=u*d+g*b,h=h*d+x*b,d===1-o){let R=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=R,l*=R,u*=R,h*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*m-l*f,e[t+1]=c*g+u*f+l*h-o*m,e[t+2]=l*g+u*m+o*f-c*h,e[t+3]=u*g-o*h-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),f=c(n/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*m*g,this._y=l*m*h-f*u*g,this._z=l*u*g+f*m*h,this._w=l*u*h-f*m*g;break;case"YXZ":this._x=f*u*h+l*m*g,this._y=l*m*h-f*u*g,this._z=l*u*g-f*m*h,this._w=l*u*h+f*m*g;break;case"ZXY":this._x=f*u*h-l*m*g,this._y=l*m*h+f*u*g,this._z=l*u*g+f*m*h,this._w=l*u*h-f*m*g;break;case"ZYX":this._x=f*u*h-l*m*g,this._y=l*m*h+f*u*g,this._z=l*u*g-f*m*h,this._w=l*u*h+f*m*g;break;case"YZX":this._x=f*u*h+l*m*g,this._y=l*m*h+f*u*g,this._z=l*u*g-f*m*h,this._w=l*u*h-f*m*g;break;case"XZY":this._x=f*u*h-l*m*g,this._y=l*m*h-f*u*g,this._z=l*u*g+f*m*h,this._w=l*u*h+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>h){let m=2*Math.sqrt(1+n-o-h);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>h){let m=2*Math.sqrt(1+o-n-h);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(un(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fh.copy(this).projectOnVector(e),this.sub(Fh)}reflect(e){return this.sub(Fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fh=new I,Lm=new dn,Rt=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vc.copy(n.boundingBox)),vc.applyMatrix4(e.matrixWorld),this.union(vc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qa),_c.subVectors(this.max,Qa),$r.subVectors(e.a,Qa),qr.subVectors(e.b,Qa),jr.subVectors(e.c,Qa),hs.subVectors(qr,$r),us.subVectors(jr,qr),sr.subVectors($r,jr);let t=[0,-hs.z,hs.y,0,-us.z,us.y,0,-sr.z,sr.y,hs.z,0,-hs.x,us.z,0,-us.x,sr.z,0,-sr.x,-hs.y,hs.x,0,-us.y,us.x,0,-sr.y,sr.x,0];return!Oh(t,$r,qr,jr,_c)||(t=[1,0,0,0,1,0,0,0,1],!Oh(t,$r,qr,jr,_c))?!1:(yc.crossVectors(hs,us),t=[yc.x,yc.y,yc.z],Oh(t,$r,qr,jr,_c))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ii=[new I,new I,new I,new I,new I,new I,new I,new I],Qn=new I,vc=new Rt,$r=new I,qr=new I,jr=new I,hs=new I,us=new I,sr=new I,Qa=new I,_c=new I,yc=new I,rr=new I;function Oh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rr.fromArray(i,r);let o=s.x*Math.abs(rr.x)+s.y*Math.abs(rr.y)+s.z*Math.abs(rr.z),c=e.dot(rr),l=t.dot(rr),u=n.dot(rr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var mv=new Rt,eo=new I,zh=new I,Dn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):mv.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(eo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(zh)),this.expandByPoint(eo.copy(e.center).sub(zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Li=new I,Bh=new I,Mc=new I,fs=new I,Hh=new I,wc=new I,Gh=new I,gr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bh.copy(e).add(t).multiplyScalar(.5),Mc.copy(t).sub(e).normalize(),fs.copy(this.origin).sub(Bh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Mc),o=fs.dot(this.direction),c=-fs.dot(Mc),l=fs.lengthSq(),u=Math.abs(1-a*a),h,f,m,g;if(u>0)if(h=a*c-o,f=a*o-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,m=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),m=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),m=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Bh).addScaledVector(Mc,f),m}intersectSphere(e,t){Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,s,r){Hh.subVectors(t,e),wc.subVectors(n,e),Gh.crossVectors(Hh,wc);let a=this.direction.dot(Gh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fs.subVectors(this.origin,e);let c=o*this.direction.dot(wc.crossVectors(fs,wc));if(c<0)return null;let l=o*this.direction.dot(Hh.cross(fs));if(l<0||c+l>a)return null;let u=-o*fs.dot(Gh);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class i{constructor(e,t,n,s,r,a,o,c,l,u,h,f,m,g,x,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,f,m,g,x,d)}set(e,t,n,s,r,a,o,c,l,u,h,f,m,g,x,d){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=m,p[7]=g,p[11]=x,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Yr.setFromMatrixColumn(e,0).length(),r=1/Yr.setFromMatrixColumn(e,1).length(),a=1/Yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,m=a*h,g=o*u,x=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=m+g*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=g+m*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,m=c*h,g=l*u,x=l*h;t[0]=f+x*o,t[4]=g*o-m,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=m*o-g,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,m=c*h,g=l*u,x=l*h;t[0]=f-x*o,t[4]=-a*h,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,m=a*h,g=o*u,x=o*h;t[0]=c*u,t[4]=g*l-m,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=m*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,m=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=x-f*h,t[8]=g*h+m,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=m*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*c,m=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=a*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gv,e,xv)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),ds.crossVectors(n,In),ds.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),ds.crossVectors(n,In)),ds.normalize(),Sc.crossVectors(In,ds),s[0]=ds.x,s[4]=Sc.x,s[8]=In.x,s[1]=ds.y,s[5]=Sc.y,s[9]=In.y,s[2]=ds.z,s[6]=Sc.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],m=n[13],g=n[2],x=n[6],d=n[10],p=n[14],_=n[3],v=n[7],b=n[11],R=n[15],S=s[0],A=s[4],C=s[8],E=s[12],M=s[1],P=s[5],H=s[9],B=s[13],W=s[2],K=s[6],X=s[10],te=s[14],V=s[3],oe=s[7],de=s[11],Ee=s[15];return r[0]=a*S+o*M+c*W+l*V,r[4]=a*A+o*P+c*K+l*oe,r[8]=a*C+o*H+c*X+l*de,r[12]=a*E+o*B+c*te+l*Ee,r[1]=u*S+h*M+f*W+m*V,r[5]=u*A+h*P+f*K+m*oe,r[9]=u*C+h*H+f*X+m*de,r[13]=u*E+h*B+f*te+m*Ee,r[2]=g*S+x*M+d*W+p*V,r[6]=g*A+x*P+d*K+p*oe,r[10]=g*C+x*H+d*X+p*de,r[14]=g*E+x*B+d*te+p*Ee,r[3]=_*S+v*M+b*W+R*V,r[7]=_*A+v*P+b*K+R*oe,r[11]=_*C+v*H+b*X+R*de,r[15]=_*E+v*B+b*te+R*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],m=e[14],g=e[3],x=e[7],d=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*o*f+n*l*f+s*o*m-n*c*m)+x*(+t*c*m-t*l*f+r*a*f-s*a*m+s*l*u-r*c*u)+d*(+t*l*h-t*o*m-r*a*h+n*a*m+r*o*u-n*l*u)+p*(-s*o*u-t*c*h+t*o*f+s*a*h-n*a*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],m=e[11],g=e[12],x=e[13],d=e[14],p=e[15],_=h*d*l-x*f*l+x*c*m-o*d*m-h*c*p+o*f*p,v=g*f*l-u*d*l-g*c*m+a*d*m+u*c*p-a*f*p,b=u*x*l-g*h*l+g*o*m-a*x*m-u*o*p+a*h*p,R=g*h*c-u*x*c-g*o*f+a*x*f+u*o*d-a*h*d,S=t*_+n*v+s*b+r*R;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=_*A,e[1]=(x*f*r-h*d*r-x*s*m+n*d*m+h*s*p-n*f*p)*A,e[2]=(o*d*r-x*c*r+x*s*l-n*d*l-o*s*p+n*c*p)*A,e[3]=(h*c*r-o*f*r-h*s*l+n*f*l+o*s*m-n*c*m)*A,e[4]=v*A,e[5]=(u*d*r-g*f*r+g*s*m-t*d*m-u*s*p+t*f*p)*A,e[6]=(g*c*r-a*d*r-g*s*l+t*d*l+a*s*p-t*c*p)*A,e[7]=(a*f*r-u*c*r+u*s*l-t*f*l-a*s*m+t*c*m)*A,e[8]=b*A,e[9]=(g*h*r-u*x*r-g*n*m+t*x*m+u*n*p-t*h*p)*A,e[10]=(a*x*r-g*o*r+g*n*l-t*x*l-a*n*p+t*o*p)*A,e[11]=(u*o*r-a*h*r-u*n*l+t*h*l+a*n*m-t*o*m)*A,e[12]=R*A,e[13]=(u*x*s-g*h*s+g*n*f-t*x*f-u*n*d+t*h*d)*A,e[14]=(g*o*s-a*x*s-g*n*c+t*x*c+a*n*d-t*o*d)*A,e[15]=(a*h*s-u*o*s+u*n*c-t*h*c-a*n*f+t*o*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,m=r*u,g=r*h,x=a*u,d=a*h,p=o*h,_=c*l,v=c*u,b=c*h,R=n.x,S=n.y,A=n.z;return s[0]=(1-(x+p))*R,s[1]=(m+b)*R,s[2]=(g-v)*R,s[3]=0,s[4]=(m-b)*S,s[5]=(1-(f+p))*S,s[6]=(d+_)*S,s[7]=0,s[8]=(g+v)*A,s[9]=(d-_)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Yr.set(s[0],s[1],s[2]).length(),a=Yr.set(s[4],s[5],s[6]).length(),o=Yr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ei.copy(this);let l=1/r,u=1/a,h=1/o;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,t.setFromRotationMatrix(ei),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=zi){let c=this.elements,l=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),m,g;if(o===zi)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Zc)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=zi){let c=this.elements,l=1/(t-e),u=1/(n-s),h=1/(a-r),f=(t+e)*l,m=(n+s)*u,g,x;if(o===zi)g=(a+r)*h,x=-2*h;else if(o===Zc)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yr=new I,ei=new Pe,gv=new I(0,0,0),xv=new I(1,1,1),ds=new I,Sc=new I,In=new I,Dm=new Pe,km=new dn,kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(un(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return km.setFromEuler(this),this.setFromQuaternion(km,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bv=0,Um=new I,Kr=new dn,Di=new Pe,Ec=new I,to=new I,vv=new I,_v=new dn,Nm=new I(1,0,0),Fm=new I(0,1,0),Om=new I(0,0,1),zm={type:"added"},yv={type:"removed"},Jr={type:"childadded",child:null},Vh={type:"childremoved",child:null},Ct=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new kn,n=new dn,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Ne}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(Nm,e)}rotateY(e){return this.rotateOnAxis(Fm,e)}rotateZ(e){return this.rotateOnAxis(Om,e)}translateOnAxis(e,t){return Um.copy(e).applyQuaternion(this.quaternion),this.position.add(Um.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nm,e)}translateY(e){return this.translateOnAxis(Fm,e)}translateZ(e){return this.translateOnAxis(Om,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ec.copy(e):Ec.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(to,Ec,this.up):Di.lookAt(Ec,to,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),Kr.setFromRotationMatrix(Di),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zm),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yv),Vh.child=e,this.dispatchEvent(Vh),Vh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zm),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,vv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,_v,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ct.DEFAULT_UP=new I(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new I,ki=new I,Wh=new I,Ui=new I,Zr=new I,Qr=new I,Bm=new I,Xh=new I,$h=new I,qh=new I,jh=new et,Yh=new et,Kh=new et,fr=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),ki.subVectors(n,t),Wh.subVectors(e,t);let a=ti.dot(ti),o=ti.dot(ki),c=ti.dot(Wh),l=ki.dot(ki),u=ki.dot(Wh),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,m=(l*c-o*u)*f,g=(a*u-o*c)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ui.x),c.addScaledVector(a,Ui.y),c.addScaledVector(o,Ui.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return jh.setScalar(0),Yh.setScalar(0),Kh.setScalar(0),jh.fromBufferAttribute(e,t),Yh.fromBufferAttribute(e,n),Kh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(jh,r.x),a.addScaledVector(Yh,r.y),a.addScaledVector(Kh,r.z),a}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),ki.subVectors(e,t),ti.cross(ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ti.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Zr.subVectors(s,n),Qr.subVectors(r,n),Xh.subVectors(e,n);let c=Zr.dot(Xh),l=Qr.dot(Xh);if(c<=0&&l<=0)return t.copy(n);$h.subVectors(e,s);let u=Zr.dot($h),h=Qr.dot($h);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(Zr,a);qh.subVectors(e,r);let m=Zr.dot(qh),g=Qr.dot(qh);if(g>=0&&m<=g)return t.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Qr,o);let d=u*g-m*h;if(d<=0&&h-u>=0&&m-g>=0)return Bm.subVectors(r,s),o=(h-u)/(h-u+(m-g)),t.copy(s).addScaledVector(Bm,o);let p=1/(d+x+f);return a=x*p,o=f*p,t.copy(n).addScaledVector(Zr,a).addScaledVector(Qr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},Tc={h:0,s:0,l:0};function Jh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=He.workingColorSpace){return this.r=e,this.g=t,this.b=n,He.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=He.workingColorSpace){if(e=Wf(e,1),t=un(t,0,1),n=un(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Jh(a,r,e+1/3),this.g=Jh(a,r,e),this.b=Jh(a,r,e-1/3)}return He.toWorkingColorSpace(this,s),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=Qg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=ha(e.r),this.g=ha(e.g),this.b=ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return He.fromWorkingColorSpace(hn.copy(this),e),Math.round(un(hn.r*255,0,255))*65536+Math.round(un(hn.g*255,0,255))*256+Math.round(un(hn.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.fromWorkingColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=He.workingColorSpace){return He.fromWorkingColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Tt){He.fromWorkingColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ps),this.setHSL(ps.h+e,ps.s+t,ps.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ps),e.getHSL(Tc);let n=uo(ps.h,Tc.h,t),s=uo(ps.s,Tc.s,t),r=uo(ps.l,Tc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new ie;ie.NAMES=Qg;var Mv=0,wn=class extends Vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=ai(),this.name="",this.blending=bs,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=du,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fu&&(n.blendSrc=this.blendSrc),this.blendDst!==du&&(n.blendDst=this.blendDst),this.blendEquation!==ur&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wm&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},nn=class extends wn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new I,Ac=new Se,At=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yu,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ac.fromBufferAttribute(this,t),Ac.applyMatrix3(e),this.setXY(t,Ac.x,Ac.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yu&&(e.usage=this.usage),e}};var tl=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var nl=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},wv=0,Vn=new Pe,Zh=new Ct,ea=new I,Ln=new Rt,no=new Rt,qt=new I,Pt=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wv++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zg(e)?nl:tl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Zh.lookAt(e),Zh.updateMatrix(),this.applyMatrix4(Zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ea).negate(),this.translate(ea.x,ea.y,ea.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];no.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(Ln.min,no.min),Ln.expandByPoint(qt),qt.addVectors(Ln.max,no.max),Ln.expandByPoint(qt)):(Ln.expandByPoint(no.min),Ln.expandByPoint(no.max))}Ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)qt.fromBufferAttribute(o,l),c&&(ea.fromBufferAttribute(e,l),qt.add(ea)),s=Math.max(s,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new I,c[C]=new I;let l=new I,u=new I,h=new I,f=new Se,m=new Se,g=new Se,x=new I,d=new I;function p(C,E,M){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,E),g.fromBufferAttribute(r,M),u.sub(l),h.sub(l),m.sub(f),g.sub(f);let P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(P),d.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(P),o[C].add(x),o[E].add(x),o[M].add(x),c[C].add(d),c[E].add(d),c[M].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,E=_.length;C<E;++C){let M=_[C],P=M.start,H=M.count;for(let B=P,W=P+H;B<W;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let v=new I,b=new I,R=new I,S=new I;function A(C){R.fromBufferAttribute(s,C),S.copy(R);let E=o[C];v.copy(E),v.sub(R.multiplyScalar(R.dot(E))).normalize(),b.crossVectors(S,E);let P=b.dot(c[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,E=_.length;C<E;++C){let M=_[C],P=M.start,H=M.count;for(let B=P,W=P+H;B<W;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,u=new I,h=new I;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),x=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,d),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,d),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),m=0,g=0;for(let x=0,d=c.length;x<d;x++){o.isInterleavedBufferAttribute?m=c[x]*o.data.stride+o.offset:m=c[x]*u;for(let p=0;p<u;p++)f[g++]=l[m++]}return new At(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],m=e(f,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let m=l[h];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hm=new Pe,ar=new gr,Rc=new Dn,Gm=new I,Cc=new I,Pc=new I,Ic=new I,Qh=new I,Lc=new I,Vm=new I,Dc=new I,Ke=class extends Ct{constructor(e=new Pt,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Lc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(Qh.fromBufferAttribute(h,e),a?Lc.addScaledVector(Qh,u):Lc.addScaledVector(Qh.sub(t),u))}t.add(Lc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rc.copy(n.boundingSphere),Rc.applyMatrix4(r),ar.copy(e.ray).recast(e.near),!(Rc.containsPoint(ar.origin)===!1&&(ar.intersectSphere(Rc,Gm)===null||ar.origin.distanceToSquared(Gm)>(e.far-e.near)**2))&&(Hm.copy(r).invert(),ar.copy(e.ray).applyMatrix4(Hm),!(n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let d=f[g],p=a[d.materialIndex],_=Math.max(d.start,m.start),v=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let b=_,R=v;b<R;b+=3){let S=o.getX(b),A=o.getX(b+1),C=o.getX(b+2);s=kc(this,p,e,n,l,u,h,S,A,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let d=g,p=x;d<p;d+=3){let _=o.getX(d),v=o.getX(d+1),b=o.getX(d+2);s=kc(this,a,e,n,l,u,h,_,v,b),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let d=f[g],p=a[d.materialIndex],_=Math.max(d.start,m.start),v=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let b=_,R=v;b<R;b+=3){let S=b,A=b+1,C=b+2;s=kc(this,p,e,n,l,u,h,S,A,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let d=g,p=x;d<p;d+=3){let _=d,v=d+1,b=d+2;s=kc(this,a,e,n,l,u,h,_,v,b),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function Sv(i,e,t,n,s,r,a,o){let c;if(e.side===Mn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===wi,o),c===null)return null;Dc.copy(o),Dc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Dc);return l<t.near||l>t.far?null:{distance:l,point:Dc.clone(),object:i}}function kc(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Cc),i.getVertexPosition(c,Pc),i.getVertexPosition(l,Ic);let u=Sv(i,e,t,n,Cc,Pc,Ic,Vm);if(u){let h=new I;fr.getBarycoord(Vm,Cc,Pc,Ic,h),s&&(u.uv=fr.getInterpolatedAttribute(s,o,c,l,h,new Se)),r&&(u.uv1=fr.getInterpolatedAttribute(r,o,c,l,h,new Se)),a&&(u.normal=fr.getInterpolatedAttribute(a,o,c,l,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new I,materialIndex:0};fr.getNormal(Cc,Pc,Ic,f.normal),u.face=f,u.barycoord=h}return u}var xr=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2));function g(x,d,p,_,v,b,R,S,A,C,E){let M=b/A,P=R/C,H=b/2,B=R/2,W=S/2,K=A+1,X=C+1,te=0,V=0,oe=new I;for(let de=0;de<X;de++){let Ee=de*P-B;for(let Ve=0;Ve<K;Ve++){let ft=Ve*M-H;oe[x]=ft*_,oe[d]=Ee*v,oe[p]=W,l.push(oe.x,oe.y,oe.z),oe[x]=0,oe[d]=0,oe[p]=S>0?1:-1,u.push(oe.x,oe.y,oe.z),h.push(Ve/A),h.push(1-de/C),te+=1}}for(let de=0;de<C;de++)for(let Ee=0;Ee<A;Ee++){let Ve=f+Ee+K*de,ft=f+Ee+K*(de+1),q=f+(Ee+1)+K*(de+1),ne=f+(Ee+1)+K*de;c.push(Ve,ft,ne),c.push(ft,q,ne),V+=6}o.addGroup(m,V,E),m+=V,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _a(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=_a(i[t]);for(let s in n)e[s]=n[s]}return e}function Ev(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function e0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}var As={clone:_a,merge:bn},Tv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Av=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends wn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tv,this.fragmentShader=Av,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_a(e.uniforms),this.uniformsGroups=Ev(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},il=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=zi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ms=new I,Wm=new Se,Xm=new Se,Gt=class extends il{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=va*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return va*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,Wm,Xm),t.subVectors(Xm,Wm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ho*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ta=-90,na=1,Qu=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(ta,na,e,t);s.layers=this.layers,this.add(s);let r=new Gt(ta,na,e,t);r.layers=this.layers,this.add(r);let a=new Gt(ta,na,e,t);a.layers=this.layers,this.add(a);let o=new Gt(ta,na,e,t);o.layers=this.layers,this.add(o);let c=new Gt(ta,na,e,t);c.layers=this.layers,this.add(c);let l=new Gt(ta,na,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},sl=class extends Yt{constructor(e,t,n,s,r,a,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:da,super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ef=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new sl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new xr(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:_a(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Mi});r.uniforms.tEquirect.value=t;let a=new Ke(s,r),o=t.minFilter;return t.minFilter===yi&&(t.minFilter=fn),new Qu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},eu=new I,Rv=new I,Cv=new Ne,ni=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=eu.subVectors(n,t).cross(Rv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(eu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cv.getNormalMatrix(e),s=this.coplanarPoint(eu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},or=new Dn,Uc=new I,bo=class{constructor(e=new ni,t=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zi){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],m=s[8],g=s[9],x=s[10],d=s[11],p=s[12],_=s[13],v=s[14],b=s[15];if(n[0].setComponents(c-r,f-l,d-m,b-p).normalize(),n[1].setComponents(c+r,f+l,d+m,b+p).normalize(),n[2].setComponents(c+a,f+u,d+g,b+_).normalize(),n[3].setComponents(c-a,f-u,d-g,b-_).normalize(),n[4].setComponents(c-o,f-h,d-x,b-v).normalize(),t===zi)n[5].setComponents(c+o,f+h,d+x,b+v).normalize();else if(t===Zc)n[5].setComponents(o,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){return or.center.set(0,0,0),or.radius=.7071067811865476,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Uc.x=s.normal.x>0?e.max.x:e.min.x,Uc.y=s.normal.y>0?e.max.y:e.min.y,Uc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Uc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function t0(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Pv(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<h.length;m++){let g=h[f],x=h[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let m=0,g=h.length;m<g;m++){let x=h[m];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Wi=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,f=t/c,m=[],g=[],x=[],d=[];for(let p=0;p<u;p++){let _=p*f-a;for(let v=0;v<l;v++){let b=v*h-r;g.push(b,-_,0),x.push(0,0,1),d.push(v/o),d.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let v=_+l*p,b=_+l*(p+1),R=_+1+l*(p+1),S=_+1+l*p;m.push(v,b,S),m.push(b,R,S)}this.setIndex(m),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Iv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Dv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Bv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Wv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Xv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,e_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,t_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,n_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,i_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o_="gl_FragColor = linearToOutputTexel( gl_FragColor );",c_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,h_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,u_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,f_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,p_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,v_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,__=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,w_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,S_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,C_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,P_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,I_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,L_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,B_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,q_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Y_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,K_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ey=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ty=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ny=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ry=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ay=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ly=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,py=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,my=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,gy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,by=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_y=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,My=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ey=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Cy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ny=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Fy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Oy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,zy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Xy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$y=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Yy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ky=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Jy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,tM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,rM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,aM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,cM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Oe={alphahash_fragment:Iv,alphahash_pars_fragment:Lv,alphamap_fragment:Dv,alphamap_pars_fragment:kv,alphatest_fragment:Uv,alphatest_pars_fragment:Nv,aomap_fragment:Fv,aomap_pars_fragment:Ov,batching_pars_vertex:zv,batching_vertex:Bv,begin_vertex:Hv,beginnormal_vertex:Gv,bsdfs:Vv,iridescence_fragment:Wv,bumpmap_pars_fragment:Xv,clipping_planes_fragment:$v,clipping_planes_pars_fragment:qv,clipping_planes_pars_vertex:jv,clipping_planes_vertex:Yv,color_fragment:Kv,color_pars_fragment:Jv,color_pars_vertex:Zv,color_vertex:Qv,common:e_,cube_uv_reflection_fragment:t_,defaultnormal_vertex:n_,displacementmap_pars_vertex:i_,displacementmap_vertex:s_,emissivemap_fragment:r_,emissivemap_pars_fragment:a_,colorspace_fragment:o_,colorspace_pars_fragment:c_,envmap_fragment:l_,envmap_common_pars_fragment:h_,envmap_pars_fragment:u_,envmap_pars_vertex:f_,envmap_physical_pars_fragment:w_,envmap_vertex:d_,fog_vertex:p_,fog_pars_vertex:m_,fog_fragment:g_,fog_pars_fragment:x_,gradientmap_pars_fragment:b_,lightmap_pars_fragment:v_,lights_lambert_fragment:__,lights_lambert_pars_fragment:y_,lights_pars_begin:M_,lights_toon_fragment:S_,lights_toon_pars_fragment:E_,lights_phong_fragment:T_,lights_phong_pars_fragment:A_,lights_physical_fragment:R_,lights_physical_pars_fragment:C_,lights_fragment_begin:P_,lights_fragment_maps:I_,lights_fragment_end:L_,logdepthbuf_fragment:D_,logdepthbuf_pars_fragment:k_,logdepthbuf_pars_vertex:U_,logdepthbuf_vertex:N_,map_fragment:F_,map_pars_fragment:O_,map_particle_fragment:z_,map_particle_pars_fragment:B_,metalnessmap_fragment:H_,metalnessmap_pars_fragment:G_,morphinstance_vertex:V_,morphcolor_vertex:W_,morphnormal_vertex:X_,morphtarget_pars_vertex:$_,morphtarget_vertex:q_,normal_fragment_begin:j_,normal_fragment_maps:Y_,normal_pars_fragment:K_,normal_pars_vertex:J_,normal_vertex:Z_,normalmap_pars_fragment:Q_,clearcoat_normal_fragment_begin:ey,clearcoat_normal_fragment_maps:ty,clearcoat_pars_fragment:ny,iridescence_pars_fragment:iy,opaque_fragment:sy,packing:ry,premultiplied_alpha_fragment:ay,project_vertex:oy,dithering_fragment:cy,dithering_pars_fragment:ly,roughnessmap_fragment:hy,roughnessmap_pars_fragment:uy,shadowmap_pars_fragment:fy,shadowmap_pars_vertex:dy,shadowmap_vertex:py,shadowmask_pars_fragment:my,skinbase_vertex:gy,skinning_pars_vertex:xy,skinning_vertex:by,skinnormal_vertex:vy,specularmap_fragment:_y,specularmap_pars_fragment:yy,tonemapping_fragment:My,tonemapping_pars_fragment:wy,transmission_fragment:Sy,transmission_pars_fragment:Ey,uv_pars_fragment:Ty,uv_pars_vertex:Ay,uv_vertex:Ry,worldpos_vertex:Cy,background_vert:Py,background_frag:Iy,backgroundCube_vert:Ly,backgroundCube_frag:Dy,cube_vert:ky,cube_frag:Uy,depth_vert:Ny,depth_frag:Fy,distanceRGBA_vert:Oy,distanceRGBA_frag:zy,equirect_vert:By,equirect_frag:Hy,linedashed_vert:Gy,linedashed_frag:Vy,meshbasic_vert:Wy,meshbasic_frag:Xy,meshlambert_vert:$y,meshlambert_frag:qy,meshmatcap_vert:jy,meshmatcap_frag:Yy,meshnormal_vert:Ky,meshnormal_frag:Jy,meshphong_vert:Zy,meshphong_frag:Qy,meshphysical_vert:eM,meshphysical_frag:tM,meshtoon_vert:nM,meshtoon_frag:iM,points_vert:sM,points_frag:rM,shadow_vert:aM,shadow_frag:oM,sprite_vert:cM,sprite_frag:lM},se={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},_i={basic:{uniforms:bn([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:bn([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new ie(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:bn([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:bn([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:bn([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new ie(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:bn([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:bn([se.points,se.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:bn([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:bn([se.common,se.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:bn([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:bn([se.sprite,se.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:bn([se.common,se.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:bn([se.lights,se.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};_i.physical={uniforms:bn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var Nc={r:0,b:0,g:0},cr=new kn,hM=new Pe;function uM(i,e,t,n,s,r,a){let o=new ie(0),c=r===!0?0:1,l,u,h=null,f=0,m=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,b=g(_);b===null?p(o,c):b&&b.isColor&&(p(b,1),v=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(_,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===Cl)?(u===void 0&&(u=new Ke(new xr(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:_a(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),cr.copy(v.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(hM.makeRotationFromEuler(cr)),u.material.toneMapped=He.getTransfer(b.colorSpace)!==at,(h!==b||f!==b.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,m=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ke(new Wi(2,2),new Dt({name:"BackgroundMaterial",uniforms:_a(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=He.getTransfer(b.colorSpace)!==at,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,m=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,v){_.getRGB(Nc,e0(i)),n.buffers.color.setClear(Nc.r,Nc.g,Nc.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(o,c)},render:x,addToRenderList:d}}function fM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(M,P,H,B,W){let K=!1,X=h(B,H,P);r!==X&&(r=X,l(r.object)),K=m(M,B,H,W),K&&g(M,B,H,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,b(M,P,H,B),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,P,H){let B=H.wireframe===!0,W=n[M.id];W===void 0&&(W={},n[M.id]=W);let K=W[P.id];K===void 0&&(K={},W[P.id]=K);let X=K[B];return X===void 0&&(X=f(c()),K[B]=X),X}function f(M){let P=[],H=[],B=[];for(let W=0;W<t;W++)P[W]=0,H[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:B,object:M,attributes:{},index:null}}function m(M,P,H,B){let W=r.attributes,K=P.attributes,X=0,te=H.getAttributes();for(let V in te)if(te[V].location>=0){let de=W[V],Ee=K[V];if(Ee===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(Ee=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(Ee=M.instanceColor)),de===void 0||de.attribute!==Ee||Ee&&de.data!==Ee.data)return!0;X++}return r.attributesNum!==X||r.index!==B}function g(M,P,H,B){let W={},K=P.attributes,X=0,te=H.getAttributes();for(let V in te)if(te[V].location>=0){let de=K[V];de===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(de=M.instanceColor));let Ee={};Ee.attribute=de,de&&de.data&&(Ee.data=de.data),W[V]=Ee,X++}r.attributes=W,r.attributesNum=X,r.index=B}function x(){let M=r.newAttributes;for(let P=0,H=M.length;P<H;P++)M[P]=0}function d(M){p(M,0)}function p(M,P){let H=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;H[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),W[M]!==P&&(i.vertexAttribDivisor(M,P),W[M]=P)}function _(){let M=r.newAttributes,P=r.enabledAttributes;for(let H=0,B=P.length;H<B;H++)P[H]!==M[H]&&(i.disableVertexAttribArray(H),P[H]=0)}function v(M,P,H,B,W,K,X){X===!0?i.vertexAttribIPointer(M,P,H,W,K):i.vertexAttribPointer(M,P,H,B,W,K)}function b(M,P,H,B){x();let W=B.attributes,K=H.getAttributes(),X=P.defaultAttributeValues;for(let te in K){let V=K[te];if(V.location>=0){let oe=W[te];if(oe===void 0&&(te==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),te==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),oe!==void 0){let de=oe.normalized,Ee=oe.itemSize,Ve=e.get(oe);if(Ve===void 0)continue;let ft=Ve.buffer,q=Ve.type,ne=Ve.bytesPerElement,ye=q===i.INT||q===i.UNSIGNED_INT||oe.gpuType===Uf;if(oe.isInterleavedBufferAttribute){let ce=oe.data,Ce=ce.stride,De=oe.offset;if(ce.isInstancedInterleavedBuffer){for(let We=0;We<V.locationSize;We++)p(V.location+We,ce.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let We=0;We<V.locationSize;We++)d(V.location+We);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let We=0;We<V.locationSize;We++)v(V.location+We,Ee/V.locationSize,q,de,Ce*ne,(De+Ee/V.locationSize*We)*ne,ye)}else{if(oe.isInstancedBufferAttribute){for(let ce=0;ce<V.locationSize;ce++)p(V.location+ce,oe.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ce=0;ce<V.locationSize;ce++)d(V.location+ce);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let ce=0;ce<V.locationSize;ce++)v(V.location+ce,Ee/V.locationSize,q,de,Ee*ne,Ee/V.locationSize*ce*ne,ye)}}else if(X!==void 0){let de=X[te];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(V.location,de);break;case 3:i.vertexAttrib3fv(V.location,de);break;case 4:i.vertexAttrib4fv(V.location,de);break;default:i.vertexAttrib1fv(V.location,de)}}}}_()}function R(){C();for(let M in n){let P=n[M];for(let H in P){let B=P[H];for(let W in B)u(B[W].object),delete B[W];delete P[H]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let H in P){let B=P[H];for(let W in B)u(B[W].object),delete B[W];delete P[H]}delete n[M.id]}function A(M){for(let P in n){let H=n[P];if(H[M.id]===void 0)continue;let B=H[M.id];for(let W in B)u(B[W].object),delete B[W];delete H[M.id]}}function C(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:d,disableUnusedAttributes:_}}function dM(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];t.update(m,n,1)}function c(l,u,h,f){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function pM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let C=A===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Gi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ri&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:R,maxSamples:S}}function mM(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ni,o=new Ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let m=h.length!==0||f||n!==0||s;return s=f,n=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){let g=h.clippingPlanes,x=h.clipIntersection,d=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!d)r?u(null):l();else{let _=r?0:n,v=_*4,b=p.clippingState||null;c.value=b,b=u(g,f,v,m);for(let R=0;R!==v;++R)b[R]=t[R];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,m,g){let x=h!==null?h.length:0,d=null;if(x!==0){if(d=c.value,g!==!0||d===null){let p=m+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(d===null||d.length<p)&&(d=new Float32Array(p));for(let v=0,b=m;v!==x;++v,b+=4)a.copy(h[v]).applyMatrix4(_,o),a.normal.toArray(d,b),d[b+3]=a.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}function gM(i){let e=new WeakMap;function t(a,o){return o===yu?a.mapping=da:o===Mu&&(a.mapping=pa),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===yu||o===Mu)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ef(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var _s=class extends il{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ca=4,$m=[.125,.215,.35,.446,.526,.582],dr=20,tu=new _s,qm=new ie,nu=null,iu=0,su=0,ru=!1,hr=(1+Math.sqrt(5))/2,ia=1/hr,jm=[new I(-hr,ia,0),new I(hr,ia,0),new I(-ia,0,hr),new I(ia,0,hr),new I(0,hr,-ia),new I(0,hr,ia),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],rl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nu,iu,su),this._renderer.xr.enabled=ru,e.scissorTest=!1,Fc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===da||e.mapping===pa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nu=this._renderer.getRenderTarget(),iu=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Nn,format:Wn,colorSpace:pn,depthBuffer:!1},s=Ym(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ym(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xM(r)),this._blurMaterial=bM(r,e,t)}return s}_compileMaterial(e){let t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,tu)}_sceneToCubeUV(e,t,n,s){let o=new Gt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(qm),u.toneMapping=vs,u.autoClear=!1;let m=new nn({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),g=new Ke(new xr,m),x=!1,d=e.background;d?d.isColor&&(m.color.copy(d),e.background=null,x=!0):(m.color.copy(qm),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):_===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let v=this._cubeSize;Fc(s,_*v,p>2?v:0,v,v),u.setRenderTarget(s),x&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===da||e.mapping===pa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Km());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ke(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Fc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,tu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=jm[(s-r-1)%jm.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ke(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*dr-1),x=r/g,d=isFinite(r)?1+Math.floor(u*x):dr;d>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${dr}`);let p=[],_=0;for(let A=0;A<dr;++A){let C=A/x,E=Math.exp(-C*C/2);p.push(E),A===0?_+=E:A<d&&(_+=2*E)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;f.envMap.value=e.texture,f.samples.value=d,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let b=this._sizeLods[s],R=3*b*(s>v-ca?s-v+ca:0),S=4*(this._cubeSize-b);Fc(t,R,S,3*b,2*b),c.setRenderTarget(t),c.render(h,tu)}};function xM(i){let e=[],t=[],n=[],s=i,r=i-ca+1+$m.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-ca?c=$m[a-i+ca-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,x=3,d=2,p=1,_=new Float32Array(x*g*m),v=new Float32Array(d*g*m),b=new Float32Array(p*g*m);for(let S=0;S<m;S++){let A=S%3*2/3-1,C=S>2?0:-1,E=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(E,x*g*S),v.set(f,d*g*S);let M=[S,S,S,S,S,S];b.set(M,p*g*S)}let R=new Pt;R.setAttribute("position",new At(_,x)),R.setAttribute("uv",new At(v,d)),R.setAttribute("faceIndex",new At(b,p)),e.push(R),s>ca&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ym(i,e,t){let n=new tn(i,e,t);return n.texture.mapping=Cl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function bM(i,e,t){let n=new Float32Array(dr),s=new I(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Km(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Jm(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Xf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function vM(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===yu||c===Mu,u=c===da||c===pa;if(l||u){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new rl(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let m=o.image;return l&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new rl(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _M(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&oo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yM(i,e,t,n){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let d=0,p=x.length;d<p;d++)e.remove(x[d])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let m=h.morphAttributes;for(let g in m){let x=m[g];for(let d=0,p=x.length;d<p;d++)e.update(x[d],i.ARRAY_BUFFER)}}function l(h){let f=[],m=h.index,g=h.attributes.position,x=0;if(m!==null){let _=m.array;x=m.version;for(let v=0,b=_.length;v<b;v+=3){let R=_[v+0],S=_[v+1],A=_[v+2];f.push(R,S,S,A,A,R)}}else if(g!==void 0){let _=g.array;x=g.version;for(let v=0,b=_.length/3-1;v<b;v+=3){let R=v+0,S=v+1,A=v+2;f.push(R,S,S,A,A,R)}}else return;let d=new(Zg(f)?nl:tl)(f,1);d.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,d)}function u(h){let f=r.get(h);if(f){let m=h.index;m!==null&&f.version<m.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function MM(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*a),t.update(m,n,1)}function l(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*a,g),t.update(m,n,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let d=0;for(let p=0;p<g;p++)d+=m[p];t.update(d,n,1)}function h(f,m,g,x){if(g===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<f.length;p++)l(f[p]/a,m[p],x[p]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=m[_]*x[_];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function wM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function SM(i,e,t){let n=new WeakMap,s=new et;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let E=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;m===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let b=o.attributes.position.count*v,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*R*4*h),A=new el(S,b,R,h);A.type=ri,A.needsUpdate=!0;let C=v*4;for(let M=0;M<h;M++){let P=d[M],H=p[M],B=_[M],W=b*R*4*M;for(let K=0;K<P.count;K++){let X=K*C;m===!0&&(s.fromBufferAttribute(P,K),S[W+X+0]=s.x,S[W+X+1]=s.y,S[W+X+2]=s.z,S[W+X+3]=0),g===!0&&(s.fromBufferAttribute(H,K),S[W+X+4]=s.x,S[W+X+5]=s.y,S[W+X+6]=s.z,S[W+X+7]=0),x===!0&&(s.fromBufferAttribute(B,K),S[W+X+8]=s.x,S[W+X+9]=s.y,S[W+X+10]=s.z,S[W+X+11]=B.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new Se(b,R)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function EM(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var al=class extends Yt{constructor(e,t,n,s,r,a,o,c,l,u=la){if(u!==la&&u!==ga)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===la&&(n=mr),n===void 0&&u===ga&&(n=ma),super(null,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:jt,this.minFilter=c!==void 0?c:jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},n0=new Yt,Zm=new al(1,1),i0=new el,s0=new Zu,r0=new sl,Qm=[],eg=[],tg=new Float32Array(16),ng=new Float32Array(9),ig=new Float32Array(4);function Aa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qm[s];if(r===void 0&&(r=new Float32Array(s),Qm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Dl(i,e){let t=eg[e];t===void 0&&(t=new Int32Array(e),eg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function TM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function AM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function RM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function CM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function PM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;ig.set(n),i.uniformMatrix2fv(this.addr,!1,ig),Wt(t,n)}}function IM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;ng.set(n),i.uniformMatrix3fv(this.addr,!1,ng),Wt(t,n)}}function LM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;tg.set(n),i.uniformMatrix4fv(this.addr,!1,tg),Wt(t,n)}}function DM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function UM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function NM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function FM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function OM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function zM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function BM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function HM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zm.compareFunction=Yg,r=Zm):r=n0,t.setTexture2D(e||r,s)}function GM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||s0,s)}function VM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||r0,s)}function WM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||i0,s)}function XM(i){switch(i){case 5126:return TM;case 35664:return AM;case 35665:return RM;case 35666:return CM;case 35674:return PM;case 35675:return IM;case 35676:return LM;case 5124:case 35670:return DM;case 35667:case 35671:return kM;case 35668:case 35672:return UM;case 35669:case 35673:return NM;case 5125:return FM;case 36294:return OM;case 36295:return zM;case 36296:return BM;case 35678:case 36198:case 36298:case 36306:case 35682:return HM;case 35679:case 36299:case 36307:return GM;case 35680:case 36300:case 36308:case 36293:return VM;case 36289:case 36303:case 36311:case 36292:return WM}}function $M(i,e){i.uniform1fv(this.addr,e)}function qM(i,e){let t=Aa(e,this.size,2);i.uniform2fv(this.addr,t)}function jM(i,e){let t=Aa(e,this.size,3);i.uniform3fv(this.addr,t)}function YM(i,e){let t=Aa(e,this.size,4);i.uniform4fv(this.addr,t)}function KM(i,e){let t=Aa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function JM(i,e){let t=Aa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ZM(i,e){let t=Aa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function QM(i,e){i.uniform1iv(this.addr,e)}function e1(i,e){i.uniform2iv(this.addr,e)}function t1(i,e){i.uniform3iv(this.addr,e)}function n1(i,e){i.uniform4iv(this.addr,e)}function i1(i,e){i.uniform1uiv(this.addr,e)}function s1(i,e){i.uniform2uiv(this.addr,e)}function r1(i,e){i.uniform3uiv(this.addr,e)}function a1(i,e){i.uniform4uiv(this.addr,e)}function o1(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||n0,r[a])}function c1(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||s0,r[a])}function l1(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||r0,r[a])}function h1(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||i0,r[a])}function u1(i){switch(i){case 5126:return $M;case 35664:return qM;case 35665:return jM;case 35666:return YM;case 35674:return KM;case 35675:return JM;case 35676:return ZM;case 5124:case 35670:return QM;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return h1}}var tf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=XM(t.type)}},nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u1(t.type)}},sf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},au=/(\w+)(\])?(\[|\.)?/g;function sg(i,e){i.seq.push(e),i.map[e.id]=e}function f1(i,e,t){let n=i.name,s=n.length;for(au.lastIndex=0;;){let r=au.exec(n),a=au.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){sg(t,l===void 0?new tf(o,i,e):new nf(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new sf(o),sg(t,h)),t=h}}}var ua=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);f1(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function rg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var d1=37297,p1=0;function m1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ag=new Ne;function g1(i){He._getMatrix(ag,He.workingColorSpace,i);let e=`mat3( ${ag.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(i)){case Ll:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function og(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+m1(i.getShaderSource(e),a)}else return s}function x1(i,e){let t=g1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function b1(i,e){let t;switch(e){case Cf:t="Linear";break;case Pf:t="Reinhard";break;case If:t="Cineon";break;case Ao:t="ACESFilmic";break;case Lf:t="AgX";break;case Df:t="Neutral";break;case Lb:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oc=new I;function v1(){He.getLuminanceCoefficients(Oc);let i=Oc.x.toFixed(4),e=Oc.y.toFixed(4),t=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function y1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function M1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function co(i){return i!==""}function cg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var w1=/^[ \t]*#include +<([\w\d./]+)>/gm;function rf(i){return i.replace(w1,E1)}var S1=new Map;function E1(i,e){let t=Oe[e];if(t===void 0){let n=S1.get(e);if(n!==void 0)t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rf(t)}var T1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hg(i){return i.replace(T1,A1)}function A1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ug(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function R1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Fg?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Af?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fi&&(e="SHADOWMAP_TYPE_VSM"),e}function C1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case da:case pa:e="ENVMAP_TYPE_CUBE";break;case Cl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function P1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===pa&&(e="ENVMAP_MODE_REFRACTION"),e}function I1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Rf:e="ENVMAP_BLENDING_MULTIPLY";break;case Pb:e="ENVMAP_BLENDING_MIX";break;case Ib:e="ENVMAP_BLENDING_ADD";break}return e}function L1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function D1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=R1(t),l=C1(t),u=P1(t),h=I1(t),f=L1(t),m=_1(t),g=y1(r),x=s.createProgram(),d,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(co).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(co).join(`
`),p.length>0&&(p+=`
`)):(d=[ug(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),p=[ug(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vs?"#define TONE_MAPPING":"",t.toneMapping!==vs?Oe.tonemapping_pars_fragment:"",t.toneMapping!==vs?b1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,x1("linearToOutputTexel",t.outputColorSpace),v1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(co).join(`
`)),a=rf(a),a=cg(a,t),a=lg(a,t),o=rf(o),o=cg(o,t),o=lg(o,t),a=hg(a),o=hg(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",t.glslVersion===Sm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+d+a,b=_+p+o,R=rg(s,s.VERTEX_SHADER,v),S=rg(s,s.FRAGMENT_SHADER,b);s.attachShader(x,R),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(R).trim(),W=s.getShaderInfoLog(S).trim(),K=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,S);else{let te=og(s,R,"vertex"),V=og(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+te+`
`+V)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||W==="")&&(X=!1);X&&(P.diagnostics={runnable:K,programLog:H,vertexShader:{log:B,prefix:d},fragmentShader:{log:W,prefix:p}})}s.deleteShader(R),s.deleteShader(S),C=new ua(s,x),E=M1(s,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,d1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=S,this}var k1=0,af=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new of(e),t.set(e,n)),n}},of=class{constructor(e){this.id=k1++,this.code=e,this.usedTimes=0}};function U1(i,e,t,n,s,r,a){let o=new xo,c=new af,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function d(E,M,P,H,B){let W=H.fog,K=B.geometry,X=E.isMeshStandardMaterial?H.environment:null,te=(E.isMeshStandardMaterial?t:e).get(E.envMap||X),V=te&&te.mapping===Cl?te.image.height:null,oe=g[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let de=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ee=de!==void 0?de.length:0,Ve=0;K.morphAttributes.position!==void 0&&(Ve=1),K.morphAttributes.normal!==void 0&&(Ve=2),K.morphAttributes.color!==void 0&&(Ve=3);let ft,q,ne,ye;if(oe){let ct=_i[oe];ft=ct.vertexShader,q=ct.fragmentShader}else ft=E.vertexShader,q=E.fragmentShader,c.update(E),ne=c.getVertexShaderID(E),ye=c.getFragmentShaderID(E);let ce=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),De=B.isInstancedMesh===!0,We=B.isBatchedMesh===!0,Et=!!E.map,Ze=!!E.matcap,Ut=!!te,U=!!E.aoMap,Hn=!!E.lightMap,qe=!!E.bumpMap,je=!!E.normalMap,Ae=!!E.displacementMap,vt=!!E.emissiveMap,Te=!!E.metalnessMap,T=!!E.roughnessMap,y=E.anisotropy>0,F=E.clearcoat>0,j=E.dispersion>0,J=E.iridescence>0,$=E.sheen>0,Me=E.transmission>0,le=y&&!!E.anisotropyMap,pe=F&&!!E.clearcoatMap,Qe=F&&!!E.clearcoatNormalMap,Q=F&&!!E.clearcoatRoughnessMap,me=J&&!!E.iridescenceMap,Re=J&&!!E.iridescenceThicknessMap,Ie=$&&!!E.sheenColorMap,ge=$&&!!E.sheenRoughnessMap,Ye=!!E.specularMap,Fe=!!E.specularColorMap,mt=!!E.specularIntensityMap,L=Me&&!!E.transmissionMap,ae=Me&&!!E.thicknessMap,G=!!E.gradientMap,Y=!!E.alphaMap,fe=E.alphaTest>0,he=!!E.alphaHash,ke=!!E.extensions,Lt=vs;E.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Lt=i.toneMapping);let on={shaderID:oe,shaderType:E.type,shaderName:E.name,vertexShader:ft,fragmentShader:q,defines:E.defines,customVertexShaderID:ne,customFragmentShaderID:ye,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:We,batchingColor:We&&B._colorsTexture!==null,instancing:De,instancingColor:De&&B.instanceColor!==null,instancingMorph:De&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:pn,alphaToCoverage:!!E.alphaToCoverage,map:Et,matcap:Ze,envMap:Ut,envMapMode:Ut&&te.mapping,envMapCubeUVHeight:V,aoMap:U,lightMap:Hn,bumpMap:qe,normalMap:je,displacementMap:f&&Ae,emissiveMap:vt,normalMapObjectSpace:je&&E.normalMapType===zb,normalMapTangentSpace:je&&E.normalMapType===Vf,metalnessMap:Te,roughnessMap:T,anisotropy:y,anisotropyMap:le,clearcoat:F,clearcoatMap:pe,clearcoatNormalMap:Qe,clearcoatRoughnessMap:Q,dispersion:j,iridescence:J,iridescenceMap:me,iridescenceThicknessMap:Re,sheen:$,sheenColorMap:Ie,sheenRoughnessMap:ge,specularMap:Ye,specularColorMap:Fe,specularIntensityMap:mt,transmission:Me,transmissionMap:L,thicknessMap:ae,gradientMap:G,opaque:E.transparent===!1&&E.blending===bs&&E.alphaToCoverage===!1,alphaMap:Y,alphaTest:fe,alphaHash:he,combine:E.combine,mapUv:Et&&x(E.map.channel),aoMapUv:U&&x(E.aoMap.channel),lightMapUv:Hn&&x(E.lightMap.channel),bumpMapUv:qe&&x(E.bumpMap.channel),normalMapUv:je&&x(E.normalMap.channel),displacementMapUv:Ae&&x(E.displacementMap.channel),emissiveMapUv:vt&&x(E.emissiveMap.channel),metalnessMapUv:Te&&x(E.metalnessMap.channel),roughnessMapUv:T&&x(E.roughnessMap.channel),anisotropyMapUv:le&&x(E.anisotropyMap.channel),clearcoatMapUv:pe&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:ge&&x(E.sheenRoughnessMap.channel),specularMapUv:Ye&&x(E.specularMap.channel),specularColorMapUv:Fe&&x(E.specularColorMap.channel),specularIntensityMapUv:mt&&x(E.specularIntensityMap.channel),transmissionMapUv:L&&x(E.transmissionMap.channel),thicknessMapUv:ae&&x(E.thicknessMap.channel),alphaMapUv:Y&&x(E.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(je||y),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!K.attributes.uv&&(Et||Y),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ce,skinning:B.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ve,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Lt,decodeVideoTexture:Et&&E.map.isVideoTexture===!0&&He.getTransfer(E.map.colorSpace)===at,decodeVideoTextureEmissive:vt&&E.emissiveMap.isVideoTexture===!0&&He.getTransfer(E.emissiveMap.colorSpace)===at,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ii,flipSided:E.side===Mn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ke&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&E.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return on.vertexUv1s=l.has(1),on.vertexUv2s=l.has(2),on.vertexUv3s=l.has(3),l.clear(),on}function p(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let P in E.defines)M.push(P),M.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(_(M,E),v(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function _(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function v(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function b(E){let M=g[E.type],P;if(M){let H=_i[M];P=As.clone(H.uniforms)}else P=E.uniforms;return P}function R(E,M){let P;for(let H=0,B=u.length;H<B;H++){let W=u[H];if(W.cacheKey===M){P=W,++P.usedTimes;break}}return P===void 0&&(P=new D1(i,M,E,r),u.push(P)),P}function S(E){if(--E.usedTimes===0){let M=u.indexOf(E);u[M]=u[u.length-1],u.pop(),E.destroy()}}function A(E){c.remove(E)}function C(){c.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:b,acquireProgram:R,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:C}}function N1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function F1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,f,m,g,x,d){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:m,groupOrder:g,renderOrder:h.renderOrder,z:x,group:d},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=m,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=d),e++,p}function o(h,f,m,g,x,d){let p=a(h,f,m,g,x,d);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):t.push(p)}function c(h,f,m,g,x,d){let p=a(h,f,m,g,x,d);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||F1),n.length>1&&n.sort(f||fg),s.length>1&&s.sort(f||fg)}function u(){for(let h=e,f=i.length;h<f;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function O1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new dg,i.set(n,[a])):s>=r.length?(a=new dg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function z1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ie};break;case"SpotLight":t={position:new I,direction:new I,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":t={color:new ie,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function B1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var H1=0;function G1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function V1(i){let e=new z1,t=B1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new Pe,a=new Pe;function o(l){let u=0,h=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let m=0,g=0,x=0,d=0,p=0,_=0,v=0,b=0,R=0,S=0,A=0;l.sort(G1);for(let E=0,M=l.length;E<M;E++){let P=l[E],H=P.color,B=P.intensity,W=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=H.r*B,h+=H.g*B,f+=H.b*B;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],B);A++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let te=P.shadow,V=t.get(P);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=K,n.directionalShadowMatrix[m]=P.shadow.matrix,_++}n.directional[m]=X,m++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(H).multiplyScalar(B),X.distance=W,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[x]=X;let te=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,te.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[x]=te.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=K,b++}x++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(H).multiplyScalar(B),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[d]=X,d++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let te=P.shadow,V=t.get(P);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,V.shadowCameraNear=te.camera.near,V.shadowCameraFar=te.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=X,g++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(B),X.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[p]=X,p++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==m||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==d||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==v||C.numSpotShadows!==b||C.numSpotMaps!==R||C.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=d,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+R-S,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,C.directionalLength=m,C.pointLength=g,C.spotLength=x,C.rectAreaLength=d,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=v,C.numSpotShadows=b,C.numSpotMaps=R,C.numLightProbes=A,n.version=H1++)}function c(l,u){let h=0,f=0,m=0,g=0,x=0,d=u.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let v=l[p];if(v.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),h++}else if(v.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),m++}else if(v.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(d),a.identity(),r.copy(v.matrixWorld),r.premultiply(d),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(d),f++}else if(v.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(d),x++}}}return{setup:o,setupView:c,state:n}}function pg(i){let e=new V1(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function W1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new pg(i),e.set(s,[o])):r>=a.length?(o=new pg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var cf=class extends wn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lf=class extends wn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},X1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function q1(i,e,t){let n=new bo,s=new Se,r=new Se,a=new et,o=new cf({depthPacking:Ob}),c=new lf,l={},u=t.maxTextureSize,h={[wi]:Mn,[Mn]:wi,[ii]:ii},f=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:X1,fragmentShader:$1}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Pt;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ke(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fg;let p=this.type;this.render=function(S,A,C){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;let E=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Mi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let B=p!==Fi&&this.type===Fi,W=p===Fi&&this.type!==Fi;for(let K=0,X=S.length;K<X;K++){let te=S[K],V=te.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let oe=V.getFrameExtents();if(s.multiply(oe),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/oe.x),s.x=r.x*oe.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/oe.y),s.y=r.y*oe.y,V.mapSize.y=r.y)),V.map===null||B===!0||W===!0){let Ee=this.type!==Fi?{minFilter:jt,magFilter:jt}:{};V.map!==null&&V.map.dispose(),V.map=new tn(s.x,s.y,Ee),V.map.texture.name=te.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let de=V.getViewportCount();for(let Ee=0;Ee<de;Ee++){let Ve=V.getViewport(Ee);a.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),H.viewport(a),V.updateMatrices(te,Ee),n=V.getFrustum(),b(A,C,V.camera,te,this.type)}V.isPointLightShadow!==!0&&this.type===Fi&&_(V,C),V.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(E,M,P)};function _(S,A){let C=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new tn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,x,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,C,m,x,null)}function v(S,A,C,E){let M=null,P=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let H=M.uuid,B=A.uuid,W=l[H];W===void 0&&(W={},l[H]=W);let K=W[B];K===void 0&&(K=M.clone(),W[B]=K,A.addEventListener("dispose",R)),M=K}if(M.visible=A.visible,M.wireframe=A.wireframe,E===Fi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:h[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let H=i.properties.get(M);H.light=C}return M}function b(S,A,C,E,M){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Fi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let B=e.update(S),W=S.material;if(Array.isArray(W)){let K=B.groups;for(let X=0,te=K.length;X<te;X++){let V=K[X],oe=W[V.materialIndex];if(oe&&oe.visible){let de=v(S,oe,E,M);S.onBeforeShadow(i,S,A,C,B,de,V),i.renderBufferDirect(C,null,B,de,S,V),S.onAfterShadow(i,S,A,C,B,de,V)}}}else if(W.visible){let K=v(S,W,E,M);S.onBeforeShadow(i,S,A,C,B,K,null),i.renderBufferDirect(C,null,B,K,S,null),S.onAfterShadow(i,S,A,C,B,K,null)}}let H=S.children;for(let B=0,W=H.length;B<W;B++)b(H[B],A,C,E,M)}function R(S){S.target.removeEventListener("dispose",R);for(let C in l){let E=l[C],M=S.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}var j1={[pu]:mu,[gu]:vu,[xu]:_u,[fa]:bu,[mu]:pu,[vu]:gu,[_u]:xu,[bu]:fa};function Y1(i,e){function t(){let L=!1,ae=new et,G=null,Y=new et(0,0,0,0);return{setMask:function(fe){G!==fe&&!L&&(i.colorMask(fe,fe,fe,fe),G=fe)},setLocked:function(fe){L=fe},setClear:function(fe,he,ke,Lt,on){on===!0&&(fe*=Lt,he*=Lt,ke*=Lt),ae.set(fe,he,ke,Lt),Y.equals(ae)===!1&&(i.clearColor(fe,he,ke,Lt),Y.copy(ae))},reset:function(){L=!1,G=null,Y.set(-1,0,0,0)}}}function n(){let L=!1,ae=!1,G=null,Y=null,fe=null;return{setReversed:function(he){if(ae!==he){let ke=e.get("EXT_clip_control");ae?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);let Lt=fe;fe=null,this.setClear(Lt)}ae=he},getReversed:function(){return ae},setTest:function(he){he?ce(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(he){G!==he&&!L&&(i.depthMask(he),G=he)},setFunc:function(he){if(ae&&(he=j1[he]),Y!==he){switch(he){case pu:i.depthFunc(i.NEVER);break;case mu:i.depthFunc(i.ALWAYS);break;case gu:i.depthFunc(i.LESS);break;case fa:i.depthFunc(i.LEQUAL);break;case xu:i.depthFunc(i.EQUAL);break;case bu:i.depthFunc(i.GEQUAL);break;case vu:i.depthFunc(i.GREATER);break;case _u:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Y=he}},setLocked:function(he){L=he},setClear:function(he){fe!==he&&(ae&&(he=1-he),i.clearDepth(he),fe=he)},reset:function(){L=!1,G=null,Y=null,fe=null,ae=!1}}}function s(){let L=!1,ae=null,G=null,Y=null,fe=null,he=null,ke=null,Lt=null,on=null;return{setTest:function(ct){L||(ct?ce(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(ct){ae!==ct&&!L&&(i.stencilMask(ct),ae=ct)},setFunc:function(ct,Jn,Ri){(G!==ct||Y!==Jn||fe!==Ri)&&(i.stencilFunc(ct,Jn,Ri),G=ct,Y=Jn,fe=Ri)},setOp:function(ct,Jn,Ri){(he!==ct||ke!==Jn||Lt!==Ri)&&(i.stencilOp(ct,Jn,Ri),he=ct,ke=Jn,Lt=Ri)},setLocked:function(ct){L=ct},setClear:function(ct){on!==ct&&(i.clearStencil(ct),on=ct)},reset:function(){L=!1,ae=null,G=null,Y=null,fe=null,he=null,ke=null,Lt=null,on=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,m=[],g=null,x=!1,d=null,p=null,_=null,v=null,b=null,R=null,S=null,A=new ie(0,0,0),C=0,E=!1,M=null,P=null,H=null,B=null,W=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,te=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(V)[1]),X=te>=1):V.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),X=te>=2);let oe=null,de={},Ee=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),ft=new et().fromArray(Ee),q=new et().fromArray(Ve);function ne(L,ae,G,Y){let fe=new Uint8Array(4),he=i.createTexture();i.bindTexture(L,he),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<G;ke++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Y,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(ae+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return he}let ye={};ye[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(fa),qe(!1),je(vm),ce(i.CULL_FACE),U(Mi);function ce(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Ce(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function De(L,ae){return h[L]!==ae?(i.bindFramebuffer(L,ae),h[L]=ae,L===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ae),L===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function We(L,ae){let G=m,Y=!1;if(L){G=f.get(ae),G===void 0&&(G=[],f.set(ae,G));let fe=L.textures;if(G.length!==fe.length||G[0]!==i.COLOR_ATTACHMENT0){for(let he=0,ke=fe.length;he<ke;he++)G[he]=i.COLOR_ATTACHMENT0+he;G.length=fe.length,Y=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,Y=!0);Y&&i.drawBuffers(G)}function Et(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let Ze={[ur]:i.FUNC_ADD,[db]:i.FUNC_SUBTRACT,[pb]:i.FUNC_REVERSE_SUBTRACT};Ze[mb]=i.MIN,Ze[gb]=i.MAX;let Ut={[xb]:i.ZERO,[bb]:i.ONE,[vb]:i.SRC_COLOR,[fu]:i.SRC_ALPHA,[Eb]:i.SRC_ALPHA_SATURATE,[wb]:i.DST_COLOR,[yb]:i.DST_ALPHA,[_b]:i.ONE_MINUS_SRC_COLOR,[du]:i.ONE_MINUS_SRC_ALPHA,[Sb]:i.ONE_MINUS_DST_COLOR,[Mb]:i.ONE_MINUS_DST_ALPHA,[Tb]:i.CONSTANT_COLOR,[Ab]:i.ONE_MINUS_CONSTANT_COLOR,[Rb]:i.CONSTANT_ALPHA,[Cb]:i.ONE_MINUS_CONSTANT_ALPHA};function U(L,ae,G,Y,fe,he,ke,Lt,on,ct){if(L===Mi){x===!0&&(Ce(i.BLEND),x=!1);return}if(x===!1&&(ce(i.BLEND),x=!0),L!==fb){if(L!==d||ct!==E){if((p!==ur||b!==ur)&&(i.blendEquation(i.FUNC_ADD),p=ur,b=ur),ct)switch(L){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pr:i.blendFunc(i.ONE,i.ONE);break;case _m:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ym:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _m:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ym:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}_=null,v=null,R=null,S=null,A.set(0,0,0),C=0,d=L,E=ct}return}fe=fe||ae,he=he||G,ke=ke||Y,(ae!==p||fe!==b)&&(i.blendEquationSeparate(Ze[ae],Ze[fe]),p=ae,b=fe),(G!==_||Y!==v||he!==R||ke!==S)&&(i.blendFuncSeparate(Ut[G],Ut[Y],Ut[he],Ut[ke]),_=G,v=Y,R=he,S=ke),(Lt.equals(A)===!1||on!==C)&&(i.blendColor(Lt.r,Lt.g,Lt.b,on),A.copy(Lt),C=on),d=L,E=!1}function Hn(L,ae){L.side===ii?Ce(i.CULL_FACE):ce(i.CULL_FACE);let G=L.side===Mn;ae&&(G=!G),qe(G),L.blending===bs&&L.transparent===!1?U(Mi):U(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Y=L.stencilWrite;o.setTest(Y),Y&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),vt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function qe(L){M!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),M=L)}function je(L){L!==hb?(ce(i.CULL_FACE),L!==P&&(L===vm?i.cullFace(i.BACK):L===ub?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),P=L}function Ae(L){L!==H&&(X&&i.lineWidth(L),H=L)}function vt(L,ae,G){L?(ce(i.POLYGON_OFFSET_FILL),(B!==ae||W!==G)&&(i.polygonOffset(ae,G),B=ae,W=G)):Ce(i.POLYGON_OFFSET_FILL)}function Te(L){L?ce(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function T(L){L===void 0&&(L=i.TEXTURE0+K-1),oe!==L&&(i.activeTexture(L),oe=L)}function y(L,ae,G){G===void 0&&(oe===null?G=i.TEXTURE0+K-1:G=oe);let Y=de[G];Y===void 0&&(Y={type:void 0,texture:void 0},de[G]=Y),(Y.type!==L||Y.texture!==ae)&&(oe!==G&&(i.activeTexture(G),oe=G),i.bindTexture(L,ae||ye[L]),Y.type=L,Y.texture=ae)}function F(){let L=de[oe];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function le(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Qe(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ie(L){ft.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ft.copy(L))}function ge(L){q.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),q.copy(L))}function Ye(L,ae){let G=l.get(ae);G===void 0&&(G=new WeakMap,l.set(ae,G));let Y=G.get(L);Y===void 0&&(Y=i.getUniformBlockIndex(ae,L.name),G.set(L,Y))}function Fe(L,ae){let Y=l.get(ae).get(L);c.get(ae)!==Y&&(i.uniformBlockBinding(ae,Y,L.__bindingPointIndex),c.set(ae,Y))}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},oe=null,de={},h={},f=new WeakMap,m=[],g=null,x=!1,d=null,p=null,_=null,v=null,b=null,R=null,S=null,A=new ie(0,0,0),C=0,E=!1,M=null,P=null,H=null,B=null,W=null,ft.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Ce,bindFramebuffer:De,drawBuffers:We,useProgram:Et,setBlending:U,setMaterial:Hn,setFlipSided:qe,setCullFace:je,setLineWidth:Ae,setPolygonOffset:vt,setScissorTest:Te,activeTexture:T,bindTexture:y,unbindTexture:F,compressedTexImage2D:j,compressedTexImage3D:J,texImage2D:me,texImage3D:Re,updateUBOMapping:Ye,uniformBlockBinding:Fe,texStorage2D:Qe,texStorage3D:Q,texSubImage2D:$,texSubImage3D:Me,compressedTexSubImage2D:le,compressedTexSubImage3D:pe,scissor:Ie,viewport:ge,reset:mt}}function mg(i,e,t,n){let s=K1(n);switch(t){case Gg:return i*e;case Wg:return i*e;case Xg:return i*e*2;case Of:return i*e/s.components*s.byteLength;case zf:return i*e/s.components*s.byteLength;case $g:return i*e*2/s.components*s.byteLength;case Bf:return i*e*2/s.components*s.byteLength;case Vg:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case Hf:return i*e*4/s.components*s.byteLength;case $c:case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jc:case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Su:case Tu:return Math.max(i,16)*Math.max(e,8)/4;case wu:case Eu:return Math.max(i,8)*Math.max(e,8)/2;case Au:case Ru:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Iu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Du:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ku:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Nu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ou:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Gu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Kc:case Wu:case Xu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qg:case $u:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qu:case ju:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function K1(i){switch(i){case Gi:case zg:return{byteLength:1,components:1};case mo:case Bg:case Nn:return{byteLength:2,components:1};case Nf:case Ff:return{byteLength:2,components:4};case mr:case Uf:case ri:return{byteLength:4,components:1};case Hg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function J1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Se,u=new WeakMap,h,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return m?new OffscreenCanvas(T,y):go("canvas")}function x(T,y,F){let j=1,J=Te(T);if((J.width>F||J.height>F)&&(j=F/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let $=Math.floor(j*J.width),Me=Math.floor(j*J.height);h===void 0&&(h=g($,Me));let le=y?g($,Me):h;return le.width=$,le.height=Me,le.getContext("2d").drawImage(T,0,0,$,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+$+"x"+Me+")."),le}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function d(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function _(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(T,y,F,j,J=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=y;if(y===i.RED&&(F===i.FLOAT&&($=i.R32F),F===i.HALF_FLOAT&&($=i.R16F),F===i.UNSIGNED_BYTE&&($=i.R8)),y===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&($=i.R8UI),F===i.UNSIGNED_SHORT&&($=i.R16UI),F===i.UNSIGNED_INT&&($=i.R32UI),F===i.BYTE&&($=i.R8I),F===i.SHORT&&($=i.R16I),F===i.INT&&($=i.R32I)),y===i.RG&&(F===i.FLOAT&&($=i.RG32F),F===i.HALF_FLOAT&&($=i.RG16F),F===i.UNSIGNED_BYTE&&($=i.RG8)),y===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&($=i.RG8UI),F===i.UNSIGNED_SHORT&&($=i.RG16UI),F===i.UNSIGNED_INT&&($=i.RG32UI),F===i.BYTE&&($=i.RG8I),F===i.SHORT&&($=i.RG16I),F===i.INT&&($=i.RG32I)),y===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&($=i.RGB8UI),F===i.UNSIGNED_SHORT&&($=i.RGB16UI),F===i.UNSIGNED_INT&&($=i.RGB32UI),F===i.BYTE&&($=i.RGB8I),F===i.SHORT&&($=i.RGB16I),F===i.INT&&($=i.RGB32I)),y===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&($=i.RGBA8UI),F===i.UNSIGNED_SHORT&&($=i.RGBA16UI),F===i.UNSIGNED_INT&&($=i.RGBA32UI),F===i.BYTE&&($=i.RGBA8I),F===i.SHORT&&($=i.RGBA16I),F===i.INT&&($=i.RGBA32I)),y===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),y===i.RGBA){let Me=J?Ll:He.getTransfer(j);F===i.FLOAT&&($=i.RGBA32F),F===i.HALF_FLOAT&&($=i.RGBA16F),F===i.UNSIGNED_BYTE&&($=Me===at?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function b(T,y){let F;return T?y===null||y===mr||y===ma?F=i.DEPTH24_STENCIL8:y===ri?F=i.DEPTH32F_STENCIL8:y===mo&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===mr||y===ma?F=i.DEPTH_COMPONENT24:y===ri?F=i.DEPTH_COMPONENT32F:y===mo&&(F=i.DEPTH_COMPONENT16),F}function R(T,y){return d(T)===!0||T.isFramebufferTexture&&T.minFilter!==jt&&T.minFilter!==fn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function S(T){let y=T.target;y.removeEventListener("dispose",S),C(y),y.isVideoTexture&&u.delete(y)}function A(T){let y=T.target;y.removeEventListener("dispose",A),M(y)}function C(T){let y=n.get(T);if(y.__webglInit===void 0)return;let F=T.source,j=f.get(F);if(j){let J=j[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&E(T),Object.keys(j).length===0&&f.delete(F)}n.remove(T)}function E(T){let y=n.get(T);i.deleteTexture(y.__webglTexture);let F=T.source,j=f.get(F);delete j[y.__cacheKey],a.memory.textures--}function M(T){let y=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let J=0;J<y.__webglFramebuffer[j].length;J++)i.deleteFramebuffer(y.__webglFramebuffer[j][J]);else i.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)i.deleteFramebuffer(y.__webglFramebuffer[j]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let F=T.textures;for(let j=0,J=F.length;j<J;j++){let $=n.get(F[j]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(F[j])}n.remove(T)}let P=0;function H(){P=0}function B(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function W(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function K(T,y){let F=n.get(T);if(T.isVideoTexture&&Ae(T),T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){let j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(F,T,y);return}}t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+y)}function X(T,y){let F=n.get(T);if(T.version>0&&F.__version!==T.version){q(F,T,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+y)}function te(T,y){let F=n.get(T);if(T.version>0&&F.__version!==T.version){q(F,T,y);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+y)}function V(T,y){let F=n.get(T);if(T.version>0&&F.__version!==T.version){ne(F,T,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+y)}let oe={[Hi]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[po]:i.MIRRORED_REPEAT},de={[jt]:i.NEAREST,[kf]:i.NEAREST_MIPMAP_NEAREST,[ra]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[lo]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},Ee={[Bb]:i.NEVER,[$b]:i.ALWAYS,[Hb]:i.LESS,[Yg]:i.LEQUAL,[Gb]:i.EQUAL,[Xb]:i.GEQUAL,[Vb]:i.GREATER,[Wb]:i.NOTEQUAL};function Ve(T,y){if(y.type===ri&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===fn||y.magFilter===lo||y.magFilter===ra||y.magFilter===yi||y.minFilter===fn||y.minFilter===lo||y.minFilter===ra||y.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,oe[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,oe[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,oe[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,de[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,de[y.minFilter]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ee[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===jt||y.minFilter!==ra&&y.minFilter!==yi||y.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ft(T,y){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",S));let j=y.source,J=f.get(j);J===void 0&&(J={},f.set(j,J));let $=W(y);if($!==T.__cacheKey){J[$]===void 0&&(J[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),J[$].usedTimes++;let Me=J[T.__cacheKey];Me!==void 0&&(J[T.__cacheKey].usedTimes--,Me.usedTimes===0&&E(y)),T.__cacheKey=$,T.__webglTexture=J[$].texture}return F}function q(T,y,F){let j=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=i.TEXTURE_3D);let J=ft(T,y),$=y.source;t.bindTexture(j,T.__webglTexture,i.TEXTURE0+F);let Me=n.get($);if($.version!==Me.__version||J===!0){t.activeTexture(i.TEXTURE0+F);let le=He.getPrimaries(He.workingColorSpace),pe=y.colorSpace===gs?null:He.getPrimaries(y.colorSpace),Qe=y.colorSpace===gs||le===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let Q=x(y.image,!1,s.maxTextureSize);Q=vt(y,Q);let me=r.convert(y.format,y.colorSpace),Re=r.convert(y.type),Ie=v(y.internalFormat,me,Re,y.colorSpace,y.isVideoTexture);Ve(j,y);let ge,Ye=y.mipmaps,Fe=y.isVideoTexture!==!0,mt=Me.__version===void 0||J===!0,L=$.dataReady,ae=R(y,Q);if(y.isDepthTexture)Ie=b(y.format===ga,y.type),mt&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,Ie,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,Ie,Q.width,Q.height,0,me,Re,null));else if(y.isDataTexture)if(Ye.length>0){Fe&&mt&&t.texStorage2D(i.TEXTURE_2D,ae,Ie,Ye[0].width,Ye[0].height);for(let G=0,Y=Ye.length;G<Y;G++)ge=Ye[G],Fe?L&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,ge.width,ge.height,me,Re,ge.data):t.texImage2D(i.TEXTURE_2D,G,Ie,ge.width,ge.height,0,me,Re,ge.data);y.generateMipmaps=!1}else Fe?(mt&&t.texStorage2D(i.TEXTURE_2D,ae,Ie,Q.width,Q.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,me,Re,Q.data)):t.texImage2D(i.TEXTURE_2D,0,Ie,Q.width,Q.height,0,me,Re,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Fe&&mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Ie,Ye[0].width,Ye[0].height,Q.depth);for(let G=0,Y=Ye.length;G<Y;G++)if(ge=Ye[G],y.format!==Wn)if(me!==null)if(Fe){if(L)if(y.layerUpdates.size>0){let fe=mg(ge.width,ge.height,y.format,y.type);for(let he of y.layerUpdates){let ke=ge.data.subarray(he*fe/ge.data.BYTES_PER_ELEMENT,(he+1)*fe/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,he,ge.width,ge.height,1,me,ke)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,ge.width,ge.height,Q.depth,me,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,Ie,ge.width,ge.height,Q.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,ge.width,ge.height,Q.depth,me,Re,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,G,Ie,ge.width,ge.height,Q.depth,0,me,Re,ge.data)}else{Fe&&mt&&t.texStorage2D(i.TEXTURE_2D,ae,Ie,Ye[0].width,Ye[0].height);for(let G=0,Y=Ye.length;G<Y;G++)ge=Ye[G],y.format!==Wn?me!==null?Fe?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,G,Ie,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?L&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,ge.width,ge.height,me,Re,ge.data):t.texImage2D(i.TEXTURE_2D,G,Ie,ge.width,ge.height,0,me,Re,ge.data)}else if(y.isDataArrayTexture)if(Fe){if(mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Ie,Q.width,Q.height,Q.depth),L)if(y.layerUpdates.size>0){let G=mg(Q.width,Q.height,y.format,y.type);for(let Y of y.layerUpdates){let fe=Q.data.subarray(Y*G/Q.data.BYTES_PER_ELEMENT,(Y+1)*G/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,Q.width,Q.height,1,me,Re,fe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,me,Re,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,Q.width,Q.height,Q.depth,0,me,Re,Q.data);else if(y.isData3DTexture)Fe?(mt&&t.texStorage3D(i.TEXTURE_3D,ae,Ie,Q.width,Q.height,Q.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,me,Re,Q.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,Q.width,Q.height,Q.depth,0,me,Re,Q.data);else if(y.isFramebufferTexture){if(mt)if(Fe)t.texStorage2D(i.TEXTURE_2D,ae,Ie,Q.width,Q.height);else{let G=Q.width,Y=Q.height;for(let fe=0;fe<ae;fe++)t.texImage2D(i.TEXTURE_2D,fe,Ie,G,Y,0,me,Re,null),G>>=1,Y>>=1}}else if(Ye.length>0){if(Fe&&mt){let G=Te(Ye[0]);t.texStorage2D(i.TEXTURE_2D,ae,Ie,G.width,G.height)}for(let G=0,Y=Ye.length;G<Y;G++)ge=Ye[G],Fe?L&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,me,Re,ge):t.texImage2D(i.TEXTURE_2D,G,Ie,me,Re,ge);y.generateMipmaps=!1}else if(Fe){if(mt){let G=Te(Q);t.texStorage2D(i.TEXTURE_2D,ae,Ie,G.width,G.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Re,Q)}else t.texImage2D(i.TEXTURE_2D,0,Ie,me,Re,Q);d(y)&&p(j),Me.__version=$.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function ne(T,y,F){if(y.image.length!==6)return;let j=ft(T,y),J=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);let $=n.get(J);if(J.version!==$.__version||j===!0){t.activeTexture(i.TEXTURE0+F);let Me=He.getPrimaries(He.workingColorSpace),le=y.colorSpace===gs?null:He.getPrimaries(y.colorSpace),pe=y.colorSpace===gs||Me===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Qe=y.isCompressedTexture||y.image[0].isCompressedTexture,Q=y.image[0]&&y.image[0].isDataTexture,me=[];for(let Y=0;Y<6;Y++)!Qe&&!Q?me[Y]=x(y.image[Y],!0,s.maxCubemapSize):me[Y]=Q?y.image[Y].image:y.image[Y],me[Y]=vt(y,me[Y]);let Re=me[0],Ie=r.convert(y.format,y.colorSpace),ge=r.convert(y.type),Ye=v(y.internalFormat,Ie,ge,y.colorSpace),Fe=y.isVideoTexture!==!0,mt=$.__version===void 0||j===!0,L=J.dataReady,ae=R(y,Re);Ve(i.TEXTURE_CUBE_MAP,y);let G;if(Qe){Fe&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Ye,Re.width,Re.height);for(let Y=0;Y<6;Y++){G=me[Y].mipmaps;for(let fe=0;fe<G.length;fe++){let he=G[fe];y.format!==Wn?Ie!==null?Fe?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,fe,0,0,he.width,he.height,Ie,he.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,fe,Ye,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,fe,0,0,he.width,he.height,Ie,ge,he.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,fe,Ye,he.width,he.height,0,Ie,ge,he.data)}}}else{if(G=y.mipmaps,Fe&&mt){G.length>0&&ae++;let Y=Te(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Ye,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(Q){Fe?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,me[Y].width,me[Y].height,Ie,ge,me[Y].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ye,me[Y].width,me[Y].height,0,Ie,ge,me[Y].data);for(let fe=0;fe<G.length;fe++){let ke=G[fe].image[Y].image;Fe?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,fe+1,0,0,ke.width,ke.height,Ie,ge,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,fe+1,Ye,ke.width,ke.height,0,Ie,ge,ke.data)}}else{Fe?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ie,ge,me[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ye,Ie,ge,me[Y]);for(let fe=0;fe<G.length;fe++){let he=G[fe];Fe?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,fe+1,0,0,Ie,ge,he.image[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,fe+1,Ye,Ie,ge,he.image[Y])}}}d(y)&&p(i.TEXTURE_CUBE_MAP),$.__version=J.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function ye(T,y,F,j,J,$){let Me=r.convert(F.format,F.colorSpace),le=r.convert(F.type),pe=v(F.internalFormat,Me,le,F.colorSpace),Qe=n.get(y),Q=n.get(F);if(Q.__renderTarget=y,!Qe.__hasExternalTextures){let me=Math.max(1,y.width>>$),Re=Math.max(1,y.height>>$);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,$,pe,me,Re,y.depth,0,Me,le,null):t.texImage2D(J,$,pe,me,Re,0,Me,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),je(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,J,Q.__webglTexture,0,qe(y)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,J,Q.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(T,y,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){let j=y.depthTexture,J=j&&j.isDepthTexture?j.type:null,$=b(y.stencilBuffer,J),Me=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=qe(y);je(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,$,y.width,y.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,$,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,$,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,T)}else{let j=y.textures;for(let J=0;J<j.length;J++){let $=j[J],Me=r.convert($.format,$.colorSpace),le=r.convert($.type),pe=v($.internalFormat,Me,le,$.colorSpace),Qe=qe(y);F&&je(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,pe,y.width,y.height):je(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,pe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,pe,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(y.depthTexture);j.__renderTarget=y,(!j.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);let J=j.__webglTexture,$=qe(y);if(y.depthTexture.format===la)je(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(y.depthTexture.format===ga)je(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function De(T){let y=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let j=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){let J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=j}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ce(y.__webglFramebuffer,T)}else if(F){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=i.createRenderbuffer(),ce(y.__webglDepthbuffer[j],T,!1);else{let J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,$)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ce(y.__webglDepthbuffer,T,!1);else{let j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,J)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(T,y,F){let j=n.get(T);y!==void 0&&ye(j.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&De(T)}function Et(T){let y=T.texture,F=n.get(T),j=n.get(y);T.addEventListener("dispose",A);let J=T.textures,$=T.isWebGLCubeRenderTarget===!0,Me=J.length>1;if(Me||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=y.version,a.memory.textures++),$){F.__webglFramebuffer=[];for(let le=0;le<6;le++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[le]=[];for(let pe=0;pe<y.mipmaps.length;pe++)F.__webglFramebuffer[le][pe]=i.createFramebuffer()}else F.__webglFramebuffer[le]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let le=0;le<y.mipmaps.length;le++)F.__webglFramebuffer[le]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Me)for(let le=0,pe=J.length;le<pe;le++){let Qe=n.get(J[le]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&je(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let le=0;le<J.length;le++){let pe=J[le];F.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[le]);let Qe=r.convert(pe.format,pe.colorSpace),Q=r.convert(pe.type),me=v(pe.internalFormat,Qe,Q,pe.colorSpace,T.isXRRenderTarget===!0),Re=qe(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,me,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,F.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(F.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,y);for(let le=0;le<6;le++)if(y.mipmaps&&y.mipmaps.length>0)for(let pe=0;pe<y.mipmaps.length;pe++)ye(F.__webglFramebuffer[le][pe],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,pe);else ye(F.__webglFramebuffer[le],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);d(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let le=0,pe=J.length;le<pe;le++){let Qe=J[le],Q=n.get(Qe);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture),Ve(i.TEXTURE_2D,Qe),ye(F.__webglFramebuffer,T,Qe,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,0),d(Qe)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(le=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,j.__webglTexture),Ve(le,y),y.mipmaps&&y.mipmaps.length>0)for(let pe=0;pe<y.mipmaps.length;pe++)ye(F.__webglFramebuffer[pe],T,y,i.COLOR_ATTACHMENT0,le,pe);else ye(F.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,le,0);d(y)&&p(le),t.unbindTexture()}T.depthBuffer&&De(T)}function Ze(T){let y=T.textures;for(let F=0,j=y.length;F<j;F++){let J=y[F];if(d(J)){let $=_(T),Me=n.get(J).__webglTexture;t.bindTexture($,Me),p($),t.unbindTexture()}}}let Ut=[],U=[];function Hn(T){if(T.samples>0){if(je(T)===!1){let y=T.textures,F=T.width,j=T.height,J=i.COLOR_BUFFER_BIT,$=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(T),le=y.length>1;if(le)for(let pe=0;pe<y.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let pe=0;pe<y.length;pe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[pe]);let Qe=n.get(y[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,F,j,0,0,F,j,J,i.NEAREST),c===!0&&(Ut.length=0,U.length=0,Ut.push(i.COLOR_ATTACHMENT0+pe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ut.push($),U.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let pe=0;pe<y.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,Me.__webglColorRenderbuffer[pe]);let Qe=n.get(y[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function qe(T){return Math.min(s.maxSamples,T.samples)}function je(T){let y=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ae(T){let y=a.render.frame;u.get(T)!==y&&(u.set(T,y),T.update())}function vt(T,y){let F=T.colorSpace,j=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==pn&&F!==gs&&(He.getTransfer(F)===at?(j!==Wn||J!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),y}function Te(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.setTexture2D=K,this.setTexture2DArray=X,this.setTexture3D=te,this.setTextureCube=V,this.rebindTextures=We,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=Hn,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=je}function Z1(i,e){function t(n,s=gs){let r,a=He.getTransfer(s);if(n===Gi)return i.UNSIGNED_BYTE;if(n===Nf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ff)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hg)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zg)return i.BYTE;if(n===Bg)return i.SHORT;if(n===mo)return i.UNSIGNED_SHORT;if(n===Uf)return i.INT;if(n===mr)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===Gg)return i.ALPHA;if(n===Vg)return i.RGB;if(n===Wn)return i.RGBA;if(n===Wg)return i.LUMINANCE;if(n===Xg)return i.LUMINANCE_ALPHA;if(n===la)return i.DEPTH_COMPONENT;if(n===ga)return i.DEPTH_STENCIL;if(n===Of)return i.RED;if(n===zf)return i.RED_INTEGER;if(n===$g)return i.RG;if(n===Bf)return i.RG_INTEGER;if(n===Hf)return i.RGBA_INTEGER;if(n===$c||n===qc||n===jc||n===Yc)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$c)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$c)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wu||n===Su||n===Eu||n===Tu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Su)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Au||n===Ru||n===Cu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Au||n===Ru)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pu||n===Iu||n===Lu||n===Du||n===ku||n===Uu||n===Nu||n===Fu||n===Ou||n===zu||n===Bu||n===Hu||n===Gu||n===Vu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Iu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Du)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ku)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ou)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vu)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kc||n===Wu||n===Xu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Kc)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qg||n===$u||n===qu||n===ju)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$u)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ju)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ma?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var hf=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},wt=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q1={type:"move"},fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let d=t.getJointPose(x,n),p=this._getHandJoint(l,x);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Q1)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ew=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Yt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:ew,fragmentShader:tw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new Wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ff=class extends Vi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,m=null,g=null,x=new uf,d=t.getContextAttributes(),p=null,_=null,v=[],b=[],R=new Se,S=null,A=new Gt;A.viewport=new et;let C=new Gt;C.viewport=new et;let E=[A,C],M=new hf,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ne=v[q];return ne===void 0&&(ne=new fo,v[q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(q){let ne=v[q];return ne===void 0&&(ne=new fo,v[q]=ne),ne.getGripSpace()},this.getHand=function(q){let ne=v[q];return ne===void 0&&(ne=new fo,v[q]=ne),ne.getHandSpace()};function B(q){let ne=b.indexOf(q.inputSource);if(ne===-1)return;let ye=v[ne];ye!==void 0&&(ye.update(q.inputSource,q.frame,l||a),ye.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",K);for(let q=0;q<v.length;q++){let ne=b[q];ne!==null&&(b[q]=null,v[q].disconnect(ne))}P=null,H=null,x.reset(),e.setRenderTarget(p),m=null,f=null,h=null,s=null,_=null,ft.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",W),s.addEventListener("inputsourceschange",K),d.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){let ne={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new tn(m.framebufferWidth,m.framebufferHeight,{format:Wn,type:Gi,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil})}else{let ne=null,ye=null,ce=null;d.depth&&(ce=d.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=d.stencil?ga:la,ye=d.stencil?ma:mr);let Ce={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new tn(f.textureWidth,f.textureHeight,{format:Wn,type:Gi,depthTexture:new al(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(q){for(let ne=0;ne<q.removed.length;ne++){let ye=q.removed[ne],ce=b.indexOf(ye);ce>=0&&(b[ce]=null,v[ce].disconnect(ye))}for(let ne=0;ne<q.added.length;ne++){let ye=q.added[ne],ce=b.indexOf(ye);if(ce===-1){for(let De=0;De<v.length;De++)if(De>=b.length){b.push(ye),ce=De;break}else if(b[De]===null){b[De]=ye,ce=De;break}if(ce===-1)break}let Ce=v[ce];Ce&&Ce.connect(ye)}}let X=new I,te=new I;function V(q,ne,ye){X.setFromMatrixPosition(ne.matrixWorld),te.setFromMatrixPosition(ye.matrixWorld);let ce=X.distanceTo(te),Ce=ne.projectionMatrix.elements,De=ye.projectionMatrix.elements,We=Ce[14]/(Ce[10]-1),Et=Ce[14]/(Ce[10]+1),Ze=(Ce[9]+1)/Ce[5],Ut=(Ce[9]-1)/Ce[5],U=(Ce[8]-1)/Ce[0],Hn=(De[8]+1)/De[0],qe=We*U,je=We*Hn,Ae=ce/(-U+Hn),vt=Ae*-U;if(ne.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(vt),q.translateZ(Ae),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ce[10]===-1)q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Te=We+Ae,T=Et+Ae,y=qe-vt,F=je+(ce-vt),j=Ze*Et/T*Te,J=Ut*Et/T*Te;q.projectionMatrix.makePerspective(y,F,j,J,Te,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function oe(q,ne){ne===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ne.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ne=q.near,ye=q.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(ye=x.depthFar)),M.near=C.near=A.near=ne,M.far=C.far=A.far=ye,(P!==M.near||H!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,H=M.far),A.layers.mask=q.layers.mask|2,C.layers.mask=q.layers.mask|4,M.layers.mask=A.layers.mask|C.layers.mask;let ce=q.parent,Ce=M.cameras;oe(M,ce);for(let De=0;De<Ce.length;De++)oe(Ce[De],ce);Ce.length===2?V(M,A,C):M.projectionMatrix.copy(A.projectionMatrix),de(q,M,ce)};function de(q,ne,ye){ye===null?q.matrix.copy(ne.matrixWorld):(q.matrix.copy(ye.matrixWorld),q.matrix.invert(),q.matrix.multiply(ne.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=va*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Ee=null;function Ve(q,ne){if(u=ne.getViewerPose(l||a),g=ne,u!==null){let ye=u.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let ce=!1;ye.length!==M.cameras.length&&(M.cameras.length=0,ce=!0);for(let De=0;De<ye.length;De++){let We=ye[De],Et=null;if(m!==null)Et=m.getViewport(We);else{let Ut=h.getViewSubImage(f,We);Et=Ut.viewport,De===0&&(e.setRenderTargetTextures(_,Ut.colorTexture,f.ignoreDepthValues?void 0:Ut.depthStencilTexture),e.setRenderTarget(_))}let Ze=E[De];Ze===void 0&&(Ze=new Gt,Ze.layers.enable(De),Ze.viewport=new et,E[De]=Ze),Ze.matrix.fromArray(We.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(We.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(Et.x,Et.y,Et.width,Et.height),De===0&&(M.matrix.copy(Ze.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ce===!0&&M.cameras.push(Ze)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){let De=h.getDepthInformation(ye[0]);De&&De.isValid&&De.texture&&x.init(e,De,s.renderState)}}for(let ye=0;ye<v.length;ye++){let ce=b[ye],Ce=v[ye];ce!==null&&Ce!==void 0&&Ce.update(ce,ne,l||a)}Ee&&Ee(q,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let ft=new t0;ft.setAnimationLoop(Ve),this.setAnimationLoop=function(q){Ee=q},this.dispose=function(){}}},lr=new kn,nw=new Pe;function iw(i,e){function t(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,e0(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,_,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(d,p):p.isMeshToonMaterial?(r(d,p),h(d,p)):p.isMeshPhongMaterial?(r(d,p),u(d,p)):p.isMeshStandardMaterial?(r(d,p),f(d,p),p.isMeshPhysicalMaterial&&m(d,p,b)):p.isMeshMatcapMaterial?(r(d,p),g(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),x(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(a(d,p),p.isLineDashedMaterial&&o(d,p)):p.isPointsMaterial?c(d,p,_,v):p.isSpriteMaterial?l(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,t(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Mn&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,t(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Mn&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,t(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,t(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let _=e.get(p),v=_.envMap,b=_.envMapRotation;v&&(d.envMap.value=v,lr.copy(b),lr.x*=-1,lr.y*=-1,lr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),d.envMapRotation.value.setFromMatrix4(nw.makeRotationFromEuler(lr)),d.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,d.aoMapTransform))}function a(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform))}function o(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function c(d,p,_,v){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*_,d.scale.value=v*.5,p.map&&(d.map.value=p.map,t(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function l(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,t(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,t(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function u(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function h(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,_){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function x(d,p){let _=e.get(p).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sw(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let b=v.program;n.uniformBlockBinding(_,b)}function l(_,v){let b=s[_.id];b===void 0&&(g(_),b=u(_),s[_.id]=b,_.addEventListener("dispose",d));let R=v.program;n.updateUBOMapping(_,R);let S=e.render.frame;r[_.id]!==S&&(f(_),r[_.id]=S)}function u(_){let v=h();_.__bindingPointIndex=v;let b=i.createBuffer(),R=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,R,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],b=_.uniforms,R=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,A=b.length;S<A;S++){let C=Array.isArray(b[S])?b[S]:[b[S]];for(let E=0,M=C.length;E<M;E++){let P=C[E];if(m(P,S,E,R)===!0){let H=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],W=0;for(let K=0;K<B.length;K++){let X=B[K],te=x(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,H+W,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,W),W+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(_,v,b,R){let S=_.value,A=v+"_"+b;if(R[A]===void 0)return typeof S=="number"||typeof S=="boolean"?R[A]=S:R[A]=S.clone(),!0;{let C=R[A];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return R[A]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(_){let v=_.uniforms,b=0,R=16;for(let A=0,C=v.length;A<C;A++){let E=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,P=E.length;M<P;M++){let H=E[M],B=Array.isArray(H.value)?H.value:[H.value];for(let W=0,K=B.length;W<K;W++){let X=B[W],te=x(X),V=b%R,oe=V%te.boundary,de=V+oe;b+=oe,de!==0&&R-de<te.storage&&(b+=R-de),H.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=b,b+=te.storage}}}let S=b%R;return S>0&&(b+=R-S),_.__size=b,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function d(_){let v=_.target;v.removeEventListener("dispose",d);let b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ol=class{constructor(e={}){let{canvas:t=lv(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),x=new Int32Array(4),d=null,p=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this.toneMapping=vs,this.toneMappingExposure=1;let b=this,R=!1,S=0,A=0,C=null,E=-1,M=null,P=new et,H=new et,B=null,W=new ie(0),K=0,X=t.width,te=t.height,V=1,oe=null,de=null,Ee=new et(0,0,X,te),Ve=new et(0,0,X,te),ft=!1,q=new bo,ne=!1,ye=!1,ce=new Pe,Ce=new Pe,De=new I,We=new et,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function Ut(){return C===null?V:1}let U=n;function Hn(w,D){return t.getContext(w,D)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",he,!1),U===null){let D="webgl2";if(U=Hn(D,w),U===null)throw Hn(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let qe,je,Ae,vt,Te,T,y,F,j,J,$,Me,le,pe,Qe,Q,me,Re,Ie,ge,Ye,Fe,mt,L;function ae(){qe=new _M(U),qe.init(),Fe=new Z1(U,qe),je=new pM(U,qe,e,Fe),Ae=new Y1(U,qe),je.reverseDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),vt=new wM(U),Te=new N1,T=new J1(U,qe,Ae,Te,je,Fe,vt),y=new gM(b),F=new vM(b),j=new Pv(U),mt=new fM(U,j),J=new yM(U,j,vt,mt),$=new EM(U,J,j,vt),Ie=new SM(U,je,T),Q=new mM(Te),Me=new U1(b,y,F,qe,je,mt,Q),le=new iw(b,Te),pe=new O1,Qe=new W1(qe),Re=new uM(b,y,F,Ae,$,m,c),me=new q1(b,$,je),L=new sw(U,vt,je,Ae),ge=new dM(U,qe,vt),Ye=new MM(U,qe,vt),vt.programs=Me.programs,b.capabilities=je,b.extensions=qe,b.properties=Te,b.renderLists=pe,b.shadowMap=me,b.state=Ae,b.info=vt}ae();let G=new ff(b,U);this.xr=G,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=qe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=qe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize(X,te,!1))},this.getSize=function(w){return w.set(X,te)},this.setSize=function(w,D,O=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,te=D,t.width=Math.floor(w*V),t.height=Math.floor(D*V),O===!0&&(t.style.width=w+"px",t.style.height=D+"px"),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(X*V,te*V).floor()},this.setDrawingBufferSize=function(w,D,O){X=w,te=D,V=O,t.width=Math.floor(w*O),t.height=Math.floor(D*O),this.setViewport(0,0,w,D)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(Ee)},this.setViewport=function(w,D,O,z){w.isVector4?Ee.set(w.x,w.y,w.z,w.w):Ee.set(w,D,O,z),Ae.viewport(P.copy(Ee).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(Ve)},this.setScissor=function(w,D,O,z){w.isVector4?Ve.set(w.x,w.y,w.z,w.w):Ve.set(w,D,O,z),Ae.scissor(H.copy(Ve).multiplyScalar(V).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(w){Ae.setScissorTest(ft=w)},this.setOpaqueSort=function(w){oe=w},this.setTransparentSort=function(w){de=w},this.getClearColor=function(w){return w.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(w=!0,D=!0,O=!0){let z=0;if(w){let k=!1;if(C!==null){let ee=C.texture.format;k=ee===Hf||ee===Bf||ee===zf}if(k){let ee=C.texture.type,ue=ee===Gi||ee===mr||ee===mo||ee===ma||ee===Nf||ee===Ff,be=Re.getClearColor(),ve=Re.getClearAlpha(),Le=be.r,Ue=be.g,_e=be.b;ue?(g[0]=Le,g[1]=Ue,g[2]=_e,g[3]=ve,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Le,x[1]=Ue,x[2]=_e,x[3]=ve,U.clearBufferiv(U.COLOR,0,x))}else z|=U.COLOR_BUFFER_BIT}D&&(z|=U.DEPTH_BUFFER_BIT),O&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),pe.dispose(),Qe.dispose(),Te.dispose(),y.dispose(),F.dispose(),$.dispose(),mt.dispose(),L.dispose(),Me.dispose(),G.dispose(),G.removeEventListener("sessionstart",Kp),G.removeEventListener("sessionend",Jp),Js.stop()};function Y(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let w=vt.autoReset,D=me.enabled,O=me.autoUpdate,z=me.needsUpdate,k=me.type;ae(),vt.autoReset=w,me.enabled=D,me.autoUpdate=O,me.needsUpdate=z,me.type=k}function he(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ke(w){let D=w.target;D.removeEventListener("dispose",ke),Lt(D)}function Lt(w){on(w),Te.remove(w)}function on(w){let D=Te.get(w).programs;D!==void 0&&(D.forEach(function(O){Me.releaseProgram(O)}),w.isShaderMaterial&&Me.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,O,z,k,ee){D===null&&(D=Et);let ue=k.isMesh&&k.matrixWorld.determinant()<0,be=Ox(w,D,O,z,k);Ae.setMaterial(z,ue);let ve=O.index,Le=1;if(z.wireframe===!0){if(ve=J.getWireframeAttribute(O),ve===void 0)return;Le=2}let Ue=O.drawRange,_e=O.attributes.position,tt=Ue.start*Le,gt=(Ue.start+Ue.count)*Le;ee!==null&&(tt=Math.max(tt,ee.start*Le),gt=Math.min(gt,(ee.start+ee.count)*Le)),ve!==null?(tt=Math.max(tt,0),gt=Math.min(gt,ve.count)):_e!=null&&(tt=Math.max(tt,0),gt=Math.min(gt,_e.count));let _t=gt-tt;if(_t<0||_t===1/0)return;mt.setup(k,z,be,O,ve);let _n,st=ge;if(ve!==null&&(_n=j.get(ve),st=Ye,st.setIndex(_n)),k.isMesh)z.wireframe===!0?(Ae.setLineWidth(z.wireframeLinewidth*Ut()),st.setMode(U.LINES)):st.setMode(U.TRIANGLES);else if(k.isLine){let we=z.linewidth;we===void 0&&(we=1),Ae.setLineWidth(we*Ut()),k.isLineSegments?st.setMode(U.LINES):k.isLineLoop?st.setMode(U.LINE_LOOP):st.setMode(U.LINE_STRIP)}else k.isPoints?st.setMode(U.POINTS):k.isSprite&&st.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)st.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))st.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let we=k._multiDrawStarts,Ci=k._multiDrawCounts,rt=k._multiDrawCount,Zn=ve?j.get(ve).bytesPerElement:1,Nr=Te.get(z).currentProgram.getUniforms();for(let Cn=0;Cn<rt;Cn++)Nr.setValue(U,"_gl_DrawID",Cn),st.render(we[Cn]/Zn,Ci[Cn])}else if(k.isInstancedMesh)st.renderInstances(tt,_t,k.count);else if(O.isInstancedBufferGeometry){let we=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Ci=Math.min(O.instanceCount,we);st.renderInstances(tt,_t,Ci)}else st.render(tt,_t)};function ct(w,D,O){w.transparent===!0&&w.side===ii&&w.forceSinglePass===!1?(w.side=Mn,w.needsUpdate=!0,lc(w,D,O),w.side=wi,w.needsUpdate=!0,lc(w,D,O),w.side=ii):lc(w,D,O)}this.compile=function(w,D,O=null){O===null&&(O=w),p=Qe.get(O),p.init(D),v.push(p),O.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),w!==O&&w.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let z=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ee=k.material;if(ee)if(Array.isArray(ee))for(let ue=0;ue<ee.length;ue++){let be=ee[ue];ct(be,O,k),z.add(be)}else ct(ee,O,k),z.add(ee)}),v.pop(),p=null,z},this.compileAsync=function(w,D,O=null){let z=this.compile(w,D,O);return new Promise(k=>{function ee(){if(z.forEach(function(ue){Te.get(ue).currentProgram.isReady()&&z.delete(ue)}),z.size===0){k(w);return}setTimeout(ee,10)}qe.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Jn=null;function Ri(w){Jn&&Jn(w)}function Kp(){Js.stop()}function Jp(){Js.start()}let Js=new t0;Js.setAnimationLoop(Ri),typeof self<"u"&&Js.setContext(self),this.setAnimationLoop=function(w){Jn=w,G.setAnimationLoop(w),w===null?Js.stop():Js.start()},G.addEventListener("sessionstart",Kp),G.addEventListener("sessionend",Jp),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(D),D=G.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,D,C),p=Qe.get(w,v.length),p.init(D),v.push(p),Ce.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),q.setFromProjectionMatrix(Ce),ye=this.localClippingEnabled,ne=Q.init(this.clippingPlanes,ye),d=pe.get(w,_.length),d.init(),_.push(d),G.enabled===!0&&G.isPresenting===!0){let ee=b.xr.getDepthSensingMesh();ee!==null&&yh(ee,D,-1/0,b.sortObjects)}yh(w,D,0,b.sortObjects),d.finish(),b.sortObjects===!0&&d.sort(oe,de),Ze=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Ze&&Re.addToRenderList(d,w),this.info.render.frame++,ne===!0&&Q.beginShadows();let O=p.state.shadowsArray;me.render(O,w,D),ne===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=d.opaque,k=d.transmissive;if(p.setupLights(),D.isArrayCamera){let ee=D.cameras;if(k.length>0)for(let ue=0,be=ee.length;ue<be;ue++){let ve=ee[ue];Qp(z,k,w,ve)}Ze&&Re.render(w);for(let ue=0,be=ee.length;ue<be;ue++){let ve=ee[ue];Zp(d,w,ve,ve.viewport)}}else k.length>0&&Qp(z,k,w,D),Ze&&Re.render(w),Zp(d,w,D);C!==null&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(b,w,D),mt.resetDefaultState(),E=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],ne===!0&&Q.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?d=_[_.length-1]:d=null};function yh(w,D,O,z){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)O=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||q.intersectsSprite(w)){z&&We.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ce);let ue=$.update(w),be=w.material;be.visible&&d.push(w,ue,be,O,We.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||q.intersectsObject(w))){let ue=$.update(w),be=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),We.copy(w.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),We.copy(ue.boundingSphere.center)),We.applyMatrix4(w.matrixWorld).applyMatrix4(Ce)),Array.isArray(be)){let ve=ue.groups;for(let Le=0,Ue=ve.length;Le<Ue;Le++){let _e=ve[Le],tt=be[_e.materialIndex];tt&&tt.visible&&d.push(w,ue,tt,O,We.z,_e)}}else be.visible&&d.push(w,ue,be,O,We.z,null)}}let ee=w.children;for(let ue=0,be=ee.length;ue<be;ue++)yh(ee[ue],D,O,z)}function Zp(w,D,O,z){let k=w.opaque,ee=w.transmissive,ue=w.transparent;p.setupLightsView(O),ne===!0&&Q.setGlobalState(b.clippingPlanes,O),z&&Ae.viewport(P.copy(z)),k.length>0&&cc(k,D,O),ee.length>0&&cc(ee,D,O),ue.length>0&&cc(ue,D,O),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Qp(w,D,O,z){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new tn(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?Nn:Gi,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:He.workingColorSpace}));let ee=p.state.transmissionRenderTarget[z.id],ue=z.viewport||P;ee.setSize(ue.z,ue.w);let be=b.getRenderTarget();b.setRenderTarget(ee),b.getClearColor(W),K=b.getClearAlpha(),K<1&&b.setClearColor(16777215,.5),b.clear(),Ze&&Re.render(O);let ve=b.toneMapping;b.toneMapping=vs;let Le=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),ne===!0&&Q.setGlobalState(b.clippingPlanes,z),cc(w,O,z),T.updateMultisampleRenderTarget(ee),T.updateRenderTargetMipmap(ee),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let _e=0,tt=D.length;_e<tt;_e++){let gt=D[_e],_t=gt.object,_n=gt.geometry,st=gt.material,we=gt.group;if(st.side===ii&&_t.layers.test(z.layers)){let Ci=st.side;st.side=Mn,st.needsUpdate=!0,em(_t,O,z,_n,st,we),st.side=Ci,st.needsUpdate=!0,Ue=!0}}Ue===!0&&(T.updateMultisampleRenderTarget(ee),T.updateRenderTargetMipmap(ee))}b.setRenderTarget(be),b.setClearColor(W,K),Le!==void 0&&(z.viewport=Le),b.toneMapping=ve}function cc(w,D,O){let z=D.isScene===!0?D.overrideMaterial:null;for(let k=0,ee=w.length;k<ee;k++){let ue=w[k],be=ue.object,ve=ue.geometry,Le=z===null?ue.material:z,Ue=ue.group;be.layers.test(O.layers)&&em(be,D,O,ve,Le,Ue)}}function em(w,D,O,z,k,ee){w.onBeforeRender(b,D,O,z,k,ee),w.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(b,D,O,z,w,ee),k.transparent===!0&&k.side===ii&&k.forceSinglePass===!1?(k.side=Mn,k.needsUpdate=!0,b.renderBufferDirect(O,D,z,k,w,ee),k.side=wi,k.needsUpdate=!0,b.renderBufferDirect(O,D,z,k,w,ee),k.side=ii):b.renderBufferDirect(O,D,z,k,w,ee),w.onAfterRender(b,D,O,z,k,ee)}function lc(w,D,O){D.isScene!==!0&&(D=Et);let z=Te.get(w),k=p.state.lights,ee=p.state.shadowsArray,ue=k.state.version,be=Me.getParameters(w,k.state,ee,D,O),ve=Me.getProgramCacheKey(be),Le=z.programs;z.environment=w.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(w.isMeshStandardMaterial?F:y).get(w.envMap||z.environment),z.envMapRotation=z.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Le===void 0&&(w.addEventListener("dispose",ke),Le=new Map,z.programs=Le);let Ue=Le.get(ve);if(Ue!==void 0){if(z.currentProgram===Ue&&z.lightsStateVersion===ue)return nm(w,be),Ue}else be.uniforms=Me.getUniforms(w),w.onBeforeCompile(be,b),Ue=Me.acquireProgram(be,ve),Le.set(ve,Ue),z.uniforms=be.uniforms;let _e=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(_e.clippingPlanes=Q.uniform),nm(w,be),z.needsLights=Bx(w),z.lightsStateVersion=ue,z.needsLights&&(_e.ambientLightColor.value=k.state.ambient,_e.lightProbe.value=k.state.probe,_e.directionalLights.value=k.state.directional,_e.directionalLightShadows.value=k.state.directionalShadow,_e.spotLights.value=k.state.spot,_e.spotLightShadows.value=k.state.spotShadow,_e.rectAreaLights.value=k.state.rectArea,_e.ltc_1.value=k.state.rectAreaLTC1,_e.ltc_2.value=k.state.rectAreaLTC2,_e.pointLights.value=k.state.point,_e.pointLightShadows.value=k.state.pointShadow,_e.hemisphereLights.value=k.state.hemi,_e.directionalShadowMap.value=k.state.directionalShadowMap,_e.directionalShadowMatrix.value=k.state.directionalShadowMatrix,_e.spotShadowMap.value=k.state.spotShadowMap,_e.spotLightMatrix.value=k.state.spotLightMatrix,_e.spotLightMap.value=k.state.spotLightMap,_e.pointShadowMap.value=k.state.pointShadowMap,_e.pointShadowMatrix.value=k.state.pointShadowMatrix),z.currentProgram=Ue,z.uniformsList=null,Ue}function tm(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=ua.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function nm(w,D){let O=Te.get(w);O.outputColorSpace=D.outputColorSpace,O.batching=D.batching,O.batchingColor=D.batchingColor,O.instancing=D.instancing,O.instancingColor=D.instancingColor,O.instancingMorph=D.instancingMorph,O.skinning=D.skinning,O.morphTargets=D.morphTargets,O.morphNormals=D.morphNormals,O.morphColors=D.morphColors,O.morphTargetsCount=D.morphTargetsCount,O.numClippingPlanes=D.numClippingPlanes,O.numIntersection=D.numClipIntersection,O.vertexAlphas=D.vertexAlphas,O.vertexTangents=D.vertexTangents,O.toneMapping=D.toneMapping}function Ox(w,D,O,z,k){D.isScene!==!0&&(D=Et),T.resetTextureUnits();let ee=D.fog,ue=z.isMeshStandardMaterial?D.environment:null,be=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:pn,ve=(z.isMeshStandardMaterial?F:y).get(z.envMap||ue),Le=z.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ue=!!O.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),_e=!!O.morphAttributes.position,tt=!!O.morphAttributes.normal,gt=!!O.morphAttributes.color,_t=vs;z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(_t=b.toneMapping);let _n=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,st=_n!==void 0?_n.length:0,we=Te.get(z),Ci=p.state.lights;if(ne===!0&&(ye===!0||w!==M)){let Gn=w===M&&z.id===E;Q.setState(z,w,Gn)}let rt=!1;z.version===we.__version?(we.needsLights&&we.lightsStateVersion!==Ci.state.version||we.outputColorSpace!==be||k.isBatchedMesh&&we.batching===!1||!k.isBatchedMesh&&we.batching===!0||k.isBatchedMesh&&we.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&we.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&we.instancing===!1||!k.isInstancedMesh&&we.instancing===!0||k.isSkinnedMesh&&we.skinning===!1||!k.isSkinnedMesh&&we.skinning===!0||k.isInstancedMesh&&we.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&we.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&we.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&we.instancingMorph===!1&&k.morphTexture!==null||we.envMap!==ve||z.fog===!0&&we.fog!==ee||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Q.numPlanes||we.numIntersection!==Q.numIntersection)||we.vertexAlphas!==Le||we.vertexTangents!==Ue||we.morphTargets!==_e||we.morphNormals!==tt||we.morphColors!==gt||we.toneMapping!==_t||we.morphTargetsCount!==st)&&(rt=!0):(rt=!0,we.__version=z.version);let Zn=we.currentProgram;rt===!0&&(Zn=lc(z,D,k));let Nr=!1,Cn=!1,Ha=!1,yt=Zn.getUniforms(),mi=we.uniforms;if(Ae.useProgram(Zn.program)&&(Nr=!0,Cn=!0,Ha=!0),z.id!==E&&(E=z.id,Cn=!0),Nr||M!==w){Ae.buffers.depth.getReversed()?(ce.copy(w.projectionMatrix),uv(ce),fv(ce),yt.setValue(U,"projectionMatrix",ce)):yt.setValue(U,"projectionMatrix",w.projectionMatrix),yt.setValue(U,"viewMatrix",w.matrixWorldInverse);let as=yt.map.cameraPosition;as!==void 0&&as.setValue(U,De.setFromMatrixPosition(w.matrixWorld)),je.logarithmicDepthBuffer&&yt.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&yt.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,Cn=!0,Ha=!0)}if(k.isSkinnedMesh){yt.setOptional(U,k,"bindMatrix"),yt.setOptional(U,k,"bindMatrixInverse");let Gn=k.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),yt.setValue(U,"boneTexture",Gn.boneTexture,T))}k.isBatchedMesh&&(yt.setOptional(U,k,"batchingTexture"),yt.setValue(U,"batchingTexture",k._matricesTexture,T),yt.setOptional(U,k,"batchingIdTexture"),yt.setValue(U,"batchingIdTexture",k._indirectTexture,T),yt.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&yt.setValue(U,"batchingColorTexture",k._colorsTexture,T));let Ga=O.morphAttributes;if((Ga.position!==void 0||Ga.normal!==void 0||Ga.color!==void 0)&&Ie.update(k,O,Zn),(Cn||we.receiveShadow!==k.receiveShadow)&&(we.receiveShadow=k.receiveShadow,yt.setValue(U,"receiveShadow",k.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(mi.envMap.value=ve,mi.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&D.environment!==null&&(mi.envMapIntensity.value=D.environmentIntensity),Cn&&(yt.setValue(U,"toneMappingExposure",b.toneMappingExposure),we.needsLights&&zx(mi,Ha),ee&&z.fog===!0&&le.refreshFogUniforms(mi,ee),le.refreshMaterialUniforms(mi,z,V,te,p.state.transmissionRenderTarget[w.id]),ua.upload(U,tm(we),mi,T)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ua.upload(U,tm(we),mi,T),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&yt.setValue(U,"center",k.center),yt.setValue(U,"modelViewMatrix",k.modelViewMatrix),yt.setValue(U,"normalMatrix",k.normalMatrix),yt.setValue(U,"modelMatrix",k.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Gn=z.uniformsGroups;for(let as=0,os=Gn.length;as<os;as++){let im=Gn[as];L.update(im,Zn),L.bind(im,Zn)}}return Zn}function zx(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Bx(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,D,O){Te.get(w.texture).__webglTexture=D,Te.get(w.depthTexture).__webglTexture=O;let z=Te.get(w);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=O===void 0,z.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,D){let O=Te.get(w);O.__webglFramebuffer=D,O.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,O=0){C=w,S=D,A=O;let z=!0,k=null,ee=!1,ue=!1;if(w){let ve=Te.get(w);if(ve.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(U.FRAMEBUFFER,null),z=!1;else if(ve.__webglFramebuffer===void 0)T.setupRenderTarget(w);else if(ve.__hasExternalTextures)T.rebindTextures(w,Te.get(w.texture).__webglTexture,Te.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let _e=w.depthTexture;if(ve.__boundDepthTexture!==_e){if(_e!==null&&Te.has(_e)&&(w.width!==_e.image.width||w.height!==_e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(w)}}let Le=w.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ue=!0);let Ue=Te.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ue[D])?k=Ue[D][O]:k=Ue[D],ee=!0):w.samples>0&&T.useMultisampledRTT(w)===!1?k=Te.get(w).__webglMultisampledFramebuffer:Array.isArray(Ue)?k=Ue[O]:k=Ue,P.copy(w.viewport),H.copy(w.scissor),B=w.scissorTest}else P.copy(Ee).multiplyScalar(V).floor(),H.copy(Ve).multiplyScalar(V).floor(),B=ft;if(Ae.bindFramebuffer(U.FRAMEBUFFER,k)&&z&&Ae.drawBuffers(w,k),Ae.viewport(P),Ae.scissor(H),Ae.setScissorTest(B),ee){let ve=Te.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,ve.__webglTexture,O)}else if(ue){let ve=Te.get(w.texture),Le=D||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,ve.__webglTexture,O||0,Le)}E=-1},this.readRenderTargetPixels=function(w,D,O,z,k,ee,ue){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ue!==void 0&&(be=be[ue]),be){Ae.bindFramebuffer(U.FRAMEBUFFER,be);try{let ve=w.texture,Le=ve.format,Ue=ve.type;if(!je.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-z&&O>=0&&O<=w.height-k&&U.readPixels(D,O,z,k,Fe.convert(Le),Fe.convert(Ue),ee)}finally{let ve=C!==null?Te.get(C).__webglFramebuffer:null;Ae.bindFramebuffer(U.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(w,D,O,z,k,ee,ue){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ue!==void 0&&(be=be[ue]),be){let ve=w.texture,Le=ve.format,Ue=ve.type;if(!je.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=w.width-z&&O>=0&&O<=w.height-k){Ae.bindFramebuffer(U.FRAMEBUFFER,be);let _e=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,_e),U.bufferData(U.PIXEL_PACK_BUFFER,ee.byteLength,U.STREAM_READ),U.readPixels(D,O,z,k,Fe.convert(Le),Fe.convert(Ue),0);let tt=C!==null?Te.get(C).__webglFramebuffer:null;Ae.bindFramebuffer(U.FRAMEBUFFER,tt);let gt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await hv(U,gt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,_e),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ee),U.deleteBuffer(_e),U.deleteSync(gt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,D=null,O=0){w.isTexture!==!0&&(oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,w=arguments[1]);let z=Math.pow(2,-O),k=Math.floor(w.image.width*z),ee=Math.floor(w.image.height*z),ue=D!==null?D.x:0,be=D!==null?D.y:0;T.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,O,0,0,ue,be,k,ee),Ae.unbindTexture()},this.copyTextureToTexture=function(w,D,O=null,z=null,k=0){w.isTexture!==!0&&(oo("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,w=arguments[1],D=arguments[2],k=arguments[3]||0,O=null);let ee,ue,be,ve,Le,Ue,_e,tt,gt,_t=w.isCompressedTexture?w.mipmaps[k]:w.image;O!==null?(ee=O.max.x-O.min.x,ue=O.max.y-O.min.y,be=O.isBox3?O.max.z-O.min.z:1,ve=O.min.x,Le=O.min.y,Ue=O.isBox3?O.min.z:0):(ee=_t.width,ue=_t.height,be=_t.depth||1,ve=0,Le=0,Ue=0),z!==null?(_e=z.x,tt=z.y,gt=z.z):(_e=0,tt=0,gt=0);let _n=Fe.convert(D.format),st=Fe.convert(D.type),we;D.isData3DTexture?(T.setTexture3D(D,0),we=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(T.setTexture2DArray(D,0),we=U.TEXTURE_2D_ARRAY):(T.setTexture2D(D,0),we=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let Ci=U.getParameter(U.UNPACK_ROW_LENGTH),rt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Zn=U.getParameter(U.UNPACK_SKIP_PIXELS),Nr=U.getParameter(U.UNPACK_SKIP_ROWS),Cn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,_t.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_t.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ve),U.pixelStorei(U.UNPACK_SKIP_ROWS,Le),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ue);let Ha=w.isDataArrayTexture||w.isData3DTexture,yt=D.isDataArrayTexture||D.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let mi=Te.get(w),Ga=Te.get(D),Gn=Te.get(mi.__renderTarget),as=Te.get(Ga.__renderTarget);Ae.bindFramebuffer(U.READ_FRAMEBUFFER,Gn.__webglFramebuffer),Ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,as.__webglFramebuffer);for(let os=0;os<be;os++)Ha&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.get(w).__webglTexture,k,Ue+os),w.isDepthTexture?(yt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.get(D).__webglTexture,k,gt+os),U.blitFramebuffer(ve,Le,ee,ue,_e,tt,ee,ue,U.DEPTH_BUFFER_BIT,U.NEAREST)):yt?U.copyTexSubImage3D(we,k,_e,tt,gt+os,ve,Le,ee,ue):U.copyTexSubImage2D(we,k,_e,tt,gt+os,ve,Le,ee,ue);Ae.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else yt?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(we,k,_e,tt,gt,ee,ue,be,_n,st,_t.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(we,k,_e,tt,gt,ee,ue,be,_n,_t.data):U.texSubImage3D(we,k,_e,tt,gt,ee,ue,be,_n,st,_t):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,k,_e,tt,ee,ue,_n,st,_t.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,k,_e,tt,_t.width,_t.height,_n,_t.data):U.texSubImage2D(U.TEXTURE_2D,k,_e,tt,ee,ue,_n,st,_t);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ci),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,rt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Zn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Nr),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Cn),k===0&&D.generateMipmaps&&U.generateMipmap(we),Ae.unbindTexture()},this.copyTextureToTexture3D=function(w,D,O=null,z=null,k=0){return w.isTexture!==!0&&(oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,z=arguments[1]||null,w=arguments[2],D=arguments[3],k=arguments[4]||0),oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,D,O,z,k)},this.initRenderTarget=function(w){Te.get(w).__webglFramebuffer===void 0&&T.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),Ae.unbindTexture()},this.resetState=function(){S=0,A=0,C=null,Ae.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}};var cl=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ie(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ll=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},vo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yu,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new I,_o=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var gg=new I,xg=new et,bg=new et,rw=new I,vg=new Pe,zc=new I,ou=new Dn,_g=new Pe,cu=new gr,hl=class extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Mm,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,zc),this.boundingBox.expandByPoint(zc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,zc),this.boundingSphere.expandByPoint(zc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ou.copy(this.boundingSphere),ou.applyMatrix4(s),e.ray.intersectsSphere(ou)!==!1&&(_g.copy(s).invert(),cu.copy(e.ray).applyMatrix4(_g),!(this.boundingBox!==null&&cu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,cu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Mm?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Db?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;xg.fromBufferAttribute(s.attributes.skinIndex,e),bg.fromBufferAttribute(s.attributes.skinWeight,e),gg.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=bg.getComponent(r);if(a!==0){let o=xg.getComponent(r);vg.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(rw.copy(gg).applyMatrix4(vg),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},yo=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},ul=class extends Yt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=jt,u=jt,h,f){super(null,a,o,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yg=new Pe,aw=new Pe,fl=class i{constructor(e=[],t=[]){this.uuid=ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:aw;yg.multiplyMatrices(o,t[r]),yg.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ul(t,e,e,Wn,ri);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new yo),this.bones.push(a),this.boneInverses.push(new Pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Si=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sa=new Pe,Mg=new Pe,Bc=[],wg=new Rt,ow=new Pe,io=new Ke,so=new Dn,Sn=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ow)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sa),wg.copy(e.boundingBox).applyMatrix4(sa),this.boundingBox.union(wg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sa),so.copy(e.boundingSphere).applyMatrix4(sa),this.boundingSphere.union(so)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(n),e.ray.intersectsSphere(so)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sa),Mg.multiplyMatrices(n,sa),io.matrixWorld=Mg,io.raycast(e,Bc);for(let a=0,o=Bc.length;a<o;a++){let c=Bc[a];c.instanceId=r,c.object=this,t.push(c)}Bc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ul(new Float32Array(s*this.count),s,this.count,Of,ri));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var br=class extends wn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},dl=new I,pl=new I,Sg=new Pe,ro=new gr,Hc=new Dn,lu=new I,Eg=new I,ys=class extends Ct{constructor(e=new Pt,t=new br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)dl.fromBufferAttribute(t,s-1),pl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=dl.distanceTo(pl);e.setAttribute("lineDistance",new pt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hc.copy(n.boundingSphere),Hc.applyMatrix4(s),Hc.radius+=r,e.ray.intersectsSphere(Hc)===!1)return;Sg.copy(s).invert(),ro.copy(e.ray).applyMatrix4(Sg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let m=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=m,d=g-1;x<d;x+=l){let p=u.getX(x),_=u.getX(x+1),v=Gc(this,e,ro,c,p,_);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(g-1),d=u.getX(m),p=Gc(this,e,ro,c,x,d);p&&t.push(p)}}else{let m=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=m,d=g-1;x<d;x+=l){let p=Gc(this,e,ro,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Gc(this,e,ro,c,g-1,m);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gc(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(dl.fromBufferAttribute(a,s),pl.fromBufferAttribute(a,r),t.distanceSqToSegment(dl,pl,lu,Eg)>n)return;lu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(lu);if(!(c<e.near||c>e.far))return{distance:c,point:Eg.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Tg=new I,Ag=new I,ml=class extends ys{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Tg.fromBufferAttribute(t,s),Ag.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Tg.distanceTo(Ag);e.setAttribute("lineDistance",new pt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},gl=class extends ys{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Mo=class extends wn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rg=new Pe,df=new gr,Vc=new Dn,Wc=new I,xl=class extends Ct{constructor(e=new Pt,t=new Mo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vc.copy(n.boundingSphere),Vc.applyMatrix4(s),Vc.radius+=r,e.ray.intersectsSphere(Vc)===!1)return;Rg.copy(s).invert(),df.copy(e.ray).applyMatrix4(Rg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=f,x=m;g<x;g++){let d=l.getX(g);Wc.fromBufferAttribute(h,d),Cg(Wc,d,c,s,e,t,this)}}else{let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let g=f,x=m;g<x;g++)Wc.fromBufferAttribute(h,g),Cg(Wc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cg(i,e,t,n,s,r,a){let o=df.distanceSqToPoint(i);if(o<t){let c=new I;df.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var wo=class extends Yt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ya=class i extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,u=new Se;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let m=n+h/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bl=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],m=[],g=0,x=[],d=n/2,p=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(m,2));function _(){let b=new I,R=new I,S=0,A=(t-e)/n;for(let C=0;C<=r;C++){let E=[],M=C/r,P=M*(t-e)+e;for(let H=0;H<=s;H++){let B=H/s,W=B*c+o,K=Math.sin(W),X=Math.cos(W);R.x=P*K,R.y=-M*n+d,R.z=P*X,h.push(R.x,R.y,R.z),b.set(K,A,X).normalize(),f.push(b.x,b.y,b.z),m.push(B,1-M),E.push(g++)}x.push(E)}for(let C=0;C<s;C++)for(let E=0;E<r;E++){let M=x[E][C],P=x[E+1][C],H=x[E+1][C+1],B=x[E][C+1];(e>0||E!==0)&&(u.push(M,P,B),S+=3),(t>0||E!==r-1)&&(u.push(P,H,B),S+=3)}l.addGroup(p,S,0),p+=S}function v(b){let R=g,S=new Se,A=new I,C=0,E=b===!0?e:t,M=b===!0?1:-1;for(let H=1;H<=s;H++)h.push(0,d*M,0),f.push(0,M,0),m.push(.5,.5),g++;let P=g;for(let H=0;H<=s;H++){let W=H/s*c+o,K=Math.cos(W),X=Math.sin(W);A.x=E*X,A.y=d*M,A.z=E*K,h.push(A.x,A.y,A.z),f.push(0,M,0),S.x=K*.5+.5,S.y=X*.5*M+.5,m.push(S.x,S.y),g++}for(let H=0;H<s;H++){let B=R+H,W=P+H;b===!0?u.push(W,W+1,B):u.push(W+1,W,B),C+=3}l.addGroup(p,C,b===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var vl=class i extends Pt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],u=[],h=e,f=(t-e)/s,m=new I,g=new Se;for(let x=0;x<=s;x++){for(let d=0;d<=n;d++){let p=r+d/n*a;m.x=h*Math.cos(p),m.y=h*Math.sin(p),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){let d=x*(n+1);for(let p=0;p<n;p++){let _=p+d,v=_,b=_+n+1,R=_+n+2,S=_+1;o.push(v,b,S),o.push(b,R,S)}}this.setIndex(o),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var vr=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new I,f=new I,m=[],g=[],x=[],d=[];for(let p=0;p<=n;p++){let _=[],v=p/n,b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let R=0;R<=t;R++){let S=R/t;h.x=-e*Math.cos(s+S*r)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(s+S*r)*Math.sin(a+v*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),d.push(S+b,1-v),_.push(l++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let v=u[p][_+1],b=u[p][_],R=u[p+1][_],S=u[p+1][_+1];(p!==0||a>0)&&m.push(v,b,S),(p!==n-1||c<Math.PI)&&m.push(b,R,S)}this.setIndex(m),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _l=class extends Dt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Ma=class extends wn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vf,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Un=class extends Ma{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return un(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wa=class extends wn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vf,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Xc(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function cw(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lw(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Pg(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function a0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pf=class extends Ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:aa,endingEnd:aa}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case oa:r=e,o=2*t-n;break;case Jc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case oa:a=e,c=2*n-t;break;case Jc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),x=g*g,d=x*g,p=-f*d+2*f*x-f*g,_=(1+f)*d+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-m)*d+(1.5+m)*x+.5*g,b=m*d-m*x;for(let R=0;R!==o;++R)r[R]=p*a[u+R]+_*a[l+R]+v*a[c+R]+b*a[h+R];return r}},yl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},mf=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xc(t,this.TimeBufferType),this.values=Xc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xc(e.times,Array),values:Xc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xa:t=this.InterpolantFactoryMethodDiscrete;break;case ba:t=this.InterpolantFactoryMethodLinear;break;case kh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return kh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&cw(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kh,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,f=h-n,m=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[m+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[h+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=ba;var ws=class extends Xn{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=xa;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Xn{};Ml.prototype.ValueTypeName="color";var Xi=class extends Xn{};Xi.prototype.ValueTypeName="number";var gf=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)dn.slerpFlat(r,0,a,l-o,a,l,c);return r}},$i=class extends Xn{InterpolantFactoryMethodLinear(e){return new gf(this.times,this.values,this.getValueSize(),e)}};$i.prototype.ValueTypeName="quaternion";$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends Xn{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=xa;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Xn{};qi.prototype.ValueTypeName="vector";var Sa=class{constructor(e="",t=-1,n=[],s=Gf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ai(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(uw(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Xn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=lw(c);c=Pg(c,1,u),l=Pg(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Xi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,m,g,x){if(m.length!==0){let d=[],p=[];a0(m,d,p,g),d.length!==0&&x.push(new h(f,d,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let m={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)m[f[g].morphTargets[x]]=-1;for(let x in m){let d=[],p=[];for(let _=0;_!==f[g].morphTargets.length;++_){let v=f[g];d.push(v.time),p.push(v.morphTarget===x?1:0)}s.push(new Xi(".morphTargetInfluence["+x+"]",d,p))}c=m.length*a}else{let m=".bones["+t[h].name+"]";n(qi,m+".position",f,"pos",s),n($i,m+".quaternion",f,"rot",s),n(qi,m+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function hw(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xi;case"vector":case"vector2":case"vector3":case"vector4":return qi;case"color":return Ml;case"quaternion":return $i;case"bool":case"boolean":return ws;case"string":return Ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function uw(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=hw(i.type);if(i.times===void 0){let t=[],n=[];a0(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var xs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xf=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let m=l[h],g=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}},fw=new xf,ji=class{constructor(e){this.manager=e!==void 0?e:fw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ni={},bf=class extends Error{constructor(e,t){super(e),this.response=t}},So=class extends ji{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=xs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ni[e]!==void 0){Ni[e].push({onLoad:t,onProgress:n,onError:s});return}Ni[e]=[],Ni[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ni[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=f?parseInt(f):0,g=m!==0,x=0,d=new ReadableStream({start(p){_();function _(){h.read().then(({done:v,value:b})=>{if(v)p.close();else{x+=b.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:m});for(let S=0,A=u.length;S<A;S++){let C=u[S];C.onProgress&&C.onProgress(R)}p.enqueue(b),_()}},v=>{p.error(v)})}}});return new Response(d)}else throw new bf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,m=new TextDecoder(f);return l.arrayBuffer().then(g=>m.decode(g))}}}).then(l=>{xs.add(e,l);let u=Ni[e];delete Ni[e];for(let h=0,f=u.length;h<f;h++){let m=u[h];m.onLoad&&m.onLoad(l)}}).catch(l=>{let u=Ni[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ni[e];for(let h=0,f=u.length;h<f;h++){let m=u[h];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var vf=class extends ji{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=xs.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=go("img");function c(){u(),xs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Es=class extends ji{constructor(e){super(e)}load(e,t,n,s){let r=new Yt,a=new vf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ea=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wl=class extends Ea{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hu=new Pe,Ig=new I,Lg=new I,Eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bo,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ig.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ig),Lg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lg),t.updateMatrixWorld(),hu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_f=class extends Eo{constructor(){super(new Gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=va*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Sl=class extends Ea{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new _f}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Dg=new Pe,ao=new I,uu=new I,yf=class extends Eo{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ao.setFromMatrixPosition(e.matrixWorld),n.position.copy(ao),uu.copy(n.position),uu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(uu),n.updateMatrixWorld(),s.makeTranslation(-ao.x,-ao.y,-ao.z),Dg.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dg)}},_r=class extends Ea{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Mf=class extends Eo{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ta=class extends Ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Mf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ts=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},El=class extends Pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Tl=class extends ji{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=xs.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return xs.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),xs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});xs.add(e,c),r.manager.itemStart(e)}};var Al=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=kg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=kg();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function kg(){return performance.now()}var wf=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){dn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;dn.multiplyQuaternionsFlat(e,a,e,t,e,n),dn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},$f="\\[\\]\\.:\\/",dw=new RegExp("["+$f+"]","g"),qf="[^"+$f+"]",pw="[^"+$f.replace("\\.","")+"]",mw=/((?:WC+[\/:])*)/.source.replace("WC",qf),gw=/(WCOD+)?/.source.replace("WCOD",pw),xw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qf),bw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qf),vw=new RegExp("^"+mw+gw+xw+bw+"$"),_w=["material","materials","bones","map"],Sf=class{constructor(e,t,n){let s=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dw,"")}static parseTrackName(e){let t=vw.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_w.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=Sf;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ef=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:aa,endingEnd:aa};for(let l=0;l!==a;++l){let u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=kb,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Nb:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case Gf:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===Ub;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Pl){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=oa,s.endingEnd=oa):(e?s.endingStart=this.zeroSlopeAtStart?oa:aa:s.endingStart=Jc,t?s.endingEnd=this.zeroSlopeAtEnd?oa:aa:s.endingEnd=Jc)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},yw=new Float32Array(1),To=class extends Vi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let f=s[h],m=f.name,g=u[m];if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,m));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;g=new wf(dt.create(n,m,x),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,m),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new yl(new Float32Array(2),new Float32Array(2),1,yw),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Sa.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Gf),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new Ef(this,a,t,n);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Sa.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Ug=new Pe,Rl=class{constructor(e,t,n=0,s=1/0){this.ray=new gr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new xo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ug.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ug),this}intersectObject(e,t=!0,n=[]){return Tf(e,this,n,t),n.sort(Ng),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Tf(e[s],this,n,t);return n.sort(Ng),n}};function Ng(i,e){return i.distance-e.distance}function Tf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Tf(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var kl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Fn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Mw=new _s(-1,1,1,-1,0,1),jf=class extends Pt{constructor(){super(),this.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pt([0,2,0,0,2,0],2))}},ww=new jf,Rs=class{constructor(e){this._mesh=new Ke(ww,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Mw)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ra=class extends Fn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=As.clone(e.uniforms),this.material=new Dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Rs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Co=class extends Fn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ul=class extends Fn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Nl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Se);this._width=n.width,this._height=n.height,t=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ra(kl),this.copyPass.material.blending=Mi,this.clock=new Al}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Co!==void 0&&(a instanceof Co?n=!0:a instanceof Ul&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Fl=class extends Fn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ie}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var c0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ie(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ca=class i extends Fn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Se(e.x,e.y):new Se(256,256),this.clearColor=new ie(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,a,{type:Nn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new tn(r,a,{type:Nn});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let m=new tn(r,a,{type:Nn});m.texture.name="UnrealBloomPass.v"+h,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}let o=c0;this.highPassUniforms=As.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Se(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=kl;this.copyUniforms=As.clone(u.uniforms),this.blendMaterial=new Dt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:pr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ie,this.oldClearAlpha=1,this.basic=new nn,this.fsQuad=new Rs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Se(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Dt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Se(.5,.5)},direction:{value:new Se(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Ca.BlurDirectionX=new Se(1,0);Ca.BlurDirectionY=new Se(0,1);var l0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ol=class extends Fn{constructor(){super();let e=l0;this.uniforms=As.clone(e.uniforms),this.material=new _l({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Rs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},He.getTransfer(this._outputColorSpace)===at&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Cf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Pf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===If?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ao?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Df&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var h0={holy:{x:0,y:0,w:256,h:144,c:8,n:9,f:18},boom:{x:0,y:288,w:128,h:128,c:13,n:13,f:18},raise:{x:0,y:416,w:64,h:128,c:24,n:24,f:18},imp_y:{x:0,y:544,w:96,h:96,c:7,n:7,f:24},imp_b:{x:672,y:544,w:96,h:96,c:10,n:10,f:24},imp_o:{x:0,y:640,w:96,h:96,c:7,n:7,f:24},goo:{x:672,y:640,w:96,h:96,c:8,n:8,f:20},skull:{x:0,y:736,w:64,h:64,c:12,n:12,f:18},dust:{x:768,y:736,w:64,h:64,c:10,n:10,f:20},boom_s:{x:1408,y:736,w:64,h:64,c:8,n:8,f:20},zap:{x:0,y:800,w:64,h:64,c:9,n:9,f:20},heal:{x:576,y:800,w:64,h:64,c:18,n:18,f:20},spark_b:{x:0,y:864,w:64,h:64,c:14,n:14,f:20}};function Yf(i,e){if(e===jg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ro||e===Il){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ro)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var zl=class extends ji{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new gd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ts.extractUrlBase(e);a=Ts.resolveURL(l,this.path)}else a=Ts.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new So(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===m0){try{a[Xe.KHR_BINARY_GLTF]=new xd(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Xe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Sd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Xe.KHR_MATERIALS_UNLIT:a[h]=new ed;break;case Xe.KHR_DRACO_MESH_COMPRESSION:a[h]=new bd(r,this.dracoLoader);break;case Xe.KHR_TEXTURE_TRANSFORM:a[h]=new vd;break;case Xe.KHR_MESH_QUANTIZATION:a[h]=new _d;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Sw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Xe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Qf=class{constructor(e){this.parser=e,this.name=Xe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new ie(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],pn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ta(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new _r(u),l.distance=h;break;case"spot":l=new Sl(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Yi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},ed=class{constructor(){this.name=Xe.KHR_MATERIALS_UNLIT}getMaterialType(){return nn}extendParams(e,t,n){let s=[];e.color=new ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],pn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(s)}},td=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},nd=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Se(o,o)}return Promise.all(r)}},id=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},sd=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},rd=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ie(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],pn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Tt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},ad=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},od=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ie().setRGB(o[0],o[1],o[2],pn),Promise.all(r)}},cd=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ld=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new ie().setRGB(o[0],o[1],o[2],pn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Tt)),Promise.all(r)}},hd=class{constructor(e){this.parser=e,this.name=Xe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},ud=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},fd=class{constructor(e){this.parser=e,this.name=Xe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},dd=class{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},pd=class{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},md=class{constructor(e){this.name=Xe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(m){return m.buffer}):a.ready.then(function(){let m=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(m),u,h,f,s.mode,s.filter),m})})}else return null}},gd=class{constructor(e){this.name=Xe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==$n.TRIANGLES&&l.mode!==$n.TRIANGLE_STRIP&&l.mode!==$n.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,m=[];for(let g of h){let x=new Pe,d=new I,p=new dn,_=new I(1,1,1),v=new Sn(g.geometry,g.material,f);for(let b=0;b<f;b++)c.TRANSLATION&&d.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,b),c.SCALE&&_.fromBufferAttribute(c.SCALE,b),v.setMatrixAt(b,x.compose(d,p,_));for(let b in c)if(b==="_COLOR_0"){let R=c[b];v.instanceColor=new Si(R.array,R.itemSize,R.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);Ct.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),m.push(v)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}},m0="glTF",Po=12,u0={JSON:1313821514,BIN:5130562},xd=class{constructor(e){this.name=Xe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Po),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==m0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Po,r=new DataView(e,Po),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===u0.JSON){let l=new Uint8Array(e,Po+a,o);this.content=n.decode(l)}else if(c===u0.BIN){let l=Po+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=Md[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Md[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],m=Pa[f.componentType];l[h]=m.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(m){for(let g in m.attributes){let x=m.attributes[g],d=c[g];d!==void 0&&(x.normalized=d)}h(m)},o,l,pn,f)})})}},vd=class{constructor(){this.name=Xe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},_d=class{constructor(){this.name=Xe.KHR_MESH_QUANTIZATION}},Bl=class extends Ms{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(n-t)/u,f=h*h,m=f*h,g=e*l,x=g-l,d=-2*m+3*f,p=m-f,_=1-d,v=p-f+h;for(let b=0;b!==o;b++){let R=a[x+b+o],S=a[x+b+c]*u,A=a[g+b+o],C=a[g+b]*u;r[b]=_*R+v*S+d*A+p*C}return r}},Ew=new dn,yd=class extends Bl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Ew.fromArray(r).normalize().toArray(r),r}},$n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Pa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},f0={9728:jt,9729:fn,9984:kf,9985:lo,9986:ra,9987:yi},d0={33071:Oi,33648:po,10497:Hi},Kf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Md={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Tw={CUBICSPLINE:void 0,LINEAR:ba,STEP:xa},Jf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Aw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ma({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:wi})),i.DefaultMaterial}function yr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Rw(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Cw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Pw(i){let e,t=i.extensions&&i.extensions[Xe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Zf(t.attributes):e=i.indices+":"+Zf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Zf(i.targets[n]);return e}function Zf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function wd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Iw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Lw=new Pe,Sd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Sw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Es(this.options.manager):this.textureLoader=new Tl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new So(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return yr(r,o,s),Yi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Xe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ts.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Kf[s.type],o=Pa[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new At(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Kf[s.type],l=Pa[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,m=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,d;if(m&&m!==h){let p=Math.floor(f/m),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(_);v||(x=new l(o,p*m,s.count*m/u),v=new vo(x,m/u),t.cache.add(_,v)),d=new _o(v,c,f%m/u,g)}else o===null?x=new l(s.count*c):x=new l(o,f,s.count*c),d=new At(x,c,g);if(s.sparse!==void 0){let p=Kf.SCALAR,_=Pa[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,R=new _(a[1],v,s.sparse.count*p),S=new l(a[2],b,s.sparse.count*c);o!==null&&(d=new At(d.array.slice(),d.itemSize,d.normalized)),d.normalized=!1;for(let A=0,C=R.length;A<C;A++){let E=R[A];if(d.setX(E,S[A*c]),c>=2&&d.setY(E,S[A*c+1]),c>=3&&d.setZ(E,S[A*c+2]),c>=4&&d.setW(E,S[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}d.normalized=g}return d})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=f0[f.magFilter]||fn,u.minFilter=f0[f.minFilter]||yi,u.wrapS=d0[f.wrapS]||Hi,u.wrapT=d0[f.wrapT]||Hi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==jt&&u.minFilter!==fn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,m){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let d=new Yt(x);d.needsUpdate=!0,f(d)}),t.load(Ts.resolveURL(h,r.path),g,void 0,m)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),Yi(h,a),h.userData.mimeType=a.mimeType||Iw(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Xe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Xe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Xe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Mo,wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new br,wn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ma}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Xe.KHR_MATERIALS_UNLIT]){let h=s[Xe.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new ie(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],pn),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Tt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ii);let u=r.alphaMode||Jf.OPAQUE;if(u===Jf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Jf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==nn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Se(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==nn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==nn){let h=r.emissiveFactor;o.emissive=new ie().setRGB(h[0],h[1],h[2],pn)}return r.emissiveTexture!==void 0&&a!==nn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Yi(h,r),t.associations.set(h,{materials:e}),r.extensions&&yr(s,h,r),h})}createUniqueName(e){let t=dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Xe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return p0(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=Pw(l),h=s[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[Xe.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=p0(new Pt,l,t),s[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?Aw(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let m=0,g=u.length;m<g;m++){let x=u[m],d=a[m],p,_=l[m];if(d.mode===$n.TRIANGLES||d.mode===$n.TRIANGLE_STRIP||d.mode===$n.TRIANGLE_FAN||d.mode===void 0)p=r.isSkinnedMesh===!0?new hl(x,_):new Ke(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),d.mode===$n.TRIANGLE_STRIP?p.geometry=Yf(p.geometry,Il):d.mode===$n.TRIANGLE_FAN&&(p.geometry=Yf(p.geometry,Ro));else if(d.mode===$n.LINES)p=new ml(x,_);else if(d.mode===$n.LINE_STRIP)p=new ys(x,_);else if(d.mode===$n.LINE_LOOP)p=new gl(x,_);else if(d.mode===$n.POINTS)p=new xl(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+d.mode);Object.keys(p.geometry.morphAttributes).length>0&&Cw(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Yi(p,r),d.extensions&&yr(s,p,d),t.assignFinalMaterial(p),h.push(p)}for(let m=0,g=h.length;m<g;m++)t.associations.set(h[m],{meshes:e,primitives:m});if(h.length===1)return r.extensions&&yr(s,h[0],r),h[0];let f=new wt;r.extensions&&yr(s,f,r),t.associations.set(f,{meshes:e});for(let m=0,g=h.length;m<g;m++)f.add(h[m]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Gt(Jg.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new _s(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let f=new Pe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new fl(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let m=s.channels[h],g=s.samplers[m.sampler],x=m.target,d=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",d)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(g),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],m=h[1],g=h[2],x=h[3],d=h[4],p=[];for(let _=0,v=f.length;_<v;_++){let b=f[_],R=m[_],S=g[_],A=x[_],C=d[_];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let E=n._createAnimationTracks(b,R,S,A,C);if(E)for(let M=0;M<E.length;M++)p.push(E[M])}return new Sa(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(f,Lw)});for(let m=0,g=h.length;m<g;m++)u.add(h[m]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new yo:l.length>1?u=new wt:l.length===1?u=l[0]:u=new Ct,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Yi(u,r),r.extensions&&yr(n,u,r),r.matrix!==void 0){let h=new Pe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new wt;n.name&&(r.name=s.createUniqueName(n.name)),Yi(r,n),n.extensions&&yr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,m]of s.associations)(f instanceof wn||f instanceof Yt)&&h.set(f,m);return u.traverse(f=>{let m=s.associations.get(f);m!=null&&h.set(f,m)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];Cs[r.path]===Cs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(Cs[r.path]){case Cs.weights:l=Xi;break;case Cs.rotation:l=$i;break;case Cs.position:case Cs.scale:l=qi;break;default:n.itemSize===1?l=Xi:l=qi;break}let u=s.interpolation!==void 0?Tw[s.interpolation]:ba,h=this._getArrayFromAccessor(n);for(let f=0,m=c.length;f<m;f++){let g=new l(c[f]+"."+Cs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=wd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof $i?yd:Bl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Dw(i,e,t){let n=e.attributes,s=new Rt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){let u=wd(Pa[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,c=new I;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],m=f.min,g=f.max;if(m!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),f.normalized){let x=wd(Pa[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Dn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function p0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Md[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return He.workingColorSpace!==pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${He.workingColorSpace}" not supported.`),Yi(i,e),Dw(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Rw(i,e.targets,t):i})}var g0=(function(){"use strict";var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:i,r,a=WebAssembly.instantiate(o(s),{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var _=new Uint8Array(p.length),v=0;v<p.length;++v){var b=p.charCodeAt(v);_[v]=b>96?b-97:b>64?b-39:b+4}for(var R=0,v=0;v<p.length;++v)_[R++]=_[v]<60?n[_[v]]:(_[v]-60)*64+_[++v];return _.buffer.slice(0,R)}function c(p,_,v,b,R,S){var A=r.exports.sbrk,C=v+3&-4,E=A(C*b),M=A(R.length),P=new Uint8Array(r.exports.memory.buffer);P.set(R,M);var H=p(E,v,b,M,R.length);if(H==0&&S&&S(E,C,b),_.set(P.subarray(E,E+v*b)),A(E-A(0)),H!=0)throw new Error("Malformed buffer data: "+H)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],f=0;function m(p){var _={object:new Worker(p),pending:0,requests:{}};return _.object.onmessage=function(v){var b=v.data;_.pending-=b.count,_.requests[b.id][b.action](b.value),delete _.requests[b.id]},_}function g(p){for(var _="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+d.toString(),v=new Blob([_],{type:"text/javascript"}),b=URL.createObjectURL(v),R=0;R<p;++R)h[R]=m(b);URL.revokeObjectURL(b)}function x(p,_,v,b,R){for(var S=h[0],A=1;A<h.length;++A)h[A].pending<S.pending&&(S=h[A]);return new Promise(function(C,E){var M=new Uint8Array(v),P=f++;S.pending+=p,S.requests[P]={resolve:C,reject:E},S.object.postMessage({id:P,count:p,size:_,source:M,mode:b,filter:R},[M.buffer])})}function d(p){a.then(function(){var _=p.data;try{var v=new Uint8Array(_.count*_.size);c(r.exports[_.mode],v,_.count,_.size,_.source,r.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:v},[v.buffer])}catch(b){self.postMessage({id:_.id,count:_.count,action:"reject",value:b})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,_,v,b,R){c(r.exports.meshopt_decodeVertexBuffer,p,_,v,b,r.exports[l[R]])},decodeIndexBuffer:function(p,_,v,b){c(r.exports.meshopt_decodeIndexBuffer,p,_,v,b)},decodeIndexSequence:function(p,_,v,b){c(r.exports.meshopt_decodeIndexSequence,p,_,v,b)},decodeGltfBuffer:function(p,_,v,b,R,S){c(r.exports[u[R]],p,_,v,b,r.exports[l[S]])},decodeGltfBufferAsync:function(p,_,v,b,R){return h.length>0?x(p,_,v,u[b],l[R]):a.then(function(){var S=new Uint8Array(p*_);return c(r.exports[u[b]],S,p,_,v,r.exports[l[R]]),S})}}})();function Ed(i){let e=new Map,t=new Map,n=i.clone();return x0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function x0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)x0(i.children[n],e.children[n],t)}var Uw="assets/models/",Cd=new zl;Cd.setMeshoptDecoder(g0);var Kt={},b0=!0,Nw=["anim_medium","anim_large","anim_ual","weapons","env","nature","mon_ghost"],v0=new Set(["imp","puglin"]),Fw=new Set(["blackknight","frostgolem","monstrosity","skeleton_golem"]),Ow=i=>new Promise(e=>{let t=window.__HF_MODELS&&window.__HF_MODELS[i];if(!t){e(!1);return}let n=atob(t),s=new Uint8Array(n.length);for(let r=0;r<n.length;r++)s[r]=n.charCodeAt(r);Cd.parse(s.buffer,"",r=>{Kt[i]=r,delete window.__HF_MODELS[i],e(!0)},()=>e(!1))}),zw=i=>new Promise(e=>{let t=document.createElement("script");t.src=i,t.onload=e,t.onerror=e,document.head.appendChild(t)}),Td={};function y0(i,e){if(Kt[i])return Promise.resolve(!0);if(Td[i])return Td[i];let t=async()=>(window.__HF_MODELS=window.__HF_MODELS||{},window.__HF_MODELS[i]||await zw(e),Ow(i));return Td[i]=b0?new Promise(n=>Cd.load(Uw+i+".glb",s=>{Kt[i]=s,n(!0)},void 0,()=>{b0=!1,t().then(n)})):t()}var Ad=null;function Io(){return Ad||(Ad=Promise.all(Nw.map(i=>y0(i,"assets/models.js"))).then(i=>{for(let e of["anim_medium","anim_large"])if(Kt[e])for(let t of Kt[e].animations)for(let n of t.tracks)n.name=n.name.replace(/_\d+(?=\.)/,"");return i.every(Boolean)})),Ad}var M0=i=>y0("c_"+i,`assets/m/c_${i}.js`),Mr=i=>!!Kt["c_"+i];var Pd=i=>i;function w0(i){Pd=i}var Vl=i=>(i.map&&(i.map.anisotropy=4),i.alphaTest===0&&i.transparent&&i.map&&(i.alphaTest=.45,i.transparent=!1),i.metalness=0,Pd(i)),S0=i=>Kt.env&&Kt.env.scene.getObjectByName(i)||Kt.nature&&Kt.nature.scene.getObjectByName(i)||null;function Ki(i){let e=S0(i);if(!e)return null;let t=e.clone(!0);return t.position.set(0,0,0),t.rotation.set(0,0,0),t.scale.set(1,1,1),t.traverse(n=>{n.isMesh&&(Vl(n.material),n.castShadow=!0,n.receiveShadow=!0)}),t}var Hl={};function E0(i){if(Hl[i]!==void 0)return Hl[i];let e=S0(i);if(!e)return Hl[i]=null;e.updateMatrixWorld(!0);let t=new Pe().copy(e.matrixWorld).invert(),n=[],s=new Rt,r=a=>{let o=new Pt;for(let[c,l]of Object.entries(a.attributes))if(c==="position"||c==="normal"){let u=new Float32Array(l.count*3);for(let h=0;h<l.count;h++)u[h*3]=l.getX(h),u[h*3+1]=l.getY(h),u[h*3+2]=l.getZ(h);o.setAttribute(c,new At(u,3))}else o.setAttribute(c,l);return a.index&&o.setIndex(a.index),o};return e.traverse(a=>{if(a.isMesh){let o=new Pe().multiplyMatrices(t,a.matrixWorld),c=r(a.geometry).applyMatrix4(o);c.computeBoundingBox(),s.union(c.boundingBox),n.push({geometry:c,material:Vl(a.material)})}}),n.h=s.max.y-s.min.y,n.w=Math.max(s.max.x-s.min.x,s.max.z-s.min.z),n.minY=s.min.y,Hl[i]=n}var Bw={idle:["Idle_A","Idle_Loop"],idle2:["Idle_B"],walk:["Walking_A","Walk_Loop"],run:["Running_A","Jog_Fwd_Loop"],hit:["Hit_A","Hit_Chest"],die:["Death_A","Death01"],spawn:["Spawn_Ground","Skeletons_Awaken_Floor"],cheer:["Cheering","Idle_B"],chop:["Chopping","Melee_1H_Attack_Chop"],slash:["Melee_1H_Attack_Slice_Diagonal","Melee_1H_Attack_Chop","Sword_Attack"],chop1:["Melee_1H_Attack_Chop"],heavy:["Melee_2H_Attack_Chop","Melee_1H_Attack_Chop","Sword_Attack"],spin:["Melee_2H_Attack_Spin","Melee_1H_Attack_Chop"],dual:["Melee_Dualwield_Attack_Slice","Melee_1H_Attack_Chop"],punch:["Melee_Unarmed_Attack_Punch_A","Melee_1H_Attack_Chop","Punch_Cross"],block:["Melee_Block_Attack","Melee_1H_Attack_Chop"],bow:["Ranged_Bow_Release","Ranged_1H_Shoot","Throw"],shoot:["Ranged_1H_Shoot","Throw"],shoot2:["Ranged_2H_Shoot","Ranged_1H_Shoot"],cast:["Ranged_Magic_Shoot","Throw","Spell_Simple_Shoot"],spell:["Ranged_Magic_Spellcasting","Ranged_Magic_Shoot"],summon:["Ranged_Magic_Summon","Ranged_Magic_Raise","Ranged_Magic_Shoot"],throw:["Throw","Spell_Simple_Shoot"],wave:["Waving","Idle_B"],sit:["Sit_Floor_Idle","Idle_A"],taunt:["Skeletons_Taunt","Idle_B"]},Hw=new Set(["hit","die","spawn","cheer","slash","chop1","heavy","spin","dual","punch","block","bow","shoot","shoot2","cast","spell","summon","throw","taunt","wave"]),Rd=(i,e=1)=>new nn({color:i,transparent:e<1,opacity:e,toneMapped:!1,depthWrite:e>=1});function _0(i,e){let t=Kt.weapons&&Kt.weapons.scene.getObjectByName(i);if(!t)return null;let n=t.clone(!0);return n.position.set(0,0,0),n.traverse(s=>{s.isMesh&&(s.material=s.material.clone(),e&&s.material.color.multiply(new ie(e)),Vl(s.material),s.castShadow=!0)}),n}var Gl={},Gw=new Es;function T0(i){if(Gl[i])return Gl[i].p;let e=Gl[i]={t:null};return e.p=new Promise(t=>Gw.load(`assets/ui/tx_${i}.webp`,n=>{e.t=n,t(!0)},void 0,()=>t(!1))),e.p}function Vw(i,e){let t=Gl[i];if(!t||!t.t)return null;if(!t.ready){let n=t.t;n.colorSpace=e.colorSpace,n.flipY=e.flipY,n.wrapS=e.wrapS,n.wrapT=e.wrapT,n.anisotropy=4,n.needsUpdate=!0,t.ready=!0}return t.t}function Ia(i,e={}){let t=Kt["c_"+i],n=Kt[v0.has(i)?"anim_ual":Fw.has(i)?"anim_large":"anim_medium"];if(!t||!n)return null;let s=Ed(t.scene),r=new wt,a=new wt;r.add(a),a.add(s);let o=new Rt().setFromObject(s),c=o.max.y-o.min.y||1,l=(e.height||1.6)/c;s.scale.setScalar(l),s.position.y=-o.min.y*l,a.rotation.y=Math.PI/2;let u=[];s.traverse(S=>{if(S.isMesh||S.isSkinnedMesh){if(S.material=S.material.clone(),S.frustumCulled=!1,S.castShadow=e.shadows!==!1,S.receiveShadow=!1,e.hide&&e.hide.test(S.name)&&(S.visible=!1),/Eyes/i.test(S.name)&&e.eyes){S.material=Rd(e.eyes);return}if(e.tint&&S.material.color.multiply(new ie(e.tint)),e.skin&&S.material.map){let A=Vw(e.skin,S.material.map);A&&(S.material.map=A)}v0.has(i)&&S.material.emissiveMap&&(S.material.userData.hfGlow=!0,S.material.emissive=new ie(1.6,1.3,1),S.material.emissiveIntensity=1),e.emissive&&(S.material.emissive=new ie(e.emissive),S.material.emissiveIntensity=e.emissiveI||.4),Vl(S.material),u.push(S.material)}});let h=(S,A,C=1)=>{let E=s.getObjectByName(S);if(!E||!A)return null;let M=new wt;return M.add(A),M.scale.setScalar(C),E.add(M),M};if(e.right&&h("handslotr",_0(e.right,e.rightTint)),e.left&&h("handslotl",_0(e.left,e.leftTint)),e.orb){let S=new Ke(new vr(.1,12,10),Rd(new ie(e.orb).multiplyScalar(2.2))),A=new Ke(new vr(.19,12,10),Rd(e.orb,.28)),C=new wt;C.add(S,A),C.position.y=e.orbY??1.05,h("handslotr",C)}let f=null;e.carry&&(f=Ki("lumber"),f&&(f.scale.setScalar(.75),f.rotation.set(0,Math.PI/2,.2),f.position.set(0,.35,-.25),h("chest",f),f.visible=!1));let m=new To(s),g={},x=n.animations;for(let[S,A]of Object.entries(Bw)){let C=A.map(E=>x.find(M=>M.name===E)).find(Boolean);if(C){let E=m.clipAction(C);Hw.has(S)&&(E.setLoop(Pl,1),E.clampWhenFinished=S==="die"),g[S]=E}}let d=null,p=0,_=-1,v=(S,A=.18)=>{let C=g[S];!C||d===C||(C.reset().play(),d&&d.crossFadeTo(C,A,!1),d=C)},b=u.map(S=>({c:S.emissive?S.emissive.clone():new ie(0),i:S.emissiveIntensity||0,col:S.color?S.color.clone():null})),R={root:r,rig:s,mixer:m,name:i,state(S){p>0&&S!=="die"||v(S)},once(S,A,C=1){let E=g[S];E&&(E.timeScale=C,d===E&&E.reset(),v(S,.08),p=A??E.getClip().duration/C*.85)},update(S){p>0&&(p-=S),m.update(S)},reset(){p=0,d=null,m.stopAllAction(),v("idle",0),R.flash(0),r.visible=!0},speed(S,A){g[S]&&(g[S].timeScale=A)},carry(S){f&&(f.visible=S)},flash(S){S!==_&&(_=S,u.forEach((A,C)=>{if(A.emissive){if(A.emissiveMap){S===1?A.color.setRGB(2.6,2.4,2.3):S===2?A.color.setRGB(.8,1.3,2.2):A.color.copy(b[C].col);return}S===1?(A.emissive.set("#ffffff"),A.emissiveIntensity=.8):S===2?(A.emissive.set("#5ab8ff"),A.emissiveIntensity=.5):(A.emissive.copy(b[C].c),A.emissiveIntensity=b[C].i)}}))},has:S=>!!g[S]};return v("idle",0),m.update(Math.random()*1.5),R}function Id(i,e={}){let t,n;if(i==="spider"){if(!Kt.env)return null;t=Kt.env.scene.getObjectByName("spider"),n=Kt.env.animations.filter(v=>/Spider/.test(v.name))}else{let v=Kt[i];if(!v)return null;t=v.scene,n=v.animations}if(!t)return null;let s=Ed(t);s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);let r=new wt,a=new wt;r.add(a),a.add(s),s.updateMatrixWorld(!0);let o=new Rt().setFromObject(s),c=(e.byWidth?Math.max(o.max.x-o.min.x,o.max.z-o.min.z):o.max.y-o.min.y)||1,l=(e.size||1)/c;s.scale.setScalar(l),s.position.y=-o.min.y*l,a.rotation.y=e.yaw??Math.PI/2;let u=[];s.traverse(v=>{(v.isMesh||v.isSkinnedMesh)&&(v.material=v.material.clone(),v.frustumCulled=!1,v.castShadow=!0,e.color&&v.material.color.set(e.color),e.mul&&v.material.color.multiply(new ie(e.mul)),v.material.metalness=0,v.material.roughness=.8,e.glow&&(v.material.emissive=new ie(e.glow),v.material.emissiveIntensity=e.glowI||.5),e.opacity&&(v.material.transparent=!0,v.material.opacity=e.opacity,v.material.depthWrite=!1),Pd(v.material),u.push(v.material))});let h=new To(s),f={};for(let[v,b]of Object.entries(e.map||{})){let R=n.find(S=>S.name.replace(/^.*\|/,"")===b);if(R){let S=h.clipAction(R);["attack","hit","die","spawn"].includes(v)&&(S.setLoop(Pl,1),S.clampWhenFinished=v==="die"),f[v]=S}}let m=null,g=0,x=-1,d=(v,b=.15)=>{let R=f[v]||(v==="run"?f.walk:null);!R||m===R||(R.reset().play(),m&&m.crossFadeTo(R,b,!1),m=R)},p=u.map(v=>({c:v.emissive?v.emissive.clone():new ie(0),i:v.emissiveIntensity||0})),_={root:r,rig:s,mixer:h,state(v){g>0&&v!=="die"||d(v)},once(v,b,R=1){let S=f[v];S&&(S.timeScale=R,m===S&&S.reset(),d(v,.06),g=b??S.getClip().duration*.85)},update(v){g>0&&(g-=v),h.update(v)},reset(){g=0,m=null,h.stopAllAction(),d("idle",0),_.flash(0),r.visible=!0},speed(v,b){let R=f[v];R&&(R.timeScale=b)},carry(){},has:v=>!!f[v],flash(v){v!==x&&(x=v,u.forEach((b,R)=>{v===1?(b.emissive.set("#ffffff"),b.emissiveIntensity=.8):(b.emissive.copy(p[R].c),b.emissiveIntensity=p[R].i)}))}};return d("idle",0),h.update(Math.random()*2),_}var sn=Math.PI*2,Zt,vn,En,oi,A0,F0=1,O0=1,Uo="high",zn,ko,z0=[],$t=new I,Ld=new I(0,13.2,9.4),No=20,Er={hfL:{value:Array.from({length:No},()=>new et(0,0,-10,0))},hfN:{value:1},hfT:{value:0},hfDay:{value:0},hfCam:{value:new Se}},Ww=`uniform vec4 hfL[${No}]; uniform int hfN; uniform float hfT; uniform float hfDay; uniform vec2 hfCam; varying vec3 hfW;
float hfLight(vec2 p, out float torch){ float lf=0., lt=0.; for(int i=0;i<${No};i++){ if(i>=hfN) break; vec4 c=hfL[i]; float d=length(p-c.xy); float l=1.0-smoothstep(c.z-1.8, c.z+0.4, d); if(c.w>1.5) lt=max(lt,l); else lf=max(lf,l);} torch = lt/(lf+lt+1e-3); return max(max(lf,lt), hfDay); }`;function Fo(i,e){if(!i||i.userData.hf)return i;i.userData.hf=!0;let t=!!i.userData.fade;return i.onBeforeCompile=n=>{Object.assign(n.uniforms,Er),n.vertexShader=`varying vec3 hfW;
`+n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      vec4 hfWp = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        hfWp = instanceMatrix * hfWp;
      #endif
      hfW = (modelMatrix * hfWp).xyz;`),n.fragmentShader=Ww+`
`+n.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
      ${t?`{ float hk = clamp((hfW.z - hfCam.y - 1.0) / 4.5, 0.0, 1.0) * (1.0 - smoothstep(4.5, 7.0, abs(hfW.x - hfCam.x))) * smoothstep(0.7, 1.8, hfW.y);
        if (hk > 0.0 && fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898,78.233))) * 43758.5453) < smoothstep(0.25, 0.6, hk)) discard; }`:""}
      float hfTorch; float hfL0 = hfLight(hfW.xz, hfTorch);
      vec3 hfTint = mix(vec3(0.86,0.97,1.12), vec3(1.15,0.96,0.78), hfTorch);
      vec3 hfLit = gl_FragColor.rgb * mix(vec3(1.0), hfTint, 1.0 - hfDay);
      vec3 hfDark = gl_FragColor.rgb * vec3(0.07,0.085,0.16) + vec3(0.003,0.005,0.014);
      gl_FragColor.rgb = mix(hfDark, hfLit, hfL0);
      ${i.userData.hfGlow?"gl_FragColor.rgb += totalEmissiveRadiance * (1.0 - hfL0) * 0.85;":""}
      ${e?`float hfD = length(hfW.xz - hfL[0].xy); float hfR = hfL[0].z;
      gl_FragColor.rgb += vec3(0.10,0.42,1.0) * ((1.0-smoothstep(0.0, 1.2, abs(hfD - hfR))) * 0.32 + (1.0-smoothstep(0.0, hfR, hfD)) * 0.05) * (1.0 - hfDay*0.7);`:""}`)},i.customProgramCacheKey=()=>(e?"hfg":"hf")+(t?"f":"")+(i.alphaTest>0?"a":"")+(i.userData.hfGlow?"e":""),i}w0(i=>Fo(i));var Xw=i=>Fo(new wa({color:i})),An=(i,e=1,t)=>new nn({color:i,transparent:e<1||!!t,opacity:e,depthWrite:!t&&e>=1,blending:t?pr:bs,toneMapped:!1}),$w=(i=1)=>new Dt({uniforms:{uT:Er.hfT,uB:{value:i}},transparent:!0,depthWrite:!1,blending:pr,toneMapped:!1,vertexShader:`varying vec2 vUv; varying float vSeed; varying vec3 vCol;
    void main(){ vUv = uv; vec4 c = instanceMatrix * vec4(0.,0.,0.,1.); vSeed = fract(sin(dot(c.xz, vec2(12.9898,78.233)))*43758.5453);
      vCol = vec3(1.0);
      #ifdef USE_INSTANCING_COLOR
        vCol = instanceColor;
      #endif
      float sx = length(instanceMatrix[0].xyz), sy = length(instanceMatrix[1].xyz);
      vec4 mv = modelViewMatrix * c; mv.xy += position.xy * vec2(sx, sy); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform float uT; uniform float uB; varying vec2 vUv; varying float vSeed; varying vec3 vCol;
    void main(){ float t = uT * (2.6 + vSeed) + vSeed * 40.; vec2 p = vUv; float y = p.y;
      float sway = (sin(y*5.0 - t*1.9) * 0.10 + sin(y*11.0 - t*3.1) * 0.05) * y;
      float x = (p.x - 0.5) * 2.0 + sway;
      float h = 0.78 + 0.22 * sin(t*1.3 + vSeed*6.);
      float w = sqrt(max(0., 1.0 - y/h)) * smoothstep(0.0, 0.18, y) * 0.95;
      float f = 1.0 - smoothstep(w*0.25, w + 0.001, abs(x));
      float core = (1.0 - smoothstep(0.0, w*0.55 + 0.001, abs(x))) * (1.0 - smoothstep(h*0.2, h, y));
      vec3 col = mix(vCol, vec3(1.0), core*0.7) * (f + core*0.8) * uB;
      gl_FragColor = vec4(col, f); }`}),Od;function $l(i,e){let t=new Sn(Od,$w(e),i);return t.instanceMatrix.setUsage(Kg),t.count=0,t.frustumCulled=!1,t.setColorAt(0,new ie(1,1,1)),t.renderOrder=5,t}var ks=new Pe,La=new dn,Us=new I,fi=new I,R0=new kn,Bn=new ie;function Tn(i,e,t,n,s,r,a,o,c=0,l=0,u=0){R0.set(l,c,u),La.setFromEuler(R0),fi.set(t,n,s),Us.set(r,a??r,o??r),ks.compose(fi,La,Us),i.setMatrixAt(e,ks)}var zt={};function Dd(i,e,t={}){let n=E0(i);if(!n||!n.length||e<=0)return null;let s=n.map(a=>{let o=a.material;(t.tint||t.fade)&&(o=o.clone(),o.userData={fade:!!t.fade},t.tint&&o.color.multiply(new ie(t.tint)),Fo(o));let c=new Sn(a.geometry,o,e);return c.frustumCulled=!1,c.castShadow=t.shadow!==!1,c.receiveShadow=!!t.receive,c.count=e,Ge.add(c),c}),r=t.height?t.height/n.h:1;return{meshes:s,h:n.h,base:r,set(a,o,c,l,u=1,h=0,f=0){for(let m of s)Tn(m,a,o,c-n.minY*r*u,l,r*u,r*u,r*u,h,f)},hide(a){for(let o of s)Tn(o,a,0,-50,0,1e-4)},done(){for(let a of s)a.instanceMatrix.needsUpdate=!0},dispose(){for(let a of s)Ge.remove(a)}}}var xe={ready:!1,S:null,mode:"home",meteors:[],corpses:[],sel:-1,zoom:1,shake:0},Ge,Do,On,Ps,Is,Ls,Ns,Fs=[],Ji,Ds,kd=[],St=null,Lo=null,Ot=null,ci=[],Ei=new Map,zd=new Map,ql=new Map,Os={},Oo=[],Bd=[],Hd=[],li,hi,ui,Jt,$e={n:0,max:500,life:new Float32Array(500),x:new Float32Array(500),y:new Float32Array(500),z:new Float32Array(500),vx:new Float32Array(500),vy:new Float32Array(500),vz:new Float32Array(500),s:new Float32Array(500),g:new Float32Array(500),col:[]};function Xd(i,e="high"){Uo=e,Zt=new ol({canvas:i,antialias:!1,powerPreference:"high-performance"}),Zt.setPixelRatio(B0()),Zt.outputColorSpace=Tt,Zt.toneMapping=Ao,Zt.toneMappingExposure=1.05,Zt.shadowMap.enabled=e==="high",Zt.shadowMap.type=Af,vn=new ll,vn.background=new ie("#05070d"),vn.fog=new cl("#05070d",26,46),En=new Gt(36,2,.5,120),xe.hemi=new wl("#9fc0ff","#1a1c2a",1.2),vn.add(xe.hemi),zn=new Ta("#cfe0ff",1.6),zn.position.set(-8,16,6),zn.castShadow=e==="high",zn.shadow.mapSize.set(2048,2048),Object.assign(zn.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:50}),zn.shadow.bias=-6e-4,zn.shadow.normalBias=.03,vn.add(zn,zn.target),ko=new _r("#5ab8ff",40,16,1.5),ko.position.set(0,1.6,0),vn.add(ko);for(let t=0;t<4;t++){let n=new _r("#ffa040",0,7,1.6);vn.add(n),z0.push(n)}return Od=new Wi(1,1),Od.translate(0,.5,0),zt.box=new xr(1,1,1),zt.cyl=new bl(.5,.5,1,10),zt.sph=new vr(.5,12,10),zt.ring=new vl(.82,1,56),zt.ring.rotateX(-Math.PI/2),zt.disc=new ya(1,40),zt.disc.rotateX(-Math.PI/2),Ge=new wt,vn.add(Ge),Kw(),uS(),Is=$l(700,.8),Ls=$l(500,.85),Ge.add(Is,Ls),H0(),xe.ready=!0,Io().then(()=>{xe.core=!0}),xe}var B0=()=>Math.min(window.devicePixelRatio||1,Uo==="high"?2:1.25),qw={uniforms:{tDiffuse:{value:null},uV:{value:.95}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uV; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; d.x *= 1.25; float v = 1.0 - smoothstep(0.25, 0.85, length(d) * uV);
      c.rgb *= mix(0.45, 1.0, v); c.rgb = mix(c.rgb, c.rgb * vec3(0.93, 0.98, 1.07), 0.5); gl_FragColor = c; }`};function H0(){if(Uo!=="high"){oi=null;return}let i=new tn(1,1,{type:Nn,samples:4});oi=new Nl(Zt,i),oi.addPass(new Fl(vn,En)),A0=new Ca(new Se(256,256),.42,.35,1.05),oi.addPass(A0),oi.addPass(new Ra(qw)),oi.addPass(new Ol)}function jw(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d");e.fillStyle="#3e522d",e.fillRect(0,0,512,512);for(let n=0;n<9e3;n++){let s=Math.random();e.strokeStyle=s<.35?"#4f6a36":s<.6?"#33462a":s<.8?"#5c7a3e":"#2c3b22",e.globalAlpha=.55,e.lineWidth=1+Math.random()*1.5;let r=Math.random()*512,a=Math.random()*512,o=3+Math.random()*7;e.beginPath(),e.moveTo(r,a),e.lineTo(r+(Math.random()-.5)*3,a-o),e.stroke()}for(let n=0;n<140;n++)e.globalAlpha=.18,e.fillStyle=Math.random()<.5?"#6b5a3a":"#2a3a20",e.beginPath(),e.ellipse(Math.random()*512,Math.random()*512,6+Math.random()*30,4+Math.random()*16,Math.random()*3,0,sn),e.fill();e.globalAlpha=1;let t=new wo(i);return t.wrapS=t.wrapT=Hi,t.repeat.set(9,9),t.colorSpace=Tt,t.anisotropy=8,t}function Yw(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=e.createRadialGradient(128,128,20,128,128,128);t.addColorStop(0,"rgba(110,88,58,1)"),t.addColorStop(.62,"rgba(98,78,52,0.95)"),t.addColorStop(1,"rgba(90,72,48,0)"),e.fillStyle=t,e.fillRect(0,0,256,256);for(let s=0;s<1500;s++){let r=Math.random()*sn,a=Math.random()*100;e.globalAlpha=.25,e.fillStyle=Math.random()<.5?"#7d6a4a":"#4e3e28",e.fillRect(128+Math.cos(r)*a,128+Math.sin(r)*a,2+Math.random()*3,2+Math.random()*2)}let n=new wo(i);return n.colorSpace=Tt,n}var C0={wood:{ground:"#ffffff",trees:["Pine_1","Pine_3","GiantPine_1","Pine_5","TallThick_1","DeadTree_1"],tint:null,grass:null},marsh:{ground:"#9aa088",trees:["DeadTree_1","DeadTree_3","TwistedTree_1","TallThick_3","Pine_3","DeadTree_5"],tint:null,grass:"#a8b088"},frost:{ground:"#d8e4f0",trees:["Pine_1","Pine_3","GiantPine_4","Pine_5","DeadTree_5","Pine_1"],tint:"#d8e8ff",grass:"#c8d8e8"}};function Kw(){let i=Fo(new wa({map:jw()}),!0);Do=new Ke(new ya(60,72),i),Do.rotation.x=-Math.PI/2,Do.receiveShadow=!0,Ge.add(Do);let e=new Ke(new ya(5.6,48),Fo(new wa({map:Yw(),transparent:!0,depthWrite:!1})));e.rotation.x=-Math.PI/2,e.position.y=.012,e.receiveShadow=!0,Ge.add(e),Ns=new Sn(zt.ring,An("#7fd0ff",.5,!0),ze.length),Ns.frustumCulled=!1,ze.forEach((n,s)=>Tn(Ns,s,n.x,.03,n.z,.95)),Ge.add(Ns);let t=new Wi(.12,.08);Ji=new Sn(t,An(new ie("#ff3a1a").multiplyScalar(3),1,!0),80),Ji.frustumCulled=!1,Ji.userData.list=[];for(let n=0;n<40;n++){let s=Math.random()*sn,r=14+Math.random()*14;Ji.userData.list.push({x:Math.cos(s)*r,z:Math.sin(s)*r,y:.5+Math.random()*.9,ph:Math.random()*10})}Ge.add(Ji),Ds=new Sn(zt.sph,An(new ie("#9fe8ff").multiplyScalar(2.5),1,!0),70),Ds.frustumCulled=!1,Ds.userData.list=[];for(let n=0;n<70;n++){let s=Math.random()*sn,r=6+Math.random()*18;Ds.userData.list.push({a:s,r,y:.4+Math.random()*2,ph:Math.random()*10,sp:.1+Math.random()*.2})}Ge.add(Ds)}var jl=null;function Jw(i){return()=>{let e=i=i+1831565813|0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Zw(i){if(!xe.core||jl===i)return;jl=i,St&&(St.groups.forEach(u=>u&&u.dispose()),St.stump&&St.stump.dispose()),kd.forEach(u=>u.dispose()),kd=[],Lo&&Ge.remove(Lo);let e=C0[i.theme]||C0.wood;Do.material.color.set(e.ground);let t=Jw((i.stage||1)*7919+13),n=[[],[],[],[],[],[]];i.trees.forEach((u,h)=>n[u.v%6].push(h));let s=[];for(let u=0;u<190;u++){let h=t()*sn,f=23+t()*17;s.push({x:Math.cos(h)*f,z:Math.sin(h)*f,s:1+t()*.6,v:Math.floor(t()*6),ry:t()*sn})}let r=e.trees.map((u,h)=>{let f=n[h],m=s.filter(x=>x.v===h),g=Dd(u,f.length+m.length,{height:u.startsWith("Giant")?5.6:u.startsWith("Dead")?4.2:4,tint:e.tint,fade:!0});return g?(f.forEach((x,d)=>{let p=i.trees[x];g.set(d,p.x,0,p.z,p.s,x*2.39)}),m.forEach((x,d)=>g.set(f.length+d,x.x,0,x.z,x.s,x.ry)),g.done(),g.idx=f,g):null}),a=Dd("tree_A_cut",i.trees.length,{height:.5,tint:"#c8a888"});a&&(i.trees.forEach((u,h)=>a.hide(h)),a.done()),St={groups:r,stump:a,state:new Int8Array(i.trees.length).fill(1),sway:new Float32Array(i.trees.length)},Lo=new wt,Ge.add(Lo);let o=(u,h,f,m=1,g=0,x)=>{let d=Ki(u);if(!d)return null;if(x){let p=new Rt().setFromObject(d);m*=x/Math.max(.01,p.max.y-p.min.y)}return d.scale.setScalar(m),d.position.set(h,0,f),d.rotation.y=g,Lo.add(d),d},c=(u,h,f,m,g,x=!0)=>{for(let d=0;d<h;d++){let p=t()*sn,_=f+t()*(m-f),v=Math.cos(p)*_,b=Math.sin(p)*_;x&&ze.some(R=>(R.x-v)**2+(R.z-b)**2<2.6)||i.trees.some(R=>(R.x-v)**2+(R.z-b)**2<.9)||o(u[Math.floor(t()*u.length)],v,b,.8+t()*.5,t()*sn,g)}};o("logstack",2.1,-1.3,1,.6,.55),o("barrel",-1.9,-1.6,1,0,.6),o("crate",-2.3,1.4,1,.4,.55),o("sack",1.6,2,1,.2,.35),o("wheelbarrow",2.7,.8,1,1.2,.5),o("weaponrack",-2.7,-.2,1,Math.PI/2,.8),o("bucket_arrows",-2.2,.5,1,0,.45),c(["grave_A","grave_B","gravestone","gravemarker"],22,12,20,.9),c(["Rock_Medium_1","Rock_Medium_2","Rock_Medium_3"],26,5.5,21,.8),c(["Rock_Big_1","Rock_Big_2"],10,16,26,2.2,!1),c(["Bush_Common","Bush_Large","Fern_1","Bush_Common_Flowers"],50,6,24,.9),c(["Mushroom_Common","Mushroom_RedCap","Mushroom_Oyster"],26,6,20,.35),c(["dead_S","ribcage","skull_candle","pumpkin","post_skull","fence_broken","haybale"],16,9,21,.8),o("crypt",-17,-12,1,.8,3.2),o("arch",15,-14,1,-.6,2.6),o("wagon",13,11,1,2.2,1.2),o("scarecrow",-14,12,1,.7,1.9),o("shrine_candles",18,3,1,-1.6,1.3);let l=(u,h,f,m,g,x)=>{let d=Dd(u,h,{height:f,shadow:!1,tint:x});if(d){for(let p=0;p<h;p++){let _=t()*sn,v=m+Math.pow(t(),.7)*(g-m);d.set(p,Math.cos(_)*v,0,Math.sin(_)*v,.7+t()*.6,t()*sn)}d.done(),kd.push(d)}};l("Grass_Common_Short",420,.45,5,26,e.grass),l("Grass_Wide_Short",260,.4,5.5,26,e.grass),l("Grass_Wispy_Tall",150,.7,7,26,e.grass),l("Flower_2_Group",50,.4,6,22),l("Flower_3_Group",40,.4,6,22),l("Clover_1",80,.25,5,22),l("Plant_2",30,.7,8,22),eS()}function Qw(i,e){if(!St||St.state.length!==i.trees.length)return;let t=new Set;for(let n=0;n<i.trees.length;n++){let s=i.trees[n],r=s.wood>0?1:0,a=St.groups[s.v%6];if(St.sway[n]>0&&(St.sway[n]=Math.max(0,St.sway[n]-e*3),a&&r)){let c=a.idx.indexOf(n);a.set(c,s.x,0,s.z,s.s,n*2.39,Math.sin(St.sway[n]*18)*.05*St.sway[n]),t.add(a)}if(St.state[n]===r)continue;St.state[n]=r;let o=a?a.idx.indexOf(n):-1;r?(a&&a.set(o,s.x,0,s.z,s.s,n*2.39),St.stump&&St.stump.hide(n)):(a&&a.hide(o),St.stump&&St.stump.set(n,s.x,0,s.z,s.s,n*1.7)),a&&t.add(a),St.stump&&t.add(St.stump)}for(let n of t)n.done()}function eS(){On&&Ge.remove(On),On=new wt,Ge.add(On);let i=Ki("bonfire");if(i){let t=new Rt().setFromObject(i);i.scale.setScalar(1.8/Math.max(.01,t.max.x-t.min.x)),On.add(i)}for(let t=0;t<10;t++){let n=t/10*sn,s=Ki(["Rock_Medium_1","Rock_Medium_2","Rock_Medium_3"][t%3]);if(!s)continue;let r=new Rt().setFromObject(s);s.scale.setScalar(.38/Math.max(.01,r.max.y-r.min.y)),s.position.set(Math.cos(n)*1.2,0,Math.sin(n)*1.2),s.rotation.y=n*3,On.add(s)}for(let t of[.9,2.5,4.1,5.6]){let n=Ki("skull_candle");if(!n)continue;let s=new Rt().setFromObject(n);n.scale.setScalar(.42/Math.max(.01,s.max.y-s.min.y)),n.position.set(Math.cos(t)*1.75,0,Math.sin(t)*1.75),n.rotation.y=-t+Math.PI/2,On.add(n);let r=new Ke(zt.sph,An(new ie("#ffd27a").multiplyScalar(3)));r.scale.setScalar(.05),r.position.set(Math.cos(t)*1.75,.5,Math.sin(t)*1.75),On.add(r)}Ps=$l(14,1.05),On.add(Ps);let e=new Ke(zt.disc,An("#3aa8ff",.22,!0));e.position.y=.04,e.scale.setScalar(2.4),On.add(e),On.userData.glow=e}function tS(i,e){let t=Math.max(.35,Math.min(1.2,i.fuel/70));if(ko.intensity=(9+13*t)*(.9+.1*Math.sin(e*11)*Math.sin(e*7.3)),ko.distance=ir(i)*1.7+3,!On)return;let n=[[0,0,1.7,2.6],[.25,.1,1.1,1.8],[-.22,.12,1.1,1.7],[.05,-.25,1,1.5],[-.1,.3,1,1.4],[.3,-.2,.8,1.2],[-.3,-.15,.8,1.2]];n.forEach(([s,r,a,o],c)=>{Tn(Ps,c,s,.2,r,a*t,o*t*(.92+.08*Math.sin(e*7+c)),1),Ps.setColorAt(c,Bn.set(c<2?"#62c4ff":"#2f86ff"))}),Ps.count=n.length,Ps.instanceMatrix.needsUpdate=!0,Ps.instanceColor&&(Ps.instanceColor.needsUpdate=!0),On.userData.glow.scale.setScalar(2+t*1.2+Math.sin(e*5)*.08),Math.random()<.6*t&&Ht((Math.random()-.5)*.6,.9,(Math.random()-.5)*.6,"#8fd8ff",1.2,1,-.3)}function nS(i,e,t){let n=xc(i),s=0,r=0,a=n[0],o=.42,c=Math.min(650,Math.floor(sn*a.r/o)),l=t?.35:1;for(let h=0;h<c;h++){let f=h/c*sn+e*.05,m=h*7.31%1;Tn(Is,s,Math.cos(f)*a.r,0,Math.sin(f)*a.r,(.5+m*.3)*(t?.7:1),(.6+m*.6)*l,1),Is.setColorAt(s,Bn.setRGB(.22+m*.1,.55+m*.2,1)),s++}for(let h=1;h<n.length;h++){let f=n[h],m=Math.min(80,Math.floor(sn*f.r/.5));for(let g=0;g<m&&r<500;g++){let x=g/m*sn-e*.08,d=(g*5.17+h)%1;Tn(Ls,r,f.x+Math.cos(x)*f.r,0,f.z+Math.sin(x)*f.r,.36+d*.2,(.4+d*.35)*l,1),Ls.setColorAt(r,Bn.setRGB(1,.5+d*.2,.15)),r++}}Is.count=s,Ls.count=r,Is.instanceMatrix.needsUpdate=!0,Ls.instanceMatrix.needsUpdate=!0,Is.instanceColor&&(Is.instanceColor.needsUpdate=!0),Ls.instanceColor&&(Ls.instanceColor.needsUpdate=!0),Er.hfN.value=Math.min(No,n.length),n.forEach((h,f)=>{f<No&&Er.hfL.value[f].set(h.x,h.z,h.r,h.k>1?2:1)});let u=n.slice(1).sort((h,f)=>(h.x-$t.x)**2+(h.z-$t.z)**2-((f.x-$t.x)**2+(f.z-$t.z)**2));z0.forEach((h,f)=>{let m=u[f];if(!m){h.intensity=0;return}h.position.set(m.x,1.6,m.z),h.intensity=9*(.9+.1*Math.sin(e*9+f)),h.distance=m.r*1.8})}var iS={hut:[["tent",1.25],["home_A",1.9],["home_B",2.5]],torch:[["lantern",1.1],["post_lantern",2.2],["post_lantern",2.6]],tower:[["tower_base",2.3],["tower_A",3.4],["tower_B",3.9]],totem:[["shrine",1.3],["shrine_candles",1.6],["church",3.2]],lodge:[["lumbermill",2],["lumbermill",2.3],["lumbermill",2.6]],well:[["well",1.6],["well",1.9],["well",2.2]]};function sS(i,e,t){i.plots.forEach((n,s)=>{let r=n.b,a=Fs[s],o=r?r.type+r.lv:"";if((a&&a.key)!==o&&(a&&Ge.remove(a.g),Fs[s]=null,r&&xe.core)){let[l,u]=iS[r.type][r.lv-1],h=new wt;h.position.set(ze[s].x,0,ze[s].z),h.rotation.y=-Math.atan2(ze[s].z,ze[s].x)+Math.PI/2;let f=new wt;h.add(f);let m=Ki(l);if(m){let d=new Rt().setFromObject(m);m.scale.setScalar(u/Math.max(.01,d.max.y-d.min.y)),m.position.y=-d.min.y*m.scale.y,f.add(m)}let g={g:h,body:f,key:o,type:r.type,pop:.7,h:u};if(r.type==="lodge")for(let d=0;d<r.lv;d++){let p=Ki("lumber");p&&(p.scale.setScalar(.9),p.position.set(-1+d*.3,d*.2,1),f.add(p))}if(r.type==="torch"){let d=$l(2,1.6);f.add(d),g.f=d,g.fh=[1,1.85,2.2][r.lv-1]}if(r.type==="totem"){let d=new Ke(zt.sph,An(new ie("#7fe3ff").multiplyScalar(2.5)));d.scale.setScalar(.22),d.position.y=u+.35,f.add(d),g.orb=d}if(r.type==="well"){let d=new Ke(zt.disc,An(new ie("#4fc0ff").multiplyScalar(2),.85,!0));d.scale.setScalar(.42*u/1.6),d.position.y=.38*u/1.6,f.add(d),g.w=d}let x=Ki("scaffolding");if(x){let d=new Rt().setFromObject(x);x.scale.setScalar(Math.min(1.6,u)/Math.max(.01,d.max.y-d.min.y)),h.add(x),g.scaff=x}Ge.add(h),Fs[s]=g,Ht(ze[s].x,.5,ze[s].z,"#ffd27a",1.5,16)}let c=Fs[s];if(c){if(c.pop>0){c.pop-=t;let l=Math.max(0,c.pop);c.body.scale.y=Math.max(.05,1-l*1.3),c.scaff&&(c.scaff.visible=l>.1),l>.1&&Math.random()<.3&&Ht(ze[s].x+(Math.random()-.5),.3,ze[s].z+(Math.random()-.5),"#c8a070",.8)}else c.body.scale.y=1,c.scaff&&(c.scaff.visible=!1);c.g.position.x=ze[s].x+(r.hitT>0?Math.sin(e*80)*.05:0),c.f&&(Tn(c.f,0,0,c.fh,0,.42,.7+Math.sin(e*9)*.05,1),Tn(c.f,1,.04,c.fh,.03,.26,.45,1),c.f.count=2,c.f.setColorAt(0,Bn.set("#ff9a3a").multiplyScalar(1.5)),c.f.setColorAt(1,Bn.set("#ffd27a").multiplyScalar(1.5)),c.f.instanceMatrix.needsUpdate=!0,c.f.instanceColor&&(c.f.instanceColor.needsUpdate=!0)),c.orb&&(c.orb.position.y=c.h+.35+Math.sin(e*2)*.08),c.w&&(c.w.material.opacity=.6+Math.sin(e*3)*.25)}}),ze.forEach((n,s)=>Tn(Ns,s,n.x,.03,n.z,i.plots[s].b?1e-4:.85+Math.sin(e*2+s)*.03)),xe.sel>=0&&Tn(Ns,xe.sel,ze[xe.sel].x,.04,ze[xe.sel].z,1.2),Ns.instanceMatrix.needsUpdate=!0,Ns.material.opacity=i.phase==="day"?.45:.12}var zs={bran:{c:"barbarian",right:"axe",atk:"heavy",skill:"spin"},wren:{c:"ranger",left:"bow",atk:"bow",skill:"bow"},sly:{c:"rogue",right:"dagger",left:"dagger",atk:"dual",skill:"dual"},garrick:{c:"knight",right:"sword",left:"shield",atk:"slash",skill:"block"},mira:{c:"cleric",right:"wand",left:"book",atk:"cast",skill:"spell",orb:"#fff2a8"},sable:{c:"witch",right:"staffD",atk:"cast",skill:"spell",orb:"#c08cff"},corvin:{c:"marksman",right:"crossbow",atk:"shoot",skill:"shoot"},thorne:{c:"plantwarrior",right:"swordF",atk:"slash",skill:"heavy"},elder:{c:"lorekeeper",right:"staffB",left:"book",atk:"cast",skill:"summon",orb:"#9ad8ff"},kael:{c:"blackknight",right:"sword2",atk:"heavy",skill:"spin",h:2.1},ember:{c:"mage",right:"staff",atk:"cast",skill:"spell",orb:"#ff8a3a"},seraph:{c:"paladin_with_helmet",right:"hammer",left:"pshield",atk:"heavy",skill:"block"},fenrir:{c:"werewolf_wolf",atk:"punch",skill:"heavy",h:1.75},mordra:{c:"necromancer",right:"skstaff",atk:"cast",skill:"summon",orb:"#7dff9a"},vex:{c:"tiefling",right:"wand",atk:"cast",skill:"spell",orb:"#ff4a3a"}},Tr={husk:{c:"puglin",h:1.3,skins:{marsh:"puglin_2",frost:"puglin_3"}},rogue:{c:"skeleton_rogue",h:1.45,eyes:"#ff4a2a",right:"skblade"},caster:{c:"skeleton_mage",h:1.5,eyes:"#7dff9a",right:"skstaff",atk:"cast"},wolf:{c:"werewolf_wolf",h:1.4,tint:"#7a7488",eyes:"#ff3a2a",atk:"punch"},brute:{c:"skeleton_warrior",h:1.95,eyes:"#ff3a2a",right:"skaxe",left:"skshield",atk:"heavy"},fiend:{c:"imp",h:2.05,atk:"throw",skins:{marsh:"imp_2",frost:"imp_3"}},colossus:{c:"skeleton_golem",h:3.4,eyes:"#ff3a1a",right:"golemaxe",atk:"heavy"},necro:{c:"necromancer",h:2.3,tint:"#d8c8ff",eyes:"#7dff9a",right:"skstaff",orb:"#7dff9a",atk:"cast"},frost:{c:"frostgolem",h:3.5,atk:"heavy"}},G0=["farmer_a","farmer_b","caveman"];function Kl(i){let e=new Set(["druid",...G0,"skeleton_minion"]);for(let t of i.heroes)e.add(zs[t.id].c);for(let t of Object.keys(Tr))e.add(Tr[t].c);return[...e]}var rS=i=>Object.values(Tr).map(e=>e.skins&&e.skins[i.theme]).filter(Boolean);function zo(i){return Io().then(()=>Promise.all([...Kl(i).map(M0),...rS(i).map(T0)]))}var aS=i=>zs[i].c;function V0(i,e){let t=zs[i];return Ia(t.c,{height:e||t.h||1.6,right:t.right,left:t.left,orb:t.orb})}function W0(i=1.75){return Ia("druid",{height:i,right:"druidstaff",orb:"#7fe3ff",orbY:1.15})}function oS(i){if(i==="spider"||i==="brood")return Id("spider",{size:i==="brood"?4.2:1.15,byWidth:!0,mul:i==="brood"?"#5a3048":"#4a4058",glow:i==="brood"?"#3a0010":null,map:{idle:"Spider_Idle",walk:"Spider_Walk",attack:"Spider_Attack",die:"Spider_Death"}});if(i==="shade")return Id("mon_ghost",{size:1.2,color:"#3a3f6a",glow:"#2a3a8a",glowI:.7,opacity:.85,map:{idle:"Flying_Idle",walk:"Fast_Flying",run:"Fast_Flying",attack:"Headbutt",die:"Death"}});let e=Tr[i];return e?Ia(e.c,{height:e.h,tint:e.tint,eyes:e.eyes,right:e.right,left:e.left,orb:e.orb,skin:e.skins&&xe.S&&e.skins[xe.S.theme]}):null}function Gd(i,e=1){let t=new wt,n=new Ke(zt.cyl,Xw(i));return n.scale.set(.5*e,.8*e,.5*e),n.position.y=.4*e,t.add(n),{root:t,state(){},once(){},update(){},flash(){},reset(){},carry(){},has:()=>!1}}function cS(){if(!xe.core||!xe.S)return;Ot&&Ge.remove(Ot.root),ci.forEach(e=>e&&Ge.remove(e.root)),ci=[];for(let[,e]of Ei)Ge.remove(e.root);Ei.clear();for(let[,e]of zd)Ge.remove(e.root);zd.clear();for(let[,e]of ql)Ge.remove(e.root);ql.clear();for(let e in Os)Os[e].forEach(t=>Ge.remove(t.root)),Os[e]=[];for(let e of xe.corpses)Ge.remove(e.r.root);xe.corpses=[],Ot=Mr("druid")&&W0()||Gd("#3f5a3a",1.6),Ge.add(Ot.root);let i=new Ke(zt.ring,An(new ie("#7fe3ff").multiplyScalar(1.6),.8,!0));i.scale.setScalar(.6),i.position.y=.03,Ot.root.add(i),xe.S.heroes.forEach((e,t)=>{let n=Mr(zs[e.id].c)&&V0(e.id)||Gd("#8a6a4a",1.5);Ge.add(n.root),ci[t]=n}),xe.actorsFor=xe.S,xe.actorsChars=Kl(xe.S).filter(Mr).length}function lS(i){let t=(Os[i]||(Os[i]=[])).pop();return t?(t.reset(),t.dying=0,t):(t=oS(i)||Gd("#3a3040",it[i].r*2),t._type=i,Ge.add(t.root),t)}function P0(i){var e;i.root.visible=!1,i.root.position.y=0,(Os[e=i._type]||(Os[e]=[])).push(i)}function hS(){let i=new Wi(1,1),e=t=>{let n=new Sn(i,new nn({transparent:!0,depthTest:!1,toneMapped:!1}),t);return n.frustumCulled=!1,n.count=0,n.renderOrder=30,n.setColorAt(0,Bn.set("#fff")),Ge.add(n),n};Jt={back:e(260),fill:e(260),n:0},Jt.back.renderOrder=29,Jt.back.material.opacity=.85}var Wl=new I;function Xl(i,e,t,n,s,r){let a=Jt.n++;if(a>=260)return;La.copy(En.quaternion);let o=.11;fi.set(i,e,t),Us.set(n+.06,o+.06,1),ks.compose(fi,La,Us),Jt.back.setMatrixAt(a,ks),Jt.back.setColorAt(a,Bn.set("#0a0a0a"));let c=Math.max(.001,n*s);Wl.set(-(n-c)/2,0,0).applyQuaternion(La),fi.set(i+Wl.x,e+Wl.y,t+Wl.z),Us.set(c,o,1),ks.compose(fi,La,Us),Jt.fill.setMatrixAt(a,ks),Jt.fill.setColorAt(a,Bn.set(r))}function uS(){li=new Sn(zt.sph,An("#ffffff",1,!0),220),li.frustumCulled=!1,li.count=0,li.setColorAt(0,Bn.set("#fff")),Ge.add(li),hi=new Sn(zt.box,An("#fff2c8"),140),hi.frustumCulled=!1,hi.count=0,hi.setColorAt(0,Bn.set("#fff")),Ge.add(hi),ui=new Sn(zt.sph,An("#ffffff",1,!0),$e.max),ui.frustumCulled=!1,ui.count=0,ui.setColorAt(0,Bn.set("#fff")),Ge.add(ui);for(let i=0;i<$e.max;i++)$e.col.push(new ie);hS(),fS()}var Vd=120,wr=null,Sr=[];function fS(){let i=new Es().load("assets/ui/fx.png");i.colorSpace=Tt,i.magFilter=jt,i.generateMipmaps=!1,i.minFilter=fn;let e=new El().copy(new Wi(1,1));e.instanceCount=0,e.setAttribute("aRect",new Si(new Float32Array(Vd*4),4)),e.setAttribute("aA",new Si(new Float32Array(Vd*4),4));let t=new Dt({uniforms:{map:{value:i},uAt:{value:new Se(2048,1024)}},transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aRect; attribute vec4 aA; uniform vec2 uAt; varying vec2 vUv;
      void main() { vec4 c = modelViewMatrix * vec4(aA.xyz, 1.0); float asp = abs(aRect.z) * uAt.x / (aRect.w * uAt.y);
        c.xy += position.xy * vec2(asp, 1.0) * aA.w; c.z += 0.45 * aA.w; gl_Position = projectionMatrix * c;
        vUv = vec2(aRect.x + uv.x * aRect.z, aRect.y + uv.y * aRect.w); }`,fragmentShader:"uniform sampler2D map; varying vec2 vUv; void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.05) discard; gl_FragColor = vec4(t.rgb * 1.15, t.a); }"});wr=new Ke(e,t),wr.frustumCulled=!1,wr.renderOrder=25,Ge.add(wr)}function Xt(i,e,t,n,s=1,r={}){let a=h0[i];!a||!wr||(Sr.length>=Vd&&Sr.shift(),Sr.push({F:a,x:e,y:t,z:n,s,t:-(r.delay||0),flip:r.flip??Math.random()<.5,rot:r.rot||0,speed:r.speed||1}))}function dS(i){if(!wr)return;let e=wr.geometry,t=e.attributes.aRect.array,n=e.attributes.aA.array,s=0;for(let r=Sr.length-1;r>=0;r--){let a=Sr[r];a.t+=i*a.speed;let o=a.F;if(Math.floor(a.t*o.f)>=o.n){Sr.splice(r,1);continue}}for(let r of Sr){if(r.t<0)continue;let a=r.F,o=Math.min(a.n-1,Math.floor(r.t*a.f)),c=o%a.c,l=Math.floor(o/a.c),u=(a.x+c*a.w)/2048,h=a.w/2048,f=a.h/1024,m=1-(a.y+(l+1)*a.h)/1024;t[s*4]=r.flip?u+h:u,t[s*4+1]=m,t[s*4+2]=r.flip?-h:h,t[s*4+3]=f,n[s*4]=r.x,n[s*4+1]=r.y,n[s*4+2]=r.z,n[s*4+3]=r.s,s++}e.instanceCount=s,e.attributes.aRect.needsUpdate=!0,e.attributes.aA.needsUpdate=!0}function Ht(i,e,t,n,s=1,r=1,a=.6){for(let o=0;o<r;o++){let c=-1;for(let h=0;h<$e.max;h++){let f=($e.n+h)%$e.max;if($e.life[f]<=0){c=f;break}}if(c<0)return;$e.n=c+1,$e.life[c]=.5+Math.random()*.6,$e.x[c]=i,$e.y[c]=e,$e.z[c]=t,$e.g[c]=a;let l=Math.random()*sn,u=(.5+Math.random())*s;$e.vx[c]=Math.cos(l)*u*.6,$e.vz[c]=Math.sin(l)*u*.6,$e.vy[c]=(.6+Math.random())*s,$e.s[c]=.06+Math.random()*.06,$e.col[c].set(n).multiplyScalar(2)}}function pS(i){let e=0;for(let t=0;t<$e.max;t++){if($e.life[t]<=0)continue;$e.life[t]-=i,$e.x[t]+=$e.vx[t]*i,$e.y[t]+=$e.vy[t]*i,$e.z[t]+=$e.vz[t]*i,$e.vy[t]-=$e.g[t]*i;let n=$e.s[t]*Math.min(1,$e.life[t]*2.5);Tn(ui,e,$e.x[t],$e.y[t],$e.z[t],n),ui.setColorAt(e,$e.col[t]),e++}ui.count=e,ui.instanceMatrix.needsUpdate=!0,ui.instanceColor&&(ui.instanceColor.needsUpdate=!0)}function mn(i,e,t,n,s=.5,r=.06,a=!0){let o=Oo.find(c=>c.t<=0&&!c.disc);o||(o={m:new Ke(zt.ring,An(n,1,!0)),t:0},Ge.add(o.m),Oo.push(o)),o.m.material.color.set(n).multiplyScalar(1.8),o.m.position.set(i,r,e),o.t=s,o.dur=s,o.r=t,o.grow=a,o.m.visible=!0,o.m.scale.setScalar(a?t*.2:t)}function Ud(i,e,t,n,s){let r=Oo.find(a=>a.t<=0&&a.disc);r||(r={m:new Ke(zt.disc,An(n,.3,!0)),t:0,disc:!0},Ge.add(r.m),Oo.push(r)),r.m.material.color.set(n),r.m.position.set(i,.05,e),r.t=s,r.dur=s,r.r=t,r.grow=!1,r.m.visible=!0,r.m.scale.setScalar(t)}function mS(i){for(let e of Oo){if(e.t<=0)continue;e.t-=i;let t=1-e.t/e.dur;e.grow&&e.m.scale.setScalar(e.r*(.2+.8*Math.sqrt(t))),e.m.material.opacity=(e.disc?.35:1)*Math.min(1,(1-t)*2),e.t<=0&&(e.m.visible=!1)}}function gS(i,e="#9fe8ff"){let t=Bd.find(r=>r.t<=0);if(!t){let r=new Pt;r.setAttribute("position",new At(new Float32Array(192),3)),t={l:new ys(r,new br({color:e,transparent:!0,toneMapped:!1})),t:0},Ge.add(t.l),Bd.push(t)}let n=t.l.geometry.attributes.position.array,s=0;for(let r=0;r<i.length-1&&s<60;r++){let a=i[r],o=i[r+1];for(let c=0;c<=5&&s<63;c++){let l=c/5,u=c===0||c===5?0:.25;n[s*3]=a.x+(o.x-a.x)*l+(Math.random()-.5)*u,n[s*3+1]=(r===0?2.8-1.9*l:.9)+(Math.random()-.5)*u,n[s*3+2]=a.z+(o.z-a.z)*l+(Math.random()-.5)*u,s++}}t.l.geometry.setDrawRange(0,s),t.l.geometry.attributes.position.needsUpdate=!0,t.l.material.color.set(e).multiplyScalar(3),t.t=.22,t.l.visible=!0}function xS(i){for(let e of Bd)e.t<=0||(e.t-=i,e.l.material.opacity=Math.max(0,e.t/.22),e.t<=0&&(e.l.visible=!1))}function I0(i,e,t,n=0,s=9,r=.5){let a=Hd.find(o=>o.t<=0);if(!a){let o=new Ke(zt.cyl,An(t,.7,!0));a={m:o,t:0},Ge.add(o),Hd.push(a)}a.m.material.color.set(t).multiplyScalar(1.5),a.m.position.set(i,s/2,e),a.m.scale.set(r,s,r),a.t=.45+n,a.m.visible=!1,a.x=i,a.z=e,a.col=t}function bS(i){for(let e of Hd)e.t<=0||(e.t-=i,!(e.t>.45)&&(e.m.visible||(e.m.visible=!0,mn(e.x,e.z,1.1,e.col,.4),Ht(e.x,.3,e.z,e.col,2,6)),e.m.material.opacity=Math.max(0,e.t/.45)*.8,e.m.scale.x=e.m.scale.z=.5*(e.t/.45+.2),e.t<=0&&(e.m.visible=!1)))}var Yl={skull:"#7fe3ff",fire:"#ff8a3a",hex:"#c08cff",holy:"#fff2a8",arcane:"#9ad8ff",soul:"#7dff9a",deadeye:"#ffe08a",efire:"#ff5a2a",esoul:"#7dff6a"};function $d(i,e){for(let t of e)switch(t.t){case"nova":Xt("spark_b",t.x,.9,t.z,2.6),mn(t.x,t.z,t.r,"#6fd4ff",.55),mn(t.x,t.z,t.r*.7,"#bff0ff",.4);for(let n=0;n<28;n++){let s=n/28*sn;Ht(t.x+Math.cos(s)*t.r*.8,.3,t.z+Math.sin(s)*t.r*.8,"#7fe3ff",1.2)}xe.shake=.25,Ot&&Ot.once("spell",.6,1.4);break;case"die":{let n=t.boss?40:t.type==="spider"?5:9;Ht(t.x,.5,t.z,"#9fe8ff",1.2,n),t.boss?(Xt("boom",t.x,1.6,t.z,4),Xt("skull",t.x,2,t.z,3,{delay:.25})):t.type==="spider"?Xt("goo",t.x,.5,t.z,1.1):Xt("skull",t.x,.9,t.z,t.type==="brute"||t.type==="fiend"?1.7:1.15),L0(t),t.boss&&(xe.shake=.6);break}case"burnup":Ht(t.x,.5,t.z,"#ffd27a",1.2,6),Xt("skull",t.x,.9,t.z,1.1),L0(t);break;case"chain":gS(t.pts),t.pts.forEach((n,s)=>s>0&&Xt("zap",n[0]??n.x,.9,n[1]??n.z,1.3,{delay:s*.03}));break;case"whirl":mn(t.x,t.z,t.r,"#ffd27a",.4),qn(i,t.i);break;case"grove":Xt("heal",t.x,1,t.z,3),mn(t.x,t.z,t.r,"#fff2a8",.6),Ht(t.x,.3,t.z,"#fff2a8",1,16),qn(i,t.i);break;case"oath":mn(t.x,t.z,t.r,"#5ad8ff",.6),mn(t.x,t.z,1.2,"#ffffff",.4),qn(i,t.i);break;case"hexzone":Ud(t.x,t.z,t.r,"#9a5aff",t.dur),qn(i,t.i);break;case"bramble":Ud(t.x,t.z,t.r,"#5ad04a",t.dur),qn(i,t.i);break;case"lore":mn(t.x,t.z,6,"#9ad8ff",.8),qn(i,t.i);break;case"holy":Xt("holy",t.x,1.2,t.z,t.r*1.1),mn(t.x,t.z,t.r,"#fff2a8",.6),I0(t.x,t.z,"#fff2a8",0,7,1.2),qn(i,t.i);break;case"leap":Xt("dust",t.x,.6,t.z,t.r*1.2),mn(t.x,t.z,t.r,"#c8d4ff",.45),Ht(t.x,.3,t.z,"#c8d4ff",1.8,14),xe.shake=.2,qn(i,t.i);break;case"blink":Ht(t.x,.8,t.z,"#9a7aff",1.2,10),qn(i,t.i);break;case"raise":Xt("raise",t.x,1.3,t.z,2.4),mn(t.x,t.z,2.2,"#7dff9a",.6),qn(i,t.i);break;case"raiseE":Xt("raise",t.x,1.3,t.z,2.4),mn(t.x,t.z,2,"#7dff6a",.6);{let n=Ei.get(t.id);n&&n.once("summon",.8)}break;case"hellfire":case"charge":qn(i,t.i);break;case"meteor":xe.meteors.push({x:t.x,z:t.z,t:.7,r:t.r}),Ud(t.x,t.z,t.r,"#ff6a2a",.7),qn(i,t.i);break;case"boom":Xt(t.small?"boom_s":"boom",t.x,t.small?.8:1.4,t.z,t.small?1.5:Math.max(2.6,t.r*1.5)),mn(t.x,t.z,t.r,"#ffb03a",t.small?.3:.5),Ht(t.x,.4,t.z,"#ff8a3a",t.small?1.5:2.5,t.small?8:30),t.small||(xe.shake=.35),t.small&&I0(t.x,t.z,"#ff6a2a",0,6,.4);break;case"slam":Xt(t.chill?"spark_b":"dust",t.x,.7,t.z,t.r*1.3),mn(t.x,t.z,t.r,t.chill?"#9fe8ff":"#ff6a4a",.45),Ht(t.x,.2,t.z,t.chill?"#dff4ff":"#b0a090",1.5,14),xe.shake=.3;break;case"heal":Ht(t.x,.8,t.z,"#7dff9a",.8,5),Math.random()<.5&&Xt("heal",t.x,1,t.z,1.2);break;case"hit":t.k!=="tarrow"&&t.k!=="arrow"&&Ht(t.x,.8,t.z,Yl[t.k]||"#ffffff",.8,3),Xt(t.k==="skull"||t.k==="arcane"?"imp_b":"imp_y",t.x,.9,t.z,t.k==="tarrow"||t.k==="arrow"?.7:.95);break;case"ehit":Ht(t.x,.8,t.z,Yl[t.k]||"#ff5a2a",1,4),Xt("imp_o",t.x,.9,t.z,.9);break;case"ruin":Xt("dust",ze[t.i].x,1,ze[t.i].z,3),Ht(ze[t.i].x,.6,ze[t.i].z,"#8a6440",2,26),xe.shake=.2;break;case"feed":for(let n=0;n<14;n++)Ht((Math.random()-.5)*.6,.6,(Math.random()-.5)*.6,"#7fd0ff",2.4);break;case"brood":mn(t.x,t.z,1.8,"#a07ad0",.4);break;case"chop":St&&St.sway[t.j]!==void 0&&(St.sway[t.j]=1),i.trees[t.j]&&Ht(i.trees[t.j].x,.8,i.trees[t.j].z,"#c8a070",.8,2);break;case"cast":Ot&&Ot.once("cast",.35,1.6);break;case"hattack":{let n=ci[t.i],s=i.heroes[t.i];n&&s&&n.once(zs[s.id].atk,.45,1.4);break}case"aattack":{let n=ql.get(t.id);n&&n.once("chop1",.5,1.4);break}case"eattack":{let n=Ei.get(t.id);if(n){let s=i.en.find(a=>a.id===t.id),r=s&&Tr[s.type]&&Tr[s.type].atk;n.once(r&&n.has(r)?r:n.has("attack")?"attack":"slash",.5,1.3)}break}case"down":t.k==="s"&&Ot?Ot.once("die",99):t.k==="h"&&ci[t.i]&&ci[t.i].once("die",99);break;case"respawn":t.k==="s"&&Ot?(Ot.reset(),mn(0,0,2,"#7fe3ff",.6),Xt("spark_b",0,1,0,2.2)):t.k==="h"&&ci[t.i]&&ci[t.i].reset();break;case"win":Ot&&Ot.once("cheer",99),ci.forEach(n=>n&&n.once("cheer",99));break}}function qn(i,e){let t=ci[e],n=i.heroes[e];t&&n&&t.once(zs[n.id].skill,.7,1.2)}function L0(i){let e=Ei.get(i.id);e&&(e.once("die",9),e.dying=1.6,Ei.delete(i.id),xe.corpses.push({r:e,type:i.type}))}var vS=0;function Bo(i,e){let t=xe.S!==i;xe.S=i,xe.mode=e||"run",t&&(Fs.forEach(n=>n&&Ge.remove(n.g)),Fs=[],jl=null,xe.actorsFor=null,xe.camInit=!1)}function Jl(i){xe.sel=i}function Zl(i){xe.zoom=Math.max(.65,Math.min(1.35,i))}var Ql=()=>xe.zoom;function D0(i,e,t,n){let s=new Set;for(let r of e){let a=i.get(r.id);if(!a){if(a=t(r),!a)continue;i.set(r.id,a),Ge.add(a.root)}s.add(r.id),n(a,r)}for(let[r,a]of i)s.has(r)||(Ge.remove(a.root),i.delete(r))}function qd(i){if(!xe.ready||!xe.S)return;let e=xe.S,t=Math.min(.05,i),n=vS+=t;Er.hfT.value=n;let s=e.phase==="day"?Math.max(0,Math.min(1,e.pt/2.5,(e.plen-e.pt)/6)):0;Er.hfDay.value=s*.55,xe.hemi.intensity=.8+s*.9,zn.intensity=1.3+s*.9,vn.background.setRGB(.02+s*.05,.027+s*.06,.05+s*.09),vn.fog.color.copy(vn.background),_S(),xe.core&&jl!==e&&Zw(e),xe.core&&(xe.actorsFor!==e||xe.actorsChars!==Kl(e).filter(Mr).length)&&cS(),nS(e,n,s>.5),tS(e,n),Qw(e,t),sS(e,n,t),xe.core&&D0(zd,e.vill.filter(d=>d.st!=="home"),d=>{let p=G0[d.look%3];return Mr(p)?Ia(p,{height:1.35,right:"axe",carry:!0}):null},(d,p)=>{d.root.position.set(p.x,0,p.z),d.root.rotation.y=-p.face,d.carry(p.carry>0),d.state(p.st==="chop"?"chop":p.moving?p.st==="flee"?"run":"walk":"idle"),d.update(t)}),xe.core&&D0(ql,e.allies,()=>Mr("skeleton_minion")?Ia("skeleton_minion",{height:1.2,tint:"#9ad0ff",eyes:"#5ad8ff"}):null,(d,p)=>{d.root.position.set(p.x,0,p.z),d.root.rotation.y=-p.face,d.state(p.moving?"run":"idle"),d.update(t)});let r=e.sh;Ot&&(Ot.root.position.set(r.x,0,r.z),Ot.root.rotation.y=-r.face,r.dead<=0&&Ot.state(r.moving?"run":"idle"),Ot.update(t),Ot.root.visible=!(r.dead>0&&r.dead<4.5)),e.heroes.forEach((d,p)=>{let _=ci[p];_&&(_.root.position.set(d.x,0,d.z),_.root.rotation.y=-d.face,d.dead<=0&&_.state(d.st==="run"?"run":"idle"),_.update(t),_.root.visible=!(d.dead>0&&d.dead<8.5))});let a=new Set;if(xe.core)for(let d of e.en){if(d.hp<=0)continue;let p=Ei.get(d.id);p||(p=lS(d.type),Ei.set(d.id,p),/husk|rogue|brute|caster/.test(d.type)&&p.once("spawn",.9)),a.add(d.id);let _=it[d.type];p.root.visible=!0,p.root.position.set(d.x,_.fly?.35+Math.sin(n*3+d.id)*.12:0,d.z),p.root.rotation.y=-d.face,p.state(d.moving?_.speed>2.4?"run":"walk":"idle"),p.update(t),p.flash(d.flash>0?1:0)}for(let[d,p]of Ei)a.has(d)||(P0(p),Ei.delete(d));xe.corpses=xe.corpses.filter(d=>(d.r.dying-=t,d.r.update(t),d.r.dying<.5&&(d.r.root.position.y-=t*1.2),d.r.dying<=0?(P0(d.r),!1):!0));let o=0,c=0;for(let d of e.shots)if(d.k==="arrow"||d.k==="tarrow"||d.k==="bolt"){if(c>=140)continue;let p=Math.atan2(d.tz-d.z,d.tx-d.x);Tn(hi,c,d.x,d.y?1.4:1,d.z,.55,.045,.045,-p),hi.setColorAt(c,Bn.set(d.k==="bolt"?"#ffe08a":"#fff2c8")),c++}else{if(o>=220)continue;let p=d.k==="fire"||d.k==="efire"||d.k==="deadeye"?.3:d.k==="skull"?.28:.22;Tn(li,o,d.x,1,d.z,p),li.setColorAt(o,Bn.set(Yl[d.k]||"#fff").multiplyScalar(2.2)),o++,Math.random()<.5&&Ht(d.x,1,d.z,Yl[d.k]||"#fff",.2,1,0)}li.count=o,hi.count=c,li.instanceMatrix.needsUpdate=hi.instanceMatrix.needsUpdate=!0,li.instanceColor&&(li.instanceColor.needsUpdate=!0),hi.instanceColor&&(hi.instanceColor.needsUpdate=!0),xe.meteors=xe.meteors.filter(d=>{d.t-=t;let p=Math.max(0,d.t/.7);return Ht(d.x+p*3,.3+p*9,d.z-p*2,"#ff8a3a",.3,3,0),d.t>0});let l=ir(e),u=0;for(let d of Ji.userData.list){let p=Math.hypot(d.x,d.z);if(!(!(Math.sin(n*.7+d.ph)>-.2&&(n+d.ph)%4>.15&&p>l+1.5)||e.phase==="day"))for(let v of[-1,1]){let b=Math.atan2(d.z,d.x)+Math.PI/2;fi.set(d.x+Math.cos(b)*v*.09,d.y,d.z+Math.sin(b)*v*.09),Us.set(1,1,1),ks.compose(fi,En.quaternion,Us),Ji.setMatrixAt(u++,ks)}}Ji.count=u,Ji.instanceMatrix.needsUpdate=!0,Ds.userData.list.forEach((d,p)=>{let _=d.a+n*d.sp,v=d.r+Math.sin(n*.5+d.ph)*.8,b=.5+.5*Math.sin(n*2.3+d.ph*3);Tn(Ds,p,Math.cos(_)*v,d.y+Math.sin(n*1.3+d.ph)*.3,Math.sin(_)*v,.05*b+.01)}),Ds.instanceMatrix.needsUpdate=!0,Jt.n=0;for(let d of e.en){if(d.hp<=0||d.hp>=d.max)continue;let p=it[d.type],_=Tr[d.type],v=p.boss?2.4:p.r*1.6+.35,b=p.fly?1.8:d.type==="spider"?.9:d.type==="brood"?2.6:_?_.h+.35:1.6;Xl(d.x,b,d.z,v,d.hp/d.max,"#ffd60a")}r.dead<=0&&r.hp<r.max&&Xl(r.x,2.15,r.z,.9,r.hp/r.max,"#4cd964"),e.heroes.forEach(d=>{d.dead<=0&&d.hp<d.max&&Xl(d.x,(zs[d.id].h||1.6)+.4,d.z,.8,d.hp/d.max,"#4cd964")}),e.plots.forEach((d,p)=>{let _=d.b;_&&_.hp<_.max&&Xl(ze[p].x,(Fs[p]?Fs[p].h:2)+.5,ze[p].z,1,_.hp/_.max,"#4cd964")}),Jt.back.count=Jt.fill.count=Math.min(260,Jt.n),Jt.back.instanceMatrix.needsUpdate=Jt.fill.instanceMatrix.needsUpdate=!0,Jt.back.instanceColor&&(Jt.back.instanceColor.needsUpdate=!0),Jt.fill.instanceColor&&(Jt.fill.instanceColor.needsUpdate=!0),pS(t),dS(t),mS(t),xS(t),bS(t);let h=xe.mode==="home",f=h?Math.sin(n*.08)*1.2+1.2:r.x*.6,m=h?.8:r.z*.6;xe.camInit||($t.set(f,0,m),xe.camInit=!0),$t.x+=(f-$t.x)*Math.min(1,t*3),$t.z+=(m-$t.z)*Math.min(1,t*3);let g=xe.shake>0?(xe.shake-=t,xe.shake*.3):0,x=h?.62:xe.zoom;En.position.set($t.x+Ld.x*x+(Math.random()-.5)*g,Ld.y*x*(h?.75:1),$t.z+Ld.z*x+(Math.random()-.5)*g),En.lookAt($t.x,h?.9:0,$t.z),zn.position.set($t.x-8,16,$t.z+6),zn.target.position.set($t.x,0,$t.z),Er.hfCam.value.set($t.x,$t.z),oi?oi.render():Zt.render(vn,En),xe.calls=Zt.info.render.calls}var Wd=0,k0=0,U0=0;function _S(){let i=Zt.domElement,e=i.clientWidth,t=i.clientHeight,n=Zt.getPixelRatio();e===Wd&&t===k0&&n===U0||(Wd=e,k0=t,U0=n,Zt.setSize(e,t,!1),En.aspect=e/Math.max(1,t),En.fov=En.aspect>1.6?36:46,En.updateProjectionMatrix(),F0=e,O0=t,oi&&(oi.setPixelRatio(n),oi.setSize(e,t)))}function jd(i){i!==Uo&&(Uo=i,Zt&&(Zt.setPixelRatio(B0()),Zt.shadowMap.enabled=i==="high",zn.castShadow=i==="high",vn.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>{n.needsUpdate=!0})}),H0(),Wd=0))}var N0=new Rl,yS=new ni(new I(0,1,0),0);function Yd(i,e){let t=Zt.domElement.getBoundingClientRect(),n=new Se((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1);N0.setFromCamera(n,En);let s=new I;return N0.ray.intersectPlane(yS,s)?{x:s.x,z:s.z}:null}function eh(i,e,t){return fi.set(i,e,t).project(En),{x:(fi.x*.5+.5)*F0,y:(-fi.y*.5+.5)*O0}}var MS=()=>({calls:xe.calls,core:!!xe.core}),wS=()=>({scene:vn,camera:En,renderer:Zt});var Fp={};hc(Fp,{arrows:()=>Dp,banner:()=>sc,closeSheet:()=>is,endScreen:()=>Np,hideHint:()=>Ip,hud:()=>Lp,hudStart:()=>Pp,init:()=>Ap,joy:()=>za,openLogin:()=>gh,openPause:()=>nc,openSheet:()=>kp,press:()=>Lr,rewards:()=>Yn,screen:()=>RS,setLoad:()=>tc,sheetOpen:()=>rc,sheetRefresh:()=>xh,show:()=>rn,showHow:()=>ic,toast:()=>bt});var hh={};hc(hh,{CHESTS:()=>Cr,LOGIN:()=>oh,META_KEY:()=>Zd,OFFERS:()=>Jd,PASS:()=>jn,RUN_KEY:()=>Rr,addGear:()=>Go,afkPending:()=>ah,afkRates:()=>K0,badges:()=>Mp,bestStars:()=>sh,buyChest:()=>hp,buyDeal:()=>_p,buyOffer:()=>yp,buyPremium:()=>bp,buyUp:()=>fp,canClaimTier:()=>Bs,canGearUp:()=>ih,canLevel:()=>nh,canLogin:()=>Pr,canStar:()=>Ua,canUp:()=>qo,claimAfk:()=>pp,claimAllPass:()=>vp,claimLogin:()=>mp,claimQuest:()=>gp,claimQuestBonus:()=>xp,claimTier:()=>ch,daily:()=>Na,deals:()=>Ko,equip:()=>ap,finishStage:()=>dp,freeChestIn:()=>$o,fresh:()=>Ho,gearMods:()=>Wo,gearName:()=>rp,gearUp:()=>cp,heroGear:()=>$0,levelUp:()=>np,load:()=>ep,merge:()=>q0,mergeAll:()=>lp,mergeGroups:()=>Xo,offers:()=>lh,openChest:()=>Ar,passLevel:()=>Fa,passReward:()=>Yo,power:()=>Zi,questList:()=>jo,rollOne:()=>Y0,save:()=>tp,stageReady:()=>ES,starUp:()=>ip,summon:()=>up,teamOpts:()=>th,teamPower:()=>Hs,teamSize:()=>ka,today:()=>Vo,unequip:()=>op,unlocked:()=>rh});var Zd="hollowfire.meta.v1",Rr="hollowfire.run.v1",Vo=(i=Date.now())=>{let e=new Date(i);return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},X0=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0},Qd=i=>()=>{let e=i=i+1831565813|0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296};function Ho(i=Date.now()){return{v:2,gold:1500,gems:600,scrolls:3,stones:20,heroes:{bran:{lv:1,stars:1,shards:0},wren:{lv:1,stars:1,shards:0}},gear:[],gid:1,pity:0,pulls:0,ups:{},team:["bran","wren"],diff:"normal",stage:1,stars:{},runs:0,wins:0,settings:{sound:!0,music:!0,gfx:"high"},seenHow:!1,newHeroes:[],stats:{wins:0,kills:0,summons:0,levels:0,chests:0,afk:0,buys:0,gearUps:0,stars:0,nights:0},daily:null,login:{day:0,last:""},pass:{xp:0,prem:!1,free:[],paid:[]},shop:{day:"",bought:[],freeChest:0},offers:{bought:[]},afk:{since:i},firstGear:!1}}function ep(i=globalThis.localStorage,e=Date.now()){let t=null;try{t=JSON.parse(i.getItem(Zd))}catch{t=null}if(!t||typeof t!="object")return Ho(e);(!t.v||t.v<2)&&(t=SS(t,e));let n=Ho(e);for(let s of Object.keys(n))t[s]===void 0&&(t[s]=n[s]);t.settings=Object.assign({},n.settings,t.settings||{}),t.stats=Object.assign({},n.stats,t.stats||{});for(let s of["login","pass","shop","offers","afk"])t[s]=Object.assign({},n[s],t[s]||{});for(let s of Object.keys(t.heroes)){if(!xt[s]){delete t.heroes[s];continue}let r=t.heroes[s];r.lv=Math.max(1,Math.min(xi,r.lv|0||1)),r.stars=Math.max(1,Math.min(cs,r.stars|0||1)),r.shards=r.shards|0}return t.team=(t.team||[]).filter(s=>t.heroes[s]),t.team.length||(t.team=Object.keys(t.heroes).slice(0,2)),t.gear=(t.gear||[]).filter(s=>bi[s.slot]&&qa.includes(s.rar)).map(s=>s.eq&&!t.heroes[s.eq]?Object.assign(s,{eq:null}):s),t.stage=Math.max(1,Math.min(Wa,t.stage|0||1)),t}function SS(i,e){let t=Ho(e),n={moss:"mira",lyra:"corvin"};t.gold+=Math.round((i.embers||0)*8),t.gems+=Math.round((i.shards||0)*3),t.heroes={};for(let[s,r]of Object.entries(i.heroes||{})){let a=n[s]||s;xt[a]&&(t.heroes[a]={lv:Math.max(1,r.lv|0),stars:Math.max(1,Math.min(cs,r.stars|0||1)),shards:(r.dupes|0)*10})}return Object.keys(t.heroes).length||(t.heroes=Ho(e).heroes),t.team=(i.team||[]).map(s=>n[s]||s).filter(s=>t.heroes[s]),t.ups=i.ups||{},t.pity=i.pity|0,t.pulls=i.pulls|0,t.runs=i.runs|0,t.wins=i.wins|0,t.diff=i.diff||"normal",t.settings=Object.assign(t.settings,i.settings||{}),t.seenHow=!!i.seenHow,i.best&&Object.values(i.best).some(s=>s>=8)&&(t.stage=3,t.gems+=200),t}function tp(i,e=globalThis.localStorage){try{e.setItem(Zd,JSON.stringify(i))}catch{}}var ka=i=>2+(i.ups.slot3?1:0);function $0(i,e){return i.gear.filter(t=>t.eq===e)}function Wo(i,e){let t={dmg:0,hp:0,rate:0,cd:0};for(let n of $0(i,e)){let s=pc(n);for(let r in t)t[r]+=s[r]}return t}function Zi(i,e){let t=i.heroes[e];return t?dm(e,t.lv,t.stars,Wo(i,e)):0}function Hs(i){return i.team.slice(0,ka(i)).reduce((e,t)=>e+Zi(i,t),0)}function th(i){return i.team.slice(0,ka(i)).filter(e=>i.heroes[e]).map(e=>({id:e,lv:i.heroes[e].lv,stars:i.heroes[e].stars,gm:Wo(i,e)}))}function nh(i,e){let t=i.heroes[e];return!!t&&t.lv<xi&&i.gold>=$a(t.lv)}function np(i,e){if(!nh(i,e))return!1;let t=i.heroes[e];return i.gold-=$a(t.lv),t.lv++,i.stats.levels++,!0}function Ua(i,e){let t=i.heroes[e];return!!t&&t.stars<cs&&t.shards>=Xa[t.stars]}function ip(i,e){if(!Ua(i,e))return!1;let t=i.heroes[e];return t.shards-=Xa[t.stars],t.stars++,!0}function sp(i,e,t){i.heroes[e]?i.heroes[e].shards+=t:(i.heroes[e]={lv:1,stars:1,shards:Math.max(0,t-fc[xt[e].rar]*2)},i.newHeroes.includes(e)||i.newHeroes.push(e))}function Go(i,e,t){let n={uid:i.gid++,slot:e,rar:t,lv:1,eq:null};return i.gear.push(n),n}var rp=i=>bi[i.slot].names[qa.indexOf(i.rar)];function ap(i,e,t){let n=i.gear.find(s=>s.uid===e);if(!n||!i.heroes[t])return!1;for(let s of i.gear)s.eq===t&&s.slot===n.slot&&(s.eq=null);return n.eq=t,!0}function op(i,e){let t=i.gear.find(n=>n.uid===e);t&&(t.eq=null)}function ih(i,e){let t=Ya(e.lv);return e.lv<zr[e.rar]&&i.gold>=t.gold&&i.stones>=t.stones}function cp(i,e){let t=i.gear.find(s=>s.uid===e);if(!t||!ih(i,t))return!1;let n=Ya(t.lv);return i.gold-=n.gold,i.stones-=n.stones,t.lv++,i.stats.gearUps++,!0}function Xo(i){let e={};for(let t of i.gear){if(t.rar==="M")continue;let n=t.slot+t.rar;(e[n]||(e[n]=[])).push(t)}return Object.values(e).filter(t=>t.length>=3)}function q0(i,e,t){let n=i.gear.filter(o=>o.slot===e&&o.rar===t).sort((o,c)=>(c.eq?1:0)-(o.eq?1:0)||c.lv-o.lv);if(n.length<3||t==="M")return null;let[s,...r]=n.slice(0,3),a=qa[qa.indexOf(t)+1];for(let o of r)i.gear.splice(i.gear.indexOf(o),1);return s.rar=a,s.lv=Math.max(1,Math.round(s.lv*.7)),s}function lp(i){let e=[],t,n=0;for(;n++<200;){let s=Xo(i)[0];if(!s)break;t=q0(i,s[0].slot,s[0].rar),t&&e.push(t)}return e}var Da=Object.keys(bi);function j0(i,e){let t=0;for(let[n,s]of e)if(t+=s,i<t)return n;return e[e.length-1][0]}var Cr={wood:{name:"Wooden Chest",gems:60,free:4*36e5,gear:[1,[["C",.7],["R",.28],["E",.02]]],gold:[300,700],stones:6,shards:0},silver:{name:"Silver Chest",gems:180,gear:[2,[["C",.25],["R",.55],["E",.18],["L",.02]]],gold:[800,1500],stones:15,shards:10},gold:{name:"Golden Chest",gems:480,gear:[3,[["R",.35],["E",.5],["L",.14],["M",.01]]],gold:[2e3,3500],stones:35,shards:30,scroll:1}};function Ar(i,e,t=Math.random){let n=Cr[e],s=[];for(let a=0;a<n.gear[0];a++){let o=Go(i,Da[Math.floor(t()*Da.length)],j0(t(),n.gear[1]));s.push({k:"gear",g:o})}let r=Math.round(n.gold[0]+t()*(n.gold[1]-n.gold[0]));if(i.gold+=r,s.push({k:"gold",n:r}),i.stones+=n.stones,s.push({k:"stones",n:n.stones}),n.shards){let a=gi.filter(c=>xt[c].rar!=="R"||t()<.5),o=a[Math.floor(t()*a.length)];sp(i,o,n.shards),s.push({k:"shards",id:o,n:n.shards})}return n.scroll&&(i.scrolls+=n.scroll,s.push({k:"scrolls",n:n.scroll})),i.stats.chests++,s}function hp(i,e,t=Date.now(),n){let s=Cr[e];return e==="wood"&&t-(i.shop.freeChest||0)>=s.free?(i.shop.freeChest=t,Ar(i,e,n)):i.gems<s.gems?null:(i.gems-=s.gems,i.stats.buys++,Ar(i,e,n))}var $o=(i,e=Date.now())=>Math.max(0,Cr.wood.free-(e-(i.shop.freeChest||0)));function Y0(i,e=Math.random){i.pity++,i.pulls++,i.stats.summons++;let t;if(i.pity>=gn.pity)t="SSR";else{let a=e();t=a<gn.rates.SSR?"SSR":a<gn.rates.SSR+gn.rates.SR?"SR":"R"}t==="SSR"&&(i.pity=0);let n=gi.filter(a=>xt[a].rar===t),s=n[Math.floor(e()*n.length)],r=!i.heroes[s];return r?(i.heroes[s]={lv:1,stars:1,shards:0},i.newHeroes.includes(s)||i.newHeroes.push(s)):i.heroes[s].shards+=fc[t],{id:s,rar:t,isNew:r,shards:r?0:fc[t]}}function up(i,e,t){if(i.scrolls>=e)i.scrolls-=e;else{let s=e>=10?gn.gems10:gn.gems*e;if(i.gems<s)return null;i.gems-=s}let n=[];for(let s=0;s<e;s++)n.push(Y0(i,t));return n}function qo(i,e){let t=i.ups[e]||0;return t<Zs[e].max&&i.gold>=Ka(e,t)}function fp(i,e){if(!qo(i,e))return!1;let t=i.ups[e]||0;return i.gold-=Ka(e,t),i.ups[e]=t+1,!0}var sh=(i,e)=>{let t=i.stars[e]||{};return Math.max(t.easy||0,t.normal||0,t.hard||0)},rh=(i,e)=>e<=i.stage;function dp(i,e,t,n,s,r,a,o,c=Math.random){let l=i.stars[e]||(i.stars[e]={}),u=n&&!(l[t]>0),h=pm(e,t,n,s,r,u,a);i.gold+=h.gold,i.stones+=h.stones,i.gems+=h.gems,i.scrolls+=h.scrolls,i.pass.xp+=h.passXp;let f=[];for(let g=0;g<h.gear;g++){let x=c(),d=Nt(e),p=j0(x,d.c===1?[["C",.65],["R",.3],["E",.05]]:d.c===2?[["C",.35],["R",.45],["E",.17],["L",.03]]:[["R",.45],["E",.42],["L",.12],["M",.01]]);f.push(Go(i,Da[Math.floor(c()*Da.length)],p))}!i.firstGear&&n&&(i.firstGear=!0,f.push(Go(i,"weapon","R"))),i.runs++,i.stats.kills+=o,i.stats.nights+=s;let m=!1;if(n){i.wins++,i.stats.wins++;let g=l[t]||0;a>g&&(i.stats.stars+=a-g,l[t]=a),e===i.stage&&e<Wa&&(i.stage=e+1,m=!0)}return{rw:h,items:f,firstClear:u,newStage:m}}var ES=(i,e)=>({power:Hs(i),rec:Br(e)});function K0(i){return{gold:240+45*i.stage,stones:1+Math.floor(i.stage/6)}}function ah(i,e=Date.now()){let t=Math.min(12,(e-i.afk.since)/36e5),n=K0(i);return{hours:t,gold:Math.floor(n.gold*t),stones:Math.floor(n.stones*t)}}function pp(i,e=Date.now()){let t=ah(i,e);return t.gold<1?null:(i.gold+=t.gold,i.stones+=t.stones,i.afk.since=e,i.stats.afk++,t)}var oh=[{gems:100},{gold:5e3},{scrolls:1},{chest:"silver"},{gems:200},{stones:40},{chest:"gold",scrolls:2}],Pr=(i,e=Date.now())=>i.login.last!==Vo(e);function mp(i,e=Date.now(),t){if(!Pr(i,e))return null;let n=oh[i.login.day%7],s=[];return n.gems&&(i.gems+=n.gems,s.push({k:"gems",n:n.gems})),n.gold&&(i.gold+=n.gold,s.push({k:"gold",n:n.gold})),n.scrolls&&(i.scrolls+=n.scrolls,s.push({k:"scrolls",n:n.scrolls})),n.stones&&(i.stones+=n.stones,s.push({k:"stones",n:n.stones})),n.chest&&s.push(...Ar(i,n.chest,t)),i.login.day=(i.login.day+1)%7,i.login.last=Vo(e),s}var J0=[{id:"win",text:"Win {n} stages",stat:"wins",n:2,gems:30,xp:30},{id:"kill",text:"Defeat {n} monsters",stat:"kills",n:250,gems:20,xp:20},{id:"nights",text:"Survive {n} nights",stat:"nights",n:6,gems:20,xp:20},{id:"summon",text:"Summon {n} hero",stat:"summons",n:1,gems:30,xp:20},{id:"level",text:"Level up heroes {n} times",stat:"levels",n:3,gems:20,xp:20},{id:"chest",text:"Open {n} chest",stat:"chests",n:1,gems:20,xp:20},{id:"afk",text:"Collect camp income",stat:"afk",n:1,gems:20,xp:20},{id:"gear",text:"Upgrade gear {n} times",stat:"gearUps",n:2,gems:20,xp:20},{id:"stars",text:"Earn {n} new stars",stat:"stars",n:2,gems:40,xp:30}];function Na(i,e=Date.now()){let t=Vo(e);if(!i.daily||i.daily.day!==t){let n=Qd(X0(t)),s=J0.slice(),r=[];for(;r.length<5;)r.push(s.splice(Math.floor(n()*s.length),1)[0]);i.daily={day:t,quests:r.map(a=>({id:a.id,base:i.stats[a.stat],done:!1})),bonus:!1}}return i.daily}function jo(i,e){return Na(i,e).quests.map(n=>{let s=J0.find(a=>a.id===n.id),r=Math.min(s.n,i.stats[s.stat]-n.base);return{...s,text:s.text.replace("{n}",s.n),prog:r,ready:r>=s.n&&!n.done,done:n.done}})}function gp(i,e,t){let n=Na(i,t),s=n.quests.find(a=>a.id===e),r=jo(i,t).find(a=>a.id===e);return!s||!r||!r.ready?null:(s.done=!0,i.gems+=r.gems,i.pass.xp+=r.xp,[{k:"gems",n:r.gems},{k:"xp",n:r.xp}])}function xp(i,e,t){let n=Na(i,e);return n.bonus||!n.quests.every(s=>s.done)?null:(n.bonus=!0,Ar(i,"silver",t))}var jn={tiers:30,xp:100,premGems:1200};function Yo(i,e){return i==="free"?e%10===0?{chest:"gold"}:e%5===0?{scrolls:1}:e%2?{gold:1e3+e*100}:{gems:40}:e===30?{ssr:1}:e%5===0?{scrolls:2,gems:150}:e%3===0?{chest:"silver"}:e%2?{stones:25}:{gems:80}}var Fa=i=>Math.min(jn.tiers,Math.floor(i.pass.xp/jn.xp));function Bs(i,e,t){return t<=Fa(i)&&!i.pass[e==="free"?"free":"paid"].includes(t)&&(e==="free"||i.pass.prem)}function ch(i,e,t,n=Math.random){if(!Bs(i,e,t))return null;i.pass[e==="free"?"free":"paid"].push(t);let s=Yo(e,t),r=[];if(s.gems&&(i.gems+=s.gems,r.push({k:"gems",n:s.gems})),s.gold&&(i.gold+=s.gold,r.push({k:"gold",n:s.gold})),s.scrolls&&(i.scrolls+=s.scrolls,r.push({k:"scrolls",n:s.scrolls})),s.stones&&(i.stones+=s.stones,r.push({k:"stones",n:s.stones})),s.chest&&r.push(...Ar(i,s.chest,n)),s.ssr){let a=gi.filter(c=>xt[c].rar==="SSR"),o=a.find(c=>!i.heroes[c])||a[Math.floor(n()*a.length)];sp(i,o,60),r.push({k:"hero",id:o})}return r}function bp(i){return i.pass.prem||i.gems<jn.premGems?!1:(i.gems-=jn.premGems,i.pass.prem=!0,i.stats.buys++,!0)}function vp(i,e){let t=[];for(let n=1;n<=Fa(i);n++)for(let s of["free","prem"]){let r=Bs(i,s,n)&&ch(i,s,n,e);r&&t.push(...r)}return t}var TS=[{id:"gold5",name:"Pile of Gold",give:{gold:5e3},gems:80},{id:"gold20",name:"Chest of Gold",give:{gold:22e3},gems:300,tag:"-25%"},{id:"scroll1",name:"Spirit Scroll",give:{scrolls:1},gems:240,tag:"-20%"},{id:"scroll5",name:"Bundle of Scrolls",give:{scrolls:5},gems:1150,tag:"-23%"},{id:"stones",name:"Forge Stones",give:{stones:60},gold:6e3},{id:"stones2",name:"Forge Stones",give:{stones:120},gems:150},{id:"epic",name:"Epic Gear",give:{gear:"E"},gems:520},{id:"rare",name:"Rare Gear",give:{gear:"R"},gold:9e3},{id:"shardsSR",name:"SR Hero Shards",give:{shards:"SR",n:15},gems:260},{id:"shardsSSR",name:"SSR Hero Shards",give:{shards:"SSR",n:15},gems:520,tag:"HOT"}];function Ko(i,e=Date.now()){let t=Vo(e);i.shop.day!==t&&(i.shop.day=t,i.shop.bought=[]);let n=Qd(X0("deals"+t)),s=TS.slice(),r=[{id:"gift",name:"Daily Gift",give:{gems:50},free:!0}];for(;r.length<6;)r.push(s.splice(Math.floor(n()*s.length),1)[0]);return r.map(a=>a.give.shards?{...a,hero:gi.filter(o=>xt[o].rar===a.give.shards)[Math.floor(n()*5)%gi.filter(o=>xt[o].rar===a.give.shards).length]}:a)}function Z0(i,e,t,n){let s=[];if(e.gold&&(i.gold+=e.gold,s.push({k:"gold",n:e.gold})),e.gems&&(i.gems+=e.gems,s.push({k:"gems",n:e.gems})),e.scrolls&&(i.scrolls+=e.scrolls,s.push({k:"scrolls",n:e.scrolls})),e.stones&&(i.stones+=e.stones,s.push({k:"stones",n:e.stones})),e.gear){let r=Go(i,Da[Math.floor(n()*Da.length)],e.gear);s.push({k:"gear",g:r})}if(e.shards&&t.hero&&(sp(i,t.hero,e.n),s.push({k:"shards",id:t.hero,n:e.n})),e.chests)for(let[r,a]of Object.entries(e.chests))for(let o=0;o<a;o++)s.push(...Ar(i,r,n));return s}function _p(i,e,t=Date.now(),n=Math.random){let s=Ko(i,t).find(r=>r.id===e);return!s||i.shop.bought.includes(e)||s.gems&&i.gems<s.gems||s.gold&&i.gold<s.gold?null:(s.gems&&(i.gems-=s.gems),s.gold&&(i.gold-=s.gold),i.shop.bought.push(e),s.free||i.stats.buys++,Z0(i,s.give,s,n))}var Jd=[{id:"starter",name:"Starter Pack",give:{scrolls:5,gold:2e4,chests:{gold:1}},gems:980,value:"x5 VALUE",once:!0},{id:"hero",name:"Hero Bundle",give:{scrolls:10,chests:{silver:2}},gems:2200,value:"x3 VALUE"},{id:"forge",name:"Forge Bundle",give:{stones:300,gold:4e4,gear:"L"},gems:1500,value:"x4 VALUE"},{id:"chests",name:"Treasure Hoard",give:{chests:{gold:3,silver:3}},gems:1800,value:"x2 VALUE"}];function lh(i,e=Date.now()){let t=Math.floor(e/2592e5),n=Qd(t*7+3),s=Jd.filter(c=>c.id!=="starter"),r=[Jd[0],s[Math.floor(n()*s.length)]],a=s.filter(c=>c!==r[1]);r.push(a[Math.floor(n()*a.length)]);let o=(t+1)*3*864e5;return r.filter(c=>!(c.once&&i.offers.bought.includes(c.id))).map(c=>({...c,key:c.once?c.id:c.id+t,ends:o}))}function yp(i,e,t=Date.now(),n=Math.random){let s=lh(i,t).find(r=>r.key===e);return!s||i.offers.bought.includes(e)||i.gems<s.gems?null:(i.gems-=s.gems,i.offers.bought.push(e),i.stats.buys++,Z0(i,s.give,s,n))}function Mp(i,e=Date.now()){let t=jo(i,e);return{heroes:Object.keys(i.heroes).some(n=>Ua(i,n))||i.newHeroes.length>0,summon:i.scrolls>0||i.gems>=gn.gems,quests:t.some(n=>n.ready)||!i.daily.bonus&&t.every(n=>n.done),login:Pr(i,e),pass:Array.from({length:Fa(i)},(n,s)=>s+1).some(n=>Bs(i,"free",n)||Bs(i,"prem",n)),shop:$o(i,e)===0||!Ko(i,e).length||!i.shop.bought.includes("gift"),tribe:Object.keys(Zs).some(n=>qo(i,n)),gear:Xo(i).length>0}}var Z=(i,e=document)=>e.querySelector(i),ot=(i,e=document)=>[...e.querySelectorAll(i)],ph=i=>{let e=document.createElement("template");return e.innerHTML=i.trim(),e.content.firstChild},Je=i=>`assets/ui/i_${i}.png`,ts=i=>`assets/ui/p_${i}.png`,hx=i=>`assets/ui/b_${i}.png`,kt=(i,e="ic")=>`<img class="${e}" src="${Je(i)}" alt="">`,nt=i=>i>=1e6?(i/1e6).toFixed(1).replace(/\.0$/,"")+"M":i>=1e4?Math.floor(i/1e3)+"K":Math.floor(i).toLocaleString("en-US"),pi={back:'<svg width="22" height="22" viewBox="0 0 20 20"><path d="M13 3l-7 7 7 7" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',x:'<svg width="16" height="16" viewBox="0 0 14 14"><path d="M2 2l10 10M12 2L2 12" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',pause:'<svg width="18" height="18" viewBox="0 0 18 18"><rect x="3" y="2" width="4.5" height="14" rx="1.5" fill="#fff"/><rect x="10.5" y="2" width="4.5" height="14" rx="1.5" fill="#fff"/></svg>',gear:'<svg width="22" height="22" viewBox="0 0 20 20"><circle cx="10" cy="10" r="3" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M10 1.5v3M10 15.5v3M1.5 10h3M15.5 10h3M4 4l2 2M14 14l2 2M4 16l2-2M14 6l2-2" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>',sun:'<svg width="18" height="18" viewBox="0 0 20 20"><circle cx="10" cy="10" r="4.5" fill="#fff8d0"/></svg>',moon:'<svg width="16" height="16" viewBox="0 0 20 20"><path d="M13 2a8 8 0 1 0 5 13A7 7 0 0 1 13 2z" fill="#fff"/></svg>',soul:'<svg viewBox="0 0 20 20"><path d="M10 2c3 4 6 6 6 10a6 6 0 0 1-12 0c0-3 2-4 3-6 0 2 1 3 2 3 0-3 0-5 1-7z" fill="#6fd4ff"/><circle cx="8" cy="12" r="1.2" fill="#0a2a4a"/><circle cx="12" cy="12" r="1.2" fill="#0a2a4a"/></svg>',vill:'<svg viewBox="0 0 20 20"><circle cx="10" cy="6" r="3.5" fill="#f0c098"/><path d="M4 18c0-5 3-7 6-7s6 2 6 7z" fill="#c8843a"/></svg>',lock:'<svg width="22" height="22" viewBox="0 0 20 20"><rect x="4" y="9" width="12" height="9" rx="2" fill="#ddd"/><path d="M6.5 9V6.5a3.5 3.5 0 0 1 7 0V9" fill="none" stroke="#ddd" stroke-width="2.4"/></svg>'},ux=i=>`data:image/svg+xml,${encodeURIComponent(i.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '))}`,fx=ux(pi.soul),AS=ux(pi.vill);var dx={weapon:"w",armor:"a",helm:"h",charm:"c"},mh=i=>Je(`${dx[i.slot]}_${i.rar}`),px={gold:"gold",gems:"gems",scrolls:"scrolls",stones:"stones",xp:"xp"},N=null;function Ap(i){N=i;let e=Z("#hf-ui");e.innerHTML=`
  <div class="hf-scr" id="hf-home">
    <div class="top"><div class="me"><div class="av"><img src="${ts("shaman")}"></div><div><div class="nm T">Hollow Shaman</div><div class="pw"><img src="${Je("power")}"><span id="hf-pw"></span></div></div></div>
      <div class="curs" id="hf-curs"></div><button class="sq" id="hf-set" style="margin-top:2px">${pi.gear}</button></div>
    <div class="logo"><h1 class="T">Hollowfire</h1></div>
    <div class="side l">
      <button class="ib" data-go="login"><div class="bb"><img src="${Je("chest_gold")}"></div><div class="lb">Login</div></button>
      <button class="ib" data-go="quests"><div class="bb"><img src="${Je("book")}"></div><div class="lb">Quests</div></button>
      <button class="ib" data-go="pass"><div class="bb"><img src="${Je("xp")}"></div><div class="lb">Pass</div></button>
      <button class="ib" data-go="shop"><div class="bb"><img src="${Je("gems")}"></div><div class="lb">Shop</div></button>
    </div>
    <div class="side r">
      <button class="ib" data-go="heroes"><div class="bb"><img src="${ts("kael")}" style="border-radius:12px;width:48px;height:48px"></div><div class="lb">Heroes</div></button>
      <button class="ib" data-go="summon"><div class="bb"><img src="${Je("scrolls")}"></div><div class="lb">Summon</div></button>
      <button class="ib" data-go="armory"><div class="bb"><img src="${Je("w_L")}"></div><div class="lb">Armory</div></button>
      <button class="ib" data-go="tribe"><div class="bb"><img src="${Je("wood")}"></div><div class="lb">Tribe</div></button>
    </div>
    <button class="afk" id="hf-afk"><img src="${Je("chest_open")}"><span class="T" id="hf-afkt" style="font-size:15px"></span></button>
    <div class="battle"><button class="B o" id="hf-battle">Battle</button><div class="st" id="hf-stage"></div></div>
    <button class="B x sm" id="hf-cont" style="position:absolute;right:calc(var(--sr) + 84px);bottom:calc(var(--sb) + 18px);display:none">Continue run</button>
    <div class="ver">v${uc}</div>
  </div>
  ${Gs("map","Campaign",'<div class="chap" id="hf-chaps"></div><div class="map" id="hf-mapv"></div>')}
  ${Gs("heroes","Heroes",'<div class="grid scroll" id="hf-hgrid" style="flex:1"></div><div class="P hdet" id="hf-hdet"></div>')}
  ${Gs("armory","Armory",'<div style="flex:1;display:flex;flex-direction:column;gap:8px;min-width:0"><div class="tabs" id="hf-atabs"></div><div class="P2 gtgrid scroll" id="hf-agrid" style="flex:1"></div></div><div class="P" style="width:230px;padding:12px;display:flex;flex-direction:column;gap:8px" id="hf-aside"></div>')}
  ${Gs("summon","Spirit Altar",'<div class="P" style="flex:1;position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px" id="hf-sum"></div>')}
  ${Gs("shop","Shop",'<div style="flex:1;display:flex;flex-direction:column;gap:8px;min-width:0"><div class="tabs" id="hf-stabs"></div><div class="P2 hscroll" id="hf-shopv" style="flex:1;display:flex;gap:12px;padding:14px;align-items:center"></div></div>')}
  ${Gs("quests","Daily Quests",'<div class="P scroll" style="flex:1;padding:10px;display:flex;flex-direction:column;gap:6px" id="hf-questsv"></div>')}
  ${Gs("pass","Spirit Pass",'<div class="P" style="flex:1;padding:10px;display:flex;flex-direction:column;gap:8px;min-width:0" id="hf-passv"></div>')}
  ${Gs("tribe","Tribe",'<div class="scroll" style="flex:1;display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:8px;align-content:start" id="hf-tribev"></div>')}
  <div class="hf-scr" id="hf-hud">
    <div class="tl"><div class="phase" id="hf-ph"><span class="pi" id="hf-phi"></span><span id="hf-pht"></span><span class="pb"><i id="hf-pb"></i></span></div>
      <div class="res"><span class="pill nop" id="hf-wood"></span><span class="pill nop" id="hf-soul"></span><span class="pill nop" id="hf-vill"></span></div></div>
    <div class="fuel" id="hf-fuel"><div class="lab">HOLLOWFIRE</div><div class="fb"><i id="hf-fb"></i></div></div>
    <div class="boss" id="hf-boss"><div class="lab" id="hf-bn"></div><div class="bb"><i id="hf-bb"></i></div></div>
    <div class="tr"><button class="sq" id="hf-spd">1x</button><button class="sq" id="hf-pause">${pi.pause}</button></div>
    <div class="heroes" id="hf-hudh"></div>
    <button class="B g skip" id="hf-skip">Start night</button>
    <div class="br"><button class="feed" id="hf-feed"><img src="${Je("wood")}"><span>FEED</span><span>${10}</span></button><button class="nova" id="hf-nova"><div class="cd" id="hf-ncd"></div><span>SPIRIT<br>RING</span></button></div>
    <div class="joy" id="hf-joy"><i></i></div><div class="down" id="hf-down"></div>
    <div class="hint" id="hf-hint">Drag to<br>move</div>
    <div class="ban" id="hf-ban"><h2 class="T" id="hf-bt"></h2><p id="hf-bs"></p></div>
    <div class="toast" id="hf-toast" style="opacity:0"></div><div id="hf-arrows"></div>
    <div class="P hf-sheet" id="hf-sheet"></div>
  </div>
  ${Qi("stage","")}${Qi("reward","Rewards")}${Qi("end","")}${Qi("login","Daily Login")}${Qi("set","Settings")}${Qi("pause","Paused")}${Qi("how","How to play")}${Qi("pick","Equip")}${Qi("item","")}`,ot("[data-home]").forEach(t=>t.onclick=()=>{N.sfx.tap(),rn("home")}),ot("[data-go]").forEach(t=>t.onclick=()=>{N.sfx.tap();let n=t.dataset.go;n==="login"?gh():rn(n)}),ot(".M .xb").forEach(t=>t.onclick=()=>{N.sfx.tap(),ec(t.closest(".M").id.slice(4))}),Z("#hf-battle").onclick=()=>{N.sfx.tap(),rn("map")},Z("#hf-cont").onclick=()=>{N.sfx.tap(),N.continueRun()},Z("#hf-set").onclick=()=>{N.sfx.tap(),Mx()},Z("#hf-afk").onclick=()=>{let t=pp(N.meta);if(!t){N.sfx.deny();return}N.sfx.buy(),N.saveMeta(),Yn([{k:"gold",n:t.gold},{k:"stones",n:t.stones}],"Camp income"),Rp()},Lr(Z("#hf-nova"),()=>N.act("nova")),Lr(Z("#hf-feed"),()=>N.act("feed")),Lr(Z("#hf-skip"),()=>N.act("skip")),Lr(Z("#hf-spd"),()=>{N.sfx.tap(),N.cycleSpeed()}),Lr(Z("#hf-pause"),()=>{N.sfx.tap(),nc()}),setInterval(()=>{es==="home"&&mx(),es==="shop"&&vx()},1e3)}var Gs=(i,e,t)=>`<div class="hf-scr pg" id="hf-${i}"><div class="hd"><button class="back" data-home>${pi.back}</button><span class="ribbon">${e}</span><div class="curs" data-curs></div></div><div class="bd">${t}</div></div>`,Qi=(i,e)=>`<div class="M" id="hf-m${i}"><div class="P"><span class="ribbon" ${e?"":'style="display:none"'}>${e}</span><button class="xb">${pi.x}</button><div class="mb"></div></div></div>`;function ns(i,e,t){let n=Z(`#hf-m${i}`);if(n.querySelector(".mb").innerHTML=e,t!==void 0){let s=n.querySelector(".ribbon");s.textContent=t,s.style.display=t?"":"none"}return n.classList.add("on"),n}function ec(i){Z(`#hf-m${i}`).classList.remove("on"),i==="how"&&N.onHowClose&&(N.onHowClose(),N.onHowClose=null),i==="pause"&&N.pause(!1),i==="reward"&&Sx(),es&&es!=="hud"&&rn(es)}function Lr(i,e){i&&(i.style.touchAction="none",i.addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation(),e(t)}),i.addEventListener("touchstart",t=>t.stopPropagation(),{passive:!0}))}var Q0=i=>`<span class="pill"><img src="${Je("gold")}">${nt(i.gold)}<b class="plus" data-shop="gold">+</b></span><span class="pill"><img src="${Je("gems")}">${nt(i.gems)}<b class="plus" data-shop="deals">+</b></span>`;function ex(i){ot("[data-shop]",i).forEach(e=>e.onclick=t=>{t.stopPropagation(),N.sfx.tap(),Dr=e.dataset.shop==="gold"?"gold":"deals",rn("shop")})}function Rn(){ot("[data-curs]").forEach(e=>{e.innerHTML=Q0(N.meta),ex(e)});let i=Z("#hf-curs");i.innerHTML=Q0(N.meta)+`<span class="pill nop"><img src="${Je("scrolls")}">${N.meta.scrolls}</span>`,ex(i)}var es="";function rn(i){es=i,ot(".hf-scr").forEach(e=>e.classList.toggle("on",e.id==="hf-"+i)),i!=="hud"&&Rn(),({home:Rp,map:gx,heroes:Oa,armory:Zo,summon:bx,shop:kr,quests:Ep,pass:fh,tribe:yx}[i]||(()=>{}))(),N.onScreen&&N.onScreen(i)}var RS=()=>es;function Rp(){let i=N.meta,e=Mp(i);Z("#hf-pw").textContent=nt(Hs(i)),Z("#hf-stage").textContent=`Stage ${Nt(i.stage).name} \xB7 ${Nt(i.stage).chapter.name}`,Z("#hf-cont").style.display=N.hasRunSave()?"":"none";for(let[t,n]of Object.entries({login:e.login,quests:e.quests,pass:e.pass,shop:e.shop,heroes:e.heroes,summon:e.summon,armory:e.gear,tribe:e.tribe})){let s=Z(`.ib[data-go="${t}"]`);if(!s)continue;let r=s.querySelector(".badge");n&&!r&&s.appendChild(ph('<span class="badge">!</span>')),!n&&r&&r.remove()}mx()}function mx(){let i=ah(N.meta);Z("#hf-afkt").innerHTML=i.gold>0?`+${nt(i.gold)} ${kt("gold")}`:"Camp income"}function tc(i){let e=Z("#hf-lbar");e&&(e.style.width=Math.round(i*100)+"%")}var Ir=0;function gx(){let i=N.meta;Ir===0&&(Ir=Nt(i.stage).c),Z("#hf-chaps").innerHTML=Va.map((s,r)=>{let a=r*10+1,o=i.stage>=a,c=Array.from({length:10},(l,u)=>sh(i,a+u)).reduce((l,u)=>l+u,0);return`<button class="P2" data-c="${r+1}" style="padding:8px;text-align:left;${Ir===r+1?"border-color:#ffd257;box-shadow:0 0 12px rgba(255,210,90,.5)":""};${o?"":"opacity:.5"}"><div class="T" style="font-size:16px">Chapter ${r+1}</div><div style="font-size:13px">${s.name}</div><div class="sub">${o?`${c}/30 stars`:"Locked"}</div></button>`}).join("")+`<div class="P2" style="padding:8px;margin-top:auto"><div class="sub">Team power</div><div class="pow"><img src="${Je("power")}">${nt(Hs(i))}</div></div>`,ot("#hf-chaps [data-c]").forEach(s=>s.onclick=()=>{let r=+s.dataset.c;if(i.stage<(r-1)*10+1){N.sfx.deny(),bt("Clear the previous chapter first");return}N.sfx.tap(),Ir=r,gx()});let e=Va[Ir-1],t=Z("#hf-mapv");t.className="map "+e.theme;let n=Array.from({length:10},(s,r)=>({x:7+r*9.6,y:r%2?30+(r%4===1?0:6):70-(r%4===0?0:6)}));t.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M${n.map(s=>`${s.x} ${s.y}`).join(" L")}" fill="none" stroke="rgba(255,230,160,.55)" stroke-width="1.4" stroke-dasharray="2 2" vector-effect="non-scaling-stroke" style="stroke-width:5px"/></svg>`+n.map((s,r)=>{let a=(Ir-1)*10+r+1,o=Nt(a),c=rh(i,a),l=sh(i,a);return`<button class="node ${o.boss?"boss":""} ${c?"":"lock"} ${a===i.stage?"cur":""}" data-n="${a}" style="left:${s.x}%;top:${s.y}%">${c?o.boss?`<img src="${Je("skull")}">`:o.name:pi.lock}${c?`<span class="stars">${[1,2,3].map(u=>`<i class="star ${u<=l?"on":""}"></i>`).join("")}</span>`:""}</button>`}).join(""),ot("#hf-mapv .node").forEach(s=>s.onclick=()=>{let r=+s.dataset.n;if(!rh(i,r)){N.sfx.deny(),bt("Clear the stage before it first");return}N.sfx.tap(),Qo(r)})}var Vs="normal";function Qo(i){let e=N.meta,t=Nt(i),n=Hs(e),s=e.stars[i]||{};Vs==="hard"&&!(s.normal>0)&&(Vs="normal");let r=Math.round(Br(i)*{easy:.7,normal:1,hard:1.45}[Vs]/10)*10,a=ka(e),o=Object.keys(it).filter(c=>!it[c].boss&&t.chapter.pool.includes(c));ns("stage",`<div style="display:flex;gap:14px;min-width:min(560px,80vw)">
    <div style="flex:1;display:flex;flex-direction:column;gap:7px">
      <div class="T" style="font-size:26px">Stage ${t.name}${t.boss?' <span style="color:#ff8a7a">\xB7 Boss</span>':""}</div>
      <div class="sub">${t.chapter.name} \xB7 ${t.nights} nights${t.boss?` \xB7 ${t.boss.map(c=>it[c].name).join(" + ")}`:""}</div>
      <div class="sub" style="font-size:12px">Monsters: ${o.map(c=>it[c].name).join(", ")}</div>
      <div style="display:flex;gap:16px;align-items:center"><div><div class="sub">Your power</div><div class="pow ${n>=r?"ok":"bad"}"><img src="${Je("power")}">${nt(n)}</div></div><div><div class="sub">Recommended</div><div class="pow"><img src="${Je("power")}">${nt(r)}</div></div></div>
      ${n<r*.8?'<div style="color:#ff8a7a;font-size:13px">Your heroes look too weak. Level them up, star them up or equip better gear.</div>':""}
      <div class="diff">${Object.entries(Fr).map(([c,l])=>`<button data-d="${c}" class="${Vs===c?"on":""} ${c==="hard"&&!(s.normal>0)?"lock":""}">${l.name}${s[c]?` ${"\u2605".repeat(0)}`:""}</button>`).join("")}</div>
      <div class="sub" style="font-size:12px">${Vs==="easy"?"Weaker monsters, 70% rewards.":Vs==="hard"?"Unlocked by clearing Normal. 1.6x rewards, +60 gems on first clear.":"The intended challenge."}</div>
    </div>
    <div style="width:210px;display:flex;flex-direction:column;gap:7px">
      <div class="sub">Team</div><div style="display:flex;gap:6px" id="hf-team">${Array.from({length:3},(c,l)=>{let u=e.team[l];return l>=a?'<div class="card" style="width:62px;height:80px;opacity:.4;display:flex;align-items:center;justify-content:center;font-size:10px;text-align:center">Tribe<br>upgrade</div>':`<button class="card ${u?xt[u].rar:""}" data-slot="${l}" style="width:62px;height:80px">${u?`<img src="${ts(u)}"><div class="nb"><div class="nm" style="font-size:11px">Lv ${e.heroes[u].lv}</div></div>`:'<span class="T" style="font-size:28px;line-height:74px">+</span>'}</button>`}).join("")}</div>
      <div class="sub">First clear</div><div style="display:flex;gap:6px;flex-wrap:wrap">${s.normal?'<span class="sub">Claimed</span>':`<span class="pill nop" style="height:28px">${`<img src="${Je("gems")}">`}${t.boss?120:40}</span>`}<span class="pill nop" style="height:28px"><img src="${Je("gold")}">${nt(150+40*i)}</span></div>
      <button class="B g" id="hf-fight" style="margin-top:auto;min-height:54px;font-size:24px">Fight</button>
    </div></div>`,""),ot("#hf-mstage [data-d]").forEach(c=>c.onclick=()=>{if(c.classList.contains("lock")){N.sfx.deny(),bt("Clear this stage on Normal first");return}N.sfx.tap(),Vs=c.dataset.d,Qo(i)}),ot("#hf-mstage [data-slot]").forEach(c=>c.onclick=()=>{N.sfx.tap(),xx(i)}),Z("#hf-fight").onclick=()=>{if(!e.team.length){N.sfx.deny();return}N.sfx.tap(),ec("stage"),N.startStage(i,Vs)}}function xx(i){let e=N.meta,t=ka(e),n=gi.filter(s=>e.heroes[s]).sort((s,r)=>Zi(e,r)-Zi(e,s));ns("pick",`<div class="sub" style="text-align:center;margin-bottom:6px">Pick up to ${t} heroes</div><div class="grid" style="width:min(560px,80vw);grid-template-columns:repeat(auto-fill,minmax(88px,1fr))">${n.map(s=>Cp(s,{sel:e.team.includes(s),pick:e.team.includes(s)?e.team.indexOf(s)+1:0,power:!0})).join("")}</div><div style="text-align:center;margin-top:8px"><button class="B g" id="hf-pdone">Done</button></div>`,"Team"),ot("#hf-mpick .card").forEach(s=>s.onclick=()=>{N.sfx.tap();let r=s.dataset.id,a=e.team.indexOf(r);a>=0?e.team.splice(a,1):(e.team.length>=t&&e.team.pop(),e.team.push(r)),N.saveMeta(),xx(i)}),Z("#hf-pdone").onclick=()=>{N.sfx.tap(),Z("#hf-mpick").classList.remove("on"),Qo(i)}}var Cp=(i,e={})=>{let t=xt[i],n=N.meta.heroes[i];return`<button class="card ${t.rar} ${n?"":"lock"} ${e.sel?"sel":""}" data-id="${i}"><img src="${ts(i)}"><span class="rr" style="color:${t.rar==="SSR"?"#ffd257":t.rar==="SR"?"#e0a8ff":"#a8d4ff"}">${t.rar}</span>${n?`<span class="lv">Lv ${n.lv}</span>`:""}${e.pick?`<span class="pick">${e.pick}</span>`:""}${e.badge?'<span class="badge">!</span>':""}
  <div class="nb"><div class="nm">${t.name}</div>${n?`<div class="stars">${Array.from({length:cs},(s,r)=>`<i class="star ${r<n.stars?"on":""}"></i>`).join("")}</div>`:'<div class="sub" style="font-size:10px">Not found</div>'}${e.power&&n?`<div style="font-size:11px;color:#ffd257">${nt(Zi(N.meta,i))}</div>`:""}</div></button>`},Jo="bran";function Oa(){let i=N.meta;i.heroes[Jo]||(Jo=Object.keys(i.heroes)[0]);let e=gi.slice().sort((t,n)=>(i.heroes[n]?1:0)-(i.heroes[t]?1:0)||Zi(i,n)-Zi(i,t));Z("#hf-hgrid").innerHTML=e.map(t=>Cp(t,{sel:t===Jo,badge:i.heroes[t]&&(Ua(i,t)||i.newHeroes.includes(t))})).join(""),ot("#hf-hgrid .card").forEach(t=>t.onclick=()=>{N.sfx.tap(),Jo=t.dataset.id,Oa()}),CS()}function CS(){let i=N.meta,e=Jo,t=xt[e],n=i.heroes[e],s=Wo(i,e);n&&i.newHeroes.includes(e)&&(i.newHeroes=i.newHeroes.filter(h=>h!==e),N.saveMeta());let r=n?Or(n.lv,n.stars):1,a=n?Or(Math.min(xi,n.lv+1),n.stars):1,o={melee:"Melee",ranged:"Ranged",healer:"Healer",mage:"Mage",tank:"Tank",summoner:"Summoner"}[t.role],c=n&&n.stars<cs?Xa[n.stars]:0;Z("#hf-hdet").innerHTML=`<div class="art"><img src="${hx(e)}" style="${n?"":"filter:brightness(0) opacity(.55)"}"></div><div class="info">
    <h3 class="T">${t.name}</h3><div class="sub">${t.title} \xB7 ${o} \xB7 <span style="color:${t.rar==="SSR"?"#ffd257":t.rar==="SR"?"#e0a8ff":"#a8d4ff"}">${t.rar}</span></div>
    ${n?`<div class="pow" style="font-size:17px"><img src="${Je("power")}" style="width:24px;height:24px">${nt(Zi(i,e))}</div>
    <div class="stat"><span>Level</span><b>${n.lv} / ${xi}</b></div>
    <div class="stat"><span>Health</span><b>${nt(t.hp*r*(1+s.hp/100))}${n.lv<xi?` <span style="color:#8cf05a">+${nt(t.hp*(a-r)*(1+s.hp/100))}</span>`:""}</b></div>
    <div class="stat"><span>Damage</span><b>${nt(t.dmg*r*(1+s.dmg/100))}${n.lv<xi?` <span style="color:#8cf05a">+${nt(t.dmg*(a-r)*(1+s.dmg/100))}</span>`:""}</b></div>
    <div class="slots">${Object.keys(bi).map(h=>{let f=i.gear.find(m=>m.eq===e&&m.slot===h);return`<button class="gslot ${f?"gt "+f.rar:""}" data-slot="${h}" style="${f?"width:50px;height:50px;border-style:solid":""}">${f?`<img src="${mh(f)}"><span class="gl">${f.lv}</span>`:`<img src="${Je(dx[h]+"_C")}" style="opacity:.25">`}</button>`}).join("")}</div>
    <div class="sbar"><i style="width:${c?Math.min(100,n.shards/c*100):100}%"></i><span>${n.stars>=cs?"Max stars":`${n.shards} / ${c} shards`}</span></div>
    <div style="display:flex;gap:6px"><button class="B ${nh(i,e)?"g":"off"} sm" id="hf-lv" style="flex:1">${n.lv>=xi?"Max":`Level ${kt("gold")}${nt($a(n.lv))}`}</button><button class="B ${Ua(i,e)?"p":"off"} sm" id="hf-st">Star up</button></div>
    <div class="skill"><b>${t.skill.name}</b> (${t.skill.cd} s): ${t.skill.desc}</div>`:`<div class="skill"><b>${t.skill.name}</b>: ${t.skill.desc}</div><div class="sub">Summon this hero at the Spirit Altar, or collect shards from chests and deals.</div><button class="B o sm" data-go2="summon">Go to the Altar</button>`}</div>`;let l=Z("#hf-lv"),u=Z("#hf-st");l&&(l.onclick=()=>{np(i,e)?(N.sfx.buy(),N.saveMeta(),Oa(),Rn(),tx("#hf-hdet .art")):(N.sfx.deny(),bt(n.lv>=xi?"Max level":"Not enough gold"))}),u&&(u.onclick=()=>{ip(i,e)?(N.sfx.ssr(),N.saveMeta(),Oa(),tx("#hf-hdet .art")):(N.sfx.deny(),bt("Not enough shards"))}),ot("#hf-hdet [data-slot]").forEach(h=>h.onclick=()=>{N.sfx.tap(),PS(e,h.dataset.slot)}),ot("#hf-hdet [data-go2]").forEach(h=>h.onclick=()=>{N.sfx.tap(),rn(h.dataset.go2)})}function tx(i){let e=Z(i);e&&e.animate([{filter:"brightness(2.2)",transform:"scale(1.06)"},{filter:"none",transform:"none"}],{duration:450})}function PS(i,e){let t=N.meta,n=t.gear.filter(a=>a.slot===e).sort((a,o)=>"MLERC".indexOf(a.rar)-"MLERC".indexOf(o.rar)||o.lv-a.lv),s=t.gear.find(a=>a.eq===i&&a.slot===e);ns("pick",`<div class="sub" style="text-align:center;margin-bottom:6px">${bi[e].name} for ${xt[i].name}</div><div class="gtgrid" style="width:min(520px,80vw);max-height:60vh;overflow:auto">${n.map(a=>Sp(a)).join("")||'<div class="sub">No items of this kind yet. Open chests in the Shop or win stages.</div>'}</div>${s?'<div style="text-align:center;margin-top:8px"><button class="B r sm" id="hf-unq">Take off</button></div>':""}`,"Equip"),ot("#hf-mpick .gt").forEach(a=>a.onclick=()=>{N.sfx.buy(),ap(t,+a.dataset.uid,i),N.saveMeta(),Z("#hf-mpick").classList.remove("on"),Oa()});let r=Z("#hf-unq");r&&(r.onclick=()=>{N.sfx.tap(),op(t,s.uid),N.saveMeta(),Z("#hf-mpick").classList.remove("on"),Oa()})}var Sp=i=>`<button class="gt ${i.rar}" data-uid="${i.uid}"><img src="${mh(i)}"><span class="gl">Lv ${i.lv}</span>${i.eq?`<span class="ge"><img src="${ts(i.eq)}"></span>`:""}</button>`,uh="all",nx=0;function Zo(){let i=N.meta;Z("#hf-atabs").innerHTML=[["all","All"],...Object.entries(bi).map(([r,a])=>[r,a.name])].map(([r,a])=>`<button class="${uh===r?"on":""}" data-t="${r}">${a}</button>`).join(""),ot("#hf-atabs button").forEach(r=>r.onclick=()=>{N.sfx.tap(),uh=r.dataset.t,Zo()});let e=i.gear.filter(r=>uh==="all"||r.slot===uh).sort((r,a)=>"MLERC".indexOf(r.rar)-"MLERC".indexOf(a.rar)||a.lv-r.lv);Z("#hf-agrid").innerHTML=e.map(Sp).join("")||'<div class="sub" style="padding:10px">Your armory is empty. Win stages and open chests to find gear.</div>',ot("#hf-agrid .gt").forEach(r=>r.onclick=()=>{N.sfx.tap(),nx=+r.dataset.uid,Zo()});let t=i.gear.find(r=>r.uid===nx),n=Xo(i),s=Z("#hf-aside");if(t){let r=pc(t),a=Ya(t.lv),o=bi[t.slot];s.innerHTML=`<div style="display:flex;gap:8px;align-items:center">${Sp(t)}<div><div class="T" style="font-size:16px;color:${dc[t.rar]}">${rp(t)}</div><div class="sub">${ja[t.rar]} ${o.name} \xB7 Lv ${t.lv}/${zr[t.rar]}</div></div></div>
      ${Object.entries(r).filter(([,c])=>c>0).map(([c,l])=>`<div class="stat"><span>${{dmg:"Damage",hp:"Health",rate:"Attack speed",cd:"Skill cooldown"}[c]}</span><b>${c==="cd"?"-":"+"}${l.toFixed(1)}%</b></div>`).join("")}
      <button class="B ${ih(i,t)?"g":"off"} sm" id="hf-gup">${t.lv>=zr[t.rar]?"Max level":`Upgrade ${kt("gold")}${nt(a.gold)} ${kt("stones")}${a.stones}`}</button>
      <div class="sub">${t.eq?`Worn by ${xt[t.eq].name}`:"Not equipped"}</div>`,Z("#hf-gup").onclick=()=>{cp(i,t.uid)?(N.sfx.buy(),N.saveMeta(),Zo(),Rn()):(N.sfx.deny(),bt(t.lv>=zr[t.rar]?"Max level: merge 3 to raise the rarity":"Not enough gold or stones"))}}else s.innerHTML=`<div class="T" style="font-size:17px">Forge</div><div class="sub">Merge 3 items of the same kind and rarity into one of the next rarity: Common, Rare, Epic, Legendary, Mythic.</div><div class="pill nop" style="height:30px"><img src="${Je("stones")}">${nt(i.stones)} stones</div>`;s.appendChild(ph(`<button class="B ${n.length?"p":"off"} sm" id="hf-merge" style="margin-top:auto">Merge all${n.length?` (${n.length})`:""}</button>`)),Z("#hf-merge").onclick=()=>{let r=lp(i);if(!r.length){N.sfx.deny(),bt("Nothing to merge yet");return}N.sfx.ssr(),N.saveMeta(),Yn(r.map(a=>({k:"gear",g:a})),"Merged!"),Zo()}}function bx(i){let e=N.meta,t=gn.rates,n=gn.pity-e.pity,s=gi.filter(a=>xt[a].rar==="SSR");Z("#hf-sum").innerHTML='<div class="rays"></div>'+(i?`<div class="rw" style="max-width:640px">${i.map((a,o)=>`<div style="animation:hfpop .45s ${o*.09}s backwards;position:relative;width:${i.length>5?84:100}px">${Cp(a.id)}<div class="T" style="position:absolute;left:0;right:0;top:44%;text-align:center;font-size:${a.isNew?18:12}px;color:${a.isNew?"#ffd257":"#fff"}">${a.isNew?"NEW!":`+${a.shards} shards`}</div></div>`).join("")}</div>`:`<div style="display:flex;gap:4px;align-items:flex-end">${s.slice(0,5).map((a,o)=>`<img src="${hx(a)}" style="height:${o===2?170:130}px;filter:drop-shadow(0 0 10px rgba(255,200,80,.5))">`).join("")}</div><div class="T" style="font-size:20px;margin-top:-6px">Summon legendary heroes!</div>`)+`<div style="display:flex;gap:12px"><button class="B ${e.scrolls>=1||e.gems>=gn.gems?"o":"off"}" id="hf-s1">Summon x1 ${e.scrolls>=1?`${kt("scrolls")}1`:`${kt("gems")}${gn.gems}`}</button><button class="B ${e.scrolls>=10||e.gems>=gn.gems10?"p":"off"}" id="hf-s10">Summon x10 ${e.scrolls>=10?`${kt("scrolls")}10`:`${kt("gems")}${nt(gn.gems10)}`}</button></div>
    <div class="sub" style="${i?"display:none":""}">You have ${e.scrolls} scroll${e.scrolls===1?"":"s"} \xB7 R ${Math.round(t.R*100)}% \xB7 SR ${Math.round(t.SR*100)}% \xB7 SSR ${Math.round(t.SSR*100)}% \xB7 <span style="color:#ffd257">SSR guaranteed in ${n}</span></div>`;let r=a=>{let o=up(e,a);if(!o){N.sfx.deny(),bt("Not enough gems or scrolls");return}o.some(c=>c.rar==="SSR")?N.sfx.ssr():N.sfx.summon(),N.saveMeta(),Rn(),bx(o)};Z("#hf-s1").onclick=()=>r(1),Z("#hf-s10").onclick=()=>r(10)}var Dr="deals",ix=(i,e={})=>Object.entries(i).map(([t,n])=>t==="chests"?Object.entries(n).map(([s,r])=>`<span>${kt("chest_"+s)}x${r}</span>`).join(""):t==="gear"?`<span>${kt("w_"+n)}${ja[n]}</span>`:t==="shards"?`<span><img class="ic" src="${ts(e.hero)}" style="border-radius:6px">x${i.n}</span>`:t==="n"?"":`<span>${kt(px[t]||t)}${nt(n)}</span>`).join("");function kr(){let i=N.meta;Z("#hf-stabs").innerHTML=[["deals","Daily Deals"],["chests","Chests"],["offers","Offers"],["gold","Gold"]].map(([n,s])=>`<button class="${Dr===n?"on":""}" data-t="${n}">${s}</button>`).join(""),ot("#hf-stabs button").forEach(n=>n.onclick=()=>{N.sfx.tap(),Dr=n.dataset.t,kr()});let e=Z("#hf-shopv"),t=Date.now();if(Dr==="deals")e.innerHTML=Ko(i,t).map(n=>{let s=i.shop.bought.includes(n.id),r=n.give.gold?"gold":n.give.gems?"gems":n.give.scrolls?"scrolls":n.give.stones?"stones":n.give.gear?"w_"+n.give.gear:null;return`<div class="P2 deal ${s?"sold":""}">${n.tag?`<span class="tag">${n.tag}</span>`:""}${r?`<img class="big" src="${Je(r)}">`:`<img class="big" src="${ts(n.hero)}" style="border-radius:14px">`}<div class="dn">${n.name}${n.hero?`<br>${xt[n.hero].name}`:""}</div><div style="font-size:12px">${ix(n.give,n)}</div>
        <button class="B ${s?"x":n.free?"g":n.gold?"o":"p"} sm" data-deal="${n.id}" style="width:100%">${s?"Sold":n.free?"Free":n.gold?`${kt("gold")}${nt(n.gold)}`:`${kt("gems")}${nt(n.gems)}`}</button></div>`}).join("")+'<div class="timer" style="flex:none;width:90px;text-align:center" id="hf-dtime"></div>',ot("[data-deal]").forEach(n=>n.onclick=()=>{let s=_p(i,n.dataset.deal,Date.now());if(!s){N.sfx.deny(),bt("Not enough gems or gold");return}N.sfx.buy(),N.saveMeta(),Yn(s),kr(),Rn()});else if(Dr==="chests"){let n=$o(i,t);e.innerHTML=Object.entries(Cr).map(([s,r])=>`<div class="P2 deal" style="width:170px"><img class="big" src="${Je("chest_"+s)}" style="width:96px;height:96px"><div class="dn T" style="font-size:17px">${r.name}</div><div class="sub" style="text-align:center;font-size:11px">${r.gear[0]} gear${r.shards?`, ${r.shards} hero shards`:""}${r.scroll?", 1 scroll":""}, gold, stones${s==="gold"?"<br>Legendary chance 14%":""}</div>
      <button class="B ${s==="wood"&&n===0?"g":"p"} sm" data-chest="${s}" style="width:100%" id="hf-ch-${s}">${s==="wood"&&n===0?"Open free":`${kt("gems")}${r.gems}`}</button>${s==="wood"&&n>0?'<div class="timer" id="hf-ftime"></div>':""}</div>`).join(""),ot("[data-chest]").forEach(s=>s.onclick=()=>{let r=hp(i,s.dataset.chest,Date.now());if(!r){N.sfx.deny(),bt("Not enough gems");return}N.sfx.ssr(),N.saveMeta(),Yn(r,Cr[s.dataset.chest].name),kr(),Rn()})}else if(Dr==="offers")e.innerHTML=lh(i,t).map(n=>{let s=i.offers.bought.includes(n.key);return`<div class="P offer ${s?"deal sold":""}"><span class="val">${n.value}</span><h4 class="T">${n.name}</h4><div class="items">${ix(n.give)}</div><div class="timer" data-ends="${n.ends}">${n.once?"One time only":""}</div><button class="B ${s?"x":"o"}" data-offer="${n.key}">${s?"Bought":`${kt("gems")}${nt(n.gems)}`}</button></div>`}).join(""),ot("[data-offer]").forEach(n=>n.onclick=()=>{let s=yp(i,n.dataset.offer,Date.now());if(!s){N.sfx.deny(),bt("Not enough gems");return}N.sfx.ssr(),N.saveMeta(),Yn(s,"Bundle unlocked!"),kr(),Rn()});else{let n=[[100,6e3],[450,3e4],[1200,9e4]];e.innerHTML=n.map(([s,r],a)=>`<div class="P2 deal" style="width:160px"><img class="big" src="${Je("gold")}" style="width:${70+a*14}px;height:${70+a*14}px"><div class="dn T" style="font-size:20px">${nt(r)}</div><button class="B p sm" data-gold="${a}" style="width:100%">${kt("gems")}${nt(s)}</button></div>`).join(""),ot("[data-gold]").forEach(s=>s.onclick=()=>{let[r,a]=n[+s.dataset.gold];if(i.gems<r){N.sfx.deny(),bt("Not enough gems");return}i.gems-=r,i.gold+=a,i.stats.buys++,N.sfx.buy(),N.saveMeta(),Yn([{k:"gold",n:a}]),kr(),Rn()})}vx()}var wp=i=>{let e=Math.max(0,Math.floor(i/1e3));return`${Math.floor(e/3600)}h ${String(Math.floor(e/60)%60).padStart(2,"0")}m ${String(e%60).padStart(2,"0")}s`};function vx(){let i=Date.now(),e=new Date(i),t=new Date(e.getFullYear(),e.getMonth(),e.getDate()+1).getTime(),n=Z("#hf-dtime");n&&(n.innerHTML=`New deals in<br>${wp(t-i)}`);let s=Z("#hf-ftime");if(s){let r=$o(N.meta,i);s.textContent=r>0?`Free in ${wp(r)}`:"Free now!",r===0&&Dr==="chests"&&kr()}ot("[data-ends]").forEach(r=>{r.textContent.startsWith("One")||(r.textContent=`Ends in ${wp(+r.dataset.ends-i)}`)})}function Ep(){let i=N.meta,e=jo(i),t=Na(i),n=e.every(s=>s.done);Z("#hf-questsv").innerHTML=e.map(s=>`<div class="P2 q ${s.done?"done":""}"><div class="qt"><b>${s.text}</b><div class="sbar" style="margin-top:4px"><i style="width:${s.prog/s.n*100}%;background:linear-gradient(#8cf05a,#2f8c1c)"></i><span>${s.prog} / ${s.n}</span></div></div><div class="qr">${kt("gems","")}${s.gems} ${kt("xp","")}${s.xp}</div>
    <button class="B ${s.ready?"g":"x"} sm" data-q="${s.id}" style="width:90px">${s.done?"Done":s.ready?"Claim":"Go"}</button></div>`).join("")+`<div class="P2 q"><div class="qt"><b>Finish all 5 quests</b><div class="sub">Silver Chest</div></div><img src="${Je("chest_silver")}" style="width:46px;height:46px"><button class="B ${n&&!t.bonus?"o":"x"} sm" id="hf-qb" style="width:90px">${t.bonus?"Done":"Claim"}</button></div>`,ot("[data-q]").forEach(s=>s.onclick=()=>{let r=e.find(o=>o.id===s.dataset.q);if(r.done)return;if(!r.ready){N.sfx.tap(),rn(r.id==="summon"?"summon":r.id==="level"?"heroes":r.id==="chest"?"shop":r.id==="gear"?"armory":r.id==="afk"?"home":"map");return}let a=gp(i,r.id);a&&(N.sfx.buy(),N.saveMeta(),Yn(a),Ep(),Rn())}),Z("#hf-qb").onclick=()=>{let s=xp(i);if(!s){N.sfx.deny();return}N.sfx.ssr(),N.saveMeta(),Yn(s,"All quests done!"),Ep(),Rn()}}var _x=i=>i.chest?"chest_"+i.chest:i.gems?"gems":i.gold?"gold":i.scrolls?"scrolls":"stones",dh=i=>i.gems||i.gold||i.scrolls||i.stones||"";function gh(){let i=N.meta,e=Pr(i),t=i.login.day%7;ns("login",`<div class="login" style="width:min(620px,84vw)">${oh.map((n,s)=>`<div class="P2 lday ${s<t||s===t-1?"got":""} ${s===t&&e?"today":""}"><span class="d">Day ${s+1}</span><img src="${Je(_x(n))}"><span class="n">${dh(n)?nt(dh(n)):""}</span></div>`).join("")}</div>
    <div style="text-align:center;margin-top:10px"><button class="B ${e?"g":"x"}" id="hf-lg">${e?"Claim":"Come back tomorrow"}</button></div>`,"Daily Login"),Z("#hf-lg").onclick=()=>{let n=mp(i);if(!n){N.sfx.deny();return}N.sfx.ssr(),N.saveMeta(),Z("#hf-mlogin").classList.remove("on"),Yn(n,`Day ${t+1} reward`),es==="home"&&Rp()}}var sx=(i,e)=>{let t=i.ssr?null:_x(i);return`<div class="prize ${e}">${i.ssr?`<img src="${Je("shards")}"><b>SSR</b>`:`<img src="${Je(t)}"><b>${dh(i)?nt(dh(i)):""}</b>`}</div>`};function fh(){let i=N.meta,e=Fa(i),t=i.pass.xp-e*jn.xp,n=Array.from({length:jn.tiers},(a,o)=>o+1);Z("#hf-passv").innerHTML=`<div style="display:flex;align-items:center;gap:12px"><div class="T" style="font-size:20px">Level ${e}</div><div class="sbar" style="flex:1;height:16px"><i style="width:${e>=jn.tiers?100:t}%;background:linear-gradient(#ffe08a,#f08a12)"></i><span>${e>=jn.tiers?"Complete":`${t} / ${jn.xp} XP`}</span></div>
    ${i.pass.prem?'<span class="pill nop" style="color:#ffd257">Premium</span>':`<button class="B p sm" id="hf-prem">Unlock Premium ${kt("gems")}${nt(jn.premGems)}</button>`}<button class="B g sm" id="hf-pall">Claim all</button></div>
    <div class="sub" style="font-size:12px">Earn pass XP from stages and daily quests. Premium track: scrolls, chests, gems and a free SSR hero at level 30.</div>
    <div class="pass hscroll" id="hf-ptrack">${n.map(a=>`<div class="tier ${a<=e?"reached":""}"><div class="tn">${a}</div>
      <button data-tr="free" data-t="${a}" style="padding:0">${sx(Yo("free",a),"free "+(i.pass.free.includes(a)?"got":Bs(i,"free",a)?"ready":""))}</button>
      <button data-tr="prem" data-t="${a}" style="padding:0">${sx(Yo("prem",a),"paid "+(i.pass.paid.includes(a)?"got":Bs(i,"prem",a)?"ready":i.pass.prem?"":"locked"))}</button></div>`).join("")}</div>`,ot("#hf-passv [data-tr]").forEach(a=>a.onclick=()=>{let o=ch(i,a.dataset.tr,+a.dataset.t);if(!o){N.sfx.deny(),a.dataset.tr==="prem"&&!i.pass.prem&&bt("Unlock Premium to claim");return}N.sfx.buy(),N.saveMeta(),Yn(o),fh(),Rn()});let s=Z("#hf-prem");s&&(s.onclick=()=>{if(!bp(i)){N.sfx.deny(),bt("Not enough gems");return}N.sfx.ssr(),N.saveMeta(),fh(),Rn()}),Z("#hf-pall").onclick=()=>{let a=vp(i);if(!a.length){N.sfx.deny();return}N.sfx.ssr(),N.saveMeta(),Yn(a),fh(),Rn()};let r=Z("#hf-ptrack");r&&(r.scrollLeft=Math.max(0,(e-2)*82))}function yx(){let i=N.meta;Z("#hf-tribev").innerHTML=Object.entries(Zs).map(([e,t])=>{let n=i.ups[e]||0,s=n>=t.max;return`<div class="P2 up"><div class="tx"><b>${t.name}</b><span>${t.desc}</span><div class="pips">${Array.from({length:t.max},(r,a)=>`<i class="${a<n?"on":""}"></i>`).join("")}</div></div>
      <button class="B ${s?"x":qo(i,e)?"g":"off"} sm" data-u="${e}">${s?"Max":`${kt("gold")}${nt(Ka(e,n))}`}</button></div>`}).join(""),ot("#hf-tribev [data-u]").forEach(e=>e.onclick=()=>{fp(i,e.dataset.u)?(N.sfx.buy(),N.saveMeta(),yx(),Rn()):N.sfx.deny()})}function Mx(){let i=N.meta.settings;ns("set",`<div class="toggles">${[["sound","Sound"],["music","Music"],["gfx","Graphics"]].map(([e,t])=>`<button class="B ${e==="gfx"?i.gfx==="high"?"g":"x":i[e]?"g":"x"} sm" data-k="${e}">${t}: ${e==="gfx"?i.gfx==="high"?"High":"Low":i[e]?"On":"Off"}</button>`).join("")}</div><div class="sub" style="text-align:center">High: shadows and glow. Low: smoother on older phones.</div><div style="text-align:center;margin-top:8px"><button class="B sm" id="hf-howb">How to play</button></div><div class="sub" style="text-align:center;margin-top:8px;font-size:10px;opacity:.75">Art: KayKit (Kay Lousberg), Quaternius. Effects: Super Pixel Effects Gigapack - Will Tice / unTied Games.</div>`,"Settings"),ot("#hf-mset [data-k]").forEach(e=>e.onclick=()=>{let t=e.dataset.k;t==="gfx"?i.gfx=i.gfx==="high"?"low":"high":i[t]=!i[t],N.applySettings(),N.saveMeta(),Mx()}),Z("#hf-howb").onclick=()=>{N.sfx.tap(),ic()}}function nc(){N.pause(!0);let i=N.meta.settings;ns("pause",`<div class="toggles">${[["sound","Sound"],["music","Music"],["gfx","Graphics"]].map(([e,t])=>`<button class="B ${e==="gfx"?i.gfx==="high"?"g":"x":i[e]?"g":"x"} sm" data-k="${e}">${t}: ${e==="gfx"?i.gfx==="high"?"High":"Low":i[e]?"On":"Off"}</button>`).join("")}</div>
    <div style="display:flex;gap:10px;justify-content:center;margin-top:8px"><button class="B sm" id="hf-phow">How to play</button><button class="B r sm" id="hf-quit">Give up</button><button class="B g" id="hf-res">Resume</button></div>`,"Paused"),ot("#hf-mpause [data-k]").forEach(e=>e.onclick=()=>{let t=e.dataset.k;t==="gfx"?i.gfx=i.gfx==="high"?"low":"high":i[t]=!i[t],N.applySettings(),N.saveMeta(),nc()}),Z("#hf-res").onclick=()=>{N.sfx.tap(),ec("pause")},Z("#hf-quit").onclick=()=>{N.sfx.tap(),Z("#hf-mpause").classList.remove("on"),N.giveUp()},Z("#hf-phow").onclick=()=>{N.sfx.tap(),ic()}}function ic(){ns("how",`<div class="howto"><p><b>Keep the Hollowfire burning.</b> Its fuel is your light and your life: if it goes out, the night wins.</p>
    <p><b>Day:</b> villagers chop trees inside the light. Tap a glowing rune to build. Tap <b>Feed</b> to turn ${10} wood into fuel; more fuel means more light.</p>
    <p><b>Night:</b> monsters pour out of the dark. Light burns and slows them. Drag anywhere to move the shaman; he attacks on his own. Tap <b>Spirit Ring</b> to blast everything close.</p>
    <p><b>Heroes</b> fight by themselves. Tap a hero's picture to make them follow you or guard the fire.</p>
    <p><b>Between battles:</b> level heroes with gold, collect shards for stars, equip and merge gear, and summon new heroes. Your <b>Power</b> should match the stage.</p></div>
    <div style="text-align:center;margin-top:8px"><button class="B g" id="hf-hok">Got it</button></div>`,"How to play"),Z("#hf-hok").onclick=()=>{N.sfx.tap(),ec("how")}}var wx=[];function Yn(i,e="You got"){!i||!i.length||(wx.push({list:i,title:e}),Z("#hf-mreward").classList.contains("on")||Sx())}function Sx(){let i=wx.shift();if(!i)return;let e=[];for(let t of i.list){let n=t.k==="shards"||t.k==="hero"?t.k+t.id:t.k,s=e.find(r=>r.key===n&&t.k!=="gear");s?s.n+=t.n||0:e.push({...t,key:n})}ns("reward",`<div class="rays" style="inset:-30%"></div><div class="rw" style="max-width:520px;margin-top:4px">${e.map((t,n)=>{let s=t.k==="gear"?mh(t.g):t.k==="shards"||t.k==="hero"?ts(t.id):Je(px[t.k]||t.k),r=t.k==="gear"?`<span style="color:${dc[t.g.rar]}">${ja[t.g.rar]}</span>`:t.k==="hero"?xt[t.id].name:t.k==="shards"?`${xt[t.id].name} x${t.n}`:nt(t.n);return`<div class="rwi ${t.k==="gear"?"gt "+t.g.rar:""}" style="animation-delay:${n*.08}s;${t.k==="gear"?"width:72px;height:76px":""}"><img src="${s}" style="${t.k==="shards"||t.k==="hero"?"border-radius:12px":""}"><b style="font-size:${t.k==="shards"?10:14}px">${r}</b></div>`}).join("")}</div>
    <div style="text-align:center;margin-top:12px"><button class="B g" id="hf-rok">Collect</button></div>`,i.title),Z("#hf-rok").onclick=()=>{N.sfx.tap(),ec("reward")}}var Ex=[],di=-1,Tp={};function Pp(i){let e=Z("#hf-hudh");e.innerHTML="",Ex=i.heroes.map((t,n)=>{let s=ph(`<button class="hp"><img src="${ts(t.id)}"><div class="md">GUARD</div><div class="hb"><i></i></div><div class="rs" style="display:none"></div></button>`);return Lr(s,()=>N.act("follow",n)),e.appendChild(s),s}),is(),Tp={},Z("#hf-arrows").innerHTML="",Z("#hf-hint").style.display=N.meta.runs<2?"":"none"}function Ip(){Z("#hf-hint").style.display="none"}var Ws=(i,e)=>{if(Tp[i]===e)return;Tp[i]=e;let t=document.getElementById(i);t&&(t.innerHTML=e)};function Lp(i,e){let t=i.phase==="night";Ws("hf-phi",t?pi.moon:pi.sun),Ws("hf-pht",`${t?"Night":"Day"} ${i.night}/${i.nights}`),Z("#hf-ph").classList.toggle("night",t),Z("#hf-pb").style.width=Math.min(100,i.pt/i.plen*100)+"%",Ws("hf-wood",`<img src="${Je("wood")}">${i.wood}`),Ws("hf-soul",`<img src="${fx}" style="width:28px;height:28px;left:-3px;top:-2px">${i.souls}`),Ws("hf-vill",`<img src="${AS}" style="width:28px;height:28px;left:-3px;top:-2px">${i.vill.length}/${bc(i)}`),Z("#hf-fb").style.width=Math.max(0,i.fuel/i.fuelMax*100)+"%",Z("#hf-fuel").classList.toggle("low",i.fuel<i.fuelMax*.25),Ws("hf-spd",e+"x");let n=i.sh;Z("#hf-ncd").style.setProperty("--p",(n.nova>0?n.nova/Qt.nova.cd*100:0)+"%"),Z("#hf-nova").style.opacity=n.dead>0?.4:1;let s=Z("#hf-down");s.style.display=n.dead>0?"block":"none",n.dead>0&&Ws("hf-down",`The shaman fell<b>Back in ${Math.ceil(n.dead)}</b>`),Z("#hf-feed").classList.toggle("off",i.wood<10||i.fuel>=i.fuelMax-.5),Z("#hf-skip").style.display=!t&&i.pt>1&&di<0?"":"none",i.heroes.forEach((a,o)=>{let c=Ex[o];if(!c)return;c.classList.toggle("follow",a.follow),c.classList.toggle("dead",a.dead>0),c.querySelector(".md").textContent=a.follow?"FOLLOW":"GUARD",c.querySelector(".hb i").style.width=a.hp/a.max*100+"%";let l=c.querySelector(".rs");l.style.display=a.dead>0?"":"none",a.dead>0&&(l.textContent=Math.ceil(a.dead))});let r=i.en.find(a=>it[a.type].boss&&a.hp>0);Z("#hf-boss").style.display=r?"block":"none",r&&(Ws("hf-bn",it[r.type].name),Z("#hf-bb").style.width=r.hp/r.max*100+"%"),di>=0&&LS(i)}var rx=0,ax=0;function sc(i,e,t=2400){Z("#hf-bt").textContent=i,Z("#hf-bs").textContent=e||"";let n=Z("#hf-ban");n.classList.add("on"),clearTimeout(rx),rx=setTimeout(()=>n.classList.remove("on"),t)}function bt(i,e=1800){let t=Z("#hf-toast");t&&(t.textContent=i,t.style.opacity=1,es!=="hud"&&(t.style.position="fixed",t.style.zIndex=40),clearTimeout(ax),ax=setTimeout(()=>t.style.opacity=0,e))}function Dp(i){let e=Z("#hf-arrows");e.innerHTML="";for(let t of i){let n=ph('<div class="arrow"></div>');n.style.left=t.x-15+"px",n.style.top=t.y-14+"px",n.style.transform=`rotate(${t.rot}rad)`,e.appendChild(n)}setTimeout(()=>e.innerHTML="",4500)}function za(i,e,t,n,s){let r=Z("#hf-joy");r.style.display=i?"block":"none",i&&(r.style.left=e-55+"px",r.style.top=t-55+"px",r.firstChild.style.transform=`translate(${n}px,${s}px)`)}function kp(i,e){di=e,Up(i),Z("#hf-sheet").classList.add("on")}function is(){di=-1,Z("#hf-sheet").classList.remove("on"),N&&N.onSheetClose&&N.onSheetClose()}var rc=()=>di>=0,ox=i=>`${i[0]?`<span>${kt("wood")}${i[0]}</span>`:""}${i[1]?`<span><img class="ic" src="${fx}">${i[1]}</span>`:""}`;function Up(i){let e=Z("#hf-sheet"),t=i.plots[di],n=t&&t.b;if(!n)e.innerHTML=`<div class="sh"><b>Build</b><button class="xs" id="hf-sx">${pi.x}</button></div><div class="bl hscroll">${am.map(s=>{let r=en[s];return`<button class="bc ${vi(i,r.cost[0])?"":"no"}" data-t="${s}"><div class="bi">${cx(s)}</div><div class="bn">${r.name}</div><div class="bp">${ox(r.cost[0])}</div></button>`}).join("")}</div>`,ot(".bc",e).forEach(s=>{s.onclick=()=>N.act("build",di,s.dataset.t),s.addEventListener("touchstart",r=>r.stopPropagation(),{passive:!0})});else{let s=en[n.type],r=n.lv<3?s.cost[n.lv]:null;e.innerHTML=`<div class="sh"><b>${s.name} \xB7 level ${n.lv}</b><button class="xs" id="hf-sx">${pi.x}</button></div><div class="binfo"><div class="bi">${cx(n.type)}</div><div class="tx">${s.desc}<br>${lx(n.type,n.lv)}${r?`<br><span style="color:#8cf05a">Next: ${lx(n.type,n.lv+1)}</span>`:""}</div>
      <div style="display:flex;flex-direction:column;gap:6px">${r?`<button class="B ${vi(i,r)?"g":"off"} sm" id="hf-sup">Upgrade ${ox(r)}</button>`:'<span class="sub">Max level</span>'}<button class="B x sm" id="hf-sdel">Tear down +${kt("wood")}${Math.floor(n.spent*.5)}</button></div></div>`;let a=Z("#hf-sup");a&&(a.onclick=()=>N.act("upgrade",di)),Z("#hf-sdel").onclick=()=>N.act("demolish",di)}ot("button",e).forEach(s=>s.addEventListener("touchstart",r=>r.stopPropagation(),{passive:!0})),Z("#hf-sx").onclick=()=>{N.sfx.tap(),is()},e.dataset.sig=Tx(i)}var IS={hut:'<svg width="44" height="40" viewBox="0 0 40 36"><path d="M4 18L20 3l16 15z" fill="#e0a850"/><rect x="8" y="17" width="24" height="16" rx="2" fill="#9a6a40"/><rect x="17" y="23" width="6" height="10" fill="#2a1a10"/></svg>',torch:'<svg width="44" height="40" viewBox="0 0 40 36"><rect x="18" y="14" width="4" height="20" fill="#5a3a22"/><rect x="13" y="8" width="14" height="9" rx="2" fill="#3a3a40"/><rect x="15" y="10" width="10" height="5" fill="#ffd27a"/></svg>',tower:'<svg width="44" height="40" viewBox="0 0 40 36"><path d="M10 12L20 2l10 10z" fill="#4a7ad0"/><rect x="12" y="12" width="16" height="22" fill="#a8acb8"/><rect x="18" y="26" width="5" height="8" fill="#5a3a22"/></svg>',totem:'<svg width="44" height="40" viewBox="0 0 40 36"><rect x="11" y="18" width="18" height="16" fill="#a8acb8"/><rect x="14" y="10" width="12" height="9" fill="#c8ccd8"/><circle cx="20" cy="6" r="4.5" fill="#7fe3ff"/></svg>',lodge:'<svg width="44" height="40" viewBox="0 0 40 36"><path d="M5 17L20 6l15 11z" fill="#4a7ad0"/><rect x="8" y="17" width="24" height="15" fill="#9a6a40"/><circle cx="34" cy="28" r="3" fill="#e0b080"/><circle cx="34" cy="22" r="3" fill="#e0b080"/></svg>',well:'<svg width="44" height="40" viewBox="0 0 40 36"><path d="M6 12L20 4l14 8z" fill="#4a7ad0"/><path d="M10 12v12M30 12v12" stroke="#5a3a22" stroke-width="3"/><ellipse cx="20" cy="26" rx="12" ry="5" fill="#a8acb8"/><ellipse cx="20" cy="25" rx="8" ry="3" fill="#4fc0ff"/></svg>'},cx=i=>IS[i];function lx(i,e){let t=en[i],n=e-1;return{hut:`Room for ${t.cap[n]} villagers`,torch:`Light radius ${t.light[n]}`,tower:`Damage ${t.dmg[n]}, range ${t.range[n]}`,totem:`Damage ${t.dmg[n]}, ${t.jumps[n]} jumps every ${t.every[n]} s`,lodge:`Chopping +${Math.round(t.chop[n]*100)}%`,well:`+${t.fuel[n]} fuel per second`}[i]+` \xB7 health ${t.hp[n]}`}var Tx=i=>{let e=i.plots[di],t=e&&e.b;return(t?t.type+t.lv:"-")+"|"+Math.min(i.wood,999)+"|"+Math.min(i.souls,999)};function LS(i){Z("#hf-sheet").dataset.sig!==Tx(i)&&Up(i)}function xh(i){di>=0&&Up(i)}function Np(i,e){let t=Nt(i.stage),n=e.stars;ns("end",`${i.won?'<div class="rays" style="inset:-30%"></div>':""}<div style="text-align:center;min-width:min(520px,80vw)">
    <div class="T" style="font-size:34px;color:${i.won?"#ffd257":"#b9b2d6"}">${i.won?"Victory!":"The flame went out"}</div>
    ${i.won?`<div class="endst">${[1,2,3].map(a=>`<i class="star ${a<=n?"on":""}" style="animation-delay:${a*.15}s"></i>`).join("")}</div>`:""}
    <div class="sub">Stage ${t.name} \xB7 ${Fr[i.diff].name} \xB7 ${e.nights}/${i.nights} nights \xB7 ${i.kills} monsters${i.won?` \xB7 ${n<3?(i.minFuelPct<.4?"Keep the fire above 40% for a star. ":"")+(i.ruins?"Lose no building for a star.":""):"Perfect!"}`:""}</div>
    <div class="rw" style="margin:10px 0">${[["gold",e.rw.gold],["stones",e.rw.stones],["gems",e.rw.gems],["scrolls",e.rw.scrolls],["xp",e.rw.passXp]].filter(([,a])=>a>0).map(([a,o],c)=>`<div class="rwi" style="animation-delay:${c*.08}s"><img src="${Je(a)}"><b>${nt(o)}</b></div>`).join("")}${e.items.map((a,o)=>`<div class="rwi gt ${a.rar}" style="animation-delay:${.4+o*.08}s;width:72px;height:76px"><img src="${mh(a)}"><b style="font-size:11px;color:${dc[a.rar]}">${ja[a.rar]}</b></div>`).join("")}</div>
    ${i.won?"":`<div class="sub" style="margin-bottom:8px">Tip: your power is ${nt(e.power)} and this stage suggests ${nt(e.rec)}. Level up heroes, merge gear or summon.</div>`}
    <div style="display:flex;gap:10px;justify-content:center"><button class="B x sm" id="hf-eh">Home</button><button class="B sm" id="hf-eu">Heroes</button><button class="B ${i.won?"x":"o"} sm" id="hf-er">Retry</button>${i.won&&i.stage<Wa?'<button class="B g" id="hf-en">Next stage</button>':""}</div></div>`,""),Z("#hf-mend .xb").style.display="none";let s=()=>Z("#hf-mend").classList.remove("on");Z("#hf-eh").onclick=()=>{N.sfx.tap(),s(),N.toHome()},Z("#hf-eu").onclick=()=>{N.sfx.tap(),s(),N.toHome(),rn("heroes")},Z("#hf-er").onclick=()=>{N.sfx.tap(),s(),N.toHome(),rn("map"),Qo(i.stage)};let r=Z("#hf-en");r&&(r.onclick=()=>{N.sfx.tap(),s(),N.toHome(),Ir=Nt(i.stage+1).c,rn("map"),Qo(i.stage+1)})}var ht=null,Ba=null,Bp=!0,Hp=!0,$s=null,DS=null;function Ax(i){Bp=i}function Gp(i){Hp=i,$s&&ht&&$s.gain.setTargetAtTime(i?zp:0,ht.currentTime,.3)}function bh(){if(ht){ht.state==="suspended"&&ht.resume();return}try{ht=new(window.AudioContext||window.webkitAudioContext),Ba=ht.createGain(),Ba.gain.value=.32,Ba.connect(ht.destination),kS()}catch{ht=null}}function It(i,e,t="sine",n=.3,s=0,r=0){if(!Bp||!ht)return;let a=ht.currentTime+r,o=ht.createOscillator(),c=ht.createGain();o.type=t,o.frequency.setValueAtTime(i,a),s&&o.frequency.exponentialRampToValueAtTime(Math.max(30,i*s),a+e),c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(n,a+.01),c.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(c),c.connect(Ba),o.start(a),o.stop(a+e+.05)}function ss(i,e=.2,t=800,n=0){if(!Bp||!ht)return;let s=ht.currentTime+n,r=Math.floor(ht.sampleRate*i),a=ht.createBuffer(1,r,ht.sampleRate),o=a.getChannelData(0);for(let h=0;h<r;h++)o[h]=(Math.random()*2-1)*(1-h/r);let c=ht.createBufferSource(),l=ht.createBiquadFilter(),u=ht.createGain();c.buffer=a,l.type="lowpass",l.frequency.value=t,u.gain.value=e,c.connect(l),l.connect(u),u.connect(Ba),c.start(s)}var Op={},Xs=(i,e)=>{let t=performance.now();return Op[i]&&t-Op[i]<e?!1:(Op[i]=t,!0)},ut={cast:()=>Xs("c",90)&&It(760,.09,"triangle",.06,1.6),arrow:()=>Xs("a",70)&&ss(.06,.06,2400),hit:()=>Xs("h",50)&&It(220,.05,"square",.04,.6),die:()=>Xs("d",60)&&It(150+Math.random()*60,.14,"triangle",.09,.4),nova:()=>{It(220,.5,"sawtooth",.12,3),ss(.4,.18,1400)},chain:()=>Xs("ch",120)&&ss(.15,.14,4e3),boom:()=>{ss(.5,.35,500),It(70,.5,"sine",.3,.5)},feed:()=>{ss(.25,.12,900),It(330,.2,"sine",.1,1.5)},build:()=>{ss(.08,.15,600),ss(.08,.15,600,.12),It(523,.15,"triangle",.12,0,.2)},ruin:()=>{ss(.45,.3,400)},wood:()=>Xs("w",200)&&It(300,.05,"square",.04,1.2),night:()=>{It(110,1.4,"sawtooth",.12,.8),It(82,1.8,"sine",.2,.9,.2)},dawn:()=>[392,494,587,784].forEach((i,e)=>It(i,.4,"triangle",.14,0,e*.1)),boss:()=>{It(60,1.6,"sawtooth",.22,.6),ss(1.2,.2,300,.2)},hurt:()=>Xs("hu",250)&&It(140,.2,"sawtooth",.12,.5),skill:()=>[523,784].forEach((i,e)=>It(i,.18,"triangle",.1,0,e*.06)),tap:()=>It(700,.04,"sine",.09),buy:()=>{It(880,.08,"square",.07),It(1320,.12,"square",.07,0,.06)},deny:()=>It(150,.14,"square",.09,.8),win:()=>[523,659,784,1047,1319].forEach((i,e)=>It(i,.45,"triangle",.2,0,e*.14)),lose:()=>[392,330,262,196].forEach((i,e)=>It(i,.5,"triangle",.2,0,e*.18)),summon:()=>[330,440,554,659,880].forEach((i,e)=>It(i,.35,"sine",.14,0,e*.08)),ssr:()=>[523,659,784,1047,1319,1568].forEach((i,e)=>It(i,.5,"triangle",.16,0,e*.07)),warn:()=>Xs("wa",1500)&&[880,660].forEach((i,e)=>It(i,.15,"square",.08,0,e*.18))},zp=.05;function kS(){$s=ht.createGain(),$s.gain.value=0,$s.connect(Ba);let i=ht.createBiquadFilter();i.type="lowpass",i.frequency.value=420,i.connect($s),DS=[55,82.4,110.2,164.8].map((n,s)=>{let r=ht.createOscillator();r.type=s%2?"triangle":"sawtooth",r.frequency.value=n,r.detune.value=(s-1.5)*6;let a=ht.createGain();return a.gain.value=.25/(s+1),r.connect(a),a.connect(i),r.start(),r});let e=ht.createOscillator(),t=ht.createGain();e.frequency.value=.08,t.gain.value=180,e.connect(t),t.connect(i.frequency),e.start(),Gp(Hp)}function ac(i){zp=i?.16:.05,$s&&ht&&$s.gain.setTargetAtTime(Hp?zp:0,ht.currentTime,1.2)}var Vp=[["tower",6],["hut",0],["tower",11],["torch",8],["lodge",3],["tower",13],["totem",1],["hut",2],["torch",14],["tower",9],["up",6],["up",11],["well",4],["totem",5],["up",13],["up",1],["torch",10],["tower",15],["tower",7],["up",9],["up",0],["up",6],["up",11],["up",5],["up",1],["tower",12],["up",4],["up",13],["up",9],["up",15],["up",7],["up",3]];function Rx(i={}){let e=i.skill??.8,t=0,n=0,s=i.rnd||Math.random;return function(a,o){t-=o;let c=a.sh;if(a.fuel<a.fuelMax*(a.phase==="night"?.55:.45)&&a.wood>=10)Gr(a);else if(n<Vp.length){let[b,R]=Vp[n],S=a.plots[R].b;b==="up"?S?S.lv>=3?n++:vi(a,en[S.type].cost[S.lv])&&(a.fuel>a.fuelMax*.5||a.phase==="day")&&(Ja(a,R),n++):n++:S?n++:vi(a,en[b].cost[0])&&a.fuel>a.fuelMax*.4&&(Vr(a,R,b),n++)}else a.wood>60&&a.fuel<a.fuelMax-15&&Gr(a);if(a.phase==="day"&&n>0)for(let b=0;b<n;b++){let[R,S]=Vp[b];R!=="up"&&!a.plots[S].b&&vi(a,en[R].cost[0])&&Vr(a,S,R)}if(t>0||(t=.25+(1-e)*.3,c.dead>0))return;let u=ir(a),h=null,f=1e9;for(let b of a.en){let R=Math.hypot(b.x,b.z);if(R>u+4)continue;let S=R-(it[b.type].fly?2:0);S<f&&(f=S,h=b)}let m=0,g=1.8;if(c.hp<c.max*.35)m=0,g=1.4;else if(h){let b=Math.hypot(h.x,h.z)||1,R=Math.max(1.4,b-Qt.range*.6);m=h.x/b*R,g=h.z/b*R}let x=m-c.x,d=g-c.z,p=Math.hypot(x,d);p>.4?(c.vx=x/p,c.vz=d/p):(c.vx=0,c.vz=0);let _=0,v=!1;for(let b of a.en)Math.hypot(b.x-c.x,b.z-c.z)<Qt.nova.r&&(_++,it[b.type].boss&&(v=!0));(_>=4||v)&&s()<e&&Za(a)}}var an=ep(),re=null,Ai="home",js=1,Ys=!1,Xp=null,oc=0,Ks=document.getElementById("hf-c");Xd(Ks,an.settings.gfx);var rs=gc({stage:Math.min(an.stage,30),diff:"normal",heroes:th(an),seed:7});for(let[i,e,t]of[[0,"hut",2],[3,"tower",2],[8,"torch",2],[13,"torch",1],[1,"totem",2],[5,"lodge",1],[10,"tower",3]])rs.plots[i].b={type:e,lv:t,hp:1,max:1,spent:0};rs.phase="night";rs.pt=5;rs.plen=1e9;rs.fuel=85;Bo(rs,"home");var US=()=>{try{return!!localStorage.getItem(Rr)}catch{return!1}},vh=()=>tp(an);function Ix(){Ax(an.settings.sound),Gp(an.settings.music),jd(an.settings.gfx)}var Ur={meta:an,sfx:ut,saveMeta:vh,applySettings:Ix,hasRunSave:US,startStage(i,e){an.diff=e,vh(),re=gc({stage:i,diff:e,heroes:th(an),ups:an.ups}),bt("Lighting the fire\u2026",3e3),zo(re).then(()=>Cx())},continueRun(){try{re=Lh(localStorage.getItem(Rr))}catch{re=null}if(!re){try{localStorage.removeItem(Rr)}catch{}rn("home");return}zo(re).then(()=>Cx(!0))},pause(i){Ys=i},giveUp(){re&&(re.lost=!0,re.over=!0,Lx())},cycleSpeed(){js=js>=3?1:js+1},toHome(){if(Ur._pendingReload){location.reload();return}Ai="home",re=null,Bo(rs,"home"),ac(!1),rn("home")},onSheetClose(){Jl(-1)},act(i,e,t){if(!(!re||re.over))if(i==="nova")Za(re)?ut.nova():ut.deny();else if(i==="feed")Gr(re)?ut.feed():(ut.deny(),re.wood<10&&bt("Not enough wood"));else if(i==="skip")Ah(re)&&ut.tap();else if(i==="follow"){let n=re.heroes[e];n&&(Rh(re,e,!n.follow),ut.tap(),bt(`${n.id[0].toUpperCase()+n.id.slice(1)} will ${n.follow?"follow you":"guard the fire"}`))}else i==="build"?Vr(re,e,t)?(ut.build(),is()):(ut.deny(),bt("Not enough wood or souls")):i==="upgrade"?Ja(re,e)?(ut.build(),xh(re)):(ut.deny(),bt("Not enough wood or souls")):i==="demolish"&&Th(re,e)&&(ut.ruin(),is())}};Ap(Ur);Ix();function Cx(i){Ai="run",Ys=!1,oc=0,js=1,Bo(re,"run"),rn("hud"),Pp(re),ac(re.phase==="night");let e=Nt(re.stage);sc(i?`Day ${re.night}`:`Stage ${e.name}`,i?"Your camp waits":`${e.chapter.name} \xB7 survive ${re.nights} nights`),an.seenHow||(an.seenHow=!0,vh(),Ys=!0,ic(),Ur.onHowClose=()=>{Ys=!1}),Xp=window.__auto?Rx({skill:.8}):null}function Lx(){let i=re.won?re.nights:re.night-1,e=Ch(re),t=dp(an,re.stage,re.diff,re.won,i,re.nights,e,re.kills);vh();try{localStorage.removeItem(Rr)}catch{}re.won?ut.win():ut.lose(),Np(re,{...t,stars:e,nights:i,power:Hs(an),rec:Br(re.stage)}),window.__lastResult={won:re.won,nights:i,stars:e,rw:t.rw}}function NS(i){for(let e of i)switch(e.t){case"night":ut.night(),ac(!0),sc(`Night ${e.n}`,e.boss?`${e.boss.map(t=>it[t].name).join(" and ")} awakens!`:e.n===e.of?"The last night":"They are coming",2400),is(),FS(e.paths);break;case"dawn":ut.dawn(),ac(!1),sc(`Day ${e.n}`,"The light holds. Rebuild and gather."),jp();break;case"recruit":setTimeout(()=>bt(`${e.n} new villager${e.n>1?"s":""} joined the camp`),1500);break;case"boss":ut.boss(),bt(`${it[e.type].name} approaches!`,2600);break;case"die":e.boss?ut.boom():ut.die();break;case"cast":ut.cast();break;case"chain":ut.chain();break;case"boom":ut.boom();break;case"skill":ut.skill();break;case"ruin":ut.ruin(),bt("A building was destroyed"),rc()&&xh(re);break;case"vdie":bt("A villager was lost");break;case"hurt":ut.hurt();break;case"hattack":{let t=re.heroes[e.i];t&&(t.id==="wren"||t.id==="corvin")&&ut.arrow();break}case"win":case"lose":setTimeout(Lx,1600);break}}function jp(){if(!(!re||re.over))try{localStorage.setItem(Rr,Ih(re))}catch{}}function FS(i){let e=innerWidth,t=innerHeight,n=[];for(let s of i){let r=eh(Math.cos(s)*12,0,Math.sin(s)*12),a=eh(0,0,0),o=r.x-a.x,c=r.y-a.y,l=Math.hypot(o,c)||1;o/=l,c/=l;let u=50,h=Math.min((e/2-u)/Math.abs(o||1e-6),(t/2-u)/Math.abs(c||1e-6));n.push({x:e/2+o*h,y:t/2+c*h,rot:Math.atan2(c,o)+Math.PI/2})}Dp(n)}var Be=null,Kn=null,qs=48;function Dx(i,e,t){Ai!=="run"||Ys||(Be={id:i,x0:e,y0:t,x:e,y:t,t:performance.now(),drag:!1},bh())}function kx(i,e,t){if(!Be||Be.id!==i)return;Be.x=e,Be.y=t;let n=e-Be.x0,s=t-Be.y0,r=Math.hypot(n,s);if(!Be.drag&&r>10&&(Be.drag=!0,Ip(),rc()&&is()),Be.drag){r>qs*1.3&&(Be.x0=e-n/r*qs*1.3,Be.y0=t-s/r*qs*1.3,n=e-Be.x0,s=t-Be.y0);let a=Math.min(1,Math.hypot(n,s)/qs),o=Math.hypot(n,s)||1;re&&(re.sh.vx=n/o*Math.max(.35,a),re.sh.vz=s/o*Math.max(.35,a)),za(!0,Be.x0,Be.y0,Math.max(-qs,Math.min(qs,n)),Math.max(-qs,Math.min(qs,s)))}}function _h(i){!Be||Be.id!==i||(!Be.drag&&performance.now()-Be.t<400&&re&&!re.over&&OS(Be.x,Be.y),Be=null,re&&(re.sh.vx=0,re.sh.vz=0),za(!1))}function OS(i,e){let t=Yd(i,e);if(!t)return;let n=-1,s=1.7*1.7;ze.forEach((r,a)=>{let o=(r.x-t.x)**2+(r.z-t.z)**2;o<s&&(s=o,n=a)}),n>=0?(ut.tap(),Jl(n),kp(re,n)):rc()&&is()}var Ux=i=>Math.hypot(i[0].clientX-i[1].clientX,i[0].clientY-i[1].clientY);Ks.addEventListener("touchstart",i=>{i.preventDefault(),Be&&Be.id!=="m"&&![...i.touches].some(t=>t.identifier===Be.id)&&(Be=null,re&&(re.sh.vx=0,re.sh.vz=0),za(!1));let e=[...i.touches].filter(t=>t.target===Ks);if(Ai==="run"&&e.length>=2){Kn={d0:Ux(e),z0:Ql(),ids:[e[0].identifier,e[1].identifier]},Be&&(Be=null,re&&(re.sh.vx=0,re.sh.vz=0),za(!1));return}for(let t of i.changedTouches)!Be&&!Kn&&Dx(t.identifier,t.clientX,t.clientY)},{passive:!1});Ks.addEventListener("touchmove",i=>{if(i.preventDefault(),Kn){let e=Kn.ids.map(t=>[...i.touches].find(n=>n.identifier===t)).filter(Boolean);e.length===2&&Zl(Kn.z0*Kn.d0/Math.max(20,Ux(e)));return}for(let e of i.changedTouches)kx(e.identifier,e.clientX,e.clientY)},{passive:!1});var Nx=i=>{if(Kn&&[...i.changedTouches].some(e=>Kn.ids.includes(e.identifier))){Kn=null;return}for(let e of i.changedTouches)_h(e.identifier)};Ks.addEventListener("touchend",Nx);Ks.addEventListener("touchcancel",Nx);document.addEventListener("touchend",i=>{Be&&Be.id!=="m"&&![...i.touches].some(e=>e.identifier===Be.id)&&_h(Be.id),Kn&&i.touches.length<2&&(Kn=null)},{passive:!0});document.addEventListener("touchcancel",i=>{Be&&Be.id!=="m"&&![...i.touches].some(e=>e.identifier===Be.id)&&_h(Be.id),Kn=null},{passive:!0});Ks.addEventListener("mousedown",i=>Dx("m",i.clientX,i.clientY));addEventListener("mousemove",i=>kx("m",i.clientX,i.clientY));addEventListener("mouseup",()=>_h("m"));Ks.addEventListener("wheel",i=>{Ai==="run"&&Zl(Ql()*(1+Math.sign(i.deltaY)*.08))},{passive:!0});document.addEventListener("touchstart",()=>bh(),{passive:!0});document.addEventListener("click",()=>bh());var Ti={};addEventListener("keydown",i=>{Ti[i.key.toLowerCase()]=!0,i.key===" "&&Ur.act("nova"),i.key.toLowerCase()==="f"&&Ur.act("feed")});addEventListener("keyup",i=>{Ti[i.key.toLowerCase()]=!1});function $p(){if(!re||Be)return;let i=(Ti.d||Ti.arrowright?1:0)-(Ti.a||Ti.arrowleft?1:0),e=(Ti.s||Ti.arrowdown?1:0)-(Ti.w||Ti.arrowup?1:0);(i||e||$p.was)&&(re.sh.vx=i,re.sh.vz=e,$p.was=!!(i||e))}var Px=performance.now(),Wp=0;function Fx(i){requestAnimationFrame(Fx);let e=Math.min(.1,(i-Px)/1e3);if(Px=i,Ai==="run"&&re){if(!Ys&&!re.over){$p(),oc+=e*js;let t=0,n=1/30;for(;oc>=n&&t<12;)Xp&&Xp(re,n),Ph(re,n),oc-=n,t++;t>=12&&(oc=0)}if(re.ev.length){let t=re.ev.splice(0);$d(re,t),NS(t)}Wp-=e,Wp<=0&&(Wp=.1,Lp(re,js))}else rs.ev.length=0;qd(Ys?0:e*(Ai==="run"?Math.min(js,2):1))}requestAnimationFrame(Fx);(async()=>{let i=0,e=setInterval(()=>{i=Math.min(.9,i+.04),tc(i)},120);await Io(),tc(.7),await zo(rs).catch(()=>{}),clearInterval(e),tc(1);let t=document.getElementById("hf-load");setTimeout(()=>{t.style.opacity=0,setTimeout(()=>t.remove(),500)},200),rn("home"),Pr(an)&&setTimeout(()=>gh(),600)})();rn("home");document.addEventListener("visibilitychange",()=>{document.hidden&&Ai==="run"&&re&&!re.over&&(jp(),Ys||nc()),document.hidden||Yp()});var qp=(document.querySelector('script[src^="app.js"]')||{}).getAttribute?.("src")?.split("v=")[1]||"";async function Yp(){if(!(!qp||!/^https?:$/.test(location.protocol)))try{let e=(await(await fetch(`index.html?check=${Date.now()}`,{cache:"no-store"})).text()).match(/app\.js\?v=([a-f0-9]+)/);if(!e||e[1]===qp)return;Ai!=="run"?location.reload():(jp(),bt("Update ready: it installs when you return home",4e3),Ur._pendingReload=!0)}catch{}}"serviceWorker"in navigator&&qp&&(location.protocol==="https:"||location.hostname==="localhost")&&navigator.serviceWorker.register("sw.js").catch(()=>{});setInterval(Yp,300*1e3);Yp();window.__hf={get S(){return re},meta:an,app:Ur,R:Kd,Sim:Dh,M:hh,UI:Fp,VERSION:uc,setSpeed(i){js=i},get mode(){return Ai}};})();
