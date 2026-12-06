(()=>{var Cb=Object.defineProperty;var Ul=(n,e)=>{for(var t in e)Cb(n,t,{get:e[t],enumerable:!0})};var Nl="0.3.0";var hr={easy:{name:"Easy",hp:.75,dmg:.78,count:.8,drain:.75,reward:.7},normal:{name:"Normal",hp:1.18,dmg:1.12,count:1.04,drain:1.08,reward:1},hard:{name:"Hard",hp:1.55,dmg:1.4,count:1.2,drain:1.3,reward:1.6}},jh=n=>n===1?40:28,$m=n=>46+Math.min(n,7)*4,nn={hp:220,speed:4.3,dmg:18,rate:1.6,range:6.2,regen:4,respawn:6,nova:{cd:13,dmg:70,r:3.8,push:2.2,slow:2.5}},Wt={hut:{name:"Hut",desc:"Room for more villagers. They hide inside at night.",cost:[[20,0],[30,10],[50,25]],hp:[140,220,320],cap:[2,3,4]},torch:{name:"Lantern",desc:"Spreads light around it. Light burns and slows monsters.",cost:[[12,0],[20,8],[32,20]],hp:[70,110,160],light:[3.2,3.8,4.4]},tower:{name:"Watchtower",desc:"An archer shoots monsters in range.",cost:[[30,0],[35,15],[55,35]],hp:[160,240,340],dmg:[15,24,36],rate:[1,1.2,1.45],range:[7,7.6,8.2]},totem:{name:"Spirit Shrine",desc:"Chain lightning jumps between monsters.",cost:[[25,12],[35,25],[55,45]],hp:[130,200,290],dmg:[30,46,66],jumps:[3,4,5],every:[2.6,2.3,2],range:[5.5,6,6.5]},lodge:{name:"Lumber Mill",desc:"Villagers chop faster.",cost:[[25,0],[30,10],[45,25]],hp:[110,170,240],chop:[.3,.5,.75]},well:{name:"Ember Well",desc:"Slowly feeds the fire by itself.",cost:[[40,20],[45,35],[60,55]],hp:[120,180,260],fuel:[.25,.45,.7]}},Xm=["hut","torch","tower","totem","lodge","well"],Ne=(()=>{let n=[];for(let e=0;e<6;e++){let t=e/6*Math.PI*2+Math.PI/6;n.push({x:Math.cos(t)*3.8,z:Math.sin(t)*3.8})}for(let e=0;e<10;e++){let t=e/10*Math.PI*2;n.push({x:Math.cos(t)*7.2,z:Math.sin(t)*7.2})}return n})(),Ln={hp:40,speed:2.3,chop:2.6,carry:4},Yh=20,qm=70,We={spider:{name:"Gloom Spider",hp:34,speed:3,dmg:5,rate:1.2,drain:.7,souls:1,r:.35,burn:1},husk:{name:"Ghoul",hp:110,speed:1.6,dmg:12,rate:.9,drain:1.4,souls:2,r:.45,burn:1},rogue:{name:"Bone Stalker",hp:75,speed:3.2,dmg:9,rate:1.4,drain:1.2,souls:2,r:.4,burn:1},caster:{name:"Grave Caster",hp:95,speed:1.7,dmg:13,rate:.6,drain:1.5,souls:3,r:.45,burn:1,ranged:5},shade:{name:"Shade",hp:62,speed:2.5,dmg:0,rate:0,drain:2.6,souls:3,r:.45,burn:2,fly:!0},wolf:{name:"Dire Wolf",hp:150,speed:3.7,dmg:14,rate:1.1,drain:2,souls:4,r:.55,burn:.8},brute:{name:"Bone Brute",hp:480,speed:1.25,dmg:28,rate:.8,drain:4,souls:8,r:.7,burn:.6,wreck:!0},fiend:{name:"Hollow Fiend",hp:300,speed:1.6,dmg:18,rate:.6,drain:3,souls:6,r:.8,burn:.6,ranged:4.4},colossus:{name:"Bone Colossus",hp:2300,speed:1,dmg:55,rate:.5,drain:10,souls:60,r:1.2,burn:.3,boss:!0,slam:2.2,wreck:!0},necro:{name:"The Pale Necromancer",hp:2600,speed:1.1,dmg:26,rate:.7,drain:10,souls:80,r:.8,burn:.3,boss:!0,ranged:5.5,raise:7},frost:{name:"Frostfang Golem",hp:3800,speed:.95,dmg:60,rate:.5,drain:12,souls:100,r:1.3,burn:.3,boss:!0,slam:2.6,chill:!0,wreck:!0},goblin:{name:"Treasure Goblin",hp:230,speed:3.6,dmg:0,rate:0,drain:0,souls:10,r:.45,burn:.5,thief:!0},brood:{name:"Brood Mother",hp:4200,speed:1.05,dmg:45,rate:.6,drain:14,souls:150,r:1.5,burn:.3,boss:!0,spawn:6}},jm=3,Kh=.68,Yr={hp:4,dmg:1.5,r:1.3,souls:5,gems:3},Ol={life:24,gems:15,gold:200},Ym=(n,e,t)=>n==="rush"?1:n==="endless"?Math.min(4,1+Math.floor(e/5)):e<2?0:1+(e>=4?1:0)+(t==="hard"?1:0),gs={kindling:{name:"Kindling Cache",desc:"+40 wood now",icon:"wood",max:9},souls:{name:"Soul Harvest",desc:"+15 souls now",icon:"soul",max:9},roots:{name:"Deep Roots",desc:"+20 max fuel and +20 fuel",icon:"fire",max:3},bright:{name:"Bright Flame",desc:"The fire's light reaches further",icon:"fire",max:3},slow:{name:"Slow Burn",desc:"The fire burns 20% slower",icon:"fire",max:3},bolts:{name:"Skull Bolts",desc:"Shaman deals +30% damage",icon:"shaman",max:5},haste:{name:"Swift Spirit",desc:"Shaman attacks 25% faster",icon:"shaman",max:4},ring:{name:"Wide Ring",desc:"Spirit Ring: +40% damage, 20% shorter cooldown",icon:"shaman",max:3},valor:{name:"Valor",desc:"Heroes deal +20% damage",icon:"hero",max:5},vigor:{name:"Vigor",desc:"Heroes get +25% health and are healed",icon:"hero",max:4},archers:{name:"Eagle Eyes",desc:"Watchtowers: +35% damage, +1 range",icon:"tower",max:4},storm:{name:"Storm Shrines",desc:"Spirit Shrines: +1 jump, +25% damage",icon:"totem",max:4},lanterns:{name:"Bright Lanterns",desc:"Lanterns light 25% wider, all light burns 30% more",icon:"torch",max:3},masons:{name:"Master Masons",desc:"Buildings: +30% health, cost 20% less",icon:"hut",max:2},woodsmen:{name:"Woodsmen",desc:"+30% chopping speed and 1 new villager",icon:"lodge",max:3},bounty:{name:"Bounty",desc:"+25% gold from this battle",icon:"gold",max:4}},Km=n=>Math.min(Pb,1+(n-1)*2),Jm=n=>n>15?Math.pow(1.12,n-15):1,Zm=1.6,Jh=n=>n%5===0?In[(n/5-1)%In.length].bosses:null,In=[{stage:5,bosses:["colossus"]},{stage:9,bosses:["necro"]},{stage:13,bosses:["brood"]},{stage:17,bosses:["frost"]},{stage:21,bosses:["colossus","necro"]},{stage:24,bosses:["brood","frost"]},{stage:27,bosses:["necro","frost"]},{stage:30,bosses:["colossus","brood","frost"]}],Fl={endless:6,rush:11},xs=[{name:"Hollow Wood",theme:"wood",pool:["spider","husk","shade","brute","fiend"],bosses:{5:["colossus"],10:["brood"]}},{name:"Bone Marsh",theme:"marsh",pool:["spider","husk","rogue","caster","shade","wolf","brute"],bosses:{5:["necro"],10:["necro","colossus"]}},{name:"Frostfang",theme:"frost",pool:["wolf","rogue","caster","husk","shade","brute","fiend"],bosses:{5:["frost"],10:["frost","necro"]}}],ur=xs.length*10,Pb=30,Ib=[0,3,3,4,4,4,5,5,6,6,7];function _t(n){let e=Math.ceil(n/10),t=(n-1)%10+1,i=xs[e-1];return{n,c:e,k:t,chapter:i,name:`${e}-${t}`,nights:Ib[t],boss:i.bosses[t]||null,hpK:Math.pow(1.075,n-1),dmgK:Math.pow(1.05,n-1),countK:Math.min(1.35,1+.012*(n-1)),theme:i.theme}}var Lb={spider:1,husk:2.5,rogue:2,caster:3,shade:2.5,wolf:4,brute:10,fiend:8},Db={spider:0,husk:0,rogue:0,caster:1.5,shade:2,wolf:2,brute:3,fiend:4},kb=[{spider:.4,husk:.3,shade:.15,brute:.1,fiend:.05},{spider:.2,husk:.2,rogue:.2,caster:.1,shade:.1,wolf:.1,brute:.1},{wolf:.2,rogue:.2,caster:.15,husk:.15,shade:.1,brute:.1,fiend:.1}],Wm={spider:[0,.75],husk:[.1,.8],rogue:[.05,.75],caster:[.2,.8],shade:[.2,.85],wolf:[.15,.8],brute:[.35,.8],fiend:[.25,.85]};function zl(n,e){let t=_t(n),i=e+(t.k-1)*.1+(t.c-1)*.2,s=(14+24*i)*t.countK,r=[],a=Object.entries(kb[t.c-1]).filter(([l])=>i>=Db[l]),o=a.reduce((l,[,c])=>l+c,0);for(let[l,c]of a){let h=Math.round(s*c/o/Lb[l]);h>=1&&r.push({type:l,n:h,t0:Wm[l][0],t1:Wm[l][1]})}return t.boss&&e===t.nights&&t.boss.forEach((l,c)=>r.push({type:l,n:1,t0:.3+c*.15,t1:.3+c*.15})),r}var pt={bran:{name:"Bran",title:"the Woodsman",rar:"R",role:"melee",hp:420,dmg:24,rate:1.1,range:1.5,speed:3.4,cleave:1.3,skill:{id:"whirl",name:"Timber Whirl",desc:"Spins his axe, hitting everything close for 2.2x damage.",cd:9,k:2.2,r:2.3}},wren:{name:"Wren",title:"the Ranger",rar:"R",role:"ranged",hp:220,dmg:19,rate:1.3,range:7,speed:3.8,skill:{id:"volley",name:"Volley",desc:"Looses 5 arrows at once.",cd:8,n:5}},sly:{name:"Sly",title:"the Cutpurse",rar:"R",role:"melee",hp:260,dmg:12,rate:2.4,range:1.3,speed:4.2,crit:.25,skill:{id:"step",name:"Shadow Step",desc:"Vanishes and strikes the weakest monster in reach for 5x damage.",cd:7,k:5}},garrick:{name:"Garrick",title:"Shieldbearer",rar:"R",role:"tank",hp:700,dmg:18,rate:1,range:1.5,speed:3.2,cleave:1,skill:{id:"wall",name:"Shield Wall",desc:"Taunts monsters nearby and takes 40% less damage for 3 s.",cd:11,r:3.5,dur:3,cut:.4}},mira:{name:"Mira",title:"the Cleric",rar:"SR",role:"healer",hp:270,dmg:13,rate:1,range:6,speed:3.6,heal:28,skill:{id:"bless",name:"Blessing",desc:"Heals everyone nearby and feeds the fire 6 fuel.",cd:12,heal:60,fuel:6,r:4}},sable:{name:"Sable",title:"the Hexer",rar:"SR",role:"mage",hp:220,dmg:17,rate:.9,range:6.5,speed:3.5,splash:1.3,skill:{id:"hex",name:"Withering Hex",desc:"Curses an area: monsters are slowed 45% and take 30% more damage.",cd:11,r:3,dur:4.5}},corvin:{name:"Corvin",title:"Deadeye",rar:"SR",role:"ranged",hp:230,dmg:42,rate:.6,range:9,speed:3.6,pierce:!0,skill:{id:"deadeye",name:"Deadeye",desc:"A charged bolt that hits the toughest monster for 6x damage.",cd:9,k:6}},thorne:{name:"Thorne",title:"the Bramble Knight",rar:"SR",role:"melee",hp:520,dmg:18,rate:1,range:1.5,speed:3.3,cleave:1.1,poison:8,skill:{id:"bramble",name:"Bramble Field",desc:"Thorns spring up: monsters in them are slowed and poisoned.",cd:11,r:2.8,dur:5,dps:22}},elder:{name:"Elder Vael",title:"the Lorekeeper",rar:"SR",role:"mage",hp:240,dmg:16,rate:1,range:6.5,speed:3.4,splash:.9,skill:{id:"lore",name:"Old Lore",desc:"All heroes and the shaman attack 40% faster for 5 s.",cd:14,k:.4,dur:5}},kael:{name:"Kael",title:"the Black Knight",rar:"SSR",role:"tank",hp:980,dmg:32,rate:.9,range:1.7,speed:3.2,cleave:1.3,skill:{id:"oath",name:"Grave Oath",desc:"Taunts monsters nearby and takes half damage for 4 s.",cd:12,r:4.5,dur:4,cut:.5}},ember:{name:"Ember",title:"the Pyre Mage",rar:"SSR",role:"mage",hp:240,dmg:22,rate:1,range:7,speed:3.6,splash:1,burn:6,skill:{id:"meteor",name:"Cinder Meteor",desc:"Drops a meteor on the thickest crowd for 7x damage.",cd:12,k:7,r:2.6}},seraph:{name:"Seraph",title:"the Dawn Paladin",rar:"SSR",role:"tank",hp:820,dmg:26,rate:1,range:1.6,speed:3.3,cleave:1.2,aura:6,skill:{id:"holy",name:"Holy Light",desc:"Heals every ally 30% and burns undead nearby for 4x damage.",cd:13,k:4,r:4.2,heal:.3}},fenrir:{name:"Fenrir",title:"the Moon Wolf",rar:"SSR",role:"melee",hp:620,dmg:30,rate:1.6,range:1.5,speed:4.4,cleave:.9,steal:.2,skill:{id:"leap",name:"Savage Leap",desc:"Leaps onto the farthest monster and mauls everything around it for 3x.",cd:8,k:3,r:2.2}},mordra:{name:"Mordra",title:"the Necromancer",rar:"SSR",role:"summoner",hp:260,dmg:18,rate:1,range:6.5,speed:3.5,skill:{id:"raise",name:"Raise Dead",desc:"Raises 3 skeletons that fight for you for 14 s.",cd:14,n:3,dur:14,hp:140,dmg:14}},vex:{name:"Vex",title:"the Hellborn",rar:"SSR",role:"mage",hp:250,dmg:20,rate:1.1,range:7,speed:3.7,bounce:2,skill:{id:"hellfire",name:"Hellfire Rain",desc:"Eight fire strikes fall on monsters in the light for 3x damage each.",cd:11,n:8,k:3}}},Si=Object.keys(pt),Qm=10,Ei=60,bs=6,ro=[0,10,20,40,80,120],Bl={R:10,SR:15,SSR:25},Kr=(n=1,e=1)=>(1+.075*(n-1))*(1+.18*(e-1)),ao=n=>Math.round(40+18*Math.pow(n,1.45)),eg=new Set(["husk","rogue","caster","brute","colossus","necro","shade"]),oo=["C","R","E","L","M"],Jr={C:"Common",R:"Rare",E:"Epic",L:"Legendary",M:"Mythic"},lo={C:"#9aa6b8",R:"#4aa3ff",E:"#b46bff",L:"#ffb020",M:"#ff4a6a"},Zr={C:10,R:15,E:20,L:30,M:40},Ti={weapon:{name:"Weapon",main:"dmg",vals:{C:8,R:15,E:25,L:40,M:60},names:["Rusted Blade","Hunter Steel","Moonsilver Edge","Hollowfire Fang","Eclipse Reaver"]},armor:{name:"Armor",main:"hp",vals:{C:10,R:18,E:30,L:48,M:70},names:["Patched Leather","Ringmail","Warden Plate","Spiritbark Mail","Starforged Aegis"]},helm:{name:"Shield",main:"hp",vals:{C:6,R:11,E:18,L:28,M:40},sub:"dmg",subv:{C:3,R:6,E:10,L:15,M:22},names:["Plank Shield","Iron Buckler","Warden Kite","Spiritbark Ward","Aegis of Ash"]},charm:{name:"Charm",main:"rate",vals:{C:4,R:7,E:11,L:16,M:22},sub:"cd",subv:{C:3,R:5,E:8,L:12,M:16},names:["Bone Charm","Ember Ring","Wisp Locket","Heart of the Hollow","Eye of Night"]}},co=n=>({gold:Math.round(120*Math.pow(n,1.35)),stones:2+Math.floor(n*1.2)});function Hl(n){let e=Ti[n.slot],t=1+.08*(n.lv-1),i={dmg:0,hp:0,rate:0,cd:0};return i[e.main]+=e.vals[n.rar]*t,e.sub&&(i[e.sub]+=e.subv[n.rar]*t),i}var bn={gems:300,gems10:2700,rates:{R:.62,SR:.31,SSR:.07},pity:30};function tg(n,e,t,i={dmg:0,hp:0,rate:0}){let s=pt[n],r=Kr(e,t);return Math.round((s.hp*r*(1+i.hp/100)*.35+s.dmg*r*(1+i.dmg/100)*s.rate*(1+i.rate/100)*9)*{R:1,SR:1.12,SSR:1.25}[s.rar])}var Qr=n=>{let e=(n-1)%10+1;return Math.round(600*Math.pow(1.115,n-1)*(e===10?1.4:e===5?1.1:1)/10)*10},cr={roots:{name:"Deep Roots",desc:"+10 max fuel",max:5,base:600,grow:1.7},kindle:{name:"Kindling",desc:"+15 starting wood",max:5,base:400,grow:1.6},kin:{name:"Kinfolk",desc:"+1 starting villager",max:3,base:1200,grow:2.2},mastery:{name:"Spirit Mastery",desc:"+10% shaman damage",max:10,base:500,grow:1.45},axes:{name:"Sharp Axes",desc:"+8% chopping speed",max:5,base:450,grow:1.6},wards:{name:"Hearth Wards",desc:"+12% building health",max:5,base:450,grow:1.6},slot3:{name:"Third Hero",desc:"Bring a third hero",max:1,base:6e3,grow:1}},ho=(n,e)=>Math.round(cr[n].base*Math.pow(cr[n].grow,e)/10)*10,Zh={easy:15,normal:30,hard:50};function ng(n,e,t,i,s,r,a){let o=hr[e].reward,l=t?1:.35*i/s,c={gold:Math.round((150+40*n)*o*l/5)*5,stones:Math.round((3+n*.4)*o*l),passXp:t?20+2*n:5,gems:0,scrolls:0,gear:0};return t&&(c.gems=Zh[e]+(a>=3?10:0)),t&&r&&(c.gems+=_t(n).boss?120:40,_t(n).k===10&&(c.scrolls=2)),t&&r&&e==="hard"&&(c.gems+=60),t&&(c.gear=1+(a>=3?1:0)),c}function Gl(n,e){return{gold:Math.round((100*n+12*n*(n+1))/5)*5,gems:8*n+20*Math.max(0,n-e),stones:2*n,passXp:5*n,scrolls:n>=20&&e<20?2:0,gear:Math.floor(n/6)}}function Vl(n,e){return{gold:500*n+60*n*n,gems:30*n+60*Math.max(0,n-e),stones:6*n,passXp:12*n,scrolls:n>=8&&e<8?3:0,gear:Math.floor(n/2)}}var cu={};Ul(cu,{bossNight:()=>og,build:()=>ia,canAfford:()=>Ri,choose:()=>sa,costOf:()=>mr,d2:()=>vn,debugSpawn:()=>nv,demolish:()=>nu,deserialize:()=>lu,dist:()=>yt,feed:()=>na,fireR:()=>_s,lights:()=>$l,newRun:()=>ta,nova:()=>mo,serialize:()=>ou,setFollow:()=>su,skipDay:()=>iu,starsOf:()=>ru,update:()=>au,upgrade:()=>po,villagerCap:()=>fo});var fr=Math.PI*2,vn=(n,e,t,i)=>(n-t)*(n-t)+(e-i)*(e-i),yt=(n,e,t,i)=>Math.sqrt(vn(n,e,t,i));function mt(n){let e=n.rng=n.rng+1831565813|0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ta(n){let e=n.mode||"stage",t=n.ups||{},i=e==="endless"?1:e==="rush"?In[0].stage:n.stage||1,s=_t(i),r={v:2,rng:(n.seed??Math.random()*1e9)|0,t:0,mode:e,diff:e==="stage"&&n.diff||"normal",stage:i,nights:e==="endless"?999:e==="rush"?In.length:s.nights,theme:n.theme||s.theme,extraK:1,night:1,phase:"day",pt:0,plen:jh(1),fuelMax:100+10*(t.roots||0),fuel:0,wood:30+15*(t.kindle||0),souls:0,kills:0,mods:{sdmg:1+.1*(t.mastery||0),chop:1+.08*(t.axes||0),bhp:1+.12*(t.wards||0),srate:1,novaDmg:1,novaCd:1,tdmg:1,trange:0,zdmg:1,jumps:0,lightR:1,burn:1,fireR:0,fuelBurn:1,costK:1},bless:{},choice:null,goldK:1,loot:{gems:0,gold:0},elites:0,goblins:0,bossKills:0,fireDealt:0,baseCap:3+(t.kin||0),haste:0,minFuelPct:1,ruins:0,campK:1,sh:{x:0,z:2.2,hp:nn.hp,max:nn.hp,at:0,nova:0,dead:0,vx:0,vz:0,face:0,hurtT:0,inv:0,chill:0},heroes:[],allies:[],vill:[],trees:[],plots:Ne.map(()=>({b:null})),en:[],shots:[],zones:[],spawnQ:[],paths:[],won:!1,lost:!1,over:!1,nextId:1,ev:[]};r.fuel=Math.min(r.fuelMax,85),rg(r);let a=(n.heroes||[]).reduce((l,c)=>l+(c.lv||1),0)/Math.max(1,(n.heroes||[]).length)||1;r.campK=1+.05*(a-1),r.mods.sdmg*=r.campK,r.sh.max=r.sh.hp=nn.hp*r.campK,r.mods.bhp*=1+.03*(a-1),(n.heroes||[]).forEach((l,c)=>{let h=pt[l.id],u=Kr(l.lv,l.stars),d=l.gm||{dmg:0,hp:0,rate:0,cd:0},m=c/Math.max(1,n.heroes.length)*fr+.6,g=h.hp*u*(1+d.hp/100);r.heroes.push({id:l.id,lv:l.lv||1,stars:l.stars||1,dm:u*(1+d.dmg/100),rk:1+d.rate/100,ck:1-d.cd/100,x:Math.cos(m)*2.2,z:Math.sin(m)*2.2,hp:g,max:g,at:0,cd:h.skill.cd*.5,ht:0,dead:0,follow:!1,taunt:0,face:m,st:"idle",slot:c,chill:0})});for(let l=0;l<r.baseCap;l++)eu(r,Math.cos(l*2.1)*1.8,Math.sin(l*2.1)*1.8);let o=0;for(;r.trees.length<150&&o++<4e3;){let l=5.2+Math.pow(mt(r),.8)*(24-5.2),c=mt(r)*fr,h=Math.cos(c)*l,u=Math.sin(c)*l;Ne.some(d=>vn(d.x,d.z,h,u)<1.7*1.7)||r.trees.some(d=>vn(d.x,d.z,h,u)<1.3*1.3)||r.trees.push({x:h,z:u,wood:Yh,regrow:0,s:.8+mt(r)*.5,v:Math.floor(mt(r)*6)})}return r}function eu(n,e,t){n.vill.push({id:n.nextId++,x:e,z:t,hp:Ln.hp,st:"idle",tree:-1,carry:0,t:0,home:-1,face:0,look:Math.floor(mt(n)*3)})}var _s=n=>4.2+(n.mods?n.mods.fireR:0)+7*Math.max(0,n.fuel)/100;function $l(n){let e=[{x:0,z:0,r:_s(n),k:1}];return n.plots.forEach((t,i)=>{let s=t.b;s&&s.type==="torch"&&e.push({x:Ne[i].x,z:Ne[i].z,r:Wt.torch.light[s.lv-1]*n.mods.lightR,k:1.5,p:i})}),e}function pr(n,e,t){let i=0;for(let s of n)vn(s.x,s.z,e,t)<s.r*s.r&&s.k>i&&(i=s.k);return i}function Fb(n,e,t){for(let i=1;i<n.length;i++){let s=n[i];if(vn(s.x,s.z,e,t)<s.r*s.r)return s.p}return-1}function fo(n){let e=n.baseCap;return n.plots.forEach(t=>{t.b&&t.b.type==="hut"&&(e+=Wt.hut.cap[t.b.lv-1])}),e}function zb(n){let e=0;return n.plots.forEach(t=>{t.b&&t.b.type==="lodge"&&(e+=Wt.lodge.chop[t.b.lv-1])}),(1+e)*n.mods.chop}var tu=n=>hr[n.diff];function na(n){return n.over||n.wood<10||n.fuel>=n.fuelMax-.5?!1:(n.wood-=10,n.fuel=Math.min(n.fuelMax,n.fuel+10*1.5),n.ev.push({t:"feed"}),!0)}var mr=(n,e)=>n.mods.costK===1?e:[Math.round(e[0]*n.mods.costK),Math.round(e[1]*n.mods.costK)];function Ri(n,e){return e=mr(n,e),n.wood>=e[0]&&n.souls>=e[1]}function ia(n,e,t){let i=n.plots[e],s=Wt[t];if(!i||i.b||!s||n.over)return!1;let r=mr(n,s.cost[0]);if(!Ri(n,s.cost[0]))return!1;n.wood-=r[0],n.souls-=r[1];let a=s.hp[0]*n.mods.bhp;return i.b={type:t,lv:1,hp:a,max:a,t:0,spent:r[0],dealt:0},n.ev.push({t:"build",i:e,type:t}),!0}function po(n,e){let t=n.plots[e],i=t&&t.b;if(!i||i.lv>=3||n.over)return!1;let s=Wt[i.type],r=mr(n,s.cost[i.lv]);if(!Ri(n,s.cost[i.lv]))return!1;n.wood-=r[0],n.souls-=r[1],i.spent+=r[0],i.lv++;let a=s.hp[i.lv-1]*n.mods.bhp;return i.hp+=a-i.max,i.max=a,n.ev.push({t:"upgrade",i:e,type:i.type,lv:i.lv}),!0}function nu(n,e){let t=n.plots[e];return!t||!t.b?!1:(n.wood+=Math.floor(t.b.spent*.5),ag(n,e),t.b=null,n.ev.push({t:"demolish",i:e}),!0)}function mo(n){let e=n.sh,t=nn.nova;if(e.dead>0||e.nova>0||n.over)return!1;e.nova=t.cd*n.mods.novaCd;for(let i of n.en){let s=yt(e.x,e.z,i.x,i.z);if(!(s>t.r+i.r)){if(cn(n,i,t.dmg*n.mods.sdmg*n.mods.novaDmg,"nova"),!We[i.type].boss&&s>.01){let r=t.push*(1-s/(t.r+i.r))+.6;i.x+=(i.x-e.x)/s*r,i.z+=(i.z-e.z)/s*r}i.slow=Math.max(i.slow,t.slow)}}return n.ev.push({t:"nova",x:e.x,z:e.z,r:t.r}),!0}function iu(n){if(n.phase!=="day"||n.over)return!1;let e=n.plen-n.pt;return n.souls+=Math.floor(e/3),n.pt=n.plen,!0}function su(n,e,t){let i=n.heroes[e];i&&(i.follow=t)}function rg(n){let e=Object.keys(gs).filter(i=>(n.bless[i]||0)<gs[i].max&&!(i==="storm"&&!1)),t=[];for(;t.length<3&&e.length;)t.push(e.splice(Math.floor(mt(n)*e.length),1)[0]);n.choice=t,n.ev.push({t:"choice",ids:t.slice()})}function sa(n,e){if(!n.choice||!n.choice.includes(e))return!1;n.choice=null,n.bless[e]=(n.bless[e]||0)+1;let t=n.mods;switch(e){case"kindling":n.wood+=40;break;case"souls":n.souls+=15;break;case"roots":n.fuelMax+=20,n.fuel=Math.min(n.fuelMax,n.fuel+20);break;case"bright":t.fireR+=1;break;case"slow":t.fuelBurn*=.8;break;case"bolts":t.sdmg*=1.3;break;case"haste":t.srate*=1.25;break;case"ring":t.novaDmg*=1.4,t.novaCd*=.8;break;case"valor":for(let i of n.heroes)i.dm*=1.2;break;case"vigor":for(let i of n.heroes)i.max*=1.25,i.hp=i.max;break;case"archers":t.tdmg*=1.35,t.trange+=1;break;case"storm":t.zdmg*=1.25,t.jumps+=1;break;case"lanterns":t.lightR*=1.25,t.burn*=1.3;break;case"masons":t.bhp*=1.3,t.costK*=.8;for(let i of n.plots)i.b&&(i.b.max*=1.3,i.b.hp*=1.3);break;case"woodsmen":t.chop*=1.3,eu(n,.8,.8),n.baseCap++;break;case"bounty":n.goldK+=.25;break}return n.ev.push({t:"blessed",id:e}),!0}var Bb={light:1,burn:1,poison:1};function cn(n,e,t,i,s){if(e.hp<=0)return;e.hex>0&&(t*=1.3);let r=Math.min(e.hp,t);if(e.hp-=t,s!==void 0&&s>=0){let a=n.plots[s].b;a&&(a.dealt=(a.dealt||0)+r)}else i==="light"&&s===-1&&(n.fireDealt+=r);if(Bb[i]||(e.flash=.1,n.ev.push({t:"dn",x:e.x,z:e.z,n:Math.round(t),s:i,big:t>=120})),e.hp<=0){let a=We[e.type],o=a.souls*(e.elite?Yr.souls:1);if(n.souls+=o,n.kills++,n.ev.push({t:"die",id:e.id,type:e.type,x:e.x,z:e.z,boss:!!a.boss,souls:o,elite:!!e.elite}),a.boss&&n.bossKills++,e.elite){let l=Yr.gems+_t(n.stage).c-1;n.loot.gems+=l,n.elites++,n.ev.push({t:"loot",x:e.x,z:e.z,gems:l})}if(a.thief){let l=Ol.gems+5*(_t(n.stage).c-1),c=Math.round(Ol.gold*(1+n.stage*.1));n.loot.gems+=l,n.loot.gold+=c,n.goblins++,n.ev.push({t:"loot",x:e.x,z:e.z,gems:l,gold:c,goblin:!0})}}}function ea(n,e,t,i){if(e.k==="s"){let s=n.sh;if(s.dead>0||s.inv>0)return;s.hp-=t,s.hurtT=2,i&&(s.chill=2.5),n.ev.push({t:"hurt",k:"s"}),s.hp<=0&&(s.hp=0,s.dead=nn.respawn,n.ev.push({t:"down",k:"s"}))}else if(e.k==="h"){let s=n.heroes[e.i];if(!s||s.dead>0)return;s.taunt>0&&(t*=1-(pt[s.id].skill.cut||0)),s.hp-=t,i&&(s.chill=2.5),n.ev.push({t:"hhurt",i:e.i}),s.hp<=0&&(s.hp=0,s.dead=Qm,n.ev.push({t:"down",k:"h",i:e.i}))}else if(e.k==="a"){let s=n.allies.find(r=>r.id===e.id);if(!s)return;s.hp-=t}else if(e.k==="v"){let s=n.vill.find(r=>r.id===e.id);if(!s)return;s.hp-=t,s.hp<=0&&(n.vill.splice(n.vill.indexOf(s),1),n.ev.push({t:"vdie",id:s.id,x:s.x,z:s.z}))}else if(e.k==="b"){let s=n.plots[e.p];if(!s.b)return;s.b.hp-=t,s.b.hitT=.15,s.b.hp<=0&&(ag(n,e.p),n.ruins++,n.ev.push({t:"ruin",i:e.p,type:s.b.type}),s.b=null)}else e.k==="f"&&(n.fuel-=t)}function ag(n,e){for(let t of n.vill)t.home===e&&(t.home=-1,t.st="idle",t.x=Ne[e].x,t.z=Ne[e].z)}function Qh(n,e){if(!e)return null;if(e.k==="s")return n.sh.dead>0?null:{x:n.sh.x,z:n.sh.z,r:.4};if(e.k==="h"){let t=n.heroes[e.i];return!t||t.dead>0?null:{x:t.x,z:t.z,r:.45}}if(e.k==="a"){let t=n.allies.find(i=>i.id===e.id);return!t||t.hp<=0?null:{x:t.x,z:t.z,r:.4}}if(e.k==="v"){let t=n.vill.find(i=>i.id===e.id);return!t||t.st==="home"?null:{x:t.x,z:t.z,r:.3}}return e.k==="b"?n.plots[e.p].b?{x:Ne[e.p].x,z:Ne[e.p].z,r:.9}:null:e.k==="f"?{x:0,z:0,r:1.1}:null}function Hb(n){if(n.mode==="endless"){n.stage=Km(n.night),n.extraK=Jm(n.night);let e=_t(n.stage),t=Jh(n.night)||[];return zl(n.stage,e.nights).filter(i=>!We[i.type].boss).concat(t.map((i,s)=>({type:i,n:1,t0:.3+s*.12,t1:.3+s*.12})))}if(n.mode==="rush"){let e=In[n.night-1];return n.stage=e.stage,n.extraK=Zm,zl(e.stage,1).map(t=>({...t,n:Math.max(1,Math.round(t.n*.7))})).concat(e.bosses.map((t,i)=>({type:t,n:1,t0:.12+i*.12,t1:.12+i*.12})))}return zl(n.stage,n.night)}var og=n=>n.mode==="rush"?In[n.night-1].bosses:n.mode==="endless"?Jh(n.night):_t(n.stage).boss&&n.night===n.nights?_t(n.stage).boss:null;function Gb(n){let e=Hb(n);n.phase="night",n.pt=0,n.plen=n.mode==="rush"?40:$m(n.mode==="endless"?n.night:n.night+(_t(n.stage).k-1)*.3);let t=tu(n);n.spawnQ=[];let i=n.night>=4||n.stage>10?3:2;n.paths=[];let s=mt(n)*fr;for(let a=0;a<i;a++)n.paths.push(s+a/i*fr+(mt(n)-.5)*.8);for(let a of e){let o=We[a.type].boss?a.n:Math.max(1,Math.round(a.n*t.count));for(let l=0;l<o;l++){let c=o===1?a.t0:a.t0+(a.t1-a.t0)*(l/(o-1))+(mt(n)-.5)*.03;n.spawnQ.push({type:a.type,at:Math.max(0,c)*n.plen,p:Math.floor(mt(n)*n.paths.length)})}}let r=n.spawnQ.filter(a=>!We[a.type].boss&&a.type!=="spider");for(let a=Ym(n.mode,n.night,n.diff);a>0&&r.length;a--)r.splice(Math.floor(mt(n)*r.length),1)[0].elite=!0;n.mode!=="rush"&&n.night>=2&&mt(n)<.55&&n.spawnQ.push({type:"goblin",at:(.15+mt(n)*.35)*n.plen,p:Math.floor(mt(n)*n.paths.length)}),n.spawnQ.sort((a,o)=>a.at-o.at),n.ev.push({t:"night",n:n.night,of:n.nights,mode:n.mode,paths:n.paths.slice(),boss:og(n)})}function Wl(n,e,t,i,s){let r=We[e],a=tu(n),o=_t(n.stage),l=n.extraK||1,c=r.hp*a.hp*(r.boss?Math.pow(o.hpK,.75):r.thief?Math.pow(o.hpK,.6):o.hpK)*l*(s?Yr.hp:1),h={id:n.nextId++,type:e,x:t,z:i,r:r.r*(s?Yr.r:1),hp:c,max:c,dk:o.dmgK*Math.sqrt(l)*(s?Yr.dmg:1),at:mt(n),tgt:null,rt:mt(n)*.5,slow:0,hex:0,burn:0,taunt:0,tauntBy:-1,sp:0,face:Math.atan2(-i,-t),flash:0,act:0};return s&&(h.elite=1),r.thief&&(h.life=Ol.life,h.ang=Math.atan2(i,t),h.dir=mt(n)<.5?1:-1),n.en.push(h),r.boss&&n.ev.push({t:"boss",type:e,id:h.id}),r.thief&&n.ev.push({t:"goblin",id:h.id}),h}function Vb(n){for(let i of n.en)We[i.type].boss||n.ev.push(We[i.type].thief?{t:"escape",id:i.id,x:i.x,z:i.z}:{t:"burnup",id:i.id,x:i.x,z:i.z,type:i.type});if(n.en=n.en.filter(i=>We[i.type].boss),n.shots=n.shots.filter(i=>i.team!=="e"),n.night>=n.nights){n.won=!0,n.over=!0,n.ev.push({t:"win"});return}n.night++,n.phase="day",n.pt=0,n.plen=jh(n.night);for(let i of n.plots)i.b&&(i.b.hp=i.b.max);let e=fo(n),t=Math.min(2,e-n.vill.length);for(let i=0;i<t;i++)eu(n,(mt(n)-.5)*2,(mt(n)-.5)*2);t>0&&n.ev.push({t:"recruit",n:t});for(let i of n.vill)i.st==="home"&&(i.st="idle",i.home=-1);n.ev.push({t:"dawn",n:n.night,of:n.nights,mode:n.mode}),rg(n)}var ru=n=>n.won?1+(n.minFuelPct>=.4?1:0)+(n.ruins===0?1:0):0;function au(n,e){if(n.over||n.choice)return;n.t+=e,n.pt+=e;let t=$l(n),i=t[0].r;if(n.fuel-=(n.phase==="night"?.4:.22)*n.mods.fuelBurn*e,n.plots.forEach(s=>{if(s.b&&s.b.type==="well"){let r=Math.min(n.fuelMax-n.fuel,Wt.well.fuel[s.b.lv-1]*e);r>0&&(n.fuel+=r,s.b.dealt=(s.b.dealt||0)+r)}}),n.fuel<=0){n.fuel=0,n.lost=!0,n.over=!0,n.ev.push({t:"lose"});return}if(n.phase==="night"&&(n.minFuelPct=Math.min(n.minFuelPct,n.fuel/n.fuelMax)),n.haste>0&&(n.haste-=e),n.phase==="day"&&n.pt>=n.plen)Gb(n);else if(n.phase==="night"){for(;n.spawnQ.length&&n.spawnQ[0].at<=n.pt;){let s=n.spawnQ.shift(),r=n.paths[s.p]+(mt(n)-.5)*.7,a=21+mt(n)*1.5;Wl(n,s.type,Math.cos(r)*a,Math.sin(r)*a,s.elite)}if(n.pt>=n.plen&&!n.spawnQ.length&&!n.en.some(s=>We[s.type].boss)&&(Vb(n),n.over))return}Wb(n,e,t),$b(n,e,t,i),qb(n,e),jb(n,e,t),Yb(n,e),Jb(n,e,t),ev(n,e),tv(n,e);for(let s of n.trees)s.wood<=0&&(s.regrow+=e,s.regrow>=qm&&(s.wood=Yh,s.regrow=0));n.en.length&&(n.en=n.en.filter(s=>s.hp>0))}var uo=n=>We[n.type].thief;function dr(n,e,t,i,s,r){let a=null,o=i*i;for(let l of n.en){if(l.hp<=0||s&&!s(l)||!r&&uo(l))continue;let c=vn(e,t,l.x,l.z);c<o&&(o=c,a=l)}return a}function vs(n,e,t,i,s,r){n.shots.push(Object.assign({x:e.x,z:e.z,tid:t.id,tx:t.x,tz:t.z,dmg:i,k:s,team:"p",spd:14,id:n.nextId++},r||{}))}function Wb(n,e,t){let i=n.sh;if(i.nova>0&&(i.nova-=e),i.dead>0){i.dead-=e,i.dead<=0&&(i.dead=0,i.hp=i.max,i.x=0,i.z=1.6,i.inv=2.5,n.ev.push({t:"respawn",k:"s"}));return}i.inv>0&&(i.inv-=e),i.chill>0&&(i.chill-=e);let s=Math.hypot(i.vx,i.vz);if(s>.01){let r=Math.min(1,s)*(i.chill>0?.6:1);i.x+=i.vx/s*r*nn.speed*e,i.z+=i.vz/s*r*nn.speed*e;let a=Math.hypot(i.x,i.z);a>20&&(i.x*=20/a,i.z*=20/a),a<1&&(i.x*=1/(a||1),i.z*=1/(a||1)),i.face=Math.atan2(i.vz,i.vx),i.moving=!0}else i.moving=!1;if(i.hurtT>0&&(i.hurtT-=e),pr(t,i.x,i.z)>0&&i.hurtT<=0&&(i.hp=Math.min(i.max,i.hp+nn.regen*e)),i.at-=e*(n.haste>0?1.4:1),i.at<=0){let r=dr(n,i.x,i.z,nn.range,null,!0);r&&(i.at=1/(nn.rate*n.mods.srate),vs(n,i,r,nn.dmg*n.mods.sdmg,"skull"),i.moving||(i.face=Math.atan2(r.z-i.z,r.x-i.x)),i.cast=.3,n.ev.push({t:"cast",k:"s"}))}i.cast>0&&(i.cast-=e)}var ig=n=>n==="melee"||n==="tank";function $b(n,e,t,i){let s=n.sh;n.heroes.forEach((r,a)=>{let o=pt[r.id];if(r.dead>0){r.dead-=e,r.dead<=0&&(r.dead=0,r.hp=r.max,r.x=Math.cos(a*2)*1.5,r.z=Math.sin(a*2)*1.5,n.ev.push({t:"respawn",k:"h",i:a}));return}if(r.taunt>0&&(r.taunt-=e),r.chill>0&&(r.chill-=e),pr(t,r.x,r.z)>0&&(r.hp=Math.min(r.max,r.hp+r.max*.012*e)),o.aura)for(let _ of[...n.heroes,s])_.dead<=0&&_!==r&&yt(r.x,r.z,_.x,_.z)<3&&(_.hp=Math.min(_.max,_.hp+o.aura*r.dm*.3*e));let l,c;if(r.follow&&s.dead<=0){let _=s.face+Math.PI+(a-(n.heroes.length-1)/2)*.9;l=s.x+Math.cos(_)*1.4,c=s.z+Math.sin(_)*1.4}else{let _=a/n.heroes.length*fr+.6;l=Math.cos(_)*2.3,c=Math.sin(_)*2.3}let h=r.follow?l:0,u=r.follow?c:0,d=r.follow?7:i+2.5,m=dr(n,r.x,r.z,30,_=>vn(h,u,_.x,_.z)<d*d),g=l,x=c,p=.15;m&&(g=m.x,x=m.z,p=ig(o.role)?o.range+m.r*.6:o.range*.85);let f=yt(r.x,r.z,g,x);if(r.st="idle",f>p){let _=o.speed*(r.chill>0?.6:1)*e,v=Math.min(_,f-p)/f;r.x+=(g-r.x)*v,r.z+=(x-r.z)*v,r.face=Math.atan2(x-r.z,g-r.x),r.st="run"}if(o.role==="healer"&&(r.ht-=e,r.ht<=0)){let _=null,v=.92;for(let b of[...n.heroes,s]){if(b.dead>0||yt(r.x,r.z,b.x,b.z)>o.range+1)continue;let A=b.hp/b.max;A<v&&(v=A,_=b)}_&&(_.hp=Math.min(_.max,_.hp+o.heal*r.dm),r.ht=3,n.ev.push({t:"heal",x:_.x,z:_.z}),r.act=.4)}if(r.at-=e*r.rk*(n.haste>0?1.4:1),m&&r.at<=0&&yt(r.x,r.z,m.x,m.z)<=o.range+m.r+.1){r.at=1/o.rate,r.face=Math.atan2(m.z-r.z,m.x-r.x);let v=o.dmg*r.dm;if(o.crit&&mt(n)<o.crit&&(v*=2),ig(o.role)){let b=0;for(let A of n.en)if(A===m||!uo(A)&&yt(m.x,m.z,A.x,A.z)<(o.cleave||0)+A.r){let w=A===m?v:v*.6;cn(n,A,w,r.id),b+=w,o.poison&&(A.poison=3,A.poisonDps=o.poison*r.dm)}o.steal&&(r.hp=Math.min(r.max,r.hp+b*o.steal)),n.ev.push({t:"swing",i:a,x:m.x,z:m.z})}else o.role==="mage"?vs(n,r,m,v,r.id==="ember"||r.id==="vex"?"fire":r.id==="elder"?"arcane":"hex",{splash:o.splash,burn:o.burn||0,bounce:o.bounce||0}):o.role==="healer"?vs(n,r,m,v,"holy"):o.role==="summoner"?vs(n,r,m,v,"soul"):vs(n,r,m,v,r.id==="corvin"?"bolt":"arrow",{pierce:!!o.pierce,spd:18});n.ev.push({t:"hattack",i:a})}r.cd-=e,r.cd<=0&&(Xb(n,r,a,m,t)?(r.cd=o.skill.cd*r.ck,n.ev.push({t:"skill",i:a,id:r.id,name:o.skill.name})):r.cd=.5)})}function Xb(n,e,t,i,s){let r=pt[e.id],a=r.skill,o=e.dm,l=(h,u,d)=>n.en.filter(m=>m.hp>0&&!uo(m)&&yt(h,u,m.x,m.z)<d+m.r),c=h=>h&&We[h.type].boss;switch(a.id){case"whirl":{let h=l(e.x,e.z,a.r);if(h.length<2&&!c(h[0]))return!1;for(let u of h)cn(n,u,r.dmg*o*a.k,e.id);return n.ev.push({t:"whirl",i:t,x:e.x,z:e.z,r:a.r}),!0}case"volley":{if(!i||yt(e.x,e.z,i.x,i.z)>r.range+1)return!1;let h=l(e.x,e.z,r.range+1).sort((u,d)=>vn(e.x,e.z,u.x,u.z)-vn(e.x,e.z,d.x,d.z));for(let u=0;u<a.n;u++)vs(n,e,h[u%h.length],r.dmg*o,"arrow",{spd:18});return!0}case"step":{let h=l(e.x,e.z,5);if(!h.length)return!1;let u=h.sort((d,m)=>d.hp-m.hp)[0];return e.x=u.x-Math.cos(e.face)*.6,e.z=u.z-Math.sin(e.face)*.6,cn(n,u,r.dmg*o*a.k,e.id),n.ev.push({t:"blink",i:t,x:u.x,z:u.z}),!0}case"wall":case"oath":{let h=l(e.x,e.z,a.r);if(h.length<2&&!c(h[0]))return!1;e.taunt=a.dur;for(let u of h)u.taunt=a.dur,u.tauntBy=t;return n.ev.push({t:"oath",i:t,x:e.x,z:e.z,r:a.r}),!0}case"bless":{if(!(n.heroes.some(u=>u.dead<=0&&u.hp<u.max*.8)||n.sh.hp<n.sh.max*.8||n.fuel<n.fuelMax-8))return!1;for(let u of[...n.heroes,n.sh])u.dead<=0&&yt(e.x,e.z,u.x,u.z)<a.r&&(u.hp=Math.min(u.max,u.hp+a.heal*o));for(let u of n.vill)yt(e.x,e.z,u.x,u.z)<a.r&&(u.hp=Math.min(Ln.hp,u.hp+a.heal));return n.fuel=Math.min(n.fuelMax,n.fuel+a.fuel),n.ev.push({t:"grove",i:t,x:e.x,z:e.z,r:a.r}),!0}case"hex":return!i||l(i.x,i.z,a.r).length<2&&!c(i)?!1:(n.zones.push({k:"hex",x:i.x,z:i.z,r:a.r,t:a.dur}),n.ev.push({t:"hexzone",i:t,x:i.x,z:i.z,r:a.r,dur:a.dur}),!0);case"deadeye":{let h=l(e.x,e.z,r.range+1);if(!h.length)return!1;let u=h.sort((d,m)=>m.hp-d.hp)[0];return vs(n,e,u,r.dmg*o*a.k,"deadeye",{spd:26}),n.ev.push({t:"charge",i:t}),!0}case"bramble":return!i||l(i.x,i.z,a.r).length<2&&!c(i)?!1:(n.zones.push({k:"bramble",x:i.x,z:i.z,r:a.r,t:a.dur,dps:a.dps*o}),n.ev.push({t:"bramble",i:t,x:i.x,z:i.z,r:a.r,dur:a.dur}),!0);case"lore":return i?(n.haste=a.dur,n.ev.push({t:"lore",i:t,x:e.x,z:e.z}),!0):!1;case"meteor":{let h=null,u=0;for(let d of n.en){if(d.hp<=0||uo(d)||pr(s,d.x,d.z)===0&&yt(e.x,e.z,d.x,d.z)>r.range+2)continue;let m=l(d.x,d.z,a.r).length+(c(d)?4:0);m>u&&(u=m,h=d)}return!h||u<3?!1:(n.zones.push({k:"meteor",x:h.x,z:h.z,r:a.r,t:.7,dmg:r.dmg*o*a.k}),n.ev.push({t:"meteor",i:t,x:h.x,z:h.z,r:a.r}),!0)}case"holy":{let h=n.heroes.some(d=>d.dead<=0&&d.hp<d.max*.75)||n.sh.hp<n.sh.max*.75,u=l(e.x,e.z,a.r).filter(d=>eg.has(d.type));if(!h&&u.length<3)return!1;for(let d of[...n.heroes,n.sh])d.dead<=0&&(d.hp=Math.min(d.max,d.hp+d.max*a.heal));for(let d of u)cn(n,d,r.dmg*o*a.k,e.id);return n.ev.push({t:"holy",i:t,x:e.x,z:e.z,r:a.r}),!0}case"leap":{let h=l(e.x,e.z,8);if(!h.length)return!1;let u=h.sort((d,m)=>vn(e.x,e.z,m.x,m.z)-vn(e.x,e.z,d.x,d.z))[0];e.x=u.x,e.z=u.z;for(let d of l(u.x,u.z,a.r))cn(n,d,r.dmg*o*a.k,e.id);return n.ev.push({t:"leap",i:t,x:u.x,z:u.z,r:a.r}),!0}case"raise":{if(!i)return!1;for(let h=0;h<a.n;h++){let u=e.face+(h-1)*.9;n.allies.push({id:n.nextId++,x:e.x+Math.cos(u)*1.2,z:e.z+Math.sin(u)*1.2,hp:a.hp*o,max:a.hp*o,dmg:a.dmg*o,t:a.dur,at:0,face:u,owner:t})}return n.ev.push({t:"raise",i:t,x:e.x,z:e.z}),!0}case"hellfire":{let h=n.en.filter(u=>u.hp>0&&!uo(u)&&pr(s,u.x,u.z)>0);if(h.length<2)return!1;for(let u=0;u<a.n;u++){let d=h[Math.floor(mt(n)*h.length)];n.zones.push({k:"strike",x:d.x+(mt(n)-.5),z:d.z+(mt(n)-.5),r:1.2,t:.25+u*.12,dmg:r.dmg*o*a.k})}return n.ev.push({t:"hellfire",i:t}),!0}}return!1}function qb(n,e){for(let t of n.allies){if(t.t-=e,t.t<=0||t.hp<=0){t.hp=0,n.ev.push({t:"adie",id:t.id,x:t.x,z:t.z});continue}let i=dr(n,t.x,t.z,9);if(t.moving=!1,i){let s=yt(t.x,t.z,i.x,i.z),r=.8+i.r*.5;if(t.face=Math.atan2(i.z-t.z,i.x-t.x),s>r){let a=Math.min(2.8*e,s-r)/s;t.x+=(i.x-t.x)*a,t.z+=(i.z-t.z)*a,t.moving=!0}else t.at-=e,t.at<=0&&(t.at=1,cn(n,i,t.dmg,"ally"),n.ev.push({t:"aattack",id:t.id}))}}n.allies=n.allies.filter(t=>t.hp>0)}function jb(n,e,t){let i=n.phase==="night",s=Ln.chop/zb(n),r=n.plots.map(a=>a.b&&a.b.type==="hut"?Wt.hut.cap[a.b.lv-1]:0);for(let a of n.vill)a.home>=0&&r[a.home]--;for(let a of n.vill){if(a.st==="home")continue;let o=(l,c,h)=>{let u=yt(a.x,a.z,l,c);if(u<.15)return!0;let d=Math.min(h*e,u)/u;return a.x+=(l-a.x)*d,a.z+=(c-a.z)*d,a.face=Math.atan2(c-a.z,l-a.x),a.moving=!0,u<.3};if(a.moving=!1,i){if(a.carry>0&&(n.wood+=a.carry,a.carry=0),a.home<0){let l=r.findIndex(c=>c>0);l>=0&&(a.home=l,r[l]--)}if(a.home>=0){let l=Ne[a.home];o(l.x,l.z,Ln.speed*1.4)?a.st="home":a.st="flee"}else{let l=a.id*2.4;a.st="flee",o(Math.cos(l)*1.5,Math.sin(l)*1.5,Ln.speed*1.4)}continue}if((a.st==="flee"||a.st==="home")&&(a.st="idle"),a.st==="idle"){if(a.carry>=Ln.carry){a.st="back";continue}let l=-1,c=1e9;if(n.trees.forEach((h,u)=>{if(h.wood<=0||pr(t,h.x,h.z)===0)return;let d=0;for(let g of n.vill)g.tree===u&&g!==a&&d++;if(d>=2)return;let m=vn(a.x,a.z,h.x,h.z)+d*9;m<c&&(c=m,l=u)}),l>=0)a.tree=l,a.st="go";else if(a.carry>0)a.st="back";else{let h=a.id*2.4;o(Math.cos(h)*1.7,Math.sin(h)*1.7,Ln.speed*.5)}}if(a.st==="go"){let l=n.trees[a.tree];if(!l||l.wood<=0||pr(t,l.x,l.z)===0){a.st="idle",a.tree=-1;continue}let c=yt(a.x,a.z,l.x,l.z),h=l.x+(a.x-l.x)/(c||1)*.6,u=l.z+(a.z-l.z)/(c||1)*.6;o(h,u,Ln.speed)&&(a.st="chop",a.t=0)}if(a.st==="chop"){let l=n.trees[a.tree];if(!l||l.wood<=0){a.st=a.carry>0?"back":"idle",a.tree=-1;continue}a.face=Math.atan2(l.z-a.z,l.x-a.x),a.t+=e;let c=s/Ln.carry;for(;a.t>=c&&a.carry<Ln.carry&&l.wood>0;)a.t-=c,a.carry++,l.wood--,n.ev.push({t:"chop",j:a.tree}),l.wood<=0&&n.ev.push({t:"fell",j:a.tree});(a.carry>=Ln.carry||l.wood<=0)&&(a.st="back",a.tree=-1)}if(a.st==="back"){let l=Math.hypot(a.x,a.z)||1,c=a.x/l*1.7,h=a.z/l*1.7;o(c,h,Ln.speed)&&(n.wood+=a.carry,n.ev.push({t:"wood",n:a.carry,x:a.x,z:a.z}),a.carry=0,a.st="idle")}}}function Yb(n,e){n.plots.forEach((t,i)=>{let s=t.b;if(!s)return;let r=Ne[i],a=Wt[s.type],o=s.lv-1;if(s.hitT>0&&(s.hitT-=e),s.t-=e,!(s.t>0)){if(s.type==="tower"){let l=dr(n,r.x,r.z,a.range[o]+n.mods.trange);l&&(s.t=1/a.rate[o],vs(n,{x:r.x,z:r.z},l,a.dmg[o]*n.campK*n.mods.tdmg,"tarrow",{spd:18,y:2.6,by:i}),s.face=Math.atan2(l.z-r.z,l.x-r.x),n.ev.push({t:"tshot",i}))}else if(s.type==="totem"){let l=dr(n,r.x,r.z,a.range[o]);if(!l)return;s.t=a.every[o];let c=[{x:r.x,z:r.z}],h=new Set;for(let u=0;u<a.jumps[o]+n.mods.jumps&&l;u++){h.add(l),c.push({x:l.x,z:l.z}),cn(n,l,a.dmg[o]*n.campK*n.mods.zdmg,"totem",i);let d=l;l=dr(n,d.x,d.z,3.2,m=>!h.has(m))}n.ev.push({t:"chain",pts:c})}}})}function Kb(n,e,t){if(t.fly)return{k:"f"};if(e.taunt>0&&e.tauntBy>=0){let o=n.heroes[e.tauntBy];if(o&&o.dead<=0)return{k:"h",i:e.tauntBy}}let i=t.boss?3.5:t.ranged?t.ranged:3,s=null,r=i*i,a=(o,l,c,h)=>{let u=vn(e.x,e.z,l,c)*h;u<r&&(r=u,s=o)};n.sh.dead<=0&&a({k:"s"},n.sh.x,n.sh.z,1),n.heroes.forEach((o,l)=>{o.dead<=0&&a({k:"h",i:l},o.x,o.z,o.taunt>0?.4:1)});for(let o of n.allies)a({k:"a",id:o.id},o.x,o.z,.9);for(let o of n.vill)o.st!=="home"&&a({k:"v",id:o.id},o.x,o.z,.8);return n.plots.forEach((o,l)=>{o.b&&a({k:"b",p:l},Ne[l].x,Ne[l].z,t.wreck?.35:1.1)}),s||{k:"f"}}function Jb(n,e,t){let i=tu(n);for(let r of n.en){if(r.hp<=0)continue;let a=We[r.type];r.flash>0&&(r.flash-=e),r.slow>0&&(r.slow-=e),r.taunt>0&&(r.taunt-=e),r.act>0&&(r.act-=e),r.hex=0;let o=0;for(let m of n.zones)vn(m.x,m.z,r.x,r.z)>=m.r*m.r||(m.k==="hex"?r.hex=1:m.k==="bramble"&&(o=1,cn(n,r,m.dps*e,"poison")));if(r.hp<=0)continue;let l=pr(t,r.x,r.z);if(l>0&&(cn(n,r,jm*l*a.burn*n.mods.burn*e,"light",l>1?Fb(t,r.x,r.z):-1),r.hp<=0))continue;if(a.thief){Zb(n,r,a,e,l);continue}if(r.burn>0&&(r.burn-=e,cn(n,r,(r.burnDps||5)*e,"burn"),r.hp<=0)||r.poison>0&&(r.poison-=e,cn(n,r,(r.poisonDps||4)*e,"poison"),r.hp<=0))continue;if(a.spawn&&(r.sp+=e,r.sp>=a.spawn)){r.sp=0;for(let m=0;m<4;m++){let g=mt(n)*fr;Wl(n,"spider",r.x+Math.cos(g)*1.6,r.z+Math.sin(g)*1.6)}n.ev.push({t:"brood",x:r.x,z:r.z})}if(a.raise&&(r.sp+=e,r.sp>=a.raise)){r.sp=0;for(let m=0;m<2;m++){let g=mt(n)*fr;Wl(n,"husk",r.x+Math.cos(g)*1.5,r.z+Math.sin(g)*1.5)}n.ev.push({t:"raiseE",id:r.id,x:r.x,z:r.z})}r.rt-=e,(r.rt<=0||!Qh(n,r.tgt))&&(r.rt=.5,r.tgt=Kb(n,r,a));let c=Qh(n,r.tgt)||{x:0,z:0,r:1.1},h=a.ranged&&r.tgt.k!=="f"?a.ranged:r.r+c.r+.25,u=yt(r.x,r.z,c.x,c.z),d=a.speed*(l>0?a.boss?.85:Kh:1)*(r.slow>0?.6:1)*(r.hex?.55:1)*(o?.6:1);if(r.moving=!1,u>h){let m=Math.min(d*e,u-h)/u;r.x+=(c.x-r.x)*m,r.z+=(c.z-r.z)*m,r.face=Math.atan2(c.z-r.z,c.x-r.x),r.moving=!0}else if(r.face=Math.atan2(c.z-r.z,c.x-r.x),r.tgt.k==="f"?(n.fuel-=a.drain*i.drain*e,r.draining=!0):r.draining=!1,r.at-=e,a.rate>0&&r.at<=0&&r.tgt.k!=="f"){r.at=1/a.rate,r.act=.4;let m=a.dmg*i.dmg*r.dk;a.ranged?n.shots.push({x:r.x,z:r.z,tx:c.x,tz:c.z,ref:r.tgt,dmg:m,k:r.type==="necro"||r.type==="caster"?"esoul":"efire",team:"e",spd:9,id:n.nextId++}):a.slam?(n.ev.push({t:"slam",x:c.x,z:c.z,r:a.slam,chill:!!a.chill}),Qb(n,c.x,c.z,a.slam,m,a.chill)):ea(n,r.tgt,m),n.ev.push({t:"eattack",id:r.id})}}let s=n.en.length;for(let r=0;r<s;r++){let a=n.en[r];if(!We[a.type].fly)for(let o=r+1;o<s;o++){let l=n.en[o];if(We[l.type].fly)continue;let c=l.x-a.x,h=l.z-a.z,u=a.r+l.r,d=c*c+h*h;if(d>u*u||d<1e-6)continue;let m=Math.sqrt(d),g=(u-m)*.5,x=We[a.type].boss?.05:.5,p=We[l.type].boss?.05:.5;a.x-=c/m*g*x*2,a.z-=h/m*g*x*2,l.x+=c/m*g*p*2,l.z+=h/m*g*p*2}}}function Zb(n,e,t,i,s){e.life-=i,e.moving=!0;let r=t.speed*(s>0?Kh:1)*(e.slow>0?.6:1)*(e.hex?.55:1),a,o;if(e.life<=0){let c=Math.hypot(e.x,e.z)||1;if(a=e.x/c*25,o=e.z/c*25,c>23){e.hp=0,n.ev.push({t:"escape",id:e.id,x:e.x,z:e.z});return}}else{let c=Math.max(5.5,_s(n)-.6+Math.sin(n.t*.8+e.id)*1.4);e.ang+=e.dir*r*i/Math.max(4,c),a=Math.cos(e.ang)*c,o=Math.sin(e.ang)*c}let l=yt(e.x,e.z,a,o);if(l>.01){let c=Math.min(r*i,l)/l;e.x+=(a-e.x)*c,e.z+=(o-e.z)*c,e.face=Math.atan2(o-e.z,a-e.x)}}function Qb(n,e,t,i,s,r){n.sh.dead<=0&&yt(e,t,n.sh.x,n.sh.z)<i&&ea(n,{k:"s"},s,r),n.heroes.forEach((a,o)=>{a.dead<=0&&yt(e,t,a.x,a.z)<i&&ea(n,{k:"h",i:o},s,r)});for(let a of n.allies)yt(e,t,a.x,a.z)<i&&(a.hp-=s);for(let a of n.vill.slice())a.st!=="home"&&yt(e,t,a.x,a.z)<i&&ea(n,{k:"v",id:a.id},s);n.plots.forEach((a,o)=>{a.b&&yt(e,t,Ne[o].x,Ne[o].z)<i+.6&&ea(n,{k:"b",p:o},s)})}function ev(n,e){let t=[];for(let i of n.shots){if(i.team==="p"){let o=n.en.find(l=>l.id===i.tid&&l.hp>0);o&&(i.tx=o.x,i.tz=o.z)}else{let o=Qh(n,i.ref);o&&(i.tx=o.x,i.tz=o.z)}let s=yt(i.x,i.z,i.tx,i.tz),r=i.spd*e;if(s>r+.05){i.x+=(i.tx-i.x)/s*r,i.z+=(i.tz-i.z)/s*r,t.push(i);continue}if(i.x=i.tx,i.z=i.tz,i.team==="e"){ea(n,i.ref,i.dmg),n.ev.push({t:"ehit",x:i.x,z:i.z,k:i.k});continue}let a=n.en.find(o=>o.id===i.tid&&o.hp>0);if(i.splash)for(let o of n.en)o.hp>0&&yt(i.x,i.z,o.x,o.z)<i.splash+o.r&&(cn(n,o,o===a?i.dmg:i.dmg*.6,i.k),i.burn&&(o.burn=3,o.burnDps=i.burn));else if(a&&(cn(n,a,i.dmg,i.k,i.by),i.pierce)){let o=0;for(let l of n.en)l===a||l.hp<=0||o>=2||yt(a.x,a.z,l.x,l.z)<1.8&&(cn(n,l,i.dmg*.7,i.k),o++)}if(i.bounce>0&&a){let o=dr(n,i.x,i.z,3.5,l=>l!==a);o&&t.push(Object.assign({},i,{tid:o.id,tx:o.x,tz:o.z,bounce:i.bounce-1,dmg:i.dmg*.8,splash:0,id:n.nextId++}))}n.ev.push({t:"hit",x:i.x,z:i.z,k:i.k})}n.shots=t}function tv(n,e){for(let t of n.zones)if(t.t-=e,(t.k==="meteor"||t.k==="strike")&&t.t<=0&&!t.done){t.done=!0;for(let i of n.en)i.hp>0&&yt(t.x,t.z,i.x,i.z)<t.r+i.r&&(cn(n,i,t.dmg,t.k),t.k==="meteor"&&(i.burn=3,i.burnDps=8));n.ev.push({t:"boom",x:t.x,z:t.z,r:t.r,small:t.k==="strike"})}n.zones=n.zones.filter(t=>t.t>0)}function nv(n,e,t,i,s){return Wl(n,e,t,i,s)}function ou(n){let e=Object.assign({},n);return e.ev=[],JSON.stringify(e)}function lu(n){let e=JSON.parse(n);if(e.ev=[],e.v!==2)return null;let t=ta({stage:e.stage,seed:1});e.mode=e.mode||"stage",e.mods=Object.assign({},t.mods,e.mods);for(let i of["bless","goldK","loot","elites","goblins","bossKills","fireDealt","extraK"])e[i]===void 0&&(e[i]=t[i]);return e.choice===void 0&&(e.choice=null),e}var Tp={};Ul(Tp,{HERO_LOOK:()=>Js,_debug:()=>gE,charsFor:()=>Mh,events:()=>Mp,getZoom:()=>Eh,heroChar:()=>QS,heroRig:()=>Lx,info:()=>mE,init:()=>yp,pick:()=>Ep,prepare:()=>ja,render:()=>wp,select:()=>wh,setQuality:()=>Sp,setState:()=>il,setZoom:()=>Sh,shamanRig:()=>Dx,toScreen:()=>sl});var iv=0,lg=1,sv=2;var T0=1,nf=2,Xi=3,Li=0,Tn=1,oi=2,Ii=0,Cs=1,Tr=2,cg=3,hg=4,rv=5,wr=100,av=101,ov=102,lv=103,cv=104,hv=200,uv=201,dv=202,fv=203,Gu=204,Vu=205,pv=206,mv=207,gv=208,xv=209,bv=210,vv=211,_v=212,yv=213,Mv=214,Wu=0,$u=1,Xu=2,Aa=3,qu=4,ju=5,Yu=6,Ku=7,sf=0,wv=1,Sv=2,Ps=0,rf=1,af=2,of=3,$o=4,Ev=5,lf=6,cf=7,ug="attached",Tv="detached",A0=300,Ra=301,Ca=302,Ju=303,Zu=304,th=306,Ki=1e3,qi=1001,Po=1002,Jt=1003,hf=1004;var _a=1005;var fn=1006,To=1007;var Pi=1008;var Ji=1009,R0=1010,C0=1011,Io=1012,uf=1013,Ar=1014,ci=1015,Fn=1016,df=1017,ff=1018,Pa=1020,P0=35902,I0=1021,L0=1022,qn=1023,D0=1024,k0=1025,Sa=1026,Ia=1027,pf=1028,mf=1029,U0=1030,gf=1031;var xf=1033,vc=33776,_c=33777,yc=33778,Mc=33779,Qu=35840,ed=35841,td=35842,nd=35843,id=36196,sd=37492,rd=37496,ad=37808,od=37809,ld=37810,cd=37811,hd=37812,ud=37813,dd=37814,fd=37815,pd=37816,md=37817,gd=37818,xd=37819,bd=37820,vd=37821,wc=36492,_d=36494,yd=36495,N0=36283,Md=36284,wd=36285,Sd=36286,nh=2200,Av=2201,Rv=2202,La=2300,Da=2301,hu=2302,ya=2400,Ma=2401,Sc=2402,bf=2500,Cv=2501,O0=0,ih=1,Xo=2,Pv=3200,Iv=3201;var vf=0,Lv=1,As="",Ct="srgb",mn="srgb-linear",sh="linear",ct="srgb";var ra=7680;var dg=519,Dv=512,kv=513,Uv=514,F0=515,Nv=516,Ov=517,Fv=518,zv=519,Ed=35044,z0=35048;var fg="300 es",ji=2e3,Ec=2001,Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pg=1234567,Ao=Math.PI/180,ka=180/Math.PI;function hi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function dn(n,e,t){return Math.max(e,Math.min(t,n))}function _f(n,e){return(n%e+e)%e}function Bv(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Hv(n,e,t){return n!==e?(t-n)/(e-n):0}function Ro(n,e,t){return(1-t)*n+t*e}function Gv(n,e,t,i){return Ro(n,e,1-Math.exp(-t*i))}function Vv(n,e=1){return e-Math.abs(_f(n,e*2)-e)}function Wv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function $v(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Xv(n,e){return n+Math.floor(Math.random()*(e-n+1))}function qv(n,e){return n+Math.random()*(e-n)}function jv(n){return n*(.5-Math.random())}function Yv(n){n!==void 0&&(pg=n);let e=pg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kv(n){return n*Ao}function Jv(n){return n*ka}function Zv(n){return(n&n-1)===0&&n!==0}function Qv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function e_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function t_(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),m=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*m,o*c);break;case"YXY":n.set(l*m,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function li(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ut(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var B0={DEG2RAD:Ao,RAD2DEG:ka,generateUUID:hi,clamp:dn,euclideanModulo:_f,mapLinear:Bv,inverseLerp:Hv,lerp:Ro,damp:Gv,pingpong:Vv,smoothstep:Wv,smootherstep:$v,randInt:Xv,randFloat:qv,randFloatSpread:jv,seededRandom:Yv,degToRad:Kv,radToDeg:Jv,isPowerOfTwo:Zv,ceilPowerOfTwo:Qv,floorPowerOfTwo:e_,setQuaternionFromProperEuler:t_,normalize:ut,denormalize:li},Se=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Oe=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],m=i[5],g=i[8],x=s[0],p=s[3],f=s[6],_=s[1],v=s[4],b=s[7],A=s[2],w=s[5],R=s[8];return r[0]=a*x+o*_+l*A,r[3]=a*p+o*v+l*w,r[6]=a*f+o*b+l*R,r[1]=c*x+h*_+u*A,r[4]=c*p+h*v+u*w,r[7]=c*f+h*b+u*R,r[2]=d*x+m*_+g*A,r[5]=d*p+m*v+g*w,r[8]=d*f+m*b+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,m=c*r-a*l,g=t*u+i*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=m*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(uu.makeScale(e,t)),this}rotate(e){return this.premultiply(uu.makeRotation(-e)),this}translate(e,t){return this.premultiply(uu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uu=new Oe;function H0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function n_(){let n=Lo("canvas");return n.style.display="block",n}var mg={};function So(n){n in mg||(mg[n]=!0,console.warn(n))}function i_(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function s_(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function r_(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var $e={enabled:!0,workingColorSpace:mn,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ct&&(n.r=Yi(n.r),n.g=Yi(n.g),n.b=Yi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ct&&(n.r=Ea(n.r),n.g=Ea(n.g),n.b=Ea(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===As?sh:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ea(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gg=[.64,.33,.3,.6,.15,.06],xg=[.2126,.7152,.0722],bg=[.3127,.329],vg=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_g=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$e.define({[mn]:{primaries:gg,whitePoint:bg,transfer:sh,toXYZ:vg,fromXYZ:_g,luminanceCoefficients:xg,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:gg,whitePoint:bg,transfer:ct,toXYZ:vg,fromXYZ:_g,luminanceCoefficients:xg,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}});var aa,Td=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{aa===void 0&&(aa=Lo("canvas")),aa.width=e.width,aa.height=e.height;let i=aa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=aa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yi(t[i]/255)*255):t[i]=Yi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},a_=0,Tc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(du(s[a].image)):r.push(du(s[a]))}else r=du(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function du(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Td.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var o_=0,Zt=class n extends Zi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qi,s=qi,r=fn,a=Pi,o=qn,l=Ji,c=n.DEFAULT_ANISOTROPY,h=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=hi(),this.name="",this.source=new Tc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==A0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ki:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case Po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ki:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case Po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=A0;Zt.DEFAULT_ANISOTROPY=1;var it=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],x=l[2],p=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(m+1)/2,A=(f+1)/2,w=(h+d)/4,R=(u+x)/4,C=(g+p)/4;return v>b&&v>A?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=R/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=C/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=R/r,s=C/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ad=class extends Zi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Zt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Tc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Ad{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ac=class extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rd=class extends Zt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],m=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==m||h!==g){let p=1-o,f=l*d+c*m+h*g+u*x,_=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let A=Math.sqrt(v),w=Math.atan2(A,f*_);p=Math.sin(p*w)/A,o=Math.sin(o*w)/A}let b=o*_;if(l=l*p+d*b,c=c*p+m*b,h=h*p+g*b,u=u*p+x*b,p===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*m-c*d,e[t+1]=l*g+h*d+c*u-o*m,e[t+2]=c*g+h*m+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>u){let m=2*Math.sqrt(1+i-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-i-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fu.copy(this).projectOnVector(e),this.sub(fu)}reflect(e){return this.sub(fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fu=new I,yg=new pn,It=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xl.copy(i.boundingBox)),Xl.applyMatrix4(e.matrixWorld),this.union(Xl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(go),ql.subVectors(this.max,go),oa.subVectors(e.a,go),la.subVectors(e.b,go),ca.subVectors(e.c,go),ys.subVectors(la,oa),Ms.subVectors(ca,la),gr.subVectors(oa,ca);let t=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-gr.z,gr.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,gr.z,0,-gr.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-gr.y,gr.x,0];return!pu(t,oa,la,ca,ql)||(t=[1,0,0,0,1,0,0,0,1],!pu(t,oa,la,ca,ql))?!1:(jl.crossVectors(ys,Ms),t=[jl.x,jl.y,jl.z],pu(t,oa,la,ca,ql))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Bi=[new I,new I,new I,new I,new I,new I,new I,new I],ii=new I,Xl=new It,oa=new I,la=new I,ca=new I,ys=new I,Ms=new I,gr=new I,go=new I,ql=new I,jl=new I,xr=new I;function pu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){xr.fromArray(n,r);let o=s.x*Math.abs(xr.x)+s.y*Math.abs(xr.y)+s.z*Math.abs(xr.z),l=e.dot(xr),c=t.dot(xr),h=i.dot(xr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var l_=new It,xo=new I,mu=new I,Un=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):l_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(xo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(mu)),this.expandByPoint(xo.copy(e.center).sub(mu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hi=new I,gu=new I,Yl=new I,ws=new I,xu=new I,Kl=new I,bu=new I,Rr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){gu.copy(e).add(t).multiplyScalar(.5),Yl.copy(t).sub(e).normalize(),ws.copy(this.origin).sub(gu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Yl),o=ws.dot(this.direction),l=-ws.dot(Yl),c=ws.lengthSq(),h=Math.abs(1-a*a),u,d,m,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gu).addScaledVector(Yl,d),m}intersectSphere(e,t){Hi.subVectors(e.center,this.origin);let i=Hi.dot(this.direction),s=Hi.dot(Hi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,i,s,r){xu.subVectors(t,e),Kl.subVectors(i,e),bu.crossVectors(xu,Kl);let a=this.direction.dot(bu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ws.subVectors(this.origin,e);let l=o*this.direction.dot(Kl.crossVectors(ws,Kl));if(l<0)return null;let c=o*this.direction.dot(xu.cross(ws));if(c<0||l+c>a)return null;let h=-o*ws.dot(bu);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class n{constructor(e,t,i,s,r,a,o,l,c,h,u,d,m,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,m,g,x,p)}set(e,t,i,s,r,a,o,l,c,h,u,d,m,g,x,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=g,f[11]=x,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ha.setFromMatrixColumn(e,0).length(),r=1/ha.setFromMatrixColumn(e,1).length(),a=1/ha.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,m=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,m=l*u,g=c*h,x=c*u;t[0]=d+x*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,m=l*u,g=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,m=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-m,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,m=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,m=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(c_,e,h_)}lookAt(e,t,i){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Ss.crossVectors(i,Dn),Ss.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Ss.crossVectors(i,Dn)),Ss.normalize(),Jl.crossVectors(Dn,Ss),s[0]=Ss.x,s[4]=Jl.x,s[8]=Dn.x,s[1]=Ss.y,s[5]=Jl.y,s[9]=Dn.y,s[2]=Ss.z,s[6]=Jl.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],m=i[13],g=i[2],x=i[6],p=i[10],f=i[14],_=i[3],v=i[7],b=i[11],A=i[15],w=s[0],R=s[4],C=s[8],E=s[12],M=s[1],P=s[5],H=s[9],B=s[13],W=s[2],Z=s[6],$=s[10],ne=s[14],V=s[3],oe=s[7],pe=s[11],Ee=s[15];return r[0]=a*w+o*M+l*W+c*V,r[4]=a*R+o*P+l*Z+c*oe,r[8]=a*C+o*H+l*$+c*pe,r[12]=a*E+o*B+l*ne+c*Ee,r[1]=h*w+u*M+d*W+m*V,r[5]=h*R+u*P+d*Z+m*oe,r[9]=h*C+u*H+d*$+m*pe,r[13]=h*E+u*B+d*ne+m*Ee,r[2]=g*w+x*M+p*W+f*V,r[6]=g*R+x*P+p*Z+f*oe,r[10]=g*C+x*H+p*$+f*pe,r[14]=g*E+x*B+p*ne+f*Ee,r[3]=_*w+v*M+b*W+A*V,r[7]=_*R+v*P+b*Z+A*oe,r[11]=_*C+v*H+b*$+A*pe,r[15]=_*E+v*B+b*ne+A*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],m=e[14],g=e[3],x=e[7],p=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*m-i*l*m)+x*(+t*l*m-t*c*d+r*a*d-s*a*m+s*c*h-r*l*h)+p*(+t*c*u-t*o*m-r*a*u+i*a*m+r*o*h-i*c*h)+f*(-s*o*h-t*l*u+t*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],m=e[11],g=e[12],x=e[13],p=e[14],f=e[15],_=u*p*c-x*d*c+x*l*m-o*p*m-u*l*f+o*d*f,v=g*d*c-h*p*c-g*l*m+a*p*m+h*l*f-a*d*f,b=h*x*c-g*u*c+g*o*m-a*x*m-h*o*f+a*u*f,A=g*u*l-h*x*l-g*o*d+a*x*d+h*o*p-a*u*p,w=t*_+i*v+s*b+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=_*R,e[1]=(x*d*r-u*p*r-x*s*m+i*p*m+u*s*f-i*d*f)*R,e[2]=(o*p*r-x*l*r+x*s*c-i*p*c-o*s*f+i*l*f)*R,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*m-i*l*m)*R,e[4]=v*R,e[5]=(h*p*r-g*d*r+g*s*m-t*p*m-h*s*f+t*d*f)*R,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*f-t*l*f)*R,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*m+t*l*m)*R,e[8]=b*R,e[9]=(g*u*r-h*x*r-g*i*m+t*x*m+h*i*f-t*u*f)*R,e[10]=(a*x*r-g*o*r+g*i*c-t*x*c-a*i*f+t*o*f)*R,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*m-t*o*m)*R,e[12]=A*R,e[13]=(h*x*s-g*u*s+g*i*d-t*x*d-h*i*p+t*u*p)*R,e[14]=(g*o*s-a*x*s-g*i*l+t*x*l+a*i*p-t*o*p)*R,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*d+t*o*d)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,m=r*h,g=r*u,x=a*h,p=a*u,f=o*u,_=l*c,v=l*h,b=l*u,A=i.x,w=i.y,R=i.z;return s[0]=(1-(x+f))*A,s[1]=(m+b)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(m-b)*w,s[5]=(1-(d+f))*w,s[6]=(p+_)*w,s[7]=0,s[8]=(g+v)*R,s[9]=(p-_)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ha.set(s[0],s[1],s[2]).length(),a=ha.set(s[4],s[5],s[6]).length(),o=ha.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],si.copy(this);let c=1/r,h=1/a,u=1/o;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,t.setFromRotationMatrix(si),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ji){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),m,g;if(o===ji)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ec)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ji){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(a-r),d=(t+e)*c,m=(i+s)*h,g,x;if(o===ji)g=(a+r)*u,x=-2*u;else if(o===Ec)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ha=new I,si=new Pe,c_=new I(0,0,0),h_=new I(1,1,1),Ss=new I,Jl=new I,Dn=new I,Mg=new Pe,wg=new pn,Nn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Mg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wg.setFromEuler(this),this.setFromQuaternion(wg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Do=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},u_=0,Sg=new I,ua=new pn,Gi=new Pe,Zl=new I,bo=new I,d_=new I,f_=new pn,Eg=new I(1,0,0),Tg=new I(0,1,0),Ag=new I(0,0,1),Rg={type:"added"},p_={type:"removed"},da={type:"childadded",child:null},vu={type:"childremoved",child:null},Lt=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Nn,i=new pn,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Oe}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.multiply(ua),this}rotateOnWorldAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.premultiply(ua),this}rotateX(e){return this.rotateOnAxis(Eg,e)}rotateY(e){return this.rotateOnAxis(Tg,e)}rotateZ(e){return this.rotateOnAxis(Ag,e)}translateOnAxis(e,t){return Sg.copy(e).applyQuaternion(this.quaternion),this.position.add(Sg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eg,e)}translateY(e){return this.translateOnAxis(Tg,e)}translateZ(e){return this.translateOnAxis(Ag,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zl.copy(e):Zl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(bo,Zl,this.up):Gi.lookAt(Zl,bo,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),ua.setFromRotationMatrix(Gi),this.quaternion.premultiply(ua.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rg),da.child=e,this.dispatchEvent(da),da.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(p_),vu.child=e,this.dispatchEvent(vu),vu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rg),da.child=e,this.dispatchEvent(da),da.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,d_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,f_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Lt.DEFAULT_UP=new I(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new I,Vi=new I,_u=new I,Wi=new I,fa=new I,pa=new I,Cg=new I,yu=new I,Mu=new I,wu=new I,Su=new it,Eu=new it,Tu=new it,Sr=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ri.subVectors(s,t),Vi.subVectors(i,t),_u.subVectors(e,t);let a=ri.dot(ri),o=ri.dot(Vi),l=ri.dot(_u),c=Vi.dot(Vi),h=Vi.dot(_u),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(a,Wi.y),l.addScaledVector(o,Wi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Su.setScalar(0),Eu.setScalar(0),Tu.setScalar(0),Su.fromBufferAttribute(e,t),Eu.fromBufferAttribute(e,i),Tu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Su,r.x),a.addScaledVector(Eu,r.y),a.addScaledVector(Tu,r.z),a}static isFrontFacing(e,t,i,s){return ri.subVectors(i,t),Vi.subVectors(e,t),ri.cross(Vi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),ri.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;fa.subVectors(s,i),pa.subVectors(r,i),yu.subVectors(e,i);let l=fa.dot(yu),c=pa.dot(yu);if(l<=0&&c<=0)return t.copy(i);Mu.subVectors(e,s);let h=fa.dot(Mu),u=pa.dot(Mu);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(fa,a);wu.subVectors(e,r);let m=fa.dot(wu),g=pa.dot(wu);if(g>=0&&m<=g)return t.copy(r);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(pa,o);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return Cg.subVectors(r,s),o=(u-h)/(u-h+(m-g)),t.copy(s).addScaledVector(Cg,o);let f=1/(p+x+d);return a=x*f,o=d*f,t.copy(i).addScaledVector(fa,a).addScaledVector(pa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},G0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},Ql={h:0,s:0,l:0};function Au(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var se=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=$e.workingColorSpace){if(e=_f(e,1),t=dn(t,0,1),i=dn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Au(a,r,e+1/3),this.g=Au(a,r,e),this.b=Au(a,r,e-1/3)}return $e.toWorkingColorSpace(this,s),this}setStyle(e,t=Ct){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let i=G0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Ea(e.r),this.g=Ea(e.g),this.b=Ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return $e.fromWorkingColorSpace(un.copy(this),e),Math.round(dn(un.r*255,0,255))*65536+Math.round(dn(un.g*255,0,255))*256+Math.round(dn(un.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(un.copy(this),t);let i=un.r,s=un.g,r=un.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Ct){$e.fromWorkingColorSpace(un.copy(this),e);let t=un.r,i=un.g,s=un.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Es),this.setHSL(Es.h+e,Es.s+t,Es.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Es),e.getHSL(Ql);let i=Ro(Es.h,Ql.h,t),s=Ro(Es.s,Ql.s,t),r=Ro(Es.l,Ql.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new se;se.NAMES=G0;var m_=0,An=class extends Zi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m_++}),this.uuid=hi(),this.name="",this.blending=Cs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gu,this.blendDst=Vu,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ra,this.stencilZFail=ra,this.stencilZPass=ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==Li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Gu&&(i.blendSrc=this.blendSrc),this.blendDst!==Vu&&(i.blendDst=this.blendDst),this.blendEquation!==wr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Aa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dg&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ra&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ra&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ra&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},rn=class extends An{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gt=new I,ec=new Se,Pt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ed,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ec.fromBufferAttribute(this,t),ec.applyMatrix3(e),this.setXY(t,ec.x,ec.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=li(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=li(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=li(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=li(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ed&&(e.usage=this.usage),e}};var Rc=class extends Pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Cc=class extends Pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var xt=class extends Pt{constructor(e,t,i){super(new Float32Array(e),t,i)}},g_=0,Xn=new Pe,Ru=new Lt,ma=new I,kn=new It,vo=new It,Kt=new I,Dt=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(H0(e)?Cc:Rc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Oe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,i){return Xn.makeTranslation(e,t,i),this.applyMatrix4(Xn),this}scale(e,t,i){return Xn.makeScale(e,t,i),this.applyMatrix4(Xn),this}lookAt(e){return Ru.lookAt(e),Ru.updateMatrix(),this.applyMatrix4(Ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ma).negate(),this.translate(ma.x,ma.y,ma.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new It);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];vo.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(kn.min,vo.min),kn.expandByPoint(Kt),Kt.addVectors(kn.max,vo.max),kn.expandByPoint(Kt)):(kn.expandByPoint(vo.min),kn.expandByPoint(vo.max))}kn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Kt.fromBufferAttribute(o,c),l&&(ma.fromBufferAttribute(e,c),Kt.add(ma)),s=Math.max(s,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new I,l[C]=new I;let c=new I,h=new I,u=new I,d=new Se,m=new Se,g=new Se,x=new I,p=new I;function f(C,E,M){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,E),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),m.sub(d),g.sub(d);let P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(P),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(P),o[C].add(x),o[E].add(x),o[M].add(x),l[C].add(p),l[E].add(p),l[M].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,E=_.length;C<E;++C){let M=_[C],P=M.start,H=M.count;for(let B=P,W=P+H;B<W;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let v=new I,b=new I,A=new I,w=new I;function R(C){A.fromBufferAttribute(s,C),w.copy(A);let E=o[C];v.copy(E),v.sub(A.multiplyScalar(A.dot(E))).normalize(),b.crossVectors(w,E);let P=b.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,E=_.length;C<E;++C){let M=_[C],P=M.start,H=M.count;for(let B=P,W=P+H;B<W;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),m=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[m++]}return new Pt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=e(d,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pg=new Pe,br=new Rr,tc=new Un,Ig=new I,nc=new I,ic=new I,sc=new I,Cu=new I,rc=new I,Lg=new I,ac=new I,Ye=class extends Lt{constructor(e=new Dt,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){rc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Cu.fromBufferAttribute(u,e),a?rc.addScaledVector(Cu,h):rc.addScaledVector(Cu.sub(t),h))}t.add(rc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(r),br.copy(e.ray).recast(e.near),!(tc.containsPoint(br.origin)===!1&&(br.intersectSphere(tc,Ig)===null||br.origin.distanceToSquared(Ig)>(e.far-e.near)**2))&&(Pg.copy(r).invert(),br.copy(e.ray).applyMatrix4(Pg),!(i.boundingBox!==null&&br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,br)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],f=a[p.materialIndex],_=Math.max(p.start,m.start),v=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let b=_,A=v;b<A;b+=3){let w=o.getX(b),R=o.getX(b+1),C=o.getX(b+2);s=oc(this,f,e,i,c,h,u,w,R,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let _=o.getX(p),v=o.getX(p+1),b=o.getX(p+2);s=oc(this,a,e,i,c,h,u,_,v,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let p=d[g],f=a[p.materialIndex],_=Math.max(p.start,m.start),v=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let b=_,A=v;b<A;b+=3){let w=b,R=b+1,C=b+2;s=oc(this,f,e,i,c,h,u,w,R,C),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let _=p,v=p+1,b=p+2;s=oc(this,a,e,i,c,h,u,_,v,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function x_(n,e,t,i,s,r,a,o){let l;if(e.side===Tn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Li,o),l===null)return null;ac.copy(o),ac.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ac);return c<t.near||c>t.far?null:{distance:c,point:ac.clone(),object:n}}function oc(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,nc),n.getVertexPosition(l,ic),n.getVertexPosition(c,sc);let h=x_(n,e,t,i,nc,ic,sc,Lg);if(h){let u=new I;Sr.getBarycoord(Lg,nc,ic,sc,u),s&&(h.uv=Sr.getInterpolatedAttribute(s,o,l,c,u,new Se)),r&&(h.uv1=Sr.getInterpolatedAttribute(r,o,l,c,u,new Se)),a&&(h.normal=Sr.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};Sr.getNormal(nc,ic,sc,d.normal),h.face=d,h.barycoord=u}return h}var Cr=class n extends Dt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(u,2));function g(x,p,f,_,v,b,A,w,R,C,E){let M=b/R,P=A/C,H=b/2,B=A/2,W=w/2,Z=R+1,$=C+1,ne=0,V=0,oe=new I;for(let pe=0;pe<$;pe++){let Ee=pe*P-B;for(let Xe=0;Xe<Z;Xe++){let ft=Xe*M-H;oe[x]=ft*_,oe[p]=Ee*v,oe[f]=W,c.push(oe.x,oe.y,oe.z),oe[x]=0,oe[p]=0,oe[f]=w>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(Xe/R),u.push(1-pe/C),ne+=1}}for(let pe=0;pe<C;pe++)for(let Ee=0;Ee<R;Ee++){let Xe=d+Ee+Z*pe,ft=d+Ee+Z*(pe+1),j=d+(Ee+1)+Z*(pe+1),ie=d+(Ee+1)+Z*pe;l.push(Xe,ft,ie),l.push(ft,j,ie),V+=6}o.addGroup(m,V,E),m+=V,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ua(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function yn(n){let e={};for(let t=0;t<n.length;t++){let i=Ua(n[t]);for(let s in i)e[s]=i[s]}return e}function b_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function V0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var Fs={clone:Ua,merge:yn},v_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,__=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends An{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v_,this.fragmentShader=__,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ua(e.uniforms),this.uniformsGroups=b_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Pc=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=ji}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ts=new I,Dg=new Se,kg=new Se,$t=class extends Pc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,Dg,kg),t.subVectors(kg,Dg)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ao*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ga=-90,xa=1,Cd=class extends Lt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(ga,xa,e,t);s.layers=this.layers,this.add(s);let r=new $t(ga,xa,e,t);r.layers=this.layers,this.add(r);let a=new $t(ga,xa,e,t);a.layers=this.layers,this.add(a);let o=new $t(ga,xa,e,t);o.layers=this.layers,this.add(o);let l=new $t(ga,xa,e,t);l.layers=this.layers,this.add(l);let c=new $t(ga,xa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ji)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ec)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ic=class extends Zt{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ra,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pd=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ic(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cr(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:Ua(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:Ii});r.uniforms.tEquirect.value=t;let a=new Ye(s,r),o=t.minFilter;return t.minFilter===Pi&&(t.minFilter=fn),new Cd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Pu=new I,y_=new I,M_=new Oe,ai=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Pu.subVectors(i,t).cross(y_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Pu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||M_.getNormalMatrix(e),s=this.coplanarPoint(Pu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vr=new Un,lc=new I,ko=class{constructor(e=new ai,t=new ai,i=new ai,s=new ai,r=new ai,a=new ai){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ji){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],m=s[8],g=s[9],x=s[10],p=s[11],f=s[12],_=s[13],v=s[14],b=s[15];if(i[0].setComponents(l-r,d-c,p-m,b-f).normalize(),i[1].setComponents(l+r,d+c,p+m,b+f).normalize(),i[2].setComponents(l+a,d+h,p+g,b+_).normalize(),i[3].setComponents(l-a,d-h,p-g,b-_).normalize(),i[4].setComponents(l-o,d-u,p-x,b-v).normalize(),t===ji)i[5].setComponents(l+o,d+u,p+x,b+v).normalize();else if(t===Ec)i[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(e){return vr.center.set(0,0,0),vr.radius=.7071067811865476,vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(lc.x=s.normal.x>0?e.max.x:e.min.x,lc.y=s.normal.y>0?e.max.y:e.min.y,lc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function W0(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function w_(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){let g=u[d],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Qi=class n extends Dt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,m=[],g=[],x=[],p=[];for(let f=0;f<h;f++){let _=f*d-a;for(let v=0;v<c;v++){let b=v*u-r;g.push(b,-_,0),x.push(0,0,1),p.push(v/o),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<o;_++){let v=_+c*f,b=_+c*(f+1),A=_+1+c*(f+1),w=_+1+c*f;m.push(v,b,w),m.push(b,A,w)}this.setIndex(m),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},S_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E_=`#ifdef USE_ALPHAHASH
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
#endif`,T_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P_=`#ifdef USE_AOMAP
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
#endif`,I_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L_=`#ifdef USE_BATCHING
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
#endif`,D_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O_=`#ifdef USE_IRIDESCENCE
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
#endif`,F_=`#ifdef USE_BUMPMAP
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
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,W_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,q_=`#define PI 3.141592653589793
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
} // validated`,j_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Y_=`vec3 transformedNormal = objectNormal;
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
#endif`,K_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ey="gl_FragColor = linearToOutputTexel( gl_FragColor );",ty=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sy=`#ifdef USE_ENVMAP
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
#endif`,ry=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ay=`#ifdef USE_ENVMAP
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
#endif`,oy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ly=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uy=`#ifdef USE_GRADIENTMAP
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
}`,dy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,my=`uniform bool receiveShadow;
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
#endif`,gy=`#ifdef USE_ENVMAP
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
#endif`,xy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yy=`PhysicalMaterial material;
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
#endif`,My=`struct PhysicalMaterial {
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
}`,wy=`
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
#endif`,Sy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ey=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ty=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ay=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ry=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Py=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ly=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dy=`#if defined( USE_POINTS_UV )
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
#endif`,ky=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ny=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Oy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zy=`#ifdef USE_MORPHTARGETS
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
#endif`,By=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$y=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xy=`#ifdef USE_NORMALMAP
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
#endif`,qy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ky=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lM=`float getShadowMask() {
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
}`,cM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hM=`#ifdef USE_SKINNING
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
#endif`,uM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dM=`#ifdef USE_SKINNING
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
#endif`,fM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xM=`#ifdef USE_TRANSMISSION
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
#endif`,bM=`#ifdef USE_TRANSMISSION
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
#endif`,vM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SM=`uniform sampler2D t2D;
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
}`,EM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,AM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CM=`#include <common>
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
}`,PM=`#if DEPTH_PACKING == 3200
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
}`,IM=`#define DISTANCE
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
}`,LM=`#define DISTANCE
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
}`,DM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UM=`uniform float scale;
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
}`,NM=`uniform vec3 diffuse;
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
}`,OM=`#include <common>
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
}`,FM=`uniform vec3 diffuse;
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
}`,zM=`#define LAMBERT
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
}`,BM=`#define LAMBERT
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
}`,HM=`#define MATCAP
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
}`,GM=`#define MATCAP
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
}`,VM=`#define NORMAL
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
}`,WM=`#define NORMAL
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
}`,$M=`#define PHONG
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
}`,XM=`#define PHONG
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
}`,qM=`#define STANDARD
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
}`,jM=`#define STANDARD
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
}`,YM=`#define TOON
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
}`,KM=`#define TOON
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
}`,JM=`uniform float size;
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
}`,ZM=`uniform vec3 diffuse;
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
}`,QM=`#include <common>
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
}`,e1=`uniform vec3 color;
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
}`,t1=`uniform float rotation;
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
}`,n1=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:S_,alphahash_pars_fragment:E_,alphamap_fragment:T_,alphamap_pars_fragment:A_,alphatest_fragment:R_,alphatest_pars_fragment:C_,aomap_fragment:P_,aomap_pars_fragment:I_,batching_pars_vertex:L_,batching_vertex:D_,begin_vertex:k_,beginnormal_vertex:U_,bsdfs:N_,iridescence_fragment:O_,bumpmap_pars_fragment:F_,clipping_planes_fragment:z_,clipping_planes_pars_fragment:B_,clipping_planes_pars_vertex:H_,clipping_planes_vertex:G_,color_fragment:V_,color_pars_fragment:W_,color_pars_vertex:$_,color_vertex:X_,common:q_,cube_uv_reflection_fragment:j_,defaultnormal_vertex:Y_,displacementmap_pars_vertex:K_,displacementmap_vertex:J_,emissivemap_fragment:Z_,emissivemap_pars_fragment:Q_,colorspace_fragment:ey,colorspace_pars_fragment:ty,envmap_fragment:ny,envmap_common_pars_fragment:iy,envmap_pars_fragment:sy,envmap_pars_vertex:ry,envmap_physical_pars_fragment:gy,envmap_vertex:ay,fog_vertex:oy,fog_pars_vertex:ly,fog_fragment:cy,fog_pars_fragment:hy,gradientmap_pars_fragment:uy,lightmap_pars_fragment:dy,lights_lambert_fragment:fy,lights_lambert_pars_fragment:py,lights_pars_begin:my,lights_toon_fragment:xy,lights_toon_pars_fragment:by,lights_phong_fragment:vy,lights_phong_pars_fragment:_y,lights_physical_fragment:yy,lights_physical_pars_fragment:My,lights_fragment_begin:wy,lights_fragment_maps:Sy,lights_fragment_end:Ey,logdepthbuf_fragment:Ty,logdepthbuf_pars_fragment:Ay,logdepthbuf_pars_vertex:Ry,logdepthbuf_vertex:Cy,map_fragment:Py,map_pars_fragment:Iy,map_particle_fragment:Ly,map_particle_pars_fragment:Dy,metalnessmap_fragment:ky,metalnessmap_pars_fragment:Uy,morphinstance_vertex:Ny,morphcolor_vertex:Oy,morphnormal_vertex:Fy,morphtarget_pars_vertex:zy,morphtarget_vertex:By,normal_fragment_begin:Hy,normal_fragment_maps:Gy,normal_pars_fragment:Vy,normal_pars_vertex:Wy,normal_vertex:$y,normalmap_pars_fragment:Xy,clearcoat_normal_fragment_begin:qy,clearcoat_normal_fragment_maps:jy,clearcoat_pars_fragment:Yy,iridescence_pars_fragment:Ky,opaque_fragment:Jy,packing:Zy,premultiplied_alpha_fragment:Qy,project_vertex:eM,dithering_fragment:tM,dithering_pars_fragment:nM,roughnessmap_fragment:iM,roughnessmap_pars_fragment:sM,shadowmap_pars_fragment:rM,shadowmap_pars_vertex:aM,shadowmap_vertex:oM,shadowmask_pars_fragment:lM,skinbase_vertex:cM,skinning_pars_vertex:hM,skinning_vertex:uM,skinnormal_vertex:dM,specularmap_fragment:fM,specularmap_pars_fragment:pM,tonemapping_fragment:mM,tonemapping_pars_fragment:gM,transmission_fragment:xM,transmission_pars_fragment:bM,uv_pars_fragment:vM,uv_pars_vertex:_M,uv_vertex:yM,worldpos_vertex:MM,background_vert:wM,background_frag:SM,backgroundCube_vert:EM,backgroundCube_frag:TM,cube_vert:AM,cube_frag:RM,depth_vert:CM,depth_frag:PM,distanceRGBA_vert:IM,distanceRGBA_frag:LM,equirect_vert:DM,equirect_frag:kM,linedashed_vert:UM,linedashed_frag:NM,meshbasic_vert:OM,meshbasic_frag:FM,meshlambert_vert:zM,meshlambert_frag:BM,meshmatcap_vert:HM,meshmatcap_frag:GM,meshnormal_vert:VM,meshnormal_frag:WM,meshphong_vert:$M,meshphong_frag:XM,meshphysical_vert:qM,meshphysical_frag:jM,meshtoon_vert:YM,meshtoon_frag:KM,points_vert:JM,points_frag:ZM,shadow_vert:QM,shadow_frag:e1,sprite_vert:t1,sprite_frag:n1},re={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Ci={basic:{uniforms:yn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:yn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new se(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:yn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:yn([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:yn([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new se(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:yn([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:yn([re.points,re.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:yn([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:yn([re.common,re.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:yn([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:yn([re.sprite,re.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:yn([re.common,re.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:yn([re.lights,re.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Ci.physical={uniforms:yn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var cc={r:0,b:0,g:0},_r=new Nn,i1=new Pe;function s1(n,e,t,i,s,r,a){let o=new se(0),l=r===!0?0:1,c,h,u=null,d=0,m=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,b=g(_);b===null?f(o,l):b&&b.isColor&&(f(b,1),v=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(_,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===th)?(h===void 0&&(h=new Ye(new Cr(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:Ua(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_r.copy(v.backgroundRotation),_r.x*=-1,_r.y*=-1,_r.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(i1.makeRotationFromEuler(_r)),h.material.toneMapped=$e.getTransfer(b.colorSpace)!==ct,(u!==b||d!==b.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,m=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ye(new Qi(2,2),new Ft({name:"BackgroundMaterial",uniforms:Ua(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=$e.getTransfer(b.colorSpace)!==ct,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,m=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function f(_,v){_.getRGB(cc,V0(n)),i.buffers.color.setClear(cc.r,cc.g,cc.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),l=v,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,f(o,l)},render:x,addToRenderList:p}}function r1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(M,P,H,B,W){let Z=!1,$=u(B,H,P);r!==$&&(r=$,c(r.object)),Z=m(M,B,H,W),Z&&g(M,B,H,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,b(M,P,H,B),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,P,H){let B=H.wireframe===!0,W=i[M.id];W===void 0&&(W={},i[M.id]=W);let Z=W[P.id];Z===void 0&&(Z={},W[P.id]=Z);let $=Z[B];return $===void 0&&($=d(l()),Z[B]=$),$}function d(M){let P=[],H=[],B=[];for(let W=0;W<t;W++)P[W]=0,H[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:B,object:M,attributes:{},index:null}}function m(M,P,H,B){let W=r.attributes,Z=P.attributes,$=0,ne=H.getAttributes();for(let V in ne)if(ne[V].location>=0){let pe=W[V],Ee=Z[V];if(Ee===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(Ee=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(Ee=M.instanceColor)),pe===void 0||pe.attribute!==Ee||Ee&&pe.data!==Ee.data)return!0;$++}return r.attributesNum!==$||r.index!==B}function g(M,P,H,B){let W={},Z=P.attributes,$=0,ne=H.getAttributes();for(let V in ne)if(ne[V].location>=0){let pe=Z[V];pe===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor));let Ee={};Ee.attribute=pe,pe&&pe.data&&(Ee.data=pe.data),W[V]=Ee,$++}r.attributes=W,r.attributesNum=$,r.index=B}function x(){let M=r.newAttributes;for(let P=0,H=M.length;P<H;P++)M[P]=0}function p(M){f(M,0)}function f(M,P){let H=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;H[M]=1,B[M]===0&&(n.enableVertexAttribArray(M),B[M]=1),W[M]!==P&&(n.vertexAttribDivisor(M,P),W[M]=P)}function _(){let M=r.newAttributes,P=r.enabledAttributes;for(let H=0,B=P.length;H<B;H++)P[H]!==M[H]&&(n.disableVertexAttribArray(H),P[H]=0)}function v(M,P,H,B,W,Z,$){$===!0?n.vertexAttribIPointer(M,P,H,W,Z):n.vertexAttribPointer(M,P,H,B,W,Z)}function b(M,P,H,B){x();let W=B.attributes,Z=H.getAttributes(),$=P.defaultAttributeValues;for(let ne in Z){let V=Z[ne];if(V.location>=0){let oe=W[ne];if(oe===void 0&&(ne==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),ne==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),oe!==void 0){let pe=oe.normalized,Ee=oe.itemSize,Xe=e.get(oe);if(Xe===void 0)continue;let ft=Xe.buffer,j=Xe.type,ie=Xe.bytesPerElement,ye=j===n.INT||j===n.UNSIGNED_INT||oe.gpuType===uf;if(oe.isInterleavedBufferAttribute){let le=oe.data,Ce=le.stride,De=oe.offset;if(le.isInstancedInterleavedBuffer){for(let qe=0;qe<V.locationSize;qe++)f(V.location+qe,le.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let qe=0;qe<V.locationSize;qe++)p(V.location+qe);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let qe=0;qe<V.locationSize;qe++)v(V.location+qe,Ee/V.locationSize,j,pe,Ce*ie,(De+Ee/V.locationSize*qe)*ie,ye)}else{if(oe.isInstancedBufferAttribute){for(let le=0;le<V.locationSize;le++)f(V.location+le,oe.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let le=0;le<V.locationSize;le++)p(V.location+le);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let le=0;le<V.locationSize;le++)v(V.location+le,Ee/V.locationSize,j,pe,Ee*ie,Ee/V.locationSize*le*ie,ye)}}else if($!==void 0){let pe=$[ne];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(V.location,pe);break;case 3:n.vertexAttrib3fv(V.location,pe);break;case 4:n.vertexAttrib4fv(V.location,pe);break;default:n.vertexAttrib1fv(V.location,pe)}}}}_()}function A(){C();for(let M in i){let P=i[M];for(let H in P){let B=P[H];for(let W in B)h(B[W].object),delete B[W];delete P[H]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let H in P){let B=P[H];for(let W in B)h(B[W].object),delete B[W];delete P[H]}delete i[M.id]}function R(M){for(let P in i){let H=i[P];if(H[M.id]===void 0)continue;let B=H[M.id];for(let W in B)h(B[W].object),delete B[W];delete H[M.id]}}function C(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function a1(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];t.update(m,i,1)}function l(c,h,u,d){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function o1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==qn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let C=R===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Ji&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ci&&!C)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:A,maxSamples:w}}function l1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ai,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:i,v=_*4,b=f.clippingState||null;l.value=b,b=h(g,d,v,m);for(let A=0;A!==v;++A)b[A]=t[A];f.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,m,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let f=m+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<f)&&(p=new Float32Array(f));for(let v=0,b=m;v!==x;++v,b+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function c1(n){let e=new WeakMap;function t(a,o){return o===Ju?a.mapping=Ra:o===Zu&&(a.mapping=Ca),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ju||o===Zu)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Pd(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Is=class extends Pc{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wa=4,Ug=[.125,.215,.35,.446,.526,.582],Er=20,Iu=new Is,Ng=new se,Lu=null,Du=0,ku=0,Uu=!1,Mr=(1+Math.sqrt(5))/2,ba=1/Mr,Og=[new I(-Mr,ba,0),new I(Mr,ba,0),new I(-ba,0,Mr),new I(ba,0,Mr),new I(0,Mr,-ba),new I(0,Mr,ba),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Lc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Lu=this._renderer.getRenderTarget(),Du=this._renderer.getActiveCubeFace(),ku=this._renderer.getActiveMipmapLevel(),Uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lu,Du,ku),this._renderer.xr.enabled=Uu,e.scissorTest=!1,hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ra||e.mapping===Ca?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lu=this._renderer.getRenderTarget(),Du=this._renderer.getActiveCubeFace(),ku=this._renderer.getActiveMipmapLevel(),Uu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Fn,format:qn,colorSpace:mn,depthBuffer:!1},s=Fg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fg(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h1(r)),this._blurMaterial=u1(r,e,t)}return s}_compileMaterial(e){let t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,Iu)}_sceneToCubeUV(e,t,i,s){let o=new $t(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ng),h.toneMapping=Ps,h.autoClear=!1;let m=new rn({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),g=new Ye(new Cr,m),x=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,x=!0):(m.color.copy(Ng),x=!0);for(let f=0;f<6;f++){let _=f%3;_===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):_===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let v=this._cubeSize;hc(s,_*v,f>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ra||e.mapping===Ca;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zg());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ye(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;hc(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Iu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Og[(s-r-1)%Og.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ye(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Er-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):Er;p>Er&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Er}`);let f=[],_=0;for(let R=0;R<Er;++R){let C=R/x,E=Math.exp(-C*C/2);f.push(E),R===0?_+=E:R<p&&(_+=2*E)}for(let R=0;R<f.length;R++)f[R]=f[R]/_;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let b=this._sizeLods[s],A=3*b*(s>v-wa?s-v+wa:0),w=4*(this._cubeSize-b);hc(t,A,w,3*b,2*b),l.setRenderTarget(t),l.render(u,Iu)}};function h1(n){let e=[],t=[],i=[],s=n,r=n-wa+1+Ug.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-wa?l=Ug[a-n+wa-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,p=2,f=1,_=new Float32Array(x*g*m),v=new Float32Array(p*g*m),b=new Float32Array(f*g*m);for(let w=0;w<m;w++){let R=w%3*2/3-1,C=w>2?0:-1,E=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];_.set(E,x*g*w),v.set(d,p*g*w);let M=[w,w,w,w,w,w];b.set(M,f*g*w)}let A=new Dt;A.setAttribute("position",new Pt(_,x)),A.setAttribute("uv",new Pt(v,p)),A.setAttribute("faceIndex",new Pt(b,f)),e.push(A),s>wa&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Fg(n,e,t){let i=new sn(n,e,t);return i.texture.mapping=th,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function hc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function u1(n,e,t){let i=new Float32Array(Er),s=new I(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:Er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yf(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function zg(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yf(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Bg(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function yf(){return`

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
	`}function d1(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ju||l===Zu,h=l===Ra||l===Ca;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Lc(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Lc(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function f1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&So("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function p1(n,e,t,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let p=0,f=x.length;p<f;p++)e.remove(x[p])}d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let x=m[g];for(let p=0,f=x.length;p<f;p++)e.update(x[p],n.ARRAY_BUFFER)}}function c(u){let d=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let _=m.array;x=m.version;for(let v=0,b=_.length;v<b;v+=3){let A=_[v+0],w=_[v+1],R=_[v+2];d.push(A,w,w,R,R,A)}}else if(g!==void 0){let _=g.array;x=g.version;for(let v=0,b=_.length/3-1;v<b;v+=3){let A=v+0,w=v+1,R=v+2;d.push(A,w,w,R,R,A)}}else return;let p=new(H0(d)?Cc:Rc)(d,1);p.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,p)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function m1(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,m){n.drawElements(i,m,r,d*a),t.update(m,i,1)}function c(d,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,d*a,g),t.update(m,i,g))}function h(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];t.update(p,i,1)}function u(d,m,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<d.length;f++)c(d[f]/a,m[f],x[f]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,x,0,g);let f=0;for(let _=0;_<g;_++)f+=m[_]*x[_];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function g1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function x1(n,e,t){let i=new WeakMap,s=new it;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let E=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;m===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let b=o.attributes.position.count*v,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*A*4*u),R=new Ac(w,b,A,u);R.type=ci,R.needsUpdate=!0;let C=v*4;for(let M=0;M<u;M++){let P=p[M],H=f[M],B=_[M],W=b*A*4*M;for(let Z=0;Z<P.count;Z++){let $=Z*C;m===!0&&(s.fromBufferAttribute(P,Z),w[W+$+0]=s.x,w[W+$+1]=s.y,w[W+$+2]=s.z,w[W+$+3]=0),g===!0&&(s.fromBufferAttribute(H,Z),w[W+$+4]=s.x,w[W+$+5]=s.y,w[W+$+6]=s.z,w[W+$+7]=0),x===!0&&(s.fromBufferAttribute(B,Z),w[W+$+8]=s.x,w[W+$+9]=s.y,w[W+$+10]=s.z,w[W+$+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Se(b,A)},i.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function b1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Dc=class extends Zt{constructor(e,t,i,s,r,a,o,l,c,h=Sa){if(h!==Sa&&h!==Ia)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Sa&&(i=Ar),i===void 0&&h===Ia&&(i=Pa),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Jt,this.minFilter=l!==void 0?l:Jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$0=new Zt,Hg=new Dc(1,1),X0=new Ac,q0=new Rd,j0=new Ic,Gg=[],Vg=[],Wg=new Float32Array(16),$g=new Float32Array(9),Xg=new Float32Array(4);function Ga(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Gg[s];if(r===void 0&&(r=new Float32Array(s),Gg[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function rh(n,e){let t=Vg[e];t===void 0&&(t=new Int32Array(e),Vg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function v1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),qt(t,e)}}function y1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),qt(t,e)}}function M1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),qt(t,e)}}function w1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;Xg.set(i),n.uniformMatrix2fv(this.addr,!1,Xg),qt(t,i)}}function S1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;$g.set(i),n.uniformMatrix3fv(this.addr,!1,$g),qt(t,i)}}function E1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;Wg.set(i),n.uniformMatrix4fv(this.addr,!1,Wg),qt(t,i)}}function T1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function A1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),qt(t,e)}}function R1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),qt(t,e)}}function C1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),qt(t,e)}}function P1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function I1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),qt(t,e)}}function L1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),qt(t,e)}}function D1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),qt(t,e)}}function k1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Hg.compareFunction=F0,r=Hg):r=$0,t.setTexture2D(e||r,s)}function U1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||q0,s)}function N1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||j0,s)}function O1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||X0,s)}function F1(n){switch(n){case 5126:return v1;case 35664:return _1;case 35665:return y1;case 35666:return M1;case 35674:return w1;case 35675:return S1;case 35676:return E1;case 5124:case 35670:return T1;case 35667:case 35671:return A1;case 35668:case 35672:return R1;case 35669:case 35673:return C1;case 5125:return P1;case 36294:return I1;case 36295:return L1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return O1}}function z1(n,e){n.uniform1fv(this.addr,e)}function B1(n,e){let t=Ga(e,this.size,2);n.uniform2fv(this.addr,t)}function H1(n,e){let t=Ga(e,this.size,3);n.uniform3fv(this.addr,t)}function G1(n,e){let t=Ga(e,this.size,4);n.uniform4fv(this.addr,t)}function V1(n,e){let t=Ga(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function W1(n,e){let t=Ga(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $1(n,e){let t=Ga(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function X1(n,e){n.uniform1iv(this.addr,e)}function q1(n,e){n.uniform2iv(this.addr,e)}function j1(n,e){n.uniform3iv(this.addr,e)}function Y1(n,e){n.uniform4iv(this.addr,e)}function K1(n,e){n.uniform1uiv(this.addr,e)}function J1(n,e){n.uniform2uiv(this.addr,e)}function Z1(n,e){n.uniform3uiv(this.addr,e)}function Q1(n,e){n.uniform4uiv(this.addr,e)}function ew(n,e,t){let i=this.cache,s=e.length,r=rh(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||$0,r[a])}function tw(n,e,t){let i=this.cache,s=e.length,r=rh(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||q0,r[a])}function nw(n,e,t){let i=this.cache,s=e.length,r=rh(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||j0,r[a])}function iw(n,e,t){let i=this.cache,s=e.length,r=rh(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||X0,r[a])}function sw(n){switch(n){case 5126:return z1;case 35664:return B1;case 35665:return H1;case 35666:return G1;case 35674:return V1;case 35675:return W1;case 35676:return $1;case 5124:case 35670:return X1;case 35667:case 35671:return q1;case 35668:case 35672:return j1;case 35669:case 35673:return Y1;case 5125:return K1;case 36294:return J1;case 36295:return Z1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return ew;case 35679:case 36299:case 36307:return tw;case 35680:case 36300:case 36308:case 36293:return nw;case 36289:case 36303:case 36311:case 36292:return iw}}var Id=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=F1(t.type)}},Ld=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sw(t.type)}},Dd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Nu=/(\w+)(\])?(\[|\.)?/g;function qg(n,e){n.seq.push(e),n.map[e.id]=e}function rw(n,e,t){let i=n.name,s=i.length;for(Nu.lastIndex=0;;){let r=Nu.exec(i),a=Nu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qg(t,c===void 0?new Id(o,n,e):new Ld(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Dd(o),qg(t,u)),t=u}}}var Ta=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);rw(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function jg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var aw=37297,ow=0;function lw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Yg=new Oe;function cw(n){$e._getMatrix(Yg,$e.workingColorSpace,n);let e=`mat3( ${Yg.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(n)){case sh:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Kg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+lw(n.getShaderSource(e),a)}else return s}function hw(n,e){let t=cw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function uw(n,e){let t;switch(e){case rf:t="Linear";break;case af:t="Reinhard";break;case of:t="Cineon";break;case $o:t="ACESFilmic";break;case lf:t="AgX";break;case cf:t="Neutral";break;case Ev:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uc=new I;function dw(){$e.getLuminanceCoefficients(uc);let n=uc.x.toFixed(4),e=uc.y.toFixed(4),t=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function pw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function mw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Eo(n){return n!==""}function Jg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gw=/^[ \t]*#include +<([\w\d./]+)>/gm;function kd(n){return n.replace(gw,bw)}var xw=new Map;function bw(n,e){let t=Be[e];if(t===void 0){let i=xw.get(e);if(i!==void 0)t=Be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return kd(t)}var vw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qg(n){return n.replace(vw,_w)}function _w(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function e0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function yw(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===T0?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===nf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xi&&(e="SHADOWMAP_TYPE_VSM"),e}function Mw(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ra:case Ca:e="ENVMAP_TYPE_CUBE";break;case th:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ww(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ca&&(e="ENVMAP_MODE_REFRACTION"),e}function Sw(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case sf:e="ENVMAP_BLENDING_MULTIPLY";break;case wv:e="ENVMAP_BLENDING_MIX";break;case Sv:e="ENVMAP_BLENDING_ADD";break}return e}function Ew(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Tw(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=yw(t),c=Mw(t),h=ww(t),u=Sw(t),d=Ew(t),m=fw(t),g=pw(r),x=s.createProgram(),p,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Eo).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Eo).join(`
`),f.length>0&&(f+=`
`)):(p=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),f=[e0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ps?"#define TONE_MAPPING":"",t.toneMapping!==Ps?Be.tonemapping_pars_fragment:"",t.toneMapping!==Ps?uw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,hw("linearToOutputTexel",t.outputColorSpace),dw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Eo).join(`
`)),a=kd(a),a=Jg(a,t),a=Zg(a,t),o=kd(o),o=Jg(o,t),o=Zg(o,t),a=Qg(a),o=Qg(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===fg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=_+p+a,b=_+f+o,A=jg(s,s.VERTEX_SHADER,v),w=jg(s,s.FRAGMENT_SHADER,b);s.attachShader(x,A),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(P){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(A).trim(),W=s.getShaderInfoLog(w).trim(),Z=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,w);else{let ne=Kg(s,A,"vertex"),V=Kg(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+ne+`
`+V)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||W==="")&&($=!1);$&&(P.diagnostics={runnable:Z,programLog:H,vertexShader:{log:B,prefix:p},fragmentShader:{log:W,prefix:f}})}s.deleteShader(A),s.deleteShader(w),C=new Ta(s,x),E=mw(s,x)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,aw)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ow++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}var Aw=0,Ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Nd(e),t.set(e,i)),i}},Nd=class{constructor(e){this.id=Aw++,this.code=e,this.usedTimes=0}};function Rw(n,e,t,i,s,r,a){let o=new Do,l=new Ud,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,M,P,H,B){let W=H.fog,Z=B.geometry,$=E.isMeshStandardMaterial?H.environment:null,ne=(E.isMeshStandardMaterial?t:e).get(E.envMap||$),V=ne&&ne.mapping===th?ne.image.height:null,oe=g[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));let pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ee=pe!==void 0?pe.length:0,Xe=0;Z.morphAttributes.position!==void 0&&(Xe=1),Z.morphAttributes.normal!==void 0&&(Xe=2),Z.morphAttributes.color!==void 0&&(Xe=3);let ft,j,ie,ye;if(oe){let ht=Ci[oe];ft=ht.vertexShader,j=ht.fragmentShader}else ft=E.vertexShader,j=E.fragmentShader,l.update(E),ie=l.getVertexShaderID(E),ye=l.getFragmentShaderID(E);let le=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),De=B.isInstancedMesh===!0,qe=B.isBatchedMesh===!0,Rt=!!E.map,tt=!!E.matcap,zt=!!ne,N=!!E.aoMap,Wn=!!E.lightMap,Ze=!!E.bumpMap,Qe=!!E.normalMap,Ae=!!E.displacementMap,Mt=!!E.emissiveMap,Te=!!E.metalnessMap,T=!!E.roughnessMap,y=E.anisotropy>0,O=E.clearcoat>0,Y=E.dispersion>0,Q=E.iridescence>0,q=E.sheen>0,Me=E.transmission>0,ce=y&&!!E.anisotropyMap,me=O&&!!E.clearcoatMap,nt=O&&!!E.clearcoatNormalMap,ee=O&&!!E.clearcoatRoughnessMap,ge=Q&&!!E.iridescenceMap,Re=Q&&!!E.iridescenceThicknessMap,Ie=q&&!!E.sheenColorMap,xe=q&&!!E.sheenRoughnessMap,et=!!E.specularMap,ze=!!E.specularColorMap,bt=!!E.specularIntensityMap,L=Me&&!!E.transmissionMap,ae=Me&&!!E.thicknessMap,G=!!E.gradientMap,K=!!E.alphaMap,de=E.alphaTest>0,he=!!E.alphaHash,ke=!!E.extensions,Ot=Ps;E.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Ot=n.toneMapping);let ln={shaderID:oe,shaderType:E.type,shaderName:E.name,vertexShader:ft,fragmentShader:j,defines:E.defines,customVertexShaderID:ie,customFragmentShaderID:ye,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:qe,batchingColor:qe&&B._colorsTexture!==null,instancing:De,instancingColor:De&&B.instanceColor!==null,instancingMorph:De&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:mn,alphaToCoverage:!!E.alphaToCoverage,map:Rt,matcap:tt,envMap:zt,envMapMode:zt&&ne.mapping,envMapCubeUVHeight:V,aoMap:N,lightMap:Wn,bumpMap:Ze,normalMap:Qe,displacementMap:d&&Ae,emissiveMap:Mt,normalMapObjectSpace:Qe&&E.normalMapType===Lv,normalMapTangentSpace:Qe&&E.normalMapType===vf,metalnessMap:Te,roughnessMap:T,anisotropy:y,anisotropyMap:ce,clearcoat:O,clearcoatMap:me,clearcoatNormalMap:nt,clearcoatRoughnessMap:ee,dispersion:Y,iridescence:Q,iridescenceMap:ge,iridescenceThicknessMap:Re,sheen:q,sheenColorMap:Ie,sheenRoughnessMap:xe,specularMap:et,specularColorMap:ze,specularIntensityMap:bt,transmission:Me,transmissionMap:L,thicknessMap:ae,gradientMap:G,opaque:E.transparent===!1&&E.blending===Cs&&E.alphaToCoverage===!1,alphaMap:K,alphaTest:de,alphaHash:he,combine:E.combine,mapUv:Rt&&x(E.map.channel),aoMapUv:N&&x(E.aoMap.channel),lightMapUv:Wn&&x(E.lightMap.channel),bumpMapUv:Ze&&x(E.bumpMap.channel),normalMapUv:Qe&&x(E.normalMap.channel),displacementMapUv:Ae&&x(E.displacementMap.channel),emissiveMapUv:Mt&&x(E.emissiveMap.channel),metalnessMapUv:Te&&x(E.metalnessMap.channel),roughnessMapUv:T&&x(E.roughnessMap.channel),anisotropyMapUv:ce&&x(E.anisotropyMap.channel),clearcoatMapUv:me&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:nt&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:xe&&x(E.sheenRoughnessMap.channel),specularMapUv:et&&x(E.specularMap.channel),specularColorMapUv:ze&&x(E.specularColorMap.channel),specularIntensityMapUv:bt&&x(E.specularIntensityMap.channel),transmissionMapUv:L&&x(E.transmissionMap.channel),thicknessMapUv:ae&&x(E.thicknessMap.channel),alphaMapUv:K&&x(E.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Qe||y),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Z.attributes.uv&&(Rt||K),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ce,skinning:B.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Xe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Rt&&E.map.isVideoTexture===!0&&$e.getTransfer(E.map.colorSpace)===ct,decodeVideoTextureEmissive:Mt&&E.emissiveMap.isVideoTexture===!0&&$e.getTransfer(E.emissiveMap.colorSpace)===ct,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===oi,flipSided:E.side===Tn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ke&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&E.extensions.multiDraw===!0||qe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ln.vertexUv1s=c.has(1),ln.vertexUv2s=c.has(2),ln.vertexUv3s=c.has(3),c.clear(),ln}function f(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let P in E.defines)M.push(P),M.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(_(M,E),v(M,E),M.push(n.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function _(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function v(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function b(E){let M=g[E.type],P;if(M){let H=Ci[M];P=Fs.clone(H.uniforms)}else P=E.uniforms;return P}function A(E,M){let P;for(let H=0,B=h.length;H<B;H++){let W=h[H];if(W.cacheKey===M){P=W,++P.usedTimes;break}}return P===void 0&&(P=new Tw(n,M,E,r),h.push(P)),P}function w(E){if(--E.usedTimes===0){let M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function R(E){l.remove(E)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:b,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:C}}function Cw(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Pw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function t0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function n0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,m,g,x,p){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},n[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=p),e++,f}function o(u,d,m,g,x,p){let f=a(u,d,m,g,x,p);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):t.push(f)}function l(u,d,m,g,x,p){let f=a(u,d,m,g,x,p);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||Pw),i.length>1&&i.sort(d||t0),s.length>1&&s.sort(d||t0)}function h(){for(let u=e,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Iw(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new n0,n.set(i,[a])):s>=r.length?(a=new n0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Lw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new se};break;case"SpotLight":t={position:new I,direction:new I,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new se,groundColor:new se};break;case"RectAreaLight":t={color:new se,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function Dw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var kw=0;function Uw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Nw(n){let e=new Lw,t=Dw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let s=new I,r=new Pe,a=new Pe;function o(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,g=0,x=0,p=0,f=0,_=0,v=0,b=0,A=0,w=0,R=0;c.sort(Uw);for(let E=0,M=c.length;E<M;E++){let P=c[E],H=P.color,B=P.intensity,W=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=H.r*B,u+=H.g*B,d+=H.b*B;else if(P.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(P.sh.coefficients[$],B);R++}else if(P.isDirectionalLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,V=t.get(P);V.shadowIntensity=ne.intensity,V.shadowBias=ne.bias,V.shadowNormalBias=ne.normalBias,V.shadowRadius=ne.radius,V.shadowMapSize=ne.mapSize,i.directionalShadow[m]=V,i.directionalShadowMap[m]=Z,i.directionalShadowMatrix[m]=P.shadow.matrix,_++}i.directional[m]=$,m++}else if(P.isSpotLight){let $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(H).multiplyScalar(B),$.distance=W,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[x]=$;let ne=P.shadow;if(P.map&&(i.spotLightMap[A]=P.map,A++,ne.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[x]=ne.matrix,P.castShadow){let V=t.get(P);V.shadowIntensity=ne.intensity,V.shadowBias=ne.bias,V.shadowNormalBias=ne.normalBias,V.shadowRadius=ne.radius,V.shadowMapSize=ne.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=Z,b++}x++}else if(P.isRectAreaLight){let $=e.get(P);$.color.copy(H).multiplyScalar(B),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=$,p++}else if(P.isPointLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let ne=P.shadow,V=t.get(P);V.shadowIntensity=ne.intensity,V.shadowBias=ne.bias,V.shadowNormalBias=ne.normalBias,V.shadowRadius=ne.radius,V.shadowMapSize=ne.mapSize,V.shadowCameraNear=ne.camera.near,V.shadowCameraFar=ne.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=$,g++}else if(P.isHemisphereLight){let $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(B),$.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[f]=$,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=re.LTC_FLOAT_1,i.rectAreaLTC2=re.LTC_FLOAT_2):(i.rectAreaLTC1=re.LTC_HALF_1,i.rectAreaLTC2=re.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==m||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==p||C.hemiLength!==f||C.numDirectionalShadows!==_||C.numPointShadows!==v||C.numSpotShadows!==b||C.numSpotMaps!==A||C.numLightProbes!==R)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=b+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,C.directionalLength=m,C.pointLength=g,C.spotLength=x,C.rectAreaLength=p,C.hemiLength=f,C.numDirectionalShadows=_,C.numPointShadows=v,C.numSpotShadows=b,C.numSpotMaps=A,C.numLightProbes=R,i.version=kw++)}function l(c,h){let u=0,d=0,m=0,g=0,x=0,p=h.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){let v=c[f];if(v.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),u++}else if(v.isSpotLight){let b=i.spot[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:i}}function i0(n){let e=new Nw(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Ow(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new i0(n),e.set(s,[o])):r>=a.length?(o=new i0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Od=class extends An{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Pv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fd=class extends An{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Fw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zw=`uniform sampler2D shadow_pass;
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
}`;function Bw(n,e,t){let i=new ko,s=new Se,r=new Se,a=new it,o=new Od({depthPacking:Iv}),l=new Fd,c={},h=t.maxTextureSize,u={[Li]:Tn,[Tn]:Li,[oi]:oi},d=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Fw,fragmentShader:zw}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Dt;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ye(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=T0;let f=this.type;this.render=function(w,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let E=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Ii),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let B=f!==Xi&&this.type===Xi,W=f===Xi&&this.type!==Xi;for(let Z=0,$=w.length;Z<$;Z++){let ne=w[Z],V=ne.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let oe=V.getFrameExtents();if(s.multiply(oe),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,V.mapSize.y=r.y)),V.map===null||B===!0||W===!0){let Ee=this.type!==Xi?{minFilter:Jt,magFilter:Jt}:{};V.map!==null&&V.map.dispose(),V.map=new sn(s.x,s.y,Ee),V.map.texture.name=ne.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let pe=V.getViewportCount();for(let Ee=0;Ee<pe;Ee++){let Xe=V.getViewport(Ee);a.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),H.viewport(a),V.updateMatrices(ne,Ee),i=V.getFrustum(),b(R,C,V.camera,ne,this.type)}V.isPointLightShadow!==!0&&this.type===Xi&&_(V,C),V.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(E,M,P)};function _(w,R){let C=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new sn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,C,d,x,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,C,m,x,null)}function v(w,R,C,E){let M=null,P=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=M.uuid,B=R.uuid,W=c[H];W===void 0&&(W={},c[H]=W);let Z=W[B];Z===void 0&&(Z=M.clone(),W[B]=Z,R.addEventListener("dispose",A)),M=Z}if(M.visible=R.visible,M.wireframe=R.wireframe,E===Xi?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let H=n.properties.get(M);H.light=C}return M}function b(w,R,C,E,M){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Xi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let B=e.update(w),W=w.material;if(Array.isArray(W)){let Z=B.groups;for(let $=0,ne=Z.length;$<ne;$++){let V=Z[$],oe=W[V.materialIndex];if(oe&&oe.visible){let pe=v(w,oe,E,M);w.onBeforeShadow(n,w,R,C,B,pe,V),n.renderBufferDirect(C,null,B,pe,w,V),w.onAfterShadow(n,w,R,C,B,pe,V)}}}else if(W.visible){let Z=v(w,W,E,M);w.onBeforeShadow(n,w,R,C,B,Z,null),n.renderBufferDirect(C,null,B,Z,w,null),w.onAfterShadow(n,w,R,C,B,Z,null)}}let H=w.children;for(let B=0,W=H.length;B<W;B++)b(H[B],R,C,E,M)}function A(w){w.target.removeEventListener("dispose",A);for(let C in c){let E=c[C],M=w.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}var Hw={[Wu]:$u,[Xu]:Yu,[qu]:Ku,[Aa]:ju,[$u]:Wu,[Yu]:Xu,[Ku]:qu,[ju]:Aa};function Gw(n,e){function t(){let L=!1,ae=new it,G=null,K=new it(0,0,0,0);return{setMask:function(de){G!==de&&!L&&(n.colorMask(de,de,de,de),G=de)},setLocked:function(de){L=de},setClear:function(de,he,ke,Ot,ln){ln===!0&&(de*=Ot,he*=Ot,ke*=Ot),ae.set(de,he,ke,Ot),K.equals(ae)===!1&&(n.clearColor(de,he,ke,Ot),K.copy(ae))},reset:function(){L=!1,G=null,K.set(-1,0,0,0)}}}function i(){let L=!1,ae=!1,G=null,K=null,de=null;return{setReversed:function(he){if(ae!==he){let ke=e.get("EXT_clip_control");ae?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);let Ot=de;de=null,this.setClear(Ot)}ae=he},getReversed:function(){return ae},setTest:function(he){he?le(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(he){G!==he&&!L&&(n.depthMask(he),G=he)},setFunc:function(he){if(ae&&(he=Hw[he]),K!==he){switch(he){case Wu:n.depthFunc(n.NEVER);break;case $u:n.depthFunc(n.ALWAYS);break;case Xu:n.depthFunc(n.LESS);break;case Aa:n.depthFunc(n.LEQUAL);break;case qu:n.depthFunc(n.EQUAL);break;case ju:n.depthFunc(n.GEQUAL);break;case Yu:n.depthFunc(n.GREATER);break;case Ku:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=he}},setLocked:function(he){L=he},setClear:function(he){de!==he&&(ae&&(he=1-he),n.clearDepth(he),de=he)},reset:function(){L=!1,G=null,K=null,de=null,ae=!1}}}function s(){let L=!1,ae=null,G=null,K=null,de=null,he=null,ke=null,Ot=null,ln=null;return{setTest:function(ht){L||(ht?le(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(ht){ae!==ht&&!L&&(n.stencilMask(ht),ae=ht)},setFunc:function(ht,ti,Oi){(G!==ht||K!==ti||de!==Oi)&&(n.stencilFunc(ht,ti,Oi),G=ht,K=ti,de=Oi)},setOp:function(ht,ti,Oi){(he!==ht||ke!==ti||Ot!==Oi)&&(n.stencilOp(ht,ti,Oi),he=ht,ke=ti,Ot=Oi)},setLocked:function(ht){L=ht},setClear:function(ht){ln!==ht&&(n.clearStencil(ht),ln=ht)},reset:function(){L=!1,ae=null,G=null,K=null,de=null,he=null,ke=null,Ot=null,ln=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,m=[],g=null,x=!1,p=null,f=null,_=null,v=null,b=null,A=null,w=null,R=new se(0,0,0),C=0,E=!1,M=null,P=null,H=null,B=null,W=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ne=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(V)[1]),$=ne>=1):V.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),$=ne>=2);let oe=null,pe={},Ee=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),ft=new it().fromArray(Ee),j=new it().fromArray(Xe);function ie(L,ae,G,K){let de=new Uint8Array(4),he=n.createTexture();n.bindTexture(L,he),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<G;ke++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(ae+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return he}let ye={};ye[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),ye[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ye[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(n.DEPTH_TEST),a.setFunc(Aa),Ze(!1),Qe(lg),le(n.CULL_FACE),N(Ii);function le(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Ce(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function De(L,ae){return u[L]!==ae?(n.bindFramebuffer(L,ae),u[L]=ae,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ae),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function qe(L,ae){let G=m,K=!1;if(L){G=d.get(ae),G===void 0&&(G=[],d.set(ae,G));let de=L.textures;if(G.length!==de.length||G[0]!==n.COLOR_ATTACHMENT0){for(let he=0,ke=de.length;he<ke;he++)G[he]=n.COLOR_ATTACHMENT0+he;G.length=de.length,K=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,K=!0);K&&n.drawBuffers(G)}function Rt(L){return g!==L?(n.useProgram(L),g=L,!0):!1}let tt={[wr]:n.FUNC_ADD,[av]:n.FUNC_SUBTRACT,[ov]:n.FUNC_REVERSE_SUBTRACT};tt[lv]=n.MIN,tt[cv]=n.MAX;let zt={[hv]:n.ZERO,[uv]:n.ONE,[dv]:n.SRC_COLOR,[Gu]:n.SRC_ALPHA,[bv]:n.SRC_ALPHA_SATURATE,[gv]:n.DST_COLOR,[pv]:n.DST_ALPHA,[fv]:n.ONE_MINUS_SRC_COLOR,[Vu]:n.ONE_MINUS_SRC_ALPHA,[xv]:n.ONE_MINUS_DST_COLOR,[mv]:n.ONE_MINUS_DST_ALPHA,[vv]:n.CONSTANT_COLOR,[_v]:n.ONE_MINUS_CONSTANT_COLOR,[yv]:n.CONSTANT_ALPHA,[Mv]:n.ONE_MINUS_CONSTANT_ALPHA};function N(L,ae,G,K,de,he,ke,Ot,ln,ht){if(L===Ii){x===!0&&(Ce(n.BLEND),x=!1);return}if(x===!1&&(le(n.BLEND),x=!0),L!==rv){if(L!==p||ht!==E){if((f!==wr||b!==wr)&&(n.blendEquation(n.FUNC_ADD),f=wr,b=wr),ht)switch(L){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tr:n.blendFunc(n.ONE,n.ONE);break;case cg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hg:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case cg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hg:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}_=null,v=null,A=null,w=null,R.set(0,0,0),C=0,p=L,E=ht}return}de=de||ae,he=he||G,ke=ke||K,(ae!==f||de!==b)&&(n.blendEquationSeparate(tt[ae],tt[de]),f=ae,b=de),(G!==_||K!==v||he!==A||ke!==w)&&(n.blendFuncSeparate(zt[G],zt[K],zt[he],zt[ke]),_=G,v=K,A=he,w=ke),(Ot.equals(R)===!1||ln!==C)&&(n.blendColor(Ot.r,Ot.g,Ot.b,ln),R.copy(Ot),C=ln),p=L,E=!1}function Wn(L,ae){L.side===oi?Ce(n.CULL_FACE):le(n.CULL_FACE);let G=L.side===Tn;ae&&(G=!G),Ze(G),L.blending===Cs&&L.transparent===!1?N(Ii):N(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let K=L.stencilWrite;o.setTest(K),K&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Mt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(L){M!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),M=L)}function Qe(L){L!==iv?(le(n.CULL_FACE),L!==P&&(L===lg?n.cullFace(n.BACK):L===sv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),P=L}function Ae(L){L!==H&&($&&n.lineWidth(L),H=L)}function Mt(L,ae,G){L?(le(n.POLYGON_OFFSET_FILL),(B!==ae||W!==G)&&(n.polygonOffset(ae,G),B=ae,W=G)):Ce(n.POLYGON_OFFSET_FILL)}function Te(L){L?le(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function T(L){L===void 0&&(L=n.TEXTURE0+Z-1),oe!==L&&(n.activeTexture(L),oe=L)}function y(L,ae,G){G===void 0&&(oe===null?G=n.TEXTURE0+Z-1:G=oe);let K=pe[G];K===void 0&&(K={type:void 0,texture:void 0},pe[G]=K),(K.type!==L||K.texture!==ae)&&(oe!==G&&(n.activeTexture(G),oe=G),n.bindTexture(L,ae||ye[L]),K.type=L,K.texture=ae)}function O(){let L=pe[oe];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ce(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ge(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ie(L){ft.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),ft.copy(L))}function xe(L){j.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),j.copy(L))}function et(L,ae){let G=c.get(ae);G===void 0&&(G=new WeakMap,c.set(ae,G));let K=G.get(L);K===void 0&&(K=n.getUniformBlockIndex(ae,L.name),G.set(L,K))}function ze(L,ae){let K=c.get(ae).get(L);l.get(ae)!==K&&(n.uniformBlockBinding(ae,K,L.__bindingPointIndex),l.set(ae,K))}function bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},oe=null,pe={},u={},d=new WeakMap,m=[],g=null,x=!1,p=null,f=null,_=null,v=null,b=null,A=null,w=null,R=new se(0,0,0),C=0,E=!1,M=null,P=null,H=null,B=null,W=null,ft.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Ce,bindFramebuffer:De,drawBuffers:qe,useProgram:Rt,setBlending:N,setMaterial:Wn,setFlipSided:Ze,setCullFace:Qe,setLineWidth:Ae,setPolygonOffset:Mt,setScissorTest:Te,activeTexture:T,bindTexture:y,unbindTexture:O,compressedTexImage2D:Y,compressedTexImage3D:Q,texImage2D:ge,texImage3D:Re,updateUBOMapping:et,uniformBlockBinding:ze,texStorage2D:nt,texStorage3D:ee,texSubImage2D:q,texSubImage3D:Me,compressedTexSubImage2D:ce,compressedTexSubImage3D:me,scissor:Ie,viewport:xe,reset:bt}}function s0(n,e,t,i){let s=Vw(i);switch(t){case I0:return n*e;case D0:return n*e;case k0:return n*e*2;case pf:return n*e/s.components*s.byteLength;case mf:return n*e/s.components*s.byteLength;case U0:return n*e*2/s.components*s.byteLength;case gf:return n*e*2/s.components*s.byteLength;case L0:return n*e*3/s.components*s.byteLength;case qn:return n*e*4/s.components*s.byteLength;case xf:return n*e*4/s.components*s.byteLength;case vc:case _c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yc:case Mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ed:case nd:return Math.max(n,16)*Math.max(e,8)/4;case Qu:case td:return Math.max(n,8)*Math.max(e,8)/2;case id:case sd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ad:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case od:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ld:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case cd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ud:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case dd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case fd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case pd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case md:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case gd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case bd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case vd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case wc:case _d:case yd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case N0:case Md:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wd:case Sd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vw(n){switch(n){case Ji:case R0:return{byteLength:1,components:1};case Io:case C0:case Fn:return{byteLength:2,components:1};case df:case ff:return{byteLength:2,components:4};case Ar:case uf:case ci:return{byteLength:4,components:1};case P0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Ww(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return m?new OffscreenCanvas(T,y):Lo("canvas")}function x(T,y,O){let Y=1,Q=Te(T);if((Q.width>O||Q.height>O)&&(Y=O/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let q=Math.floor(Y*Q.width),Me=Math.floor(Y*Q.height);u===void 0&&(u=g(q,Me));let ce=y?g(q,Me):u;return ce.width=q,ce.height=Me,ce.getContext("2d").drawImage(T,0,0,q,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+Me+")."),ce}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function p(T){return T.generateMipmaps}function f(T){n.generateMipmap(T)}function _(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(T,y,O,Y,Q=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=y;if(y===n.RED&&(O===n.FLOAT&&(q=n.R32F),O===n.HALF_FLOAT&&(q=n.R16F),O===n.UNSIGNED_BYTE&&(q=n.R8)),y===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.R8UI),O===n.UNSIGNED_SHORT&&(q=n.R16UI),O===n.UNSIGNED_INT&&(q=n.R32UI),O===n.BYTE&&(q=n.R8I),O===n.SHORT&&(q=n.R16I),O===n.INT&&(q=n.R32I)),y===n.RG&&(O===n.FLOAT&&(q=n.RG32F),O===n.HALF_FLOAT&&(q=n.RG16F),O===n.UNSIGNED_BYTE&&(q=n.RG8)),y===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RG8UI),O===n.UNSIGNED_SHORT&&(q=n.RG16UI),O===n.UNSIGNED_INT&&(q=n.RG32UI),O===n.BYTE&&(q=n.RG8I),O===n.SHORT&&(q=n.RG16I),O===n.INT&&(q=n.RG32I)),y===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGB8UI),O===n.UNSIGNED_SHORT&&(q=n.RGB16UI),O===n.UNSIGNED_INT&&(q=n.RGB32UI),O===n.BYTE&&(q=n.RGB8I),O===n.SHORT&&(q=n.RGB16I),O===n.INT&&(q=n.RGB32I)),y===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),O===n.UNSIGNED_INT&&(q=n.RGBA32UI),O===n.BYTE&&(q=n.RGBA8I),O===n.SHORT&&(q=n.RGBA16I),O===n.INT&&(q=n.RGBA32I)),y===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),y===n.RGBA){let Me=Q?sh:$e.getTransfer(Y);O===n.FLOAT&&(q=n.RGBA32F),O===n.HALF_FLOAT&&(q=n.RGBA16F),O===n.UNSIGNED_BYTE&&(q=Me===ct?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function b(T,y){let O;return T?y===null||y===Ar||y===Pa?O=n.DEPTH24_STENCIL8:y===ci?O=n.DEPTH32F_STENCIL8:y===Io&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ar||y===Pa?O=n.DEPTH_COMPONENT24:y===ci?O=n.DEPTH_COMPONENT32F:y===Io&&(O=n.DEPTH_COMPONENT16),O}function A(T,y){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==Jt&&T.minFilter!==fn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function w(T){let y=T.target;y.removeEventListener("dispose",w),C(y),y.isVideoTexture&&h.delete(y)}function R(T){let y=T.target;y.removeEventListener("dispose",R),M(y)}function C(T){let y=i.get(T);if(y.__webglInit===void 0)return;let O=T.source,Y=d.get(O);if(Y){let Q=Y[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(T),Object.keys(Y).length===0&&d.delete(O)}i.remove(T)}function E(T){let y=i.get(T);n.deleteTexture(y.__webglTexture);let O=T.source,Y=d.get(O);delete Y[y.__cacheKey],a.memory.textures--}function M(T){let y=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let Q=0;Q<y.__webglFramebuffer[Y].length;Q++)n.deleteFramebuffer(y.__webglFramebuffer[Y][Q]);else n.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)n.deleteFramebuffer(y.__webglFramebuffer[Y]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let O=T.textures;for(let Y=0,Q=O.length;Y<Q;Y++){let q=i.get(O[Y]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(O[Y])}i.remove(T)}let P=0;function H(){P=0}function B(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function W(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function Z(T,y){let O=i.get(T);if(T.isVideoTexture&&Ae(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){let Y=T.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(O,T,y);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+y)}function $(T,y){let O=i.get(T);if(T.version>0&&O.__version!==T.version){j(O,T,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+y)}function ne(T,y){let O=i.get(T);if(T.version>0&&O.__version!==T.version){j(O,T,y);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+y)}function V(T,y){let O=i.get(T);if(T.version>0&&O.__version!==T.version){ie(O,T,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+y)}let oe={[Ki]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[Po]:n.MIRRORED_REPEAT},pe={[Jt]:n.NEAREST,[hf]:n.NEAREST_MIPMAP_NEAREST,[_a]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[To]:n.LINEAR_MIPMAP_NEAREST,[Pi]:n.LINEAR_MIPMAP_LINEAR},Ee={[Dv]:n.NEVER,[zv]:n.ALWAYS,[kv]:n.LESS,[F0]:n.LEQUAL,[Uv]:n.EQUAL,[Fv]:n.GEQUAL,[Nv]:n.GREATER,[Ov]:n.NOTEQUAL};function Xe(T,y){if(y.type===ci&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===fn||y.magFilter===To||y.magFilter===_a||y.magFilter===Pi||y.minFilter===fn||y.minFilter===To||y.minFilter===_a||y.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,oe[y.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,oe[y.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,oe[y.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,pe[y.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,pe[y.minFilter]),y.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Ee[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Jt||y.minFilter!==_a&&y.minFilter!==Pi||y.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ft(T,y){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",w));let Y=y.source,Q=d.get(Y);Q===void 0&&(Q={},d.set(Y,Q));let q=W(y);if(q!==T.__cacheKey){Q[q]===void 0&&(Q[q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[q].usedTimes++;let Me=Q[T.__cacheKey];Me!==void 0&&(Q[T.__cacheKey].usedTimes--,Me.usedTimes===0&&E(y)),T.__cacheKey=q,T.__webglTexture=Q[q].texture}return O}function j(T,y,O){let Y=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=n.TEXTURE_3D);let Q=ft(T,y),q=y.source;t.bindTexture(Y,T.__webglTexture,n.TEXTURE0+O);let Me=i.get(q);if(q.version!==Me.__version||Q===!0){t.activeTexture(n.TEXTURE0+O);let ce=$e.getPrimaries($e.workingColorSpace),me=y.colorSpace===As?null:$e.getPrimaries(y.colorSpace),nt=y.colorSpace===As||ce===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let ee=x(y.image,!1,s.maxTextureSize);ee=Mt(y,ee);let ge=r.convert(y.format,y.colorSpace),Re=r.convert(y.type),Ie=v(y.internalFormat,ge,Re,y.colorSpace,y.isVideoTexture);Xe(Y,y);let xe,et=y.mipmaps,ze=y.isVideoTexture!==!0,bt=Me.__version===void 0||Q===!0,L=q.dataReady,ae=A(y,ee);if(y.isDepthTexture)Ie=b(y.format===Ia,y.type),bt&&(ze?t.texStorage2D(n.TEXTURE_2D,1,Ie,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,Ie,ee.width,ee.height,0,ge,Re,null));else if(y.isDataTexture)if(et.length>0){ze&&bt&&t.texStorage2D(n.TEXTURE_2D,ae,Ie,et[0].width,et[0].height);for(let G=0,K=et.length;G<K;G++)xe=et[G],ze?L&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,xe.width,xe.height,ge,Re,xe.data):t.texImage2D(n.TEXTURE_2D,G,Ie,xe.width,xe.height,0,ge,Re,xe.data);y.generateMipmaps=!1}else ze?(bt&&t.texStorage2D(n.TEXTURE_2D,ae,Ie,ee.width,ee.height),L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee.width,ee.height,ge,Re,ee.data)):t.texImage2D(n.TEXTURE_2D,0,Ie,ee.width,ee.height,0,ge,Re,ee.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ze&&bt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,Ie,et[0].width,et[0].height,ee.depth);for(let G=0,K=et.length;G<K;G++)if(xe=et[G],y.format!==qn)if(ge!==null)if(ze){if(L)if(y.layerUpdates.size>0){let de=s0(xe.width,xe.height,y.format,y.type);for(let he of y.layerUpdates){let ke=xe.data.subarray(he*de/xe.data.BYTES_PER_ELEMENT,(he+1)*de/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,he,xe.width,xe.height,1,ge,ke)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,xe.width,xe.height,ee.depth,ge,xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,G,Ie,xe.width,xe.height,ee.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?L&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,xe.width,xe.height,ee.depth,ge,Re,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,G,Ie,xe.width,xe.height,ee.depth,0,ge,Re,xe.data)}else{ze&&bt&&t.texStorage2D(n.TEXTURE_2D,ae,Ie,et[0].width,et[0].height);for(let G=0,K=et.length;G<K;G++)xe=et[G],y.format!==qn?ge!==null?ze?L&&t.compressedTexSubImage2D(n.TEXTURE_2D,G,0,0,xe.width,xe.height,ge,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,G,Ie,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?L&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,xe.width,xe.height,ge,Re,xe.data):t.texImage2D(n.TEXTURE_2D,G,Ie,xe.width,xe.height,0,ge,Re,xe.data)}else if(y.isDataArrayTexture)if(ze){if(bt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,Ie,ee.width,ee.height,ee.depth),L)if(y.layerUpdates.size>0){let G=s0(ee.width,ee.height,y.format,y.type);for(let K of y.layerUpdates){let de=ee.data.subarray(K*G/ee.data.BYTES_PER_ELEMENT,(K+1)*G/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,ee.width,ee.height,1,ge,Re,de)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ge,Re,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,ee.width,ee.height,ee.depth,0,ge,Re,ee.data);else if(y.isData3DTexture)ze?(bt&&t.texStorage3D(n.TEXTURE_3D,ae,Ie,ee.width,ee.height,ee.depth),L&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ge,Re,ee.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,ee.width,ee.height,ee.depth,0,ge,Re,ee.data);else if(y.isFramebufferTexture){if(bt)if(ze)t.texStorage2D(n.TEXTURE_2D,ae,Ie,ee.width,ee.height);else{let G=ee.width,K=ee.height;for(let de=0;de<ae;de++)t.texImage2D(n.TEXTURE_2D,de,Ie,G,K,0,ge,Re,null),G>>=1,K>>=1}}else if(et.length>0){if(ze&&bt){let G=Te(et[0]);t.texStorage2D(n.TEXTURE_2D,ae,Ie,G.width,G.height)}for(let G=0,K=et.length;G<K;G++)xe=et[G],ze?L&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,ge,Re,xe):t.texImage2D(n.TEXTURE_2D,G,Ie,ge,Re,xe);y.generateMipmaps=!1}else if(ze){if(bt){let G=Te(ee);t.texStorage2D(n.TEXTURE_2D,ae,Ie,G.width,G.height)}L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Re,ee)}else t.texImage2D(n.TEXTURE_2D,0,Ie,ge,Re,ee);p(y)&&f(Y),Me.__version=q.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function ie(T,y,O){if(y.image.length!==6)return;let Y=ft(T,y),Q=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+O);let q=i.get(Q);if(Q.version!==q.__version||Y===!0){t.activeTexture(n.TEXTURE0+O);let Me=$e.getPrimaries($e.workingColorSpace),ce=y.colorSpace===As?null:$e.getPrimaries(y.colorSpace),me=y.colorSpace===As||Me===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let nt=y.isCompressedTexture||y.image[0].isCompressedTexture,ee=y.image[0]&&y.image[0].isDataTexture,ge=[];for(let K=0;K<6;K++)!nt&&!ee?ge[K]=x(y.image[K],!0,s.maxCubemapSize):ge[K]=ee?y.image[K].image:y.image[K],ge[K]=Mt(y,ge[K]);let Re=ge[0],Ie=r.convert(y.format,y.colorSpace),xe=r.convert(y.type),et=v(y.internalFormat,Ie,xe,y.colorSpace),ze=y.isVideoTexture!==!0,bt=q.__version===void 0||Y===!0,L=Q.dataReady,ae=A(y,Re);Xe(n.TEXTURE_CUBE_MAP,y);let G;if(nt){ze&&bt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ae,et,Re.width,Re.height);for(let K=0;K<6;K++){G=ge[K].mipmaps;for(let de=0;de<G.length;de++){let he=G[de];y.format!==qn?Ie!==null?ze?L&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,0,0,he.width,he.height,Ie,he.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,et,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,0,0,he.width,he.height,Ie,xe,he.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,et,he.width,he.height,0,Ie,xe,he.data)}}}else{if(G=y.mipmaps,ze&&bt){G.length>0&&ae++;let K=Te(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ae,et,K.width,K.height)}for(let K=0;K<6;K++)if(ee){ze?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ge[K].width,ge[K].height,Ie,xe,ge[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,et,ge[K].width,ge[K].height,0,Ie,xe,ge[K].data);for(let de=0;de<G.length;de++){let ke=G[de].image[K].image;ze?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,0,0,ke.width,ke.height,Ie,xe,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,et,ke.width,ke.height,0,Ie,xe,ke.data)}}else{ze?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ie,xe,ge[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,et,Ie,xe,ge[K]);for(let de=0;de<G.length;de++){let he=G[de];ze?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,0,0,Ie,xe,he.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,et,Ie,xe,he.image[K])}}}p(y)&&f(n.TEXTURE_CUBE_MAP),q.__version=Q.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function ye(T,y,O,Y,Q,q){let Me=r.convert(O.format,O.colorSpace),ce=r.convert(O.type),me=v(O.internalFormat,Me,ce,O.colorSpace),nt=i.get(y),ee=i.get(O);if(ee.__renderTarget=y,!nt.__hasExternalTextures){let ge=Math.max(1,y.width>>q),Re=Math.max(1,y.height>>q);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,q,me,ge,Re,y.depth,0,Me,ce,null):t.texImage2D(Q,q,me,ge,Re,0,Me,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Qe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Q,ee.__webglTexture,0,Ze(y)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,Q,ee.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(T,y,O){if(n.bindRenderbuffer(n.RENDERBUFFER,T),y.depthBuffer){let Y=y.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,q=b(y.stencilBuffer,Q),Me=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=Ze(y);Qe(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,q,y.width,y.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,q,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,q,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,T)}else{let Y=y.textures;for(let Q=0;Q<Y.length;Q++){let q=Y[Q],Me=r.convert(q.format,q.colorSpace),ce=r.convert(q.type),me=v(q.internalFormat,Me,ce,q.colorSpace),nt=Ze(y);O&&Qe(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,me,y.width,y.height):Qe(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,me,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,me,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Z(y.depthTexture,0);let Q=Y.__webglTexture,q=Ze(y);if(y.depthTexture.format===Sa)Qe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(y.depthTexture.format===Ia)Qe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function De(T){let y=i.get(T),O=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let Y=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){let Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=Y}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ce(y.__webglFramebuffer,T)}else if(O){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=n.createRenderbuffer(),le(y.__webglDepthbuffer[Y],T,!1);else{let Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),le(y.__webglDepthbuffer,T,!1);else{let Y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(T,y,O){let Y=i.get(T);y!==void 0&&ye(Y.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&De(T)}function Rt(T){let y=T.texture,O=i.get(T),Y=i.get(y);T.addEventListener("dispose",R);let Q=T.textures,q=T.isWebGLCubeRenderTarget===!0,Me=Q.length>1;if(Me||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=y.version,a.memory.textures++),q){O.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[ce]=[];for(let me=0;me<y.mipmaps.length;me++)O.__webglFramebuffer[ce][me]=n.createFramebuffer()}else O.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let ce=0;ce<y.mipmaps.length;ce++)O.__webglFramebuffer[ce]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Me)for(let ce=0,me=Q.length;ce<me;ce++){let nt=i.get(Q[ce]);nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&Qe(T)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ce=0;ce<Q.length;ce++){let me=Q[ce];O.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ce]);let nt=r.convert(me.format,me.colorSpace),ee=r.convert(me.type),ge=v(me.internalFormat,nt,ee,me.colorSpace,T.isXRRenderTarget===!0),Re=Ze(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,ge,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,O.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),le(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,y);for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)ye(O.__webglFramebuffer[ce][me],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,me);else ye(O.__webglFramebuffer[ce],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);p(y)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let ce=0,me=Q.length;ce<me;ce++){let nt=Q[ce],ee=i.get(nt);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture),Xe(n.TEXTURE_2D,nt),ye(O.__webglFramebuffer,T,nt,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,0),p(nt)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ce=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,Y.__webglTexture),Xe(ce,y),y.mipmaps&&y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)ye(O.__webglFramebuffer[me],T,y,n.COLOR_ATTACHMENT0,ce,me);else ye(O.__webglFramebuffer,T,y,n.COLOR_ATTACHMENT0,ce,0);p(y)&&f(ce),t.unbindTexture()}T.depthBuffer&&De(T)}function tt(T){let y=T.textures;for(let O=0,Y=y.length;O<Y;O++){let Q=y[O];if(p(Q)){let q=_(T),Me=i.get(Q).__webglTexture;t.bindTexture(q,Me),f(q),t.unbindTexture()}}}let zt=[],N=[];function Wn(T){if(T.samples>0){if(Qe(T)===!1){let y=T.textures,O=T.width,Y=T.height,Q=n.COLOR_BUFFER_BIT,q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(T),ce=y.length>1;if(ce)for(let me=0;me<y.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let me=0;me<y.length;me++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[me]);let nt=i.get(y[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,nt,0)}n.blitFramebuffer(0,0,O,Y,0,0,O,Y,Q,n.NEAREST),l===!0&&(zt.length=0,N.length=0,zt.push(n.COLOR_ATTACHMENT0+me),T.depthBuffer&&T.resolveDepthBuffer===!1&&(zt.push(q),N.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let me=0;me<y.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,Me.__webglColorRenderbuffer[me]);let nt=i.get(y[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,nt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Ze(T){return Math.min(s.maxSamples,T.samples)}function Qe(T){let y=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ae(T){let y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function Mt(T,y){let O=T.colorSpace,Y=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==mn&&O!==As&&($e.getTransfer(O)===ct?(Y!==qn||Q!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function Te(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.setTexture2D=Z,this.setTexture2DArray=$,this.setTexture3D=ne,this.setTextureCube=V,this.rebindTextures=qe,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Wn,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Qe}function $w(n,e){function t(i,s=As){let r,a=$e.getTransfer(s);if(i===Ji)return n.UNSIGNED_BYTE;if(i===df)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ff)return n.UNSIGNED_SHORT_5_5_5_1;if(i===P0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===R0)return n.BYTE;if(i===C0)return n.SHORT;if(i===Io)return n.UNSIGNED_SHORT;if(i===uf)return n.INT;if(i===Ar)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===Fn)return n.HALF_FLOAT;if(i===I0)return n.ALPHA;if(i===L0)return n.RGB;if(i===qn)return n.RGBA;if(i===D0)return n.LUMINANCE;if(i===k0)return n.LUMINANCE_ALPHA;if(i===Sa)return n.DEPTH_COMPONENT;if(i===Ia)return n.DEPTH_STENCIL;if(i===pf)return n.RED;if(i===mf)return n.RED_INTEGER;if(i===U0)return n.RG;if(i===gf)return n.RG_INTEGER;if(i===xf)return n.RGBA_INTEGER;if(i===vc||i===_c||i===yc||i===Mc)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_c)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qu||i===ed||i===td||i===nd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Qu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ed)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===td)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===id||i===sd||i===rd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===id||i===sd)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ad||i===od||i===ld||i===cd||i===hd||i===ud||i===dd||i===fd||i===pd||i===md||i===gd||i===xd||i===bd||i===vd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ad)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===od)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ld)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ud)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===md)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wc||i===_d||i===yd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===wc)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_d)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===N0||i===Md||i===wd||i===Sd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Md)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var zd=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Tt=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xw={type:"move"},Co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),f=this._getHandJoint(c,x);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xw)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Tt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},qw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jw=`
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

}`,Bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Zt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ft({vertexShader:qw,fragmentShader:jw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hd=class extends Zi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null,x=new Bd,p=t.getContextAttributes(),f=null,_=null,v=[],b=[],A=new Se,w=null,R=new $t;R.viewport=new it;let C=new $t;C.viewport=new it;let E=[R,C],M=new zd,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ie=v[j];return ie===void 0&&(ie=new Co,v[j]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(j){let ie=v[j];return ie===void 0&&(ie=new Co,v[j]=ie),ie.getGripSpace()},this.getHand=function(j){let ie=v[j];return ie===void 0&&(ie=new Co,v[j]=ie),ie.getHandSpace()};function B(j){let ie=b.indexOf(j.inputSource);if(ie===-1)return;let ye=v[ie];ye!==void 0&&(ye.update(j.inputSource,j.frame,c||a),ye.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",Z);for(let j=0;j<v.length;j++){let ie=b[j];ie!==null&&(b[j]=null,v[j].disconnect(ie))}P=null,H=null,x.reset(),e.setRenderTarget(f),m=null,d=null,u=null,s=null,_=null,ft.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",W),s.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let ie={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new sn(m.framebufferWidth,m.framebufferHeight,{format:qn,type:Ji,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ie=null,ye=null,le=null;p.depth&&(le=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=p.stencil?Ia:Sa,ye=p.stencil?Pa:Ar);let Ce={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new sn(d.textureWidth,d.textureHeight,{format:qn,type:Ji,depthTexture:new Dc(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ft.setContext(s),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(j){for(let ie=0;ie<j.removed.length;ie++){let ye=j.removed[ie],le=b.indexOf(ye);le>=0&&(b[le]=null,v[le].disconnect(ye))}for(let ie=0;ie<j.added.length;ie++){let ye=j.added[ie],le=b.indexOf(ye);if(le===-1){for(let De=0;De<v.length;De++)if(De>=b.length){b.push(ye),le=De;break}else if(b[De]===null){b[De]=ye,le=De;break}if(le===-1)break}let Ce=v[le];Ce&&Ce.connect(ye)}}let $=new I,ne=new I;function V(j,ie,ye){$.setFromMatrixPosition(ie.matrixWorld),ne.setFromMatrixPosition(ye.matrixWorld);let le=$.distanceTo(ne),Ce=ie.projectionMatrix.elements,De=ye.projectionMatrix.elements,qe=Ce[14]/(Ce[10]-1),Rt=Ce[14]/(Ce[10]+1),tt=(Ce[9]+1)/Ce[5],zt=(Ce[9]-1)/Ce[5],N=(Ce[8]-1)/Ce[0],Wn=(De[8]+1)/De[0],Ze=qe*N,Qe=qe*Wn,Ae=le/(-N+Wn),Mt=Ae*-N;if(ie.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Mt),j.translateZ(Ae),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ce[10]===-1)j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Te=qe+Ae,T=Rt+Ae,y=Ze-Mt,O=Qe+(le-Mt),Y=tt*Rt/T*Te,Q=zt*Rt/T*Te;j.projectionMatrix.makePerspective(y,O,Y,Q,Te,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function oe(j,ie){ie===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ie.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ie=j.near,ye=j.far;x.texture!==null&&(x.depthNear>0&&(ie=x.depthNear),x.depthFar>0&&(ye=x.depthFar)),M.near=C.near=R.near=ie,M.far=C.far=R.far=ye,(P!==M.near||H!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,H=M.far),R.layers.mask=j.layers.mask|2,C.layers.mask=j.layers.mask|4,M.layers.mask=R.layers.mask|C.layers.mask;let le=j.parent,Ce=M.cameras;oe(M,le);for(let De=0;De<Ce.length;De++)oe(Ce[De],le);Ce.length===2?V(M,R,C):M.projectionMatrix.copy(R.projectionMatrix),pe(j,M,le)};function pe(j,ie,ye){ye===null?j.matrix.copy(ie.matrixWorld):(j.matrix.copy(ye.matrixWorld),j.matrix.invert(),j.matrix.multiply(ie.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ka*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Ee=null;function Xe(j,ie){if(h=ie.getViewerPose(c||a),g=ie,h!==null){let ye=h.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let le=!1;ye.length!==M.cameras.length&&(M.cameras.length=0,le=!0);for(let De=0;De<ye.length;De++){let qe=ye[De],Rt=null;if(m!==null)Rt=m.getViewport(qe);else{let zt=u.getViewSubImage(d,qe);Rt=zt.viewport,De===0&&(e.setRenderTargetTextures(_,zt.colorTexture,d.ignoreDepthValues?void 0:zt.depthStencilTexture),e.setRenderTarget(_))}let tt=E[De];tt===void 0&&(tt=new $t,tt.layers.enable(De),tt.viewport=new it,E[De]=tt),tt.matrix.fromArray(qe.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(qe.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),De===0&&(M.matrix.copy(tt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),le===!0&&M.cameras.push(tt)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){let De=u.getDepthInformation(ye[0]);De&&De.isValid&&De.texture&&x.init(e,De,s.renderState)}}for(let ye=0;ye<v.length;ye++){let le=b[ye],Ce=v[ye];le!==null&&Ce!==void 0&&Ce.update(le,ie,c||a)}Ee&&Ee(j,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}let ft=new W0;ft.setAnimationLoop(Xe),this.setAnimationLoop=function(j){Ee=j},this.dispose=function(){}}},yr=new Nn,Yw=new Pe;function Kw(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,V0(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,_,v,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,b)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),x(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?l(p,f,_,v):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Tn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Tn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let _=e.get(f),v=_.envMap,b=_.envMapRotation;v&&(p.envMap.value=v,yr.copy(b),yr.x*=-1,yr.y*=-1,yr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),p.envMapRotation.value.setFromMatrix4(Yw.makeRotationFromEuler(yr)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,_,v){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*_,p.scale.value=v*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,_){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Tn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function x(p,f){let _=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Jw(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let b=v.program;i.uniformBlockBinding(_,b)}function c(_,v){let b=s[_.id];b===void 0&&(g(_),b=h(_),s[_.id]=b,_.addEventListener("dispose",p));let A=v.program;i.updateUBOMapping(_,A);let w=e.render.frame;r[_.id]!==w&&(d(_),r[_.id]=w)}function h(_){let v=u();_.__bindingPointIndex=v;let b=n.createBuffer(),A=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,A,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,b),b}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=s[_.id],b=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,R=b.length;w<R;w++){let C=Array.isArray(b[w])?b[w]:[b[w]];for(let E=0,M=C.length;E<M;E++){let P=C[E];if(m(P,w,E,A)===!0){let H=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],W=0;for(let Z=0;Z<B.length;Z++){let $=B[Z],ne=x($);typeof $=="number"||typeof $=="boolean"?(P.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,H+W,P.__data)):$.isMatrix3?(P.__data[0]=$.elements[0],P.__data[1]=$.elements[1],P.__data[2]=$.elements[2],P.__data[3]=0,P.__data[4]=$.elements[3],P.__data[5]=$.elements[4],P.__data[6]=$.elements[5],P.__data[7]=0,P.__data[8]=$.elements[6],P.__data[9]=$.elements[7],P.__data[10]=$.elements[8],P.__data[11]=0):($.toArray(P.__data,W),W+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(_,v,b,A){let w=_.value,R=v+"_"+b;if(A[R]===void 0)return typeof w=="number"||typeof w=="boolean"?A[R]=w:A[R]=w.clone(),!0;{let C=A[R];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return A[R]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(_){let v=_.uniforms,b=0,A=16;for(let R=0,C=v.length;R<C;R++){let E=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,P=E.length;M<P;M++){let H=E[M],B=Array.isArray(H.value)?H.value:[H.value];for(let W=0,Z=B.length;W<Z;W++){let $=B[W],ne=x($),V=b%A,oe=V%ne.boundary,pe=V+oe;b+=oe,pe!==0&&A-pe<ne.storage&&(b+=A-pe),H.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=b,b+=ne.storage}}}let w=b%A;return w>0&&(b+=A-w),_.__size=b,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function p(_){let v=_.target;v.removeEventListener("dispose",p);let b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var kc=class{constructor(e={}){let{canvas:t=n_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),x=new Int32Array(4),p=null,f=null,_=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ct,this.toneMapping=Ps,this.toneMappingExposure=1;let b=this,A=!1,w=0,R=0,C=null,E=-1,M=null,P=new it,H=new it,B=null,W=new se(0),Z=0,$=t.width,ne=t.height,V=1,oe=null,pe=null,Ee=new it(0,0,$,ne),Xe=new it(0,0,$,ne),ft=!1,j=new ko,ie=!1,ye=!1,le=new Pe,Ce=new Pe,De=new I,qe=new it,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function zt(){return C===null?V:1}let N=i;function Wn(S,k){return t.getContext(S,k)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",he,!1),N===null){let k="webgl2";if(N=Wn(k,S),N===null)throw Wn(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ze,Qe,Ae,Mt,Te,T,y,O,Y,Q,q,Me,ce,me,nt,ee,ge,Re,Ie,xe,et,ze,bt,L;function ae(){Ze=new f1(N),Ze.init(),ze=new $w(N,Ze),Qe=new o1(N,Ze,e,ze),Ae=new Gw(N,Ze),Qe.reverseDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),Mt=new g1(N),Te=new Cw,T=new Ww(N,Ze,Ae,Te,Qe,ze,Mt),y=new c1(b),O=new d1(b),Y=new w_(N),bt=new r1(N,Y),Q=new p1(N,Y,Mt,bt),q=new b1(N,Q,Y,Mt),Ie=new x1(N,Qe,T),ee=new l1(Te),Me=new Rw(b,y,O,Ze,Qe,bt,ee),ce=new Kw(b,Te),me=new Iw,nt=new Ow(Ze),Re=new s1(b,y,O,Ae,q,m,l),ge=new Bw(b,q,Qe),L=new Jw(N,Mt,Qe,Ae),xe=new a1(N,Ze,Mt),et=new m1(N,Ze,Mt),Mt.programs=Me.programs,b.capabilities=Qe,b.extensions=Ze,b.properties=Te,b.renderLists=me,b.shadowMap=ge,b.state=Ae,b.info=Mt}ae();let G=new Hd(b,N);this.xr=G,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=Ze.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ze.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize($,ne,!1))},this.getSize=function(S){return S.set($,ne)},this.setSize=function(S,k,F=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=S,ne=k,t.width=Math.floor(S*V),t.height=Math.floor(k*V),F===!0&&(t.style.width=S+"px",t.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set($*V,ne*V).floor()},this.setDrawingBufferSize=function(S,k,F){$=S,ne=k,V=F,t.width=Math.floor(S*F),t.height=Math.floor(k*F),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(Ee)},this.setViewport=function(S,k,F,z){S.isVector4?Ee.set(S.x,S.y,S.z,S.w):Ee.set(S,k,F,z),Ae.viewport(P.copy(Ee).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(Xe)},this.setScissor=function(S,k,F,z){S.isVector4?Xe.set(S.x,S.y,S.z,S.w):Xe.set(S,k,F,z),Ae.scissor(H.copy(Xe).multiplyScalar(V).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(S){Ae.setScissorTest(ft=S)},this.setOpaqueSort=function(S){oe=S},this.setTransparentSort=function(S){pe=S},this.getClearColor=function(S){return S.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(S=!0,k=!0,F=!0){let z=0;if(S){let U=!1;if(C!==null){let te=C.texture.format;U=te===xf||te===gf||te===mf}if(U){let te=C.texture.type,ue=te===Ji||te===Ar||te===Io||te===Pa||te===df||te===ff,be=Re.getClearColor(),ve=Re.getClearAlpha(),Le=be.r,Ue=be.g,_e=be.b;ue?(g[0]=Le,g[1]=Ue,g[2]=_e,g[3]=ve,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=Le,x[1]=Ue,x[2]=_e,x[3]=ve,N.clearBufferiv(N.COLOR,0,x))}else z|=N.COLOR_BUFFER_BIT}k&&(z|=N.DEPTH_BUFFER_BIT),F&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",he,!1),me.dispose(),nt.dispose(),Te.dispose(),y.dispose(),O.dispose(),q.dispose(),bt.dispose(),L.dispose(),Me.dispose(),G.dispose(),G.removeEventListener("sessionstart",Nm),G.removeEventListener("sessionend",Om),lr.stop()};function K(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=Mt.autoReset,k=ge.enabled,F=ge.autoUpdate,z=ge.needsUpdate,U=ge.type;ae(),Mt.autoReset=S,ge.enabled=k,ge.autoUpdate=F,ge.needsUpdate=z,ge.type=U}function he(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ke(S){let k=S.target;k.removeEventListener("dispose",ke),Ot(k)}function Ot(S){ln(S),Te.remove(S)}function ln(S){let k=Te.get(S).programs;k!==void 0&&(k.forEach(function(F){Me.releaseProgram(F)}),S.isShaderMaterial&&Me.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,F,z,U,te){k===null&&(k=Rt);let ue=U.isMesh&&U.matrixWorld.determinant()<0,be=Tb(S,k,F,z,U);Ae.setMaterial(z,ue);let ve=F.index,Le=1;if(z.wireframe===!0){if(ve=Q.getWireframeAttribute(F),ve===void 0)return;Le=2}let Ue=F.drawRange,_e=F.attributes.position,rt=Ue.start*Le,vt=(Ue.start+Ue.count)*Le;te!==null&&(rt=Math.max(rt,te.start*Le),vt=Math.min(vt,(te.start+te.count)*Le)),ve!==null?(rt=Math.max(rt,0),vt=Math.min(vt,ve.count)):_e!=null&&(rt=Math.max(rt,0),vt=Math.min(vt,_e.count));let wt=vt-rt;if(wt<0||wt===1/0)return;bt.setup(U,z,be,F,ve);let En,ot=xe;if(ve!==null&&(En=Y.get(ve),ot=et,ot.setIndex(En)),U.isMesh)z.wireframe===!0?(Ae.setLineWidth(z.wireframeLinewidth*zt()),ot.setMode(N.LINES)):ot.setMode(N.TRIANGLES);else if(U.isLine){let we=z.linewidth;we===void 0&&(we=1),Ae.setLineWidth(we*zt()),U.isLineSegments?ot.setMode(N.LINES):U.isLineLoop?ot.setMode(N.LINE_LOOP):ot.setMode(N.LINE_STRIP)}else U.isPoints?ot.setMode(N.POINTS):U.isSprite&&ot.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ot.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ze.get("WEBGL_multi_draw"))ot.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let we=U._multiDrawStarts,Fi=U._multiDrawCounts,lt=U._multiDrawCount,ni=ve?Y.get(ve).bytesPerElement:1,jr=Te.get(z).currentProgram.getUniforms();for(let Pn=0;Pn<lt;Pn++)jr.setValue(N,"_gl_DrawID",Pn),ot.render(we[Pn]/ni,Fi[Pn])}else if(U.isInstancedMesh)ot.renderInstances(rt,wt,U.count);else if(F.isInstancedBufferGeometry){let we=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Fi=Math.min(F.instanceCount,we);ot.renderInstances(rt,wt,Fi)}else ot.render(rt,wt)};function ht(S,k,F){S.transparent===!0&&S.side===oi&&S.forceSinglePass===!1?(S.side=Tn,S.needsUpdate=!0,kl(S,k,F),S.side=Li,S.needsUpdate=!0,kl(S,k,F),S.side=oi):kl(S,k,F)}this.compile=function(S,k,F=null){F===null&&(F=S),f=nt.get(F),f.init(k),v.push(f),F.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),S!==F&&S.traverseVisible(function(U){U.isLight&&U.layers.test(k.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();let z=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let te=U.material;if(te)if(Array.isArray(te))for(let ue=0;ue<te.length;ue++){let be=te[ue];ht(be,F,U),z.add(be)}else ht(te,F,U),z.add(te)}),v.pop(),f=null,z},this.compileAsync=function(S,k,F=null){let z=this.compile(S,k,F);return new Promise(U=>{function te(){if(z.forEach(function(ue){Te.get(ue).currentProgram.isReady()&&z.delete(ue)}),z.size===0){U(S);return}setTimeout(te,10)}Ze.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let ti=null;function Oi(S){ti&&ti(S)}function Nm(){lr.stop()}function Om(){lr.start()}let lr=new W0;lr.setAnimationLoop(Oi),typeof self<"u"&&lr.setContext(self),this.setAnimationLoop=function(S){ti=S,G.setAnimationLoop(S),S===null?lr.stop():lr.start()},G.addEventListener("sessionstart",Nm),G.addEventListener("sessionend",Om),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(k),k=G.getCamera()),S.isScene===!0&&S.onBeforeRender(b,S,k,C),f=nt.get(S,v.length),f.init(k),v.push(f),Ce.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),j.setFromProjectionMatrix(Ce),ye=this.localClippingEnabled,ie=ee.init(this.clippingPlanes,ye),p=me.get(S,_.length),p.init(),_.push(p),G.enabled===!0&&G.isPresenting===!0){let te=b.xr.getDepthSensingMesh();te!==null&&qh(te,k,-1/0,b.sortObjects)}qh(S,k,0,b.sortObjects),p.finish(),b.sortObjects===!0&&p.sort(oe,pe),tt=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,tt&&Re.addToRenderList(p,S),this.info.render.frame++,ie===!0&&ee.beginShadows();let F=f.state.shadowsArray;ge.render(F,S,k),ie===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=p.opaque,U=p.transmissive;if(f.setupLights(),k.isArrayCamera){let te=k.cameras;if(U.length>0)for(let ue=0,be=te.length;ue<be;ue++){let ve=te[ue];zm(z,U,S,ve)}tt&&Re.render(S);for(let ue=0,be=te.length;ue<be;ue++){let ve=te[ue];Fm(p,S,ve,ve.viewport)}}else U.length>0&&zm(z,U,S,k),tt&&Re.render(S),Fm(p,S,k);C!==null&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(b,S,k),bt.resetDefaultState(),E=-1,M=null,v.pop(),v.length>0?(f=v[v.length-1],ie===!0&&ee.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function qh(S,k,F,z){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)F=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||j.intersectsSprite(S)){z&&qe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ce);let ue=q.update(S),be=S.material;be.visible&&p.push(S,ue,be,F,qe.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||j.intersectsObject(S))){let ue=q.update(S),be=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),qe.copy(S.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),qe.copy(ue.boundingSphere.center)),qe.applyMatrix4(S.matrixWorld).applyMatrix4(Ce)),Array.isArray(be)){let ve=ue.groups;for(let Le=0,Ue=ve.length;Le<Ue;Le++){let _e=ve[Le],rt=be[_e.materialIndex];rt&&rt.visible&&p.push(S,ue,rt,F,qe.z,_e)}}else be.visible&&p.push(S,ue,be,F,qe.z,null)}}let te=S.children;for(let ue=0,be=te.length;ue<be;ue++)qh(te[ue],k,F,z)}function Fm(S,k,F,z){let U=S.opaque,te=S.transmissive,ue=S.transparent;f.setupLightsView(F),ie===!0&&ee.setGlobalState(b.clippingPlanes,F),z&&Ae.viewport(P.copy(z)),U.length>0&&Dl(U,k,F),te.length>0&&Dl(te,k,F),ue.length>0&&Dl(ue,k,F),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function zm(S,k,F,z){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[z.id]===void 0&&(f.state.transmissionRenderTarget[z.id]=new sn(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float")?Fn:Ji,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let te=f.state.transmissionRenderTarget[z.id],ue=z.viewport||P;te.setSize(ue.z,ue.w);let be=b.getRenderTarget();b.setRenderTarget(te),b.getClearColor(W),Z=b.getClearAlpha(),Z<1&&b.setClearColor(16777215,.5),b.clear(),tt&&Re.render(F);let ve=b.toneMapping;b.toneMapping=Ps;let Le=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),f.setupLightsView(z),ie===!0&&ee.setGlobalState(b.clippingPlanes,z),Dl(S,F,z),T.updateMultisampleRenderTarget(te),T.updateRenderTargetMipmap(te),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let _e=0,rt=k.length;_e<rt;_e++){let vt=k[_e],wt=vt.object,En=vt.geometry,ot=vt.material,we=vt.group;if(ot.side===oi&&wt.layers.test(z.layers)){let Fi=ot.side;ot.side=Tn,ot.needsUpdate=!0,Bm(wt,F,z,En,ot,we),ot.side=Fi,ot.needsUpdate=!0,Ue=!0}}Ue===!0&&(T.updateMultisampleRenderTarget(te),T.updateRenderTargetMipmap(te))}b.setRenderTarget(be),b.setClearColor(W,Z),Le!==void 0&&(z.viewport=Le),b.toneMapping=ve}function Dl(S,k,F){let z=k.isScene===!0?k.overrideMaterial:null;for(let U=0,te=S.length;U<te;U++){let ue=S[U],be=ue.object,ve=ue.geometry,Le=z===null?ue.material:z,Ue=ue.group;be.layers.test(F.layers)&&Bm(be,k,F,ve,Le,Ue)}}function Bm(S,k,F,z,U,te){S.onBeforeRender(b,k,F,z,U,te),S.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(b,k,F,z,S,te),U.transparent===!0&&U.side===oi&&U.forceSinglePass===!1?(U.side=Tn,U.needsUpdate=!0,b.renderBufferDirect(F,k,z,U,S,te),U.side=Li,U.needsUpdate=!0,b.renderBufferDirect(F,k,z,U,S,te),U.side=oi):b.renderBufferDirect(F,k,z,U,S,te),S.onAfterRender(b,k,F,z,U,te)}function kl(S,k,F){k.isScene!==!0&&(k=Rt);let z=Te.get(S),U=f.state.lights,te=f.state.shadowsArray,ue=U.state.version,be=Me.getParameters(S,U.state,te,k,F),ve=Me.getProgramCacheKey(be),Le=z.programs;z.environment=S.isMeshStandardMaterial?k.environment:null,z.fog=k.fog,z.envMap=(S.isMeshStandardMaterial?O:y).get(S.envMap||z.environment),z.envMapRotation=z.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Le===void 0&&(S.addEventListener("dispose",ke),Le=new Map,z.programs=Le);let Ue=Le.get(ve);if(Ue!==void 0){if(z.currentProgram===Ue&&z.lightsStateVersion===ue)return Gm(S,be),Ue}else be.uniforms=Me.getUniforms(S),S.onBeforeCompile(be,b),Ue=Me.acquireProgram(be,ve),Le.set(ve,Ue),z.uniforms=be.uniforms;let _e=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(_e.clippingPlanes=ee.uniform),Gm(S,be),z.needsLights=Rb(S),z.lightsStateVersion=ue,z.needsLights&&(_e.ambientLightColor.value=U.state.ambient,_e.lightProbe.value=U.state.probe,_e.directionalLights.value=U.state.directional,_e.directionalLightShadows.value=U.state.directionalShadow,_e.spotLights.value=U.state.spot,_e.spotLightShadows.value=U.state.spotShadow,_e.rectAreaLights.value=U.state.rectArea,_e.ltc_1.value=U.state.rectAreaLTC1,_e.ltc_2.value=U.state.rectAreaLTC2,_e.pointLights.value=U.state.point,_e.pointLightShadows.value=U.state.pointShadow,_e.hemisphereLights.value=U.state.hemi,_e.directionalShadowMap.value=U.state.directionalShadowMap,_e.directionalShadowMatrix.value=U.state.directionalShadowMatrix,_e.spotShadowMap.value=U.state.spotShadowMap,_e.spotLightMatrix.value=U.state.spotLightMatrix,_e.spotLightMap.value=U.state.spotLightMap,_e.pointShadowMap.value=U.state.pointShadowMap,_e.pointShadowMatrix.value=U.state.pointShadowMatrix),z.currentProgram=Ue,z.uniformsList=null,Ue}function Hm(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=Ta.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Gm(S,k){let F=Te.get(S);F.outputColorSpace=k.outputColorSpace,F.batching=k.batching,F.batchingColor=k.batchingColor,F.instancing=k.instancing,F.instancingColor=k.instancingColor,F.instancingMorph=k.instancingMorph,F.skinning=k.skinning,F.morphTargets=k.morphTargets,F.morphNormals=k.morphNormals,F.morphColors=k.morphColors,F.morphTargetsCount=k.morphTargetsCount,F.numClippingPlanes=k.numClippingPlanes,F.numIntersection=k.numClipIntersection,F.vertexAlphas=k.vertexAlphas,F.vertexTangents=k.vertexTangents,F.toneMapping=k.toneMapping}function Tb(S,k,F,z,U){k.isScene!==!0&&(k=Rt),T.resetTextureUnits();let te=k.fog,ue=z.isMeshStandardMaterial?k.environment:null,be=C===null?b.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:mn,ve=(z.isMeshStandardMaterial?O:y).get(z.envMap||ue),Le=z.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Ue=!!F.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),_e=!!F.morphAttributes.position,rt=!!F.morphAttributes.normal,vt=!!F.morphAttributes.color,wt=Ps;z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(wt=b.toneMapping);let En=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ot=En!==void 0?En.length:0,we=Te.get(z),Fi=f.state.lights;if(ie===!0&&(ye===!0||S!==M)){let $n=S===M&&z.id===E;ee.setState(z,S,$n)}let lt=!1;z.version===we.__version?(we.needsLights&&we.lightsStateVersion!==Fi.state.version||we.outputColorSpace!==be||U.isBatchedMesh&&we.batching===!1||!U.isBatchedMesh&&we.batching===!0||U.isBatchedMesh&&we.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&we.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&we.instancing===!1||!U.isInstancedMesh&&we.instancing===!0||U.isSkinnedMesh&&we.skinning===!1||!U.isSkinnedMesh&&we.skinning===!0||U.isInstancedMesh&&we.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&we.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&we.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&we.instancingMorph===!1&&U.morphTexture!==null||we.envMap!==ve||z.fog===!0&&we.fog!==te||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ee.numPlanes||we.numIntersection!==ee.numIntersection)||we.vertexAlphas!==Le||we.vertexTangents!==Ue||we.morphTargets!==_e||we.morphNormals!==rt||we.morphColors!==vt||we.toneMapping!==wt||we.morphTargetsCount!==ot)&&(lt=!0):(lt=!0,we.__version=z.version);let ni=we.currentProgram;lt===!0&&(ni=kl(z,k,U));let jr=!1,Pn=!1,io=!1,St=ni.getUniforms(),wi=we.uniforms;if(Ae.useProgram(ni.program)&&(jr=!0,Pn=!0,io=!0),z.id!==E&&(E=z.id,Pn=!0),jr||M!==S){Ae.buffers.depth.getReversed()?(le.copy(S.projectionMatrix),s_(le),r_(le),St.setValue(N,"projectionMatrix",le)):St.setValue(N,"projectionMatrix",S.projectionMatrix),St.setValue(N,"viewMatrix",S.matrixWorldInverse);let ps=St.map.cameraPosition;ps!==void 0&&ps.setValue(N,De.setFromMatrixPosition(S.matrixWorld)),Qe.logarithmicDepthBuffer&&St.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&St.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Pn=!0,io=!0)}if(U.isSkinnedMesh){St.setOptional(N,U,"bindMatrix"),St.setOptional(N,U,"bindMatrixInverse");let $n=U.skeleton;$n&&($n.boneTexture===null&&$n.computeBoneTexture(),St.setValue(N,"boneTexture",$n.boneTexture,T))}U.isBatchedMesh&&(St.setOptional(N,U,"batchingTexture"),St.setValue(N,"batchingTexture",U._matricesTexture,T),St.setOptional(N,U,"batchingIdTexture"),St.setValue(N,"batchingIdTexture",U._indirectTexture,T),St.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&St.setValue(N,"batchingColorTexture",U._colorsTexture,T));let so=F.morphAttributes;if((so.position!==void 0||so.normal!==void 0||so.color!==void 0)&&Ie.update(U,F,ni),(Pn||we.receiveShadow!==U.receiveShadow)&&(we.receiveShadow=U.receiveShadow,St.setValue(N,"receiveShadow",U.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(wi.envMap.value=ve,wi.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&k.environment!==null&&(wi.envMapIntensity.value=k.environmentIntensity),Pn&&(St.setValue(N,"toneMappingExposure",b.toneMappingExposure),we.needsLights&&Ab(wi,io),te&&z.fog===!0&&ce.refreshFogUniforms(wi,te),ce.refreshMaterialUniforms(wi,z,V,ne,f.state.transmissionRenderTarget[S.id]),Ta.upload(N,Hm(we),wi,T)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ta.upload(N,Hm(we),wi,T),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&St.setValue(N,"center",U.center),St.setValue(N,"modelViewMatrix",U.modelViewMatrix),St.setValue(N,"normalMatrix",U.normalMatrix),St.setValue(N,"modelMatrix",U.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let $n=z.uniformsGroups;for(let ps=0,ms=$n.length;ps<ms;ps++){let Vm=$n[ps];L.update(Vm,ni),L.bind(Vm,ni)}}return ni}function Ab(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function Rb(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,k,F){Te.get(S.texture).__webglTexture=k,Te.get(S.depthTexture).__webglTexture=F;let z=Te.get(S);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=F===void 0,z.__autoAllocateDepthBuffer||Ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,k){let F=Te.get(S);F.__webglFramebuffer=k,F.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,F=0){C=S,w=k,R=F;let z=!0,U=null,te=!1,ue=!1;if(S){let ve=Te.get(S);if(ve.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(N.FRAMEBUFFER,null),z=!1;else if(ve.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(ve.__hasExternalTextures)T.rebindTextures(S,Te.get(S.texture).__webglTexture,Te.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let _e=S.depthTexture;if(ve.__boundDepthTexture!==_e){if(_e!==null&&Te.has(_e)&&(S.width!==_e.image.width||S.height!==_e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}let Le=S.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ue=!0);let Ue=Te.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ue[k])?U=Ue[k][F]:U=Ue[k],te=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?U=Te.get(S).__webglMultisampledFramebuffer:Array.isArray(Ue)?U=Ue[F]:U=Ue,P.copy(S.viewport),H.copy(S.scissor),B=S.scissorTest}else P.copy(Ee).multiplyScalar(V).floor(),H.copy(Xe).multiplyScalar(V).floor(),B=ft;if(Ae.bindFramebuffer(N.FRAMEBUFFER,U)&&z&&Ae.drawBuffers(S,U),Ae.viewport(P),Ae.scissor(H),Ae.setScissorTest(B),te){let ve=Te.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,ve.__webglTexture,F)}else if(ue){let ve=Te.get(S.texture),Le=k||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,ve.__webglTexture,F||0,Le)}E=-1},this.readRenderTargetPixels=function(S,k,F,z,U,te,ue){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ue!==void 0&&(be=be[ue]),be){Ae.bindFramebuffer(N.FRAMEBUFFER,be);try{let ve=S.texture,Le=ve.format,Ue=ve.type;if(!Qe.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qe.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-z&&F>=0&&F<=S.height-U&&N.readPixels(k,F,z,U,ze.convert(Le),ze.convert(Ue),te)}finally{let ve=C!==null?Te.get(C).__webglFramebuffer:null;Ae.bindFramebuffer(N.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(S,k,F,z,U,te,ue){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ue!==void 0&&(be=be[ue]),be){let ve=S.texture,Le=ve.format,Ue=ve.type;if(!Qe.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qe.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=S.width-z&&F>=0&&F<=S.height-U){Ae.bindFramebuffer(N.FRAMEBUFFER,be);let _e=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,_e),N.bufferData(N.PIXEL_PACK_BUFFER,te.byteLength,N.STREAM_READ),N.readPixels(k,F,z,U,ze.convert(Le),ze.convert(Ue),0);let rt=C!==null?Te.get(C).__webglFramebuffer:null;Ae.bindFramebuffer(N.FRAMEBUFFER,rt);let vt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await i_(N,vt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,_e),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,te),N.deleteBuffer(_e),N.deleteSync(vt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,k=null,F=0){S.isTexture!==!0&&(So("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,S=arguments[1]);let z=Math.pow(2,-F),U=Math.floor(S.image.width*z),te=Math.floor(S.image.height*z),ue=k!==null?k.x:0,be=k!==null?k.y:0;T.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,F,0,0,ue,be,U,te),Ae.unbindTexture()},this.copyTextureToTexture=function(S,k,F=null,z=null,U=0){S.isTexture!==!0&&(So("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,S=arguments[1],k=arguments[2],U=arguments[3]||0,F=null);let te,ue,be,ve,Le,Ue,_e,rt,vt,wt=S.isCompressedTexture?S.mipmaps[U]:S.image;F!==null?(te=F.max.x-F.min.x,ue=F.max.y-F.min.y,be=F.isBox3?F.max.z-F.min.z:1,ve=F.min.x,Le=F.min.y,Ue=F.isBox3?F.min.z:0):(te=wt.width,ue=wt.height,be=wt.depth||1,ve=0,Le=0,Ue=0),z!==null?(_e=z.x,rt=z.y,vt=z.z):(_e=0,rt=0,vt=0);let En=ze.convert(k.format),ot=ze.convert(k.type),we;k.isData3DTexture?(T.setTexture3D(k,0),we=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(T.setTexture2DArray(k,0),we=N.TEXTURE_2D_ARRAY):(T.setTexture2D(k,0),we=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let Fi=N.getParameter(N.UNPACK_ROW_LENGTH),lt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ni=N.getParameter(N.UNPACK_SKIP_PIXELS),jr=N.getParameter(N.UNPACK_SKIP_ROWS),Pn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,wt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,wt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ve),N.pixelStorei(N.UNPACK_SKIP_ROWS,Le),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ue);let io=S.isDataArrayTexture||S.isData3DTexture,St=k.isDataArrayTexture||k.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let wi=Te.get(S),so=Te.get(k),$n=Te.get(wi.__renderTarget),ps=Te.get(so.__renderTarget);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,$n.__webglFramebuffer),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,ps.__webglFramebuffer);for(let ms=0;ms<be;ms++)io&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Te.get(S).__webglTexture,U,Ue+ms),S.isDepthTexture?(St&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Te.get(k).__webglTexture,U,vt+ms),N.blitFramebuffer(ve,Le,te,ue,_e,rt,te,ue,N.DEPTH_BUFFER_BIT,N.NEAREST)):St?N.copyTexSubImage3D(we,U,_e,rt,vt+ms,ve,Le,te,ue):N.copyTexSubImage2D(we,U,_e,rt,vt+ms,ve,Le,te,ue);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else St?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(we,U,_e,rt,vt,te,ue,be,En,ot,wt.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(we,U,_e,rt,vt,te,ue,be,En,wt.data):N.texSubImage3D(we,U,_e,rt,vt,te,ue,be,En,ot,wt):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,_e,rt,te,ue,En,ot,wt.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,_e,rt,wt.width,wt.height,En,wt.data):N.texSubImage2D(N.TEXTURE_2D,U,_e,rt,te,ue,En,ot,wt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Fi),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,lt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ni),N.pixelStorei(N.UNPACK_SKIP_ROWS,jr),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Pn),U===0&&k.generateMipmaps&&N.generateMipmap(we),Ae.unbindTexture()},this.copyTextureToTexture3D=function(S,k,F=null,z=null,U=0){return S.isTexture!==!0&&(So("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,z=arguments[1]||null,S=arguments[2],k=arguments[3],U=arguments[4]||0),So('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,k,F,z,U)},this.initRenderTarget=function(S){Te.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),Ae.unbindTexture()},this.resetState=function(){w=0,R=0,C=null,Ae.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var Uc=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new se(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Nc=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Uo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ed,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new I,No=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=li(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ut(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=li(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=li(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=li(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=li(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var r0=new I,a0=new it,o0=new it,Zw=new I,l0=new Pe,dc=new I,Ou=new Un,c0=new Pe,Fu=new Rr,Oc=class extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ug,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new It),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,dc),this.boundingBox.expandByPoint(dc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,dc),this.boundingSphere.expandByPoint(dc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ou.copy(this.boundingSphere),Ou.applyMatrix4(s),e.ray.intersectsSphere(Ou)!==!1&&(c0.copy(s).invert(),Fu.copy(e.ray).applyMatrix4(c0),!(this.boundingBox!==null&&Fu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Fu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ug?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Tv?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;a0.fromBufferAttribute(s.attributes.skinIndex,e),o0.fromBufferAttribute(s.attributes.skinWeight,e),r0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=o0.getComponent(r);if(a!==0){let o=a0.getComponent(r);l0.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Zw.copy(r0).applyMatrix4(l0),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Oo=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fc=class extends Zt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Jt,h=Jt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},h0=new Pe,Qw=new Pe,zc=class n{constructor(e=[],t=[]){this.uuid=hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Pe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Qw;h0.multiplyMatrices(o,t[r]),h0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Fc(t,e,e,qn,ci);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Oo),this.bones.push(a),this.boneInverses.push(new Pe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Di=class extends Pt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},va=new Pe,u0=new Pe,fc=[],d0=new It,eS=new Pe,_o=new Ye,yo=new Un,Mn=class extends Ye{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,eS)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new It),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,va),d0.copy(e.boundingBox).applyMatrix4(va),this.boundingBox.union(d0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,va),yo.copy(e.boundingSphere).applyMatrix4(va),this.boundingSphere.union(yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(i),e.ray.intersectsSphere(yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,va),u0.multiplyMatrices(i,va),_o.matrixWorld=u0,_o.raycast(e,fc);for(let a=0,o=fc.length;a<o;a++){let l=fc[a];l.instanceId=r,l.object=this,t.push(l)}fc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fc(new Float32Array(s*this.count),s,this.count,pf,ci));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Pr=class extends An{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bc=new I,Hc=new I,f0=new Pe,Mo=new Rr,pc=new Un,zu=new I,p0=new I,Ls=class extends Lt{constructor(e=new Dt,t=new Pr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Bc.fromBufferAttribute(t,s-1),Hc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Bc.distanceTo(Hc);e.setAttribute("lineDistance",new xt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pc.copy(i.boundingSphere),pc.applyMatrix4(s),pc.radius+=r,e.ray.intersectsSphere(pc)===!1)return;f0.copy(s).invert(),Mo.copy(e.ray).applyMatrix4(f0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=m,p=g-1;x<p;x+=c){let f=h.getX(x),_=h.getX(x+1),v=mc(this,e,Mo,l,f,_);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(m),f=mc(this,e,Mo,l,x,p);f&&t.push(f)}}else{let m=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=m,p=g-1;x<p;x+=c){let f=mc(this,e,Mo,l,x,x+1);f&&t.push(f)}if(this.isLineLoop){let x=mc(this,e,Mo,l,g-1,m);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mc(n,e,t,i,s,r){let a=n.geometry.attributes.position;if(Bc.fromBufferAttribute(a,s),Hc.fromBufferAttribute(a,r),t.distanceSqToSegment(Bc,Hc,zu,p0)>i)return;zu.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(zu);if(!(l<e.near||l>e.far))return{distance:l,point:p0.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var m0=new I,g0=new I,Gc=class extends Ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)m0.fromBufferAttribute(t,s),g0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+m0.distanceTo(g0);e.setAttribute("lineDistance",new xt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Vc=class extends Ls{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fo=class extends An{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},x0=new Pe,Gd=new Rr,gc=new Un,xc=new I,Wc=class extends Lt{constructor(e=new Dt,t=new Fo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gc.copy(i.boundingSphere),gc.applyMatrix4(s),gc.radius+=r,e.ray.intersectsSphere(gc)===!1)return;x0.copy(s).invert(),Gd.copy(e.ray).applyMatrix4(x0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let g=d,x=m;g<x;g++){let p=c.getX(g);xc.fromBufferAttribute(u,p),b0(xc,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let g=d,x=m;g<x;g++)xc.fromBufferAttribute(u,g),b0(xc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function b0(n,e,t,i,s,r,a){let o=Gd.distanceSqToPoint(n);if(o<t){let l=new I;Gd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var zo=class extends Zt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Na=class n extends Dt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new Se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let m=i+u/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bo=class n extends Dt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],g=0,x=[],p=i/2,f=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new xt(u,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(m,2));function _(){let b=new I,A=new I,w=0,R=(t-e)/i;for(let C=0;C<=r;C++){let E=[],M=C/r,P=M*(t-e)+e;for(let H=0;H<=s;H++){let B=H/s,W=B*l+o,Z=Math.sin(W),$=Math.cos(W);A.x=P*Z,A.y=-M*i+p,A.z=P*$,u.push(A.x,A.y,A.z),b.set(Z,R,$).normalize(),d.push(b.x,b.y,b.z),m.push(B,1-M),E.push(g++)}x.push(E)}for(let C=0;C<s;C++)for(let E=0;E<r;E++){let M=x[E][C],P=x[E+1][C],H=x[E+1][C+1],B=x[E][C+1];(e>0||E!==0)&&(h.push(M,P,B),w+=3),(t>0||E!==r-1)&&(h.push(P,H,B),w+=3)}c.addGroup(f,w,0),f+=w}function v(b){let A=g,w=new Se,R=new I,C=0,E=b===!0?e:t,M=b===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,p*M,0),d.push(0,M,0),m.push(.5,.5),g++;let P=g;for(let H=0;H<=s;H++){let W=H/s*l+o,Z=Math.cos(W),$=Math.sin(W);R.x=E*$,R.y=p*M,R.z=E*Z,u.push(R.x,R.y,R.z),d.push(0,M,0),w.x=Z*.5+.5,w.y=$*.5*M+.5,m.push(w.x,w.y),g++}for(let H=0;H<s;H++){let B=A+H,W=P+H;b===!0?h.push(W,W+1,B):h.push(W+1,W,B),C+=3}c.addGroup(f,C,b===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$c=class n extends Bo{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ho=class n extends Dt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,m=new I,g=new Se;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let f=r+p/i*a;m.x=u*Math.cos(f),m.y=u*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let p=x*(i+1);for(let f=0;f<i;f++){let _=f+p,v=_,b=_+i+1,A=_+i+2,w=_+1;o.push(v,b,w),o.push(b,A,w)}}this.setIndex(o),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ir=class n extends Dt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,m=[],g=[],x=[],p=[];for(let f=0;f<=i;f++){let _=[],v=f/i,b=0;f===0&&a===0?b=.5/t:f===i&&l===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){let w=A/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(w+b,1-v),_.push(c++)}h.push(_)}for(let f=0;f<i;f++)for(let _=0;_<t;_++){let v=h[f][_+1],b=h[f][_],A=h[f+1][_],w=h[f+1][_+1];(f!==0||a>0)&&m.push(v,b,w),(f!==i-1||l<Math.PI)&&m.push(b,A,w)}this.setIndex(m),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xc=class extends Ft{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Oa=class extends An{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vf,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},On=class extends Oa{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Fa=class extends An{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vf,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function bc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function tS(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function nS(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function v0(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=n[o+l]}return s}function Y0(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var Ds=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vd=class extends Ds{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ya,endingEnd:ya}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ma:r=e,o=2*t-i;break;case Sc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ma:a=e,l=2*i-t;break;case Sc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(i-t)/(s-t),x=g*g,p=x*g,f=-d*p+2*d*x-d*g,_=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-m)*p+(1.5+m)*x+.5*g,b=m*p-m*x;for(let A=0;A!==o;++A)r[A]=f*a[h+A]+_*a[c+A]+v*a[l+A]+b*a[u+A];return r}},qc=class extends Ds{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Wd=class extends Ds{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bc(t,this.TimeBufferType),this.values=bc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:bc(e.times,Array),values:bc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case La:t=this.InterpolantFactoryMethodDiscrete;break;case Da:t=this.InterpolantFactoryMethodLinear;break;case hu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return La;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return hu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&tS(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===hu,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,m=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[m+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let m=0;m!==i;++m)t[d+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Da;var ks=class extends jn{constructor(e,t,i){super(e,t,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=La;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends jn{};jc.prototype.ValueTypeName="color";var es=class extends jn{};es.prototype.ValueTypeName="number";var $d=class extends Ds{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ts=class extends jn{InterpolantFactoryMethodLinear(e){return new $d(this.times,this.values,this.getValueSize(),e)}};ts.prototype.ValueTypeName="quaternion";ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends jn{constructor(e,t,i){super(e,t,i)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=La;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends jn{};ns.prototype.ValueTypeName="vector";var za=class{constructor(e="",t=-1,i=[],s=bf){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=hi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(sS(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=i.length;r!==a;++r)t.push(jn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=nS(l);l=v0(l,1,h),c=v0(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new es(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,d,m,g,x){if(m.length!==0){let p=[],f=[];Y0(m,p,f,g),p.length!==0&&x.push(new u(d,p,f))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let m={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)m[d[g].morphTargets[x]]=-1;for(let x in m){let p=[],f=[];for(let _=0;_!==d[g].morphTargets.length;++_){let v=d[g];p.push(v.time),f.push(v.morphTarget===x?1:0)}s.push(new es(".morphTargetInfluence["+x+"]",p,f))}l=m.length*a}else{let m=".bones["+t[u].name+"]";i(ns,m+".position",d,"pos",s),i(ts,m+".quaternion",d,"rot",s),i(ns,m+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function iS(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return es;case"vector":case"vector2":case"vector3":case"vector4":return ns;case"color":return jc;case"quaternion":return ts;case"bool":case"boolean":return ks;case"string":return Us}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function sS(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=iS(n.type);if(n.times===void 0){let t=[],i=[];Y0(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Rs={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Xd=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},rS=new Xd,is=class{constructor(e){this.manager=e!==void 0?e:rS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};is.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i={},qd=class extends Error{constructor(e,t){super(e),this.response=t}},Go=class extends is{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Rs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if($i[e]!==void 0){$i[e].push({onLoad:t,onProgress:i,onError:s});return}$i[e]=[],$i[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=$i[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),m=d?parseInt(d):0,g=m!==0,x=0,p=new ReadableStream({start(f){_();function _(){u.read().then(({done:v,value:b})=>{if(v)f.close();else{x+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:m});for(let w=0,R=h.length;w<R;w++){let C=h[w];C.onProgress&&C.onProgress(A)}f.enqueue(b),_()}},v=>{f.error(v)})}}});return new Response(p)}else throw new qd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(d);return c.arrayBuffer().then(g=>m.decode(g))}}}).then(c=>{Rs.add(e,c);let h=$i[e];delete $i[e];for(let u=0,d=h.length;u<d;u++){let m=h[u];m.onLoad&&m.onLoad(c)}}).catch(c=>{let h=$i[e];if(h===void 0)throw this.manager.itemError(e),c;delete $i[e];for(let u=0,d=h.length;u<d;u++){let m=h[u];m.onError&&m.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var jd=class extends is{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Rs.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Lo("img");function l(){h(),Rs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Ns=class extends is{constructor(e){super(e)}load(e,t,i,s){let r=new Zt,a=new jd(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ba=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Yc=class extends Ba{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bu=new Pe,_0=new I,y0=new I,Vo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ko,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;_0.setFromMatrixPosition(e.matrixWorld),t.position.copy(_0),y0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(y0),t.updateMatrixWorld(),Bu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yd=class extends Vo{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=ka*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Kc=class extends Ba{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Yd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},M0=new Pe,wo=new I,Hu=new I,Kd=class extends Vo{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),wo.setFromMatrixPosition(e.matrixWorld),i.position.copy(wo),Hu.copy(i.position),Hu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Hu),i.updateMatrixWorld(),s.makeTranslation(-wo.x,-wo.y,-wo.z),M0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(M0)}},Lr=class extends Ba{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Kd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Jd=class extends Vo{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ha=class extends Ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Jd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Os=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Jc=class extends Dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Zc=class extends is{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Rs.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Rs.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Rs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Rs.add(e,l),r.manager.itemStart(e)}};var Qc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=w0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=w0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function w0(){return performance.now()}var Zd=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){pn.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let a=this._workIndex*r;pn.multiplyQuaternionsFlat(e,a,e,t,e,i),pn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[i+o]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[i+a]*s}}},Mf="\\[\\]\\.:\\/",aS=new RegExp("["+Mf+"]","g"),wf="[^"+Mf+"]",oS="[^"+Mf.replace("\\.","")+"]",lS=/((?:WC+[\/:])*)/.source.replace("WC",wf),cS=/(WCOD+)?/.source.replace("WCOD",oS),hS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wf),uS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wf),dS=new RegExp("^"+lS+cS+hS+uS+"$"),fS=["material","materials","bones","map"],Qd=class{constructor(e,t,i){let s=i||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(aS,"")}static parseTrackName(e){let t=dS.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);fS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Qd;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ef=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:ya,endingEnd:ya};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Av,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Cv:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case bf:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,a=i===Rv;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===nh){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=Ma,s.endingEnd=Ma):(e?s.endingStart=this.zeroSlopeAtStart?Ma:ya:s.endingStart=Sc,t?s.endingEnd=this.zeroSlopeAtEnd?Ma:ya:s.endingEnd=Sc)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=i,this}},pS=new Float32Array(1),Wo=class extends Zi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=s[u],m=d.name,g=h[m];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,m));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;g=new Zd(gt.create(i,m,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,m),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new qc(new Float32Array(2),new Float32Array(2),1,pS),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,a=typeof e=="string"?za.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=bf),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new ef(this,a,t,i);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?za.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a in i){let o=i[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var S0=new Pe,eh=class{constructor(e,t,i=0,s=1/0){this.ray=new Rr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Do,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return S0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(S0),this}intersectObject(e,t=!0,i=[]){return tf(e,this,i,t),i.sort(E0),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)tf(e[s],this,i,t);return i.sort(E0),i}};function E0(n,e){return n.distance-e.distance}function tf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)tf(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ah={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var zn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},mS=new Is(-1,1,1,-1,0,1),Sf=class extends Dt{constructor(){super(),this.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xt([0,2,0,0,2,0],2))}},gS=new Sf,zs=class{constructor(e){this._mesh=new Ye(gS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,mS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Va=class extends zn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Ft?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Fs.clone(e.uniforms),this.material=new Ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new zs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var qo=class extends zn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},oh=class extends zn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var lh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Se);this._width=i.width,this._height=i.height,t=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Va(ah),this.copyPass.material.blending=Ii,this.clock=new Qc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}qo!==void 0&&(a instanceof qo?i=!0:a instanceof oh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ch=class extends zn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new se}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var J0={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new se(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Wa=class n extends zn{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Se(e.x,e.y):new Se(256,256),this.clearColor=new se(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(r,a,{type:Fn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new sn(r,a,{type:Fn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let m=new sn(r,a,{type:Fn});m.texture.name="UnrealBloomPass.v"+u,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}let o=J0;this.highPassUniforms=Fs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ft({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Se(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ah;this.copyUniforms=Fs.clone(h.uniforms),this.blendMaterial=new Ft({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Tr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new se,this.oldClearAlpha=1,this.basic=new rn,this.fsQuad=new zs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Se(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Ft({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Se(.5,.5)},direction:{value:new Se(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Ft({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Wa.BlurDirectionX=new Se(1,0);Wa.BlurDirectionY=new Se(0,1);var Z0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var hh=class extends zn{constructor(){super();let e=Z0;this.uniforms=Fs.clone(e.uniforms),this.material=new Xc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new zs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===rf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===af?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===of?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$o?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===lf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cf&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Q0={holy:{x:0,y:0,w:256,h:144,c:8,n:9,f:18},boom:{x:0,y:288,w:128,h:128,c:13,n:13,f:18},raise:{x:0,y:416,w:64,h:128,c:24,n:24,f:18},imp_y:{x:0,y:544,w:96,h:96,c:7,n:7,f:24},imp_b:{x:672,y:544,w:96,h:96,c:10,n:10,f:24},imp_o:{x:0,y:640,w:96,h:96,c:7,n:7,f:24},goo:{x:672,y:640,w:96,h:96,c:8,n:8,f:20},skull:{x:0,y:736,w:64,h:64,c:12,n:12,f:18},dust:{x:768,y:736,w:64,h:64,c:10,n:10,f:20},boom_s:{x:1408,y:736,w:64,h:64,c:8,n:8,f:20},zap:{x:0,y:800,w:64,h:64,c:9,n:9,f:20},heal:{x:576,y:800,w:64,h:64,c:18,n:18,f:20},spark_b:{x:0,y:864,w:64,h:64,c:14,n:14,f:20}};function Ef(n,e){if(e===O0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Xo||e===ih){let t=n.getIndex();if(t===null){let a=[],o=n.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Xo)for(let a=1;a<=i;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var uh=class extends is{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Xf(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Os.extractUrlBase(e);a=Os.resolveURL(c,this.path)}else a=Os.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Go(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===sx){try{a[je.KHR_BINARY_GLTF]=new qf(e)}catch(u){s&&s(u);return}r=JSON.parse(a[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ep(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case je.KHR_MATERIALS_UNLIT:a[u]=new Pf;break;case je.KHR_DRACO_MESH_COMPRESSION:a[u]=new jf(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:a[u]=new Yf;break;case je.KHR_MESH_QUANTIZATION:a[u]=new Kf;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function xS(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Cf=class{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new se(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],mn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ha(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Lr(h),c.distance=u;break;case"spot":c=new Kc(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ss(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},Pf=class{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return rn}extendParams(e,t,i){let s=[];e.color=new se(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],mn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(s)}},If=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Lf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Se(o,o)}return Promise.all(r)}},Df=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},kf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Uf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new se(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],mn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ct)),a.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Nf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Of=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new se().setRGB(o[0],o[1],o[2],mn),Promise.all(r)}},Ff=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},zf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new se().setRGB(o[0],o[1],o[2],mn),a.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,Ct)),Promise.all(r)}},Bf=class{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Hf=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:On}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Gf=class{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Vf=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Wf=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},$f=class{constructor(e){this.name=je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(m){return m.buffer}):a.ready.then(function(){let m=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(m),h,u,d,s.mode,s.filter),m})})}else return null}},Xf=class{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Yn.TRIANGLES&&c.mode!==Yn.TRIANGLE_STRIP&&c.mode!==Yn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,m=[];for(let g of u){let x=new Pe,p=new I,f=new pn,_=new I(1,1,1),v=new Mn(g.geometry,g.material,d);for(let b=0;b<d;b++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,b),l.SCALE&&_.fromBufferAttribute(l.SCALE,b),v.setMatrixAt(b,x.compose(p,f,_));for(let b in l)if(b==="_COLOR_0"){let A=l[b];v.instanceColor=new Di(A.array,A.itemSize,A.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,l[b]);Lt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),m.push(v)}return h.isGroup?(h.clear(),h.add(...m),h):m[0]}))}},sx="glTF",jo=12,ex={JSON:1313821514,BIN:5130562},qf=class{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,jo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-jo,r=new DataView(e,jo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===ex.JSON){let c=new Uint8Array(e,jo+a,o);this.content=i.decode(c)}else if(l===ex.BIN){let c=jo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},jf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Zf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Zf[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[e.attributes[h]],m=$a[d.componentType];c[u]=m.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(m){for(let g in m.attributes){let x=m.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}u(m)},o,c,mn,d)})})}},Yf=class{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Kf=class{constructor(){this.name=je.KHR_MESH_QUANTIZATION}},dh=class extends Ds{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(i-t)/h,d=u*u,m=d*u,g=e*c,x=g-c,p=-2*m+3*d,f=m-d,_=1-p,v=f-d+u;for(let b=0;b!==o;b++){let A=a[x+b+o],w=a[x+b+l]*h,R=a[g+b+o],C=a[g+b]*h;r[b]=_*A+v*w+p*R+f*C}return r}},bS=new pn,Jf=class extends dh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return bS.fromArray(r).normalize().toArray(r),r}},Yn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},$a={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tx={9728:Jt,9729:fn,9984:hf,9985:To,9986:_a,9987:Pi},nx={33071:qi,33648:Po,10497:Ki},Tf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},vS={CUBICSPLINE:void 0,LINEAR:Da,STEP:La},Af={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function _S(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Oa({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Li})),n.DefaultMaterial}function Dr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ss(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function yS(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function MS(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function wS(n){let e,t=n.extensions&&n.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Rf(t.attributes):e=n.indices+":"+Rf(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Rf(n.targets[i]);return e}function Rf(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Qf(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function SS(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ES=new Pe,ep=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new xS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?this.textureLoader=new Ns(this.options.manager):this.textureLoader=new Zc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Go(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Dr(r,o,s),ss(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(Os.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Tf[s.type],o=$a[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Pt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Tf[s.type],c=$a[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,m=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,p;if(m&&m!==u){let f=Math.floor(d/m),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,v=t.cache.get(_);v||(x=new c(o,f*m,s.count*m/h),v=new Uo(x,m/h),t.cache.add(_,v)),p=new No(v,l,d%m/h,g)}else o===null?x=new c(s.count*l):x=new c(o,d,s.count*l),p=new Pt(x,l,g);if(s.sparse!==void 0){let f=Tf.SCALAR,_=$a[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,A=new _(a[1],v,s.sparse.count*f),w=new c(a[2],b,s.sparse.count*l);o!==null&&(p=new Pt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let R=0,C=A.length;R<C;R++){let E=A[R];if(p.setX(E,w[R*l]),l>=2&&p.setY(E,w[R*l+1]),l>=3&&p.setZ(E,w[R*l+2]),l>=4&&p.setW(E,w[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=tx[d.magFilter]||fn,h.minFilter=tx[d.minFilter]||Pi,h.wrapS=nx[d.wrapS]||Ki,h.wrapT=nx[d.wrapT]||Ki,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Jt&&h.minFilter!==fn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,m){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let p=new Zt(x);p.needsUpdate=!0,d(p)}),t.load(Os.resolveURL(u,r.path),g,void 0,m)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),ss(u,a),u.userData.mimeType=a.mimeType||SS(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Fo,An.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Pr,An.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Oa}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},l=r.extensions||{},c=[];if(l[je.KHR_MATERIALS_UNLIT]){let u=s[je.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new se(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],mn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ct)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=oi);let h=r.alphaMode||Af.OPAQUE;if(h===Af.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Af.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==rn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Se(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==rn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==rn){let u=r.emissiveFactor;o.emissive=new se().setRGB(u[0],u[1],u[2],mn)}return r.emissiveTexture!==void 0&&a!==rn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),ss(u,r),t.associations.set(u,{materials:e}),r.extensions&&Dr(s,u,r),u})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return ix(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=wS(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[je.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=ix(new Dt,c,t),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?_S(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let m=0,g=h.length;m<g;m++){let x=h[m],p=a[m],f,_=c[m];if(p.mode===Yn.TRIANGLES||p.mode===Yn.TRIANGLE_STRIP||p.mode===Yn.TRIANGLE_FAN||p.mode===void 0)f=r.isSkinnedMesh===!0?new Oc(x,_):new Ye(x,_),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),p.mode===Yn.TRIANGLE_STRIP?f.geometry=Ef(f.geometry,ih):p.mode===Yn.TRIANGLE_FAN&&(f.geometry=Ef(f.geometry,Xo));else if(p.mode===Yn.LINES)f=new Gc(x,_);else if(p.mode===Yn.LINE_STRIP)f=new Ls(x,_);else if(p.mode===Yn.LINE_LOOP)f=new Vc(x,_);else if(p.mode===Yn.POINTS)f=new Wc(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(f.geometry.morphAttributes).length>0&&MS(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),ss(f,r),p.extensions&&Dr(s,f,p),t.assignFinalMaterial(f),u.push(f)}for(let m=0,g=u.length;m<g;m++)t.associations.set(u[m],{meshes:e,primitives:m});if(u.length===1)return r.extensions&&Dr(s,u[0],r),u[0];let d=new Tt;r.extensions&&Dr(s,d,r),t.associations.set(d,{meshes:e});for(let m=0,g=u.length;m<g;m++)d.add(u[m]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new $t(B0.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Is(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ss(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Pe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new zc(o,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let m=s.channels[u],g=s.samplers[m.sampler],x=m.target,p=x.node,f=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",_)),c.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],m=u[1],g=u[2],x=u[3],p=u[4],f=[];for(let _=0,v=d.length;_<v;_++){let b=d[_],A=m[_],w=g[_],R=x[_],C=p[_];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let E=i._createAnimationTracks(b,A,w,R,C);if(E)for(let M=0;M<E.length;M++)f.push(E[M])}return new za(r,void 0,f)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(m){m.isSkinnedMesh&&m.bind(d,ES)});for(let m=0,g=u.length;m<g;m++)h.add(u[m]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Oo:c.length>1?h=new Tt:c.length===1?h=c[0]:h=new Lt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),ss(h,r),r.extensions&&Dr(i,h,r),r.matrix!==void 0){let u=new Pe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Tt;i.name&&(r.name=s.createUniqueName(i.name)),ss(r,i),i.extensions&&Dr(t,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,m]of s.associations)(d instanceof An||d instanceof Zt)&&u.set(d,m);return h.traverse(d=>{let m=s.associations.get(d);m!=null&&u.set(d,m)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];Bs[r.path]===Bs.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Bs[r.path]){case Bs.weights:c=es;break;case Bs.rotation:c=ts;break;case Bs.position:case Bs.scale:c=ns;break;default:i.itemSize===1?c=es:c=ns;break}let h=s.interpolation!==void 0?vS[s.interpolation]:Da,u=this._getArrayFromAccessor(i);for(let d=0,m=l.length;d<m;d++){let g=new c(l[d]+"."+Bs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Qf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof ts?Jf:dh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function TS(n,e,t){let i=e.attributes,s=new It;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let h=Qf($a[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],m=d.min,g=d.max;if(m!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(m[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(m[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(m[2]),Math.abs(g[2]))),d.normalized){let x=Qf($a[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new Un;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function ix(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(let a in i){let o=Zf[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return $e.workingColorSpace!==mn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),ss(n,e),TS(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?yS(n,e.targets,t):n})}var rx=(function(){"use strict";var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:n,r,a=WebAssembly.instantiate(o(s),{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var _=new Uint8Array(f.length),v=0;v<f.length;++v){var b=f.charCodeAt(v);_[v]=b>96?b-97:b>64?b-39:b+4}for(var A=0,v=0;v<f.length;++v)_[A++]=_[v]<60?i[_[v]]:(_[v]-60)*64+_[++v];return _.buffer.slice(0,A)}function l(f,_,v,b,A,w){var R=r.exports.sbrk,C=v+3&-4,E=R(C*b),M=R(A.length),P=new Uint8Array(r.exports.memory.buffer);P.set(A,M);var H=f(E,v,b,M,A.length);if(H==0&&w&&w(E,C,b),_.set(P.subarray(E,E+v*b)),R(E-R(0)),H!=0)throw new Error("Malformed buffer data: "+H)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function m(f){var _={object:new Worker(f),pending:0,requests:{}};return _.object.onmessage=function(v){var b=v.data;_.pending-=b.count,_.requests[b.id][b.action](b.value),delete _.requests[b.id]},_}function g(f){for(var _="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+l.toString()+p.toString(),v=new Blob([_],{type:"text/javascript"}),b=URL.createObjectURL(v),A=0;A<f;++A)u[A]=m(b);URL.revokeObjectURL(b)}function x(f,_,v,b,A){for(var w=u[0],R=1;R<u.length;++R)u[R].pending<w.pending&&(w=u[R]);return new Promise(function(C,E){var M=new Uint8Array(v),P=d++;w.pending+=f,w.requests[P]={resolve:C,reject:E},w.object.postMessage({id:P,count:f,size:_,source:M,mode:b,filter:A},[M.buffer])})}function p(f){a.then(function(){var _=f.data;try{var v=new Uint8Array(_.count*_.size);l(r.exports[_.mode],v,_.count,_.size,_.source,r.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:v},[v.buffer])}catch(b){self.postMessage({id:_.id,count:_.count,action:"reject",value:b})}})}return{ready:a,supported:!0,useWorkers:function(f){g(f)},decodeVertexBuffer:function(f,_,v,b,A){l(r.exports.meshopt_decodeVertexBuffer,f,_,v,b,r.exports[c[A]])},decodeIndexBuffer:function(f,_,v,b){l(r.exports.meshopt_decodeIndexBuffer,f,_,v,b)},decodeIndexSequence:function(f,_,v,b){l(r.exports.meshopt_decodeIndexSequence,f,_,v,b)},decodeGltfBuffer:function(f,_,v,b,A,w){l(r.exports[h[A]],f,_,v,b,r.exports[c[w]])},decodeGltfBufferAsync:function(f,_,v,b,A){return u.length>0?x(f,_,v,h[b],c[A]):a.then(function(){var w=new Uint8Array(f*_);return l(r.exports[h[b]],w,f,_,v,r.exports[c[A]]),w})}}})();function tp(n){let e=new Map,t=new Map,i=n.clone();return ax(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function ax(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)ax(n.children[i],e.children[i],t)}var RS="assets/models/",rp=new uh;rp.setMeshoptDecoder(rx);var Qt={},ox=!0,CS=["anim_medium","anim_large","anim_ual","weapons","env","nature","mon_ghost"],lx=new Set(["imp","puglin"]),PS=new Set(["blackknight","frostgolem","monstrosity","skeleton_golem"]),IS=n=>new Promise(e=>{let t=window.__HF_MODELS&&window.__HF_MODELS[n];if(!t){e(!1);return}let i=atob(t),s=new Uint8Array(i.length);for(let r=0;r<i.length;r++)s[r]=i.charCodeAt(r);rp.parse(s.buffer,"",r=>{Qt[n]=r,delete window.__HF_MODELS[n],e(!0)},()=>e(!1))}),LS=n=>new Promise(e=>{let t=document.createElement("script");t.src=n,t.onload=e,t.onerror=e,document.head.appendChild(t)}),np={};function hx(n,e){if(Qt[n])return Promise.resolve(!0);if(np[n])return np[n];let t=async()=>(window.__HF_MODELS=window.__HF_MODELS||{},window.__HF_MODELS[n]||await LS(e),IS(n));return np[n]=ox?new Promise(i=>rp.load(RS+n+".glb",s=>{Qt[n]=s,i(!0)},void 0,()=>{ox=!1,t().then(i)})):t()}var ip=null;function Yo(){return ip||(ip=Promise.all(CS.map(n=>hx(n,"assets/models.js"))).then(n=>{for(let e of["anim_medium","anim_large"])if(Qt[e])for(let t of Qt[e].animations)for(let i of t.tracks)i.name=i.name.replace(/_\d+(?=\.)/,"");return n.every(Boolean)})),ip}var ux=n=>hx("c_"+n,`assets/m/c_${n}.js`),kr=n=>!!Qt["c_"+n];var ap=n=>n;function dx(n){ap=n}var mh=n=>(n.map&&(n.map.anisotropy=4),n.alphaTest===0&&n.transparent&&n.map&&(n.alphaTest=.45,n.transparent=!1),n.metalness=0,ap(n)),fx=n=>Qt.env&&Qt.env.scene.getObjectByName(n)||Qt.nature&&Qt.nature.scene.getObjectByName(n)||null;function rs(n){let e=fx(n);if(!e)return null;let t=e.clone(!0);return t.position.set(0,0,0),t.rotation.set(0,0,0),t.scale.set(1,1,1),t.traverse(i=>{i.isMesh&&(mh(i.material),i.castShadow=!0,i.receiveShadow=!0)}),t}var fh={};function px(n){if(fh[n]!==void 0)return fh[n];let e=fx(n);if(!e)return fh[n]=null;e.updateMatrixWorld(!0);let t=new Pe().copy(e.matrixWorld).invert(),i=[],s=new It,r=a=>{let o=new Dt;for(let[l,c]of Object.entries(a.attributes))if(l==="position"||l==="normal"){let h=new Float32Array(c.count*3);for(let u=0;u<c.count;u++)h[u*3]=c.getX(u),h[u*3+1]=c.getY(u),h[u*3+2]=c.getZ(u);o.setAttribute(l,new Pt(h,3))}else o.setAttribute(l,c);return a.index&&o.setIndex(a.index),o};return e.traverse(a=>{if(a.isMesh){let o=new Pe().multiplyMatrices(t,a.matrixWorld),l=r(a.geometry).applyMatrix4(o);l.computeBoundingBox(),s.union(l.boundingBox),i.push({geometry:l,material:mh(a.material)})}}),i.h=s.max.y-s.min.y,i.w=Math.max(s.max.x-s.min.x,s.max.z-s.min.z),i.minY=s.min.y,fh[n]=i}var DS={idle:["Idle_A","Idle_Loop"],idle2:["Idle_B"],walk:["Walking_A","Walk_Loop"],run:["Running_A","Jog_Fwd_Loop"],hit:["Hit_A","Hit_Chest"],die:["Death_A","Death01"],spawn:["Spawn_Ground","Skeletons_Awaken_Floor"],cheer:["Cheering","Idle_B"],chop:["Chopping","Melee_1H_Attack_Chop"],slash:["Melee_1H_Attack_Slice_Diagonal","Melee_1H_Attack_Chop","Sword_Attack"],chop1:["Melee_1H_Attack_Chop"],heavy:["Melee_2H_Attack_Chop","Melee_1H_Attack_Chop","Sword_Attack"],spin:["Melee_2H_Attack_Spin","Melee_1H_Attack_Chop"],dual:["Melee_Dualwield_Attack_Slice","Melee_1H_Attack_Chop"],punch:["Melee_Unarmed_Attack_Punch_A","Melee_1H_Attack_Chop","Punch_Cross"],block:["Melee_Block_Attack","Melee_1H_Attack_Chop"],bow:["Ranged_Bow_Release","Ranged_1H_Shoot","Throw"],shoot:["Ranged_1H_Shoot","Throw"],shoot2:["Ranged_2H_Shoot","Ranged_1H_Shoot"],cast:["Ranged_Magic_Shoot","Throw","Spell_Simple_Shoot"],spell:["Ranged_Magic_Spellcasting","Ranged_Magic_Shoot"],summon:["Ranged_Magic_Summon","Ranged_Magic_Raise","Ranged_Magic_Shoot"],throw:["Throw","Spell_Simple_Shoot"],wave:["Waving","Idle_B"],sit:["Sit_Floor_Idle","Idle_A"],taunt:["Skeletons_Taunt","Idle_B"]},kS=new Set(["hit","die","spawn","cheer","slash","chop1","heavy","spin","dual","punch","block","bow","shoot","shoot2","cast","spell","summon","throw","taunt","wave"]),sp=(n,e=1)=>new rn({color:n,transparent:e<1,opacity:e,toneMapped:!1,depthWrite:e>=1});function cx(n,e){let t=Qt.weapons&&Qt.weapons.scene.getObjectByName(n);if(!t)return null;let i=t.clone(!0);return i.position.set(0,0,0),i.traverse(s=>{s.isMesh&&(s.material=s.material.clone(),e&&s.material.color.multiply(new se(e)),mh(s.material),s.castShadow=!0)}),i}var ph={},US=new Ns;function mx(n){if(ph[n])return ph[n].p;let e=ph[n]={t:null};return e.p=new Promise(t=>US.load(`assets/ui/tx_${n}.webp`,i=>{e.t=i,t(!0)},void 0,()=>t(!1))),e.p}function NS(n,e){let t=ph[n];if(!t||!t.t)return null;if(!t.ready){let i=t.t;i.colorSpace=e.colorSpace,i.flipY=e.flipY,i.wrapS=e.wrapS,i.wrapT=e.wrapT,i.anisotropy=4,i.needsUpdate=!0,t.ready=!0}return t.t}function Xa(n,e={}){let t=Qt["c_"+n],i=Qt[lx.has(n)?"anim_ual":PS.has(n)?"anim_large":"anim_medium"];if(!t||!i)return null;let s=tp(t.scene),r=new Tt,a=new Tt;r.add(a),a.add(s);let o=new It().setFromObject(s),l=o.max.y-o.min.y||1,c=(e.height||1.6)/l;s.scale.setScalar(c),s.position.y=-o.min.y*c,a.rotation.y=Math.PI/2;let h=[];s.traverse(w=>{if(w.isMesh||w.isSkinnedMesh){if(w.material=w.material.clone(),w.frustumCulled=!1,w.castShadow=e.shadows!==!1,w.receiveShadow=!1,e.hide&&e.hide.test(w.name)&&(w.visible=!1),/Eyes/i.test(w.name)&&e.eyes){w.material=sp(e.eyes);return}if(e.tint&&w.material.color.multiply(new se(e.tint)),e.skin&&w.material.map){let R=NS(e.skin,w.material.map);R&&(w.material.map=R)}e.lit&&(w.material.userData.hfLit=!0),lx.has(n)&&w.material.emissiveMap&&(w.material.userData.hfGlow=!0,w.material.emissive=new se(1.6,1.3,1),w.material.emissiveIntensity=1),e.emissive&&(w.material.emissive=new se(e.emissive),w.material.emissiveIntensity=e.emissiveI||.4),mh(w.material),h.push(w.material)}});let u=(w,R,C=1)=>{let E=s.getObjectByName(w);if(!E||!R)return null;let M=new Tt;return M.add(R),M.scale.setScalar(C),E.add(M),M};if(e.right&&u("handslotr",cx(e.right,e.rightTint)),e.left&&u("handslotl",cx(e.left,e.leftTint)),e.orb){let w=new Ye(new Ir(.1,12,10),sp(new se(e.orb).multiplyScalar(2.2))),R=new Ye(new Ir(.19,12,10),sp(e.orb,.28)),C=new Tt;C.add(w,R),C.position.y=e.orbY??1.05,u("handslotr",C)}let d=null;e.carry&&(d=rs("lumber"),d&&(d.scale.setScalar(.75),d.rotation.set(0,Math.PI/2,.2),d.position.set(0,.35,-.25),u("chest",d),d.visible=!1));let m=new Wo(s),g={},x=i.animations;for(let[w,R]of Object.entries(DS)){let C=R.map(E=>x.find(M=>M.name===E)).find(Boolean);if(C){let E=m.clipAction(C);kS.has(w)&&(E.setLoop(nh,1),E.clampWhenFinished=w==="die"),g[w]=E}}let p=null,f=0,_=-1,v=(w,R=.18)=>{let C=g[w];!C||p===C||(C.reset().play(),p&&p.crossFadeTo(C,R,!1),p=C)},b=h.map(w=>({c:w.emissive?w.emissive.clone():new se(0),i:w.emissiveIntensity||0,col:w.color?w.color.clone():null})),A={root:r,rig:s,mixer:m,name:n,state(w){f>0&&w!=="die"||v(w)},once(w,R,C=1){let E=g[w];E&&(E.timeScale=C,p===E&&E.reset(),v(w,.08),f=R??E.getClip().duration/C*.85)},update(w){f>0&&(f-=w),m.update(w)},reset(){f=0,p=null,m.stopAllAction(),v("idle",0),A.flash(0),r.visible=!0},speed(w,R){g[w]&&(g[w].timeScale=R)},carry(w){d&&(d.visible=w)},flash(w){w!==_&&(_=w,h.forEach((R,C)=>{if(R.emissive){if(R.emissiveMap){w===1?R.color.setRGB(2.6,2.4,2.3):w===2?R.color.setRGB(.8,1.3,2.2):R.color.copy(b[C].col);return}w===1?(R.emissive.set("#ffffff"),R.emissiveIntensity=.8):w===2?(R.emissive.set("#5ab8ff"),R.emissiveIntensity=.5):(R.emissive.copy(b[C].c),R.emissiveIntensity=b[C].i)}}))},has:w=>!!g[w]};return v("idle",0),m.update(Math.random()*1.5),A}function op(n,e={}){let t,i;if(n==="spider"){if(!Qt.env)return null;t=Qt.env.scene.getObjectByName("spider"),i=Qt.env.animations.filter(v=>/Spider/.test(v.name))}else{let v=Qt[n];if(!v)return null;t=v.scene,i=v.animations}if(!t)return null;let s=tp(t);s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);let r=new Tt,a=new Tt;r.add(a),a.add(s),s.updateMatrixWorld(!0);let o=new It().setFromObject(s),l=(e.byWidth?Math.max(o.max.x-o.min.x,o.max.z-o.min.z):o.max.y-o.min.y)||1,c=(e.size||1)/l;s.scale.setScalar(c),s.position.y=-o.min.y*c,a.rotation.y=e.yaw??Math.PI/2;let h=[];s.traverse(v=>{(v.isMesh||v.isSkinnedMesh)&&(v.material=v.material.clone(),v.frustumCulled=!1,v.castShadow=!0,e.color&&v.material.color.set(e.color),e.mul&&v.material.color.multiply(new se(e.mul)),v.material.metalness=0,v.material.roughness=.8,e.glow&&(v.material.emissive=new se(e.glow),v.material.emissiveIntensity=e.glowI||.5),e.opacity&&(v.material.transparent=!0,v.material.opacity=e.opacity,v.material.depthWrite=!1),ap(v.material),h.push(v.material))});let u=new Wo(s),d={};for(let[v,b]of Object.entries(e.map||{})){let A=i.find(w=>w.name.replace(/^.*\|/,"")===b);if(A){let w=u.clipAction(A);["attack","hit","die","spawn"].includes(v)&&(w.setLoop(nh,1),w.clampWhenFinished=v==="die"),d[v]=w}}let m=null,g=0,x=-1,p=(v,b=.15)=>{let A=d[v]||(v==="run"?d.walk:null);!A||m===A||(A.reset().play(),m&&m.crossFadeTo(A,b,!1),m=A)},f=h.map(v=>({c:v.emissive?v.emissive.clone():new se(0),i:v.emissiveIntensity||0})),_={root:r,rig:s,mixer:u,state(v){g>0&&v!=="die"||p(v)},once(v,b,A=1){let w=d[v];w&&(w.timeScale=A,m===w&&w.reset(),p(v,.06),g=b??w.getClip().duration*.85)},update(v){g>0&&(g-=v),u.update(v)},reset(){g=0,m=null,u.stopAllAction(),p("idle",0),_.flash(0),r.visible=!0},speed(v,b){let A=d[v];A&&(A.timeScale=b)},carry(){},has:v=>!!d[v],flash(v){v!==x&&(x=v,h.forEach((b,A)=>{v===1?(b.emissive.set("#ffffff"),b.emissiveIntensity=.8):(b.emissive.copy(f[A].c),b.emissiveIntensity=f[A].i)}))}};return p("idle",0),u.update(Math.random()*2),_}var an=Math.PI*2,tn,wn,Rn,ui,gx,Tx=1,Ax=1,Qo="high",Hn,Zo,Rx=[],Yt=new I,lp=new I(0,13.2,9.4),el=20,Or={hfL:{value:Array.from({length:el},()=>new it(0,0,-10,0))},hfN:{value:1},hfT:{value:0},hfDay:{value:0},hfCam:{value:new Se}},OS=`uniform vec4 hfL[${el}]; uniform int hfN; uniform float hfT; uniform float hfDay; uniform vec2 hfCam; varying vec3 hfW;
float hfLight(vec2 p, out float torch){ float lf=0., lt=0.; for(int i=0;i<${el};i++){ if(i>=hfN) break; vec4 c=hfL[i]; float d=length(p-c.xy); float l=1.0-smoothstep(c.z-1.8, c.z+0.4, d); if(c.w>1.5) lt=max(lt,l); else lf=max(lf,l);} torch = lt/(lf+lt+1e-3); return max(max(lf,lt), hfDay); }`;function tl(n,e){if(!n||n.userData.hf)return n;n.userData.hf=!0;let t=!!n.userData.fade;return n.onBeforeCompile=i=>{Object.assign(i.uniforms,Or),i.vertexShader=`varying vec3 hfW;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      vec4 hfWp = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        hfWp = instanceMatrix * hfWp;
      #endif
      hfW = (modelMatrix * hfWp).xyz;`),i.fragmentShader=OS+`
`+i.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
      ${t?`{ float hk = clamp((hfW.z - hfCam.y - 1.0) / 4.5, 0.0, 1.0) * (1.0 - smoothstep(4.5, 7.0, abs(hfW.x - hfCam.x))) * smoothstep(0.7, 1.8, hfW.y);
        if (hk > 0.0 && fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898,78.233))) * 43758.5453) < smoothstep(0.25, 0.6, hk)) discard; }`:""}
      float hfTorch; float hfL0 = hfLight(hfW.xz, hfTorch);${n.userData.hfLit?" hfL0 = max(hfL0, 0.8);":""}
      vec3 hfTint = mix(vec3(0.86,0.97,1.12), vec3(1.15,0.96,0.78), hfTorch);
      vec3 hfLit = gl_FragColor.rgb * mix(vec3(1.0), hfTint, 1.0 - hfDay);
      vec3 hfDark = gl_FragColor.rgb * vec3(0.07,0.085,0.16) + vec3(0.003,0.005,0.014);
      gl_FragColor.rgb = mix(hfDark, hfLit, hfL0);
      ${n.userData.hfGlow?"gl_FragColor.rgb += totalEmissiveRadiance * (1.0 - hfL0) * 0.85;":""}
      ${e?`float hfD = length(hfW.xz - hfL[0].xy); float hfR = hfL[0].z;
      gl_FragColor.rgb += vec3(0.10,0.42,1.0) * ((1.0-smoothstep(0.0, 1.2, abs(hfD - hfR))) * 0.32 + (1.0-smoothstep(0.0, hfR, hfD)) * 0.05) * (1.0 - hfDay*0.7);`:""}`)},n.customProgramCacheKey=()=>(e?"hfg":"hf")+(t?"f":"")+(n.alphaTest>0?"a":"")+(n.userData.hfGlow?"e":"")+(n.userData.hfLit?"l":""),n}dx(n=>tl(n));var FS=n=>tl(new Fa({color:n})),on=(n,e=1,t)=>new rn({color:n,transparent:e<1||!!t,opacity:e,depthWrite:!t&&e>=1,blending:t?Tr:Cs,toneMapped:!1}),zS=(n=1)=>new Ft({uniforms:{uT:Or.hfT,uB:{value:n}},transparent:!0,depthWrite:!1,blending:Tr,toneMapped:!1,vertexShader:`varying vec2 vUv; varying float vSeed; varying vec3 vCol;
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
      gl_FragColor = vec4(col, f); }`}),pp;function bh(n,e){let t=new Mn(pp,zS(e),n);return t.instanceMatrix.setUsage(z0),t.count=0,t.frustumCulled=!1,t.setColorAt(0,new se(1,1,1)),t.renderOrder=5,t}var Xs=new Pe,qa=new pn,qs=new I,xi=new I,xx=new Nn,Gn=new se;function Sn(n,e,t,i,s,r,a,o,l=0,c=0,h=0){xx.set(c,l,h),qa.setFromEuler(xx),xi.set(t,i,s),qs.set(r,a??r,o??r),Xs.compose(xi,qa,qs),n.setMatrixAt(e,Xs)}var Et={};function cp(n,e,t={}){let i=px(n);if(!i||!i.length||e<=0)return null;let s=i.map(a=>{let o=a.material;(t.tint||t.fade)&&(o=o.clone(),o.userData={fade:!!t.fade},t.tint&&o.color.multiply(new se(t.tint)),tl(o));let l=new Mn(a.geometry,o,e);return l.frustumCulled=!1,l.castShadow=t.shadow!==!1,l.receiveShadow=!!t.receive,l.count=e,Fe.add(l),l}),r=t.height?t.height/i.h:1;return{meshes:s,h:i.h,base:r,set(a,o,l,c,h=1,u=0,d=0){for(let m of s)Sn(m,a,o,l-i.minY*r*h,c,r*h,r*h,r*h,u,d)},hide(a){for(let o of s)Sn(o,a,0,-50,0,1e-4)},done(){for(let a of s)a.instanceMatrix.needsUpdate=!0},dispose(){for(let a of s)Fe.remove(a)}}}var fe={ready:!1,S:null,mode:"home",meteors:[],corpses:[],sel:-1,zoom:1,shake:0},as,di,Ws,Fe,Jo,Bn,Hs,Gs,Vs,js,Ys=[],os,$s,hp=[],At=null,Ko=null,Ht=null,fi=[],ki=new Map,mp=new Map,vh=new Map,Ks={},nl=[],gp=[],xp=[],pi,mi,gi,en,Ke={n:0,max:500,life:new Float32Array(500),x:new Float32Array(500),y:new Float32Array(500),z:new Float32Array(500),vx:new Float32Array(500),vy:new Float32Array(500),vz:new Float32Array(500),s:new Float32Array(500),g:new Float32Array(500),col:[]};function yp(n,e="high"){Qo=e,tn=new kc({canvas:n,antialias:!1,powerPreference:"high-performance"}),tn.setPixelRatio(Cx()),tn.outputColorSpace=Ct,tn.toneMapping=$o,tn.toneMappingExposure=1.05,tn.shadowMap.enabled=e==="high",tn.shadowMap.type=nf,wn=new Nc,wn.background=new se("#05070d"),wn.fog=new Uc("#05070d",26,46),Rn=new $t(36,2,.5,120),fe.hemi=new Yc("#9fc0ff","#1a1c2a",1.2),wn.add(fe.hemi),Hn=new Ha("#cfe0ff",1.6),Hn.position.set(-8,16,6),Hn.castShadow=e==="high",Hn.shadow.mapSize.set(2048,2048),Object.assign(Hn.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:50}),Hn.shadow.bias=-6e-4,Hn.shadow.normalBias=.03,wn.add(Hn,Hn.target),Zo=new Lr("#5ab8ff",40,16,1.5),Zo.position.set(0,1.6,0),wn.add(Zo);for(let t=0;t<4;t++){let i=new Lr("#ffa040",0,7,1.6);wn.add(i),Rx.push(i)}return pp=new Qi(1,1),pp.translate(0,.5,0),Et.box=new Cr(1,1,1),Et.cyl=new Bo(.5,.5,1,10),Et.sph=new Ir(.5,12,10),Et.ring=new Ho(.82,1,56),Et.ring.rotateX(-Math.PI/2),Et.thin=new Ho(.965,1,120),Et.thin.rotateX(-Math.PI/2),Et.disc=new Na(1,40),Et.disc.rotateX(-Math.PI/2),Fe=new Tt,wn.add(Fe),VS(),sE(),Gs=bh(700,.8),Vs=bh(500,.85),Fe.add(Gs,Vs),Px(),fe.ready=!0,Yo().then(()=>{fe.core=!0}),fe}var Cx=()=>Math.min(window.devicePixelRatio||1,Qo==="high"?2:1.25),BS={uniforms:{tDiffuse:{value:null},uV:{value:.95}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uV; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; d.x *= 1.25; float v = 1.0 - smoothstep(0.25, 0.85, length(d) * uV);
      c.rgb *= mix(0.45, 1.0, v); c.rgb = mix(c.rgb, c.rgb * vec3(0.93, 0.98, 1.07), 0.5); gl_FragColor = c; }`};function Px(){if(Qo!=="high"){ui=null;return}let n=new sn(1,1,{type:Fn,samples:4});ui=new lh(tn,n),ui.addPass(new ch(wn,Rn)),gx=new Wa(new Se(256,256),.42,.35,1.05),ui.addPass(gx),ui.addPass(new Va(BS)),ui.addPass(new hh)}function HS(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.fillStyle="#3e522d",e.fillRect(0,0,512,512);for(let i=0;i<9e3;i++){let s=Math.random();e.strokeStyle=s<.35?"#4f6a36":s<.6?"#33462a":s<.8?"#5c7a3e":"#2c3b22",e.globalAlpha=.55,e.lineWidth=1+Math.random()*1.5;let r=Math.random()*512,a=Math.random()*512,o=3+Math.random()*7;e.beginPath(),e.moveTo(r,a),e.lineTo(r+(Math.random()-.5)*3,a-o),e.stroke()}for(let i=0;i<140;i++)e.globalAlpha=.18,e.fillStyle=Math.random()<.5?"#6b5a3a":"#2a3a20",e.beginPath(),e.ellipse(Math.random()*512,Math.random()*512,6+Math.random()*30,4+Math.random()*16,Math.random()*3,0,an),e.fill();e.globalAlpha=1;let t=new zo(n);return t.wrapS=t.wrapT=Ki,t.repeat.set(9,9),t.colorSpace=Ct,t.anisotropy=8,t}function GS(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=e.createRadialGradient(128,128,20,128,128,128);t.addColorStop(0,"rgba(110,88,58,1)"),t.addColorStop(.62,"rgba(98,78,52,0.95)"),t.addColorStop(1,"rgba(90,72,48,0)"),e.fillStyle=t,e.fillRect(0,0,256,256);for(let s=0;s<1500;s++){let r=Math.random()*an,a=Math.random()*100;e.globalAlpha=.25,e.fillStyle=Math.random()<.5?"#7d6a4a":"#4e3e28",e.fillRect(128+Math.cos(r)*a,128+Math.sin(r)*a,2+Math.random()*3,2+Math.random()*2)}let i=new zo(n);return i.colorSpace=Ct,i}var bx={wood:{ground:"#ffffff",trees:["Pine_1","Pine_3","GiantPine_1","Pine_5","TallThick_1","DeadTree_1"],tint:null,grass:null},marsh:{ground:"#9aa088",trees:["DeadTree_1","DeadTree_3","TwistedTree_1","TallThick_3","Pine_3","DeadTree_5"],tint:null,grass:"#a8b088"},frost:{ground:"#d8e4f0",trees:["Pine_1","Pine_3","GiantPine_4","Pine_5","DeadTree_5","Pine_1"],tint:"#d8e8ff",grass:"#c8d8e8"}};function VS(){let n=tl(new Fa({map:HS()}),!0);Jo=new Ye(new Na(60,72),n),Jo.rotation.x=-Math.PI/2,Jo.receiveShadow=!0,Fe.add(Jo);let e=new Ye(new Na(5.6,48),tl(new Fa({map:GS(),transparent:!0,depthWrite:!1})));e.rotation.x=-Math.PI/2,e.position.y=.012,e.receiveShadow=!0,Fe.add(e),as=new Mn(Et.ring,on("#ffb020",.85,!0),24),as.frustumCulled=!1,as.count=0,as.material.depthTest=!1,as.renderOrder=4,Fe.add(as),Ws=new Ye(new $c(.32,.6,4).rotateX(Math.PI),on("#ffd24a")),Ws.material.depthTest=!1,Ws.renderOrder=30,Ws.visible=!1,Fe.add(Ws),di=new Ye(Et.thin,on("#ffffff",.55,!0)),di.visible=!1,di.renderOrder=4,di.material.depthTest=!1,Fe.add(di),js=new Mn(Et.ring,on("#7fd0ff",.5,!0),Ne.length),js.frustumCulled=!1,Ne.forEach((i,s)=>Sn(js,s,i.x,.03,i.z,.95)),Fe.add(js);let t=new Qi(.12,.08);os=new Mn(t,on(new se("#ff3a1a").multiplyScalar(3),1,!0),80),os.frustumCulled=!1,os.userData.list=[];for(let i=0;i<40;i++){let s=Math.random()*an,r=14+Math.random()*14;os.userData.list.push({x:Math.cos(s)*r,z:Math.sin(s)*r,y:.5+Math.random()*.9,ph:Math.random()*10})}Fe.add(os),$s=new Mn(Et.sph,on(new se("#9fe8ff").multiplyScalar(2.5),1,!0),70),$s.frustumCulled=!1,$s.userData.list=[];for(let i=0;i<70;i++){let s=Math.random()*an,r=6+Math.random()*18;$s.userData.list.push({a:s,r,y:.4+Math.random()*2,ph:Math.random()*10,sp:.1+Math.random()*.2})}Fe.add($s)}var _h=null;function WS(n){return()=>{let e=n=n+1831565813|0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function $S(n){if(!fe.core||_h===n)return;_h=n,At&&(At.groups.forEach(h=>h&&h.dispose()),At.stump&&At.stump.dispose()),hp.forEach(h=>h.dispose()),hp=[],Ko&&Fe.remove(Ko);let e=bx[n.theme]||bx.wood;Jo.material.color.set(e.ground);let t=WS((n.stage||1)*7919+13),i=[[],[],[],[],[],[]];n.trees.forEach((h,u)=>i[h.v%6].push(u));let s=[];for(let h=0;h<190;h++){let u=t()*an,d=23+t()*17;s.push({x:Math.cos(u)*d,z:Math.sin(u)*d,s:1+t()*.6,v:Math.floor(t()*6),ry:t()*an})}let r=e.trees.map((h,u)=>{let d=i[u],m=s.filter(x=>x.v===u),g=cp(h,d.length+m.length,{height:h.startsWith("Giant")?5.6:h.startsWith("Dead")?4.2:4,tint:e.tint,fade:!0});return g?(d.forEach((x,p)=>{let f=n.trees[x];g.set(p,f.x,0,f.z,f.s,x*2.39)}),m.forEach((x,p)=>g.set(d.length+p,x.x,0,x.z,x.s,x.ry)),g.done(),g.idx=d,g):null}),a=cp("tree_A_cut",n.trees.length,{height:.5,tint:"#c8a888"});a&&(n.trees.forEach((h,u)=>a.hide(u)),a.done()),At={groups:r,stump:a,state:new Int8Array(n.trees.length).fill(1),sway:new Float32Array(n.trees.length)},Ko=new Tt,Fe.add(Ko);let o=(h,u,d,m=1,g=0,x)=>{let p=rs(h);if(!p)return null;if(x){let f=new It().setFromObject(p);m*=x/Math.max(.01,f.max.y-f.min.y)}return p.scale.setScalar(m),p.position.set(u,0,d),p.rotation.y=g,Ko.add(p),p},l=(h,u,d,m,g,x=!0)=>{for(let p=0;p<u;p++){let f=t()*an,_=d+t()*(m-d),v=Math.cos(f)*_,b=Math.sin(f)*_;x&&Ne.some(A=>(A.x-v)**2+(A.z-b)**2<2.6)||n.trees.some(A=>(A.x-v)**2+(A.z-b)**2<.9)||o(h[Math.floor(t()*h.length)],v,b,.8+t()*.5,t()*an,g)}};o("logstack",2.1,-1.3,1,.6,.55),o("barrel",-1.9,-1.6,1,0,.6),o("crate",-2.3,1.4,1,.4,.55),o("sack",1.6,2,1,.2,.35),o("wheelbarrow",2.7,.8,1,1.2,.5),o("weaponrack",-2.7,-.2,1,Math.PI/2,.8),o("bucket_arrows",-2.2,.5,1,0,.45),l(["grave_A","grave_B","gravestone","gravemarker"],22,12,20,.9),l(["Rock_Medium_1","Rock_Medium_2","Rock_Medium_3"],26,5.5,21,.8),l(["Rock_Big_1","Rock_Big_2"],10,16,26,2.2,!1),l(["Bush_Common","Bush_Large","Fern_1","Bush_Common_Flowers"],50,6,24,.9),l(["Mushroom_Common","Mushroom_RedCap","Mushroom_Oyster"],26,6,20,.35),l(["dead_S","ribcage","skull_candle","pumpkin","post_skull","fence_broken","haybale"],16,9,21,.8),o("crypt",-17,-12,1,.8,3.2),o("arch",15,-14,1,-.6,2.6),o("wagon",13,11,1,2.2,1.2),o("scarecrow",-14,12,1,.7,1.9),o("shrine_candles",18,3,1,-1.6,1.3);let c=(h,u,d,m,g,x)=>{let p=cp(h,u,{height:d,shadow:!1,tint:x});if(p){for(let f=0;f<u;f++){let _=t()*an,v=m+Math.pow(t(),.7)*(g-m);p.set(f,Math.cos(_)*v,0,Math.sin(_)*v,.7+t()*.6,t()*an)}p.done(),hp.push(p)}};c("Grass_Common_Short",420,.45,5,26,e.grass),c("Grass_Wide_Short",260,.4,5.5,26,e.grass),c("Grass_Wispy_Tall",150,.7,7,26,e.grass),c("Flower_2_Group",50,.4,6,22),c("Flower_3_Group",40,.4,6,22),c("Clover_1",80,.25,5,22),c("Plant_2",30,.7,8,22),qS()}function XS(n,e){if(!At||At.state.length!==n.trees.length)return;let t=new Set;for(let i=0;i<n.trees.length;i++){let s=n.trees[i],r=s.wood>0?1:0,a=At.groups[s.v%6];if(At.sway[i]>0&&(At.sway[i]=Math.max(0,At.sway[i]-e*3),a&&r)){let l=a.idx.indexOf(i);a.set(l,s.x,0,s.z,s.s,i*2.39,Math.sin(At.sway[i]*18)*.05*At.sway[i]),t.add(a)}if(At.state[i]===r)continue;At.state[i]=r;let o=a?a.idx.indexOf(i):-1;r?(a&&a.set(o,s.x,0,s.z,s.s,i*2.39),At.stump&&At.stump.hide(i)):(a&&a.hide(o),At.stump&&At.stump.set(i,s.x,0,s.z,s.s,i*1.7)),a&&t.add(a),At.stump&&t.add(At.stump)}for(let i of t)i.done()}function qS(){Bn&&Fe.remove(Bn),Bn=new Tt,Fe.add(Bn);let n=rs("bonfire");if(n){let t=new It().setFromObject(n);n.scale.setScalar(1.8/Math.max(.01,t.max.x-t.min.x)),Bn.add(n)}for(let t=0;t<10;t++){let i=t/10*an,s=rs(["Rock_Medium_1","Rock_Medium_2","Rock_Medium_3"][t%3]);if(!s)continue;let r=new It().setFromObject(s);s.scale.setScalar(.38/Math.max(.01,r.max.y-r.min.y)),s.position.set(Math.cos(i)*1.2,0,Math.sin(i)*1.2),s.rotation.y=i*3,Bn.add(s)}for(let t of[.9,2.5,4.1,5.6]){let i=rs("skull_candle");if(!i)continue;let s=new It().setFromObject(i);i.scale.setScalar(.42/Math.max(.01,s.max.y-s.min.y)),i.position.set(Math.cos(t)*1.75,0,Math.sin(t)*1.75),i.rotation.y=-t+Math.PI/2,Bn.add(i);let r=new Ye(Et.sph,on(new se("#ffd27a").multiplyScalar(3)));r.scale.setScalar(.05),r.position.set(Math.cos(t)*1.75,.5,Math.sin(t)*1.75),Bn.add(r)}Hs=bh(14,1.05),Bn.add(Hs);let e=new Ye(Et.disc,on("#3aa8ff",.22,!0));e.position.y=.04,e.scale.setScalar(2.4),Bn.add(e),Bn.userData.glow=e}function jS(n,e){let t=Math.max(.35,Math.min(1.2,n.fuel/70));if(Zo.intensity=(9+13*t)*(.9+.1*Math.sin(e*11)*Math.sin(e*7.3)),Zo.distance=_s(n)*1.7+3,!Bn)return;let i=[[0,0,1.7,2.6],[.25,.1,1.1,1.8],[-.22,.12,1.1,1.7],[.05,-.25,1,1.5],[-.1,.3,1,1.4],[.3,-.2,.8,1.2],[-.3,-.15,.8,1.2]];i.forEach(([s,r,a,o],l)=>{Sn(Hs,l,s,.2,r,a*t,o*t*(.92+.08*Math.sin(e*7+l)),1),Hs.setColorAt(l,Gn.set(l<2?"#62c4ff":"#2f86ff"))}),Hs.count=i.length,Hs.instanceMatrix.needsUpdate=!0,Hs.instanceColor&&(Hs.instanceColor.needsUpdate=!0),Bn.userData.glow.scale.setScalar(2+t*1.2+Math.sin(e*5)*.08),Math.random()<.6*t&&Bt((Math.random()-.5)*.6,.9,(Math.random()-.5)*.6,"#8fd8ff",1.2,1,-.3)}function YS(n,e,t){let i=$l(n),s=0,r=0,a=i[0],o=.42,l=Math.min(650,Math.floor(an*a.r/o)),c=t?.35:1;for(let u=0;u<l;u++){let d=u/l*an+e*.05,m=u*7.31%1;Sn(Gs,s,Math.cos(d)*a.r,0,Math.sin(d)*a.r,(.5+m*.3)*(t?.7:1),(.6+m*.6)*c,1),Gs.setColorAt(s,Gn.setRGB(.22+m*.1,.55+m*.2,1)),s++}for(let u=1;u<i.length;u++){let d=i[u],m=Math.min(80,Math.floor(an*d.r/.5));for(let g=0;g<m&&r<500;g++){let x=g/m*an-e*.08,p=(g*5.17+u)%1;Sn(Vs,r,d.x+Math.cos(x)*d.r,0,d.z+Math.sin(x)*d.r,.36+p*.2,(.4+p*.35)*c,1),Vs.setColorAt(r,Gn.setRGB(1,.5+p*.2,.15)),r++}}Gs.count=s,Vs.count=r,Gs.instanceMatrix.needsUpdate=!0,Vs.instanceMatrix.needsUpdate=!0,Gs.instanceColor&&(Gs.instanceColor.needsUpdate=!0),Vs.instanceColor&&(Vs.instanceColor.needsUpdate=!0),Or.hfN.value=Math.min(el,i.length),i.forEach((u,d)=>{d<el&&Or.hfL.value[d].set(u.x,u.z,u.r,u.k>1?2:1)});let h=i.slice(1).sort((u,d)=>(u.x-Yt.x)**2+(u.z-Yt.z)**2-((d.x-Yt.x)**2+(d.z-Yt.z)**2));Rx.forEach((u,d)=>{let m=h[d];if(!m){u.intensity=0;return}u.position.set(m.x,1.6,m.z),u.intensity=9*(.9+.1*Math.sin(e*9+d)),u.distance=m.r*1.8})}var KS={hut:[["tent",1.25],["home_A",1.9],["home_B",2.5]],torch:[["lantern",1.1],["post_lantern",2.2],["post_lantern",2.6]],tower:[["tower_base",2.3],["tower_A",3.4],["tower_B",3.9]],totem:[["shrine",1.3],["shrine_candles",1.6],["church",3.2]],lodge:[["lumbermill",2],["lumbermill",2.3],["lumbermill",2.6]],well:[["well",1.6],["well",1.9],["well",2.2]]};function JS(n,e,t){n.plots.forEach((o,l)=>{let c=o.b,h=Ys[l],u=c?c.type+c.lv:"";if((h&&h.key)!==u&&(h&&Fe.remove(h.g),Ys[l]=null,c&&fe.core)){let[m,g]=KS[c.type][c.lv-1],x=new Tt;x.position.set(Ne[l].x,0,Ne[l].z),x.rotation.y=-Math.atan2(Ne[l].z,Ne[l].x)+Math.PI/2;let p=new Tt;x.add(p);let f=rs(m);if(f){let b=new It().setFromObject(f);f.scale.setScalar(g/Math.max(.01,b.max.y-b.min.y)),f.position.y=-b.min.y*f.scale.y,p.add(f)}let _={g:x,body:p,key:u,type:c.type,pop:.7,h:g};if(c.type==="lodge")for(let b=0;b<c.lv;b++){let A=rs("lumber");A&&(A.scale.setScalar(.9),A.position.set(-1+b*.3,b*.2,1),p.add(A))}if(c.type==="torch"){let b=bh(2,1.6);p.add(b),_.f=b,_.fh=[1,1.85,2.2][c.lv-1]}if(c.type==="totem"){let b=new Ye(Et.sph,on(new se("#7fe3ff").multiplyScalar(2.5)));b.scale.setScalar(.22),b.position.y=g+.35,p.add(b),_.orb=b}if(c.type==="well"){let b=new Ye(Et.disc,on(new se("#4fc0ff").multiplyScalar(2),.85,!0));b.scale.setScalar(.42*g/1.6),b.position.y=.38*g/1.6,p.add(b),_.w=b}let v=rs("scaffolding");if(v){let b=new It().setFromObject(v);v.scale.setScalar(Math.min(1.6,g)/Math.max(.01,b.max.y-b.min.y)),x.add(v),_.scaff=v}Fe.add(x),Ys[l]=_,Bt(Ne[l].x,.5,Ne[l].z,"#ffd27a",1.5,16)}let d=Ys[l];if(d){if(d.pop>0){d.pop-=t;let m=Math.max(0,d.pop);d.body.scale.y=Math.max(.05,1-m*1.3),d.scaff&&(d.scaff.visible=m>.1),m>.1&&Math.random()<.3&&Bt(Ne[l].x+(Math.random()-.5),.3,Ne[l].z+(Math.random()-.5),"#c8a070",.8)}else d.body.scale.y=1,d.scaff&&(d.scaff.visible=!1);d.g.position.x=Ne[l].x+(c.hitT>0?Math.sin(e*80)*.05:0),d.f&&(Sn(d.f,0,0,d.fh,0,.42,.7+Math.sin(e*9)*.05,1),Sn(d.f,1,.04,d.fh,.03,.26,.45,1),d.f.count=2,d.f.setColorAt(0,Gn.set("#ff9a3a").multiplyScalar(1.5)),d.f.setColorAt(1,Gn.set("#ffd27a").multiplyScalar(1.5)),d.f.instanceMatrix.needsUpdate=!0,d.f.instanceColor&&(d.f.instanceColor.needsUpdate=!0)),d.orb&&(d.orb.position.y=d.h+.35+Math.sin(e*2)*.08),d.w&&(d.w.material.opacity=.6+Math.sin(e*3)*.25)}}),Ne.forEach((o,l)=>Sn(js,l,o.x,.03,o.z,n.plots[l].b?1e-4:.85+Math.sin(e*2+l)*.03)),fe.sel>=0&&Sn(js,fe.sel,Ne[fe.sel].x,.04,Ne[fe.sel].z,1.2);let i=fe.sel>=0&&n.plots[fe.sel]&&n.plots[fe.sel].b,s={tower:"#ffd27a",totem:"#c8a0ff",torch:"#ffe9a0"};if(i&&s[i.type]){let o=Wt[i.type],l=i.lv-1,c=i.type==="tower"?o.range[l]+n.mods.trange:i.type==="totem"?o.range[l]:o.light[l]*n.mods.lightR;di.visible=!0,di.material.color.set(s[i.type]),di.material.opacity=.45+Math.sin(e*4)*.15,di.position.set(Ne[fe.sel].x,.06,Ne[fe.sel].z),di.scale.set(c,1,c)}else di.visible=!1;let r=n.en.find(o=>o.hp>0&&We[o.type].thief);Ws.visible=!!r,r&&(Ws.position.set(r.x,2.3+Math.sin(e*6)*.15,r.z),Ws.rotation.y=e*3);let a=0;for(let o of n.en)o.elite&&o.hp>0&&a<24&&Sn(as,a++,o.x,.05,o.z,o.r*1.5+Math.sin(e*5+o.id)*.06);as.count=a,as.instanceMatrix.needsUpdate=!0,js.instanceMatrix.needsUpdate=!0,js.material.opacity=n.phase==="day"?.45:.12}var Js={bran:{c:"barbarian",right:"axe",atk:"heavy",skill:"spin"},wren:{c:"ranger",left:"bow",atk:"bow",skill:"bow"},sly:{c:"rogue",right:"dagger",left:"dagger",atk:"dual",skill:"dual"},garrick:{c:"knight",right:"sword",left:"shield",atk:"slash",skill:"block"},mira:{c:"cleric",right:"wand",left:"book",atk:"cast",skill:"spell",orb:"#fff2a8"},sable:{c:"witch",right:"staffD",atk:"cast",skill:"spell",orb:"#c08cff"},corvin:{c:"marksman",right:"crossbow",atk:"shoot",skill:"shoot"},thorne:{c:"plantwarrior",right:"swordF",atk:"slash",skill:"heavy"},elder:{c:"lorekeeper",right:"staffB",left:"book",atk:"cast",skill:"summon",orb:"#9ad8ff"},kael:{c:"blackknight",right:"sword2",atk:"heavy",skill:"spin",h:2.1},ember:{c:"mage",right:"staff",atk:"cast",skill:"spell",orb:"#ff8a3a"},seraph:{c:"paladin_with_helmet",right:"hammer",left:"pshield",atk:"heavy",skill:"block"},fenrir:{c:"werewolf_wolf",atk:"punch",skill:"heavy",h:1.75},mordra:{c:"necromancer",right:"skstaff",atk:"cast",skill:"summon",orb:"#7dff9a"},vex:{c:"tiefling",right:"wand",atk:"cast",skill:"spell",orb:"#ff4a3a"}},Fr={husk:{c:"puglin",h:1.3,skins:{marsh:"puglin_2",frost:"puglin_3"}},rogue:{c:"skeleton_rogue",h:1.45,eyes:"#ff4a2a",right:"skblade"},caster:{c:"skeleton_mage",h:1.5,eyes:"#7dff9a",right:"skstaff",atk:"cast"},wolf:{c:"werewolf_wolf",h:1.4,tint:"#7a7488",eyes:"#ff3a2a",atk:"punch"},brute:{c:"skeleton_warrior",h:1.95,eyes:"#ff3a2a",right:"skaxe",left:"skshield",atk:"heavy"},goblin:{c:"puglin",h:1.05,tint:"#ffd24a",lit:!0},fiend:{c:"imp",h:2.05,atk:"throw",skins:{marsh:"imp_2",frost:"imp_3"}},colossus:{c:"skeleton_golem",h:3.4,eyes:"#ff3a1a",right:"golemaxe",atk:"heavy"},necro:{c:"necromancer",h:2.3,tint:"#d8c8ff",eyes:"#7dff9a",right:"skstaff",orb:"#7dff9a",atk:"cast"},frost:{c:"frostgolem",h:3.5,atk:"heavy"}},Ix=["farmer_a","farmer_b","caveman"];function Mh(n){let e=new Set(["druid",...Ix,"skeleton_minion"]);for(let t of n.heroes)e.add(Js[t.id].c);for(let t of Object.keys(Fr))e.add(Fr[t].c);return[...e]}var ZS=n=>Object.values(Fr).map(e=>e.skins&&e.skins[n.theme]).filter(Boolean);function ja(n){return Yo().then(()=>Promise.all([...Mh(n).map(ux),...ZS(n).map(mx)]))}var QS=n=>Js[n].c;function Lx(n,e){let t=Js[n];return Xa(t.c,{height:e||t.h||1.6,right:t.right,left:t.left,orb:t.orb})}function Dx(n=1.75){return Xa("druid",{height:n,right:"druidstaff",orb:"#7fe3ff",orbY:1.15})}function eE(n){if(n==="spider"||n==="brood")return op("spider",{size:n==="brood"?4.2:1.15,byWidth:!0,mul:n==="brood"?"#5a3048":"#4a4058",glow:n==="brood"?"#3a0010":null,map:{idle:"Spider_Idle",walk:"Spider_Walk",attack:"Spider_Attack",die:"Spider_Death"}});if(n==="shade")return op("mon_ghost",{size:1.2,color:"#3a3f6a",glow:"#2a3a8a",glowI:.7,opacity:.85,map:{idle:"Flying_Idle",walk:"Fast_Flying",run:"Fast_Flying",attack:"Headbutt",die:"Death"}});let e=Fr[n];return e?Xa(e.c,{height:e.h,tint:e.tint,eyes:e.eyes,right:e.right,left:e.left,orb:e.orb,lit:e.lit,skin:e.skins&&fe.S&&e.skins[fe.S.theme]}):null}function bp(n,e=1){let t=new Tt,i=new Ye(Et.cyl,FS(n));return i.scale.set(.5*e,.8*e,.5*e),i.position.y=.4*e,t.add(i),{root:t,state(){},once(){},update(){},flash(){},reset(){},carry(){},has:()=>!1}}function tE(){if(!fe.core||!fe.S)return;Ht&&Fe.remove(Ht.root),fi.forEach(e=>e&&Fe.remove(e.root)),fi=[];for(let[,e]of ki)Fe.remove(e.root);ki.clear();for(let[,e]of mp)Fe.remove(e.root);mp.clear();for(let[,e]of vh)Fe.remove(e.root);vh.clear();for(let e in Ks)Ks[e].forEach(t=>Fe.remove(t.root)),Ks[e]=[];for(let e of fe.corpses)Fe.remove(e.r.root);fe.corpses=[],Ht=kr("druid")&&Dx()||bp("#3f5a3a",1.6),Fe.add(Ht.root);let n=new Ye(Et.ring,on(new se("#7fe3ff").multiplyScalar(1.6),.8,!0));n.scale.setScalar(.6),n.position.y=.03,Ht.root.add(n),fe.S.heroes.forEach((e,t)=>{let i=kr(Js[e.id].c)&&Lx(e.id)||bp("#8a6a4a",1.5);Fe.add(i.root),fi[t]=i}),fe.actorsFor=fe.S,fe.actorsChars=Mh(fe.S).filter(kr).length}function nE(n){let t=(Ks[n]||(Ks[n]=[])).pop();return t?(t.reset(),t.dying=0,t):(t=eE(n)||bp("#3a3040",We[n].r*2),t._type=n,Fe.add(t.root),t)}function vx(n){var e;n.root.visible=!1,n.root.position.y=0,(Ks[e=n._type]||(Ks[e]=[])).push(n)}function iE(){let n=new Qi(1,1),e=t=>{let i=new Mn(n,new rn({transparent:!0,depthTest:!1,toneMapped:!1}),t);return i.frustumCulled=!1,i.count=0,i.renderOrder=30,i.setColorAt(0,Gn.set("#fff")),Fe.add(i),i};en={back:e(260),fill:e(260),n:0},en.back.renderOrder=29,en.back.material.opacity=.85}var gh=new I;function xh(n,e,t,i,s,r){let a=en.n++;if(a>=260)return;qa.copy(Rn.quaternion);let o=.11;xi.set(n,e,t),qs.set(i+.06,o+.06,1),Xs.compose(xi,qa,qs),en.back.setMatrixAt(a,Xs),en.back.setColorAt(a,Gn.set("#0a0a0a"));let l=Math.max(.001,i*s);gh.set(-(i-l)/2,0,0).applyQuaternion(qa),xi.set(n+gh.x,e+gh.y,t+gh.z),qs.set(l,o,1),Xs.compose(xi,qa,qs),en.fill.setMatrixAt(a,Xs),en.fill.setColorAt(a,Gn.set(r))}function sE(){pi=new Mn(Et.sph,on("#ffffff",1,!0),220),pi.frustumCulled=!1,pi.count=0,pi.setColorAt(0,Gn.set("#fff")),Fe.add(pi),mi=new Mn(Et.box,on("#fff2c8"),140),mi.frustumCulled=!1,mi.count=0,mi.setColorAt(0,Gn.set("#fff")),Fe.add(mi),gi=new Mn(Et.sph,on("#ffffff",1,!0),Ke.max),gi.frustumCulled=!1,gi.count=0,gi.setColorAt(0,Gn.set("#fff")),Fe.add(gi);for(let n=0;n<Ke.max;n++)Ke.col.push(new se);iE(),rE()}var vp=120,Ur=null,Nr=[];function rE(){let n=new Ns().load("assets/ui/fx.png");n.colorSpace=Ct,n.magFilter=Jt,n.generateMipmaps=!1,n.minFilter=fn;let e=new Jc().copy(new Qi(1,1));e.instanceCount=0,e.setAttribute("aRect",new Di(new Float32Array(vp*4),4)),e.setAttribute("aA",new Di(new Float32Array(vp*4),4));let t=new Ft({uniforms:{map:{value:n},uAt:{value:new Se(2048,1024)}},transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aRect; attribute vec4 aA; uniform vec2 uAt; varying vec2 vUv;
      void main() { vec4 c = modelViewMatrix * vec4(aA.xyz, 1.0); float asp = abs(aRect.z) * uAt.x / (aRect.w * uAt.y);
        c.xy += position.xy * vec2(asp, 1.0) * aA.w; c.z += 0.45 * aA.w; gl_Position = projectionMatrix * c;
        vUv = vec2(aRect.x + uv.x * aRect.z, aRect.y + uv.y * aRect.w); }`,fragmentShader:"uniform sampler2D map; varying vec2 vUv; void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.05) discard; gl_FragColor = vec4(t.rgb * 1.15, t.a); }"});Ur=new Ye(e,t),Ur.frustumCulled=!1,Ur.renderOrder=25,Fe.add(Ur)}function jt(n,e,t,i,s=1,r={}){let a=Q0[n];!a||!Ur||(Nr.length>=vp&&Nr.shift(),Nr.push({F:a,x:e,y:t,z:i,s,t:-(r.delay||0),flip:r.flip??Math.random()<.5,rot:r.rot||0,speed:r.speed||1}))}function aE(n){if(!Ur)return;let e=Ur.geometry,t=e.attributes.aRect.array,i=e.attributes.aA.array,s=0;for(let r=Nr.length-1;r>=0;r--){let a=Nr[r];a.t+=n*a.speed;let o=a.F;if(Math.floor(a.t*o.f)>=o.n){Nr.splice(r,1);continue}}for(let r of Nr){if(r.t<0)continue;let a=r.F,o=Math.min(a.n-1,Math.floor(r.t*a.f)),l=o%a.c,c=Math.floor(o/a.c),h=(a.x+l*a.w)/2048,u=a.w/2048,d=a.h/1024,m=1-(a.y+(c+1)*a.h)/1024;t[s*4]=r.flip?h+u:h,t[s*4+1]=m,t[s*4+2]=r.flip?-u:u,t[s*4+3]=d,i[s*4]=r.x,i[s*4+1]=r.y,i[s*4+2]=r.z,i[s*4+3]=r.s,s++}e.instanceCount=s,e.attributes.aRect.needsUpdate=!0,e.attributes.aA.needsUpdate=!0}function Bt(n,e,t,i,s=1,r=1,a=.6){for(let o=0;o<r;o++){let l=-1;for(let u=0;u<Ke.max;u++){let d=(Ke.n+u)%Ke.max;if(Ke.life[d]<=0){l=d;break}}if(l<0)return;Ke.n=l+1,Ke.life[l]=.5+Math.random()*.6,Ke.x[l]=n,Ke.y[l]=e,Ke.z[l]=t,Ke.g[l]=a;let c=Math.random()*an,h=(.5+Math.random())*s;Ke.vx[l]=Math.cos(c)*h*.6,Ke.vz[l]=Math.sin(c)*h*.6,Ke.vy[l]=(.6+Math.random())*s,Ke.s[l]=.06+Math.random()*.06,Ke.col[l].set(i).multiplyScalar(2)}}function oE(n){let e=0;for(let t=0;t<Ke.max;t++){if(Ke.life[t]<=0)continue;Ke.life[t]-=n,Ke.x[t]+=Ke.vx[t]*n,Ke.y[t]+=Ke.vy[t]*n,Ke.z[t]+=Ke.vz[t]*n,Ke.vy[t]-=Ke.g[t]*n;let i=Ke.s[t]*Math.min(1,Ke.life[t]*2.5);Sn(gi,e,Ke.x[t],Ke.y[t],Ke.z[t],i),gi.setColorAt(e,Ke.col[t]),e++}gi.count=e,gi.instanceMatrix.needsUpdate=!0,gi.instanceColor&&(gi.instanceColor.needsUpdate=!0)}function gn(n,e,t,i,s=.5,r=.06,a=!0){let o=nl.find(l=>l.t<=0&&!l.disc);o||(o={m:new Ye(Et.ring,on(i,1,!0)),t:0},Fe.add(o.m),nl.push(o)),o.m.material.color.set(i).multiplyScalar(1.8),o.m.position.set(n,r,e),o.t=s,o.dur=s,o.r=t,o.grow=a,o.m.visible=!0,o.m.scale.setScalar(a?t*.2:t)}function up(n,e,t,i,s){let r=nl.find(a=>a.t<=0&&a.disc);r||(r={m:new Ye(Et.disc,on(i,.3,!0)),t:0,disc:!0},Fe.add(r.m),nl.push(r)),r.m.material.color.set(i),r.m.position.set(n,.05,e),r.t=s,r.dur=s,r.r=t,r.grow=!1,r.m.visible=!0,r.m.scale.setScalar(t)}function lE(n){for(let e of nl){if(e.t<=0)continue;e.t-=n;let t=1-e.t/e.dur;e.grow&&e.m.scale.setScalar(e.r*(.2+.8*Math.sqrt(t))),e.m.material.opacity=(e.disc?.35:1)*Math.min(1,(1-t)*2),e.t<=0&&(e.m.visible=!1)}}function cE(n,e="#9fe8ff"){let t=gp.find(r=>r.t<=0);if(!t){let r=new Dt;r.setAttribute("position",new Pt(new Float32Array(192),3)),t={l:new Ls(r,new Pr({color:e,transparent:!0,toneMapped:!1})),t:0},Fe.add(t.l),gp.push(t)}let i=t.l.geometry.attributes.position.array,s=0;for(let r=0;r<n.length-1&&s<60;r++){let a=n[r],o=n[r+1];for(let l=0;l<=5&&s<63;l++){let c=l/5,h=l===0||l===5?0:.25;i[s*3]=a.x+(o.x-a.x)*c+(Math.random()-.5)*h,i[s*3+1]=(r===0?2.8-1.9*c:.9)+(Math.random()-.5)*h,i[s*3+2]=a.z+(o.z-a.z)*c+(Math.random()-.5)*h,s++}}t.l.geometry.setDrawRange(0,s),t.l.geometry.attributes.position.needsUpdate=!0,t.l.material.color.set(e).multiplyScalar(3),t.t=.22,t.l.visible=!0}function hE(n){for(let e of gp)e.t<=0||(e.t-=n,e.l.material.opacity=Math.max(0,e.t/.22),e.t<=0&&(e.l.visible=!1))}function _x(n,e,t,i=0,s=9,r=.5){let a=xp.find(o=>o.t<=0);if(!a){let o=new Ye(Et.cyl,on(t,.7,!0));a={m:o,t:0},Fe.add(o),xp.push(a)}a.m.material.color.set(t).multiplyScalar(1.5),a.m.position.set(n,s/2,e),a.m.scale.set(r,s,r),a.t=.45+i,a.m.visible=!1,a.x=n,a.z=e,a.col=t}function uE(n){for(let e of xp)e.t<=0||(e.t-=n,!(e.t>.45)&&(e.m.visible||(e.m.visible=!0,gn(e.x,e.z,1.1,e.col,.4),Bt(e.x,.3,e.z,e.col,2,6)),e.m.material.opacity=Math.max(0,e.t/.45)*.8,e.m.scale.x=e.m.scale.z=.5*(e.t/.45+.2),e.t<=0&&(e.m.visible=!1)))}var yh={skull:"#7fe3ff",fire:"#ff8a3a",hex:"#c08cff",holy:"#fff2a8",arcane:"#9ad8ff",soul:"#7dff9a",deadeye:"#ffe08a",efire:"#ff5a2a",esoul:"#7dff6a"};function Mp(n,e){for(let t of e)switch(t.t){case"nova":jt("spark_b",t.x,.9,t.z,2.6),gn(t.x,t.z,t.r,"#6fd4ff",.55),gn(t.x,t.z,t.r*.7,"#bff0ff",.4);for(let i=0;i<28;i++){let s=i/28*an;Bt(t.x+Math.cos(s)*t.r*.8,.3,t.z+Math.sin(s)*t.r*.8,"#7fe3ff",1.2)}fe.shake=.25,Ht&&Ht.once("spell",.6,1.4);break;case"die":{let i=t.boss?40:t.type==="spider"?5:9;Bt(t.x,.5,t.z,"#9fe8ff",1.2,i),t.boss?(jt("boom",t.x,1.6,t.z,4),jt("skull",t.x,2,t.z,3,{delay:.25})):t.type==="spider"?jt("goo",t.x,.5,t.z,1.1):jt("skull",t.x,.9,t.z,t.type==="brute"||t.type==="fiend"?1.7:1.15),yx(t),t.boss&&(fe.shake=.6);break}case"burnup":Bt(t.x,.5,t.z,"#ffd27a",1.2,6),jt("skull",t.x,.9,t.z,1.1),yx(t);break;case"chain":cE(t.pts),t.pts.forEach((i,s)=>s>0&&jt("zap",i[0]??i.x,.9,i[1]??i.z,1.3,{delay:s*.03}));break;case"whirl":gn(t.x,t.z,t.r,"#ffd27a",.4),Kn(n,t.i);break;case"grove":jt("heal",t.x,1,t.z,3),gn(t.x,t.z,t.r,"#fff2a8",.6),Bt(t.x,.3,t.z,"#fff2a8",1,16),Kn(n,t.i);break;case"oath":gn(t.x,t.z,t.r,"#5ad8ff",.6),gn(t.x,t.z,1.2,"#ffffff",.4),Kn(n,t.i);break;case"hexzone":up(t.x,t.z,t.r,"#9a5aff",t.dur),Kn(n,t.i);break;case"bramble":up(t.x,t.z,t.r,"#5ad04a",t.dur),Kn(n,t.i);break;case"lore":gn(t.x,t.z,6,"#9ad8ff",.8),Kn(n,t.i);break;case"holy":jt("holy",t.x,1.2,t.z,t.r*1.1),gn(t.x,t.z,t.r,"#fff2a8",.6),_x(t.x,t.z,"#fff2a8",0,7,1.2),Kn(n,t.i);break;case"leap":jt("dust",t.x,.6,t.z,t.r*1.2),gn(t.x,t.z,t.r,"#c8d4ff",.45),Bt(t.x,.3,t.z,"#c8d4ff",1.8,14),fe.shake=.2,Kn(n,t.i);break;case"blink":Bt(t.x,.8,t.z,"#9a7aff",1.2,10),Kn(n,t.i);break;case"raise":jt("raise",t.x,1.3,t.z,2.4),gn(t.x,t.z,2.2,"#7dff9a",.6),Kn(n,t.i);break;case"raiseE":jt("raise",t.x,1.3,t.z,2.4),gn(t.x,t.z,2,"#7dff6a",.6);{let i=ki.get(t.id);i&&i.once("summon",.8)}break;case"hellfire":case"charge":Kn(n,t.i);break;case"meteor":fe.meteors.push({x:t.x,z:t.z,t:.7,r:t.r}),up(t.x,t.z,t.r,"#ff6a2a",.7),Kn(n,t.i);break;case"boom":jt(t.small?"boom_s":"boom",t.x,t.small?.8:1.4,t.z,t.small?1.5:Math.max(2.6,t.r*1.5)),gn(t.x,t.z,t.r,"#ffb03a",t.small?.3:.5),Bt(t.x,.4,t.z,"#ff8a3a",t.small?1.5:2.5,t.small?8:30),t.small||(fe.shake=.35),t.small&&_x(t.x,t.z,"#ff6a2a",0,6,.4);break;case"slam":jt(t.chill?"spark_b":"dust",t.x,.7,t.z,t.r*1.3),gn(t.x,t.z,t.r,t.chill?"#9fe8ff":"#ff6a4a",.45),Bt(t.x,.2,t.z,t.chill?"#dff4ff":"#b0a090",1.5,14),fe.shake=.3;break;case"heal":Bt(t.x,.8,t.z,"#7dff9a",.8,5),Math.random()<.5&&jt("heal",t.x,1,t.z,1.2);break;case"hit":t.k!=="tarrow"&&t.k!=="arrow"&&Bt(t.x,.8,t.z,yh[t.k]||"#ffffff",.8,3),jt(t.k==="skull"||t.k==="arcane"?"imp_b":"imp_y",t.x,.9,t.z,t.k==="tarrow"||t.k==="arrow"?.7:.95);break;case"ehit":Bt(t.x,.8,t.z,yh[t.k]||"#ff5a2a",1,4),jt("imp_o",t.x,.9,t.z,.9);break;case"ruin":jt("dust",Ne[t.i].x,1,Ne[t.i].z,3),Bt(Ne[t.i].x,.6,Ne[t.i].z,"#8a6440",2,26),fe.shake=.2;break;case"feed":for(let i=0;i<14;i++)Bt((Math.random()-.5)*.6,.6,(Math.random()-.5)*.6,"#7fd0ff",2.4);break;case"brood":gn(t.x,t.z,1.8,"#a07ad0",.4);break;case"chop":At&&At.sway[t.j]!==void 0&&(At.sway[t.j]=1),n.trees[t.j]&&Bt(n.trees[t.j].x,.8,n.trees[t.j].z,"#c8a070",.8,2);break;case"cast":Ht&&Ht.once("cast",.35,1.6);break;case"hattack":{let i=fi[t.i],s=n.heroes[t.i];i&&s&&i.once(Js[s.id].atk,.45,1.4);break}case"aattack":{let i=vh.get(t.id);i&&i.once("chop1",.5,1.4);break}case"eattack":{let i=ki.get(t.id);if(i){let s=n.en.find(a=>a.id===t.id),r=s&&Fr[s.type]&&Fr[s.type].atk;i.once(r&&i.has(r)?r:i.has("attack")?"attack":"slash",.5,1.3)}break}case"down":t.k==="s"&&Ht?Ht.once("die",99):t.k==="h"&&fi[t.i]&&fi[t.i].once("die",99);break;case"respawn":t.k==="s"&&Ht?(Ht.reset(),gn(0,0,2,"#7fe3ff",.6),jt("spark_b",0,1,0,2.2)):t.k==="h"&&fi[t.i]&&fi[t.i].reset();break;case"win":Ht&&Ht.once("cheer",99),fi.forEach(i=>i&&i.once("cheer",99));break}}function Kn(n,e){let t=fi[e],i=n.heroes[e];t&&i&&t.once(Js[i.id].skill,.7,1.2)}function yx(n){let e=ki.get(n.id);e&&(e.once("die",9),e.dying=1.6,ki.delete(n.id),fe.corpses.push({r:e,type:n.type}))}var dE=0;function il(n,e){let t=fe.S!==n;fe.S=n,fe.mode=e||"run",t&&(Ys.forEach(i=>i&&Fe.remove(i.g)),Ys=[],_h=null,fe.actorsFor=null,fe.camInit=!1)}function wh(n){fe.sel=n}function Sh(n){fe.zoom=Math.max(.65,Math.min(1.35,n))}var Eh=()=>fe.zoom;function Mx(n,e,t,i){let s=new Set;for(let r of e){let a=n.get(r.id);if(!a){if(a=t(r),!a)continue;n.set(r.id,a),Fe.add(a.root)}s.add(r.id),i(a,r)}for(let[r,a]of n)s.has(r)||(Fe.remove(a.root),n.delete(r))}function wp(n){if(!fe.ready||!fe.S)return;let e=fe.S,t=Math.min(.05,n),i=dE+=t;Or.hfT.value=i;let s=e.phase==="day"?Math.max(0,Math.min(1,e.pt/2.5,(e.plen-e.pt)/6)):0;Or.hfDay.value=s*.55,fe.hemi.intensity=.8+s*.9,Hn.intensity=1.3+s*.9,wn.background.setRGB(.02+s*.05,.027+s*.06,.05+s*.09),wn.fog.color.copy(wn.background),fE(),fe.core&&_h!==e&&$S(e),fe.core&&(fe.actorsFor!==e||fe.actorsChars!==Mh(e).filter(kr).length)&&tE(),YS(e,i,s>.5),jS(e,i),XS(e,t),JS(e,i,t),fe.core&&Mx(mp,e.vill.filter(p=>p.st!=="home"),p=>{let f=Ix[p.look%3];return kr(f)?Xa(f,{height:1.35,right:"axe",carry:!0}):null},(p,f)=>{p.root.position.set(f.x,0,f.z),p.root.rotation.y=-f.face,p.carry(f.carry>0),p.state(f.st==="chop"?"chop":f.moving?f.st==="flee"?"run":"walk":"idle"),p.update(t)}),fe.core&&Mx(vh,e.allies,()=>kr("skeleton_minion")?Xa("skeleton_minion",{height:1.2,tint:"#9ad0ff",eyes:"#5ad8ff"}):null,(p,f)=>{p.root.position.set(f.x,0,f.z),p.root.rotation.y=-f.face,p.state(f.moving?"run":"idle"),p.update(t)});let r=e.sh;Ht&&(Ht.root.position.set(r.x,0,r.z),Ht.root.rotation.y=-r.face,r.dead<=0&&Ht.state(r.moving?"run":"idle"),Ht.update(t),Ht.root.visible=!(r.dead>0&&r.dead<4.5)),e.heroes.forEach((p,f)=>{let _=fi[f];_&&(_.root.position.set(p.x,0,p.z),_.root.rotation.y=-p.face,p.dead<=0&&_.state(p.st==="run"?"run":"idle"),_.update(t),_.root.visible=!(p.dead>0&&p.dead<8.5))});let a=new Set;if(fe.core)for(let p of e.en){if(p.hp<=0)continue;let f=ki.get(p.id);f||(f=nE(p.type),ki.set(p.id,f),/husk|rogue|brute|caster/.test(p.type)&&f.once("spawn",.9)),a.add(p.id);let _=We[p.type];f.root.visible=!0,f.root.position.set(p.x,_.fly?.35+Math.sin(i*3+p.id)*.12:0,p.z),f.root.rotation.y=-p.face,f.state(p.moving?_.speed>2.4?"run":"walk":"idle"),f.update(t),f.flash(p.flash>0?1:0),f.root.scale.setScalar(p.elite?1.3:1),(p.elite||_.thief)&&Math.random()<t*14&&Bt(p.x+(Math.random()-.5)*p.r*2,.2+Math.random()*1.4,p.z+(Math.random()-.5)*p.r*2,_.thief?"#ffe27a":"#ffb020",.35,1,-.8)}for(let[p,f]of ki)a.has(p)||(vx(f),ki.delete(p));fe.corpses=fe.corpses.filter(p=>(p.r.dying-=t,p.r.update(t),p.r.dying<.5&&(p.r.root.position.y-=t*1.2),p.r.dying<=0?(vx(p.r),!1):!0));let o=0,l=0;for(let p of e.shots)if(p.k==="arrow"||p.k==="tarrow"||p.k==="bolt"){if(l>=140)continue;let f=Math.atan2(p.tz-p.z,p.tx-p.x);Sn(mi,l,p.x,p.y?1.4:1,p.z,.55,.045,.045,-f),mi.setColorAt(l,Gn.set(p.k==="bolt"?"#ffe08a":"#fff2c8")),l++}else{if(o>=220)continue;let f=p.k==="fire"||p.k==="efire"||p.k==="deadeye"?.3:p.k==="skull"?.28:.22;Sn(pi,o,p.x,1,p.z,f),pi.setColorAt(o,Gn.set(yh[p.k]||"#fff").multiplyScalar(2.2)),o++,Math.random()<.5&&Bt(p.x,1,p.z,yh[p.k]||"#fff",.2,1,0)}pi.count=o,mi.count=l,pi.instanceMatrix.needsUpdate=mi.instanceMatrix.needsUpdate=!0,pi.instanceColor&&(pi.instanceColor.needsUpdate=!0),mi.instanceColor&&(mi.instanceColor.needsUpdate=!0),fe.meteors=fe.meteors.filter(p=>{p.t-=t;let f=Math.max(0,p.t/.7);return Bt(p.x+f*3,.3+f*9,p.z-f*2,"#ff8a3a",.3,3,0),p.t>0});let c=_s(e),h=0;for(let p of os.userData.list){let f=Math.hypot(p.x,p.z);if(!(!(Math.sin(i*.7+p.ph)>-.2&&(i+p.ph)%4>.15&&f>c+1.5)||e.phase==="day"))for(let v of[-1,1]){let b=Math.atan2(p.z,p.x)+Math.PI/2;xi.set(p.x+Math.cos(b)*v*.09,p.y,p.z+Math.sin(b)*v*.09),qs.set(1,1,1),Xs.compose(xi,Rn.quaternion,qs),os.setMatrixAt(h++,Xs)}}os.count=h,os.instanceMatrix.needsUpdate=!0,$s.userData.list.forEach((p,f)=>{let _=p.a+i*p.sp,v=p.r+Math.sin(i*.5+p.ph)*.8,b=.5+.5*Math.sin(i*2.3+p.ph*3);Sn($s,f,Math.cos(_)*v,p.y+Math.sin(i*1.3+p.ph)*.3,Math.sin(_)*v,.05*b+.01)}),$s.instanceMatrix.needsUpdate=!0,en.n=0;for(let p of e.en){if(p.hp<=0||p.hp>=p.max)continue;let f=We[p.type],_=Fr[p.type],v=f.boss?2.4:f.r*1.6+.35,b=f.fly?1.8:p.type==="spider"?.9:p.type==="brood"?2.6:_?_.h+.35:1.6;xh(p.x,b,p.z,v,p.hp/p.max,"#ffd60a")}r.dead<=0&&r.hp<r.max&&xh(r.x,2.15,r.z,.9,r.hp/r.max,"#4cd964"),e.heroes.forEach(p=>{p.dead<=0&&p.hp<p.max&&xh(p.x,(Js[p.id].h||1.6)+.4,p.z,.8,p.hp/p.max,"#4cd964")}),e.plots.forEach((p,f)=>{let _=p.b;_&&_.hp<_.max&&xh(Ne[f].x,(Ys[f]?Ys[f].h:2)+.5,Ne[f].z,1,_.hp/_.max,"#4cd964")}),en.back.count=en.fill.count=Math.min(260,en.n),en.back.instanceMatrix.needsUpdate=en.fill.instanceMatrix.needsUpdate=!0,en.back.instanceColor&&(en.back.instanceColor.needsUpdate=!0),en.fill.instanceColor&&(en.fill.instanceColor.needsUpdate=!0),oE(t),aE(t),lE(t),hE(t),uE(t);let u=fe.mode==="home",d=u?Math.sin(i*.08)*1.2+1.2:r.x*.6,m=u?.8:r.z*.6;fe.camInit||(Yt.set(d,0,m),fe.camInit=!0),Yt.x+=(d-Yt.x)*Math.min(1,t*3),Yt.z+=(m-Yt.z)*Math.min(1,t*3);let g=fe.shake>0?(fe.shake-=t,fe.shake*.3):0,x=u?.62:fe.zoom;Rn.position.set(Yt.x+lp.x*x+(Math.random()-.5)*g,lp.y*x*(u?.75:1),Yt.z+lp.z*x+(Math.random()-.5)*g),Rn.lookAt(Yt.x,u?.9:0,Yt.z),Hn.position.set(Yt.x-8,16,Yt.z+6),Hn.target.position.set(Yt.x,0,Yt.z),Or.hfCam.value.set(Yt.x,Yt.z),ui?ui.render():tn.render(wn,Rn),fe.calls=tn.info.render.calls}var _p=0,wx=0,Sx=0;function fE(){let n=tn.domElement,e=n.clientWidth,t=n.clientHeight,i=tn.getPixelRatio();e===_p&&t===wx&&i===Sx||(_p=e,wx=t,Sx=i,tn.setSize(e,t,!1),Rn.aspect=e/Math.max(1,t),Rn.fov=Rn.aspect>1.6?36:46,Rn.updateProjectionMatrix(),Tx=e,Ax=t,ui&&(ui.setPixelRatio(i),ui.setSize(e,t)))}function Sp(n){n!==Qo&&(Qo=n,tn&&(tn.setPixelRatio(Cx()),tn.shadowMap.enabled=n==="high",Hn.castShadow=n==="high",wn.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>{i.needsUpdate=!0})}),Px(),_p=0))}var Ex=new eh,pE=new ai(new I(0,1,0),0);function Ep(n,e){let t=tn.domElement.getBoundingClientRect(),i=new Se((n-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1);Ex.setFromCamera(i,Rn);let s=new I;return Ex.ray.intersectPlane(pE,s)?{x:s.x,z:s.z}:null}function sl(n,e,t){return xi.set(n,e,t).project(Rn),{x:(xi.x*.5+.5)*Tx,y:(-xi.y*.5+.5)*Ax}}var mE=()=>({calls:fe.calls,core:!!fe.core}),gE=()=>({scene:wn,camera:Rn,renderer:tn});var Sm={};Ul(Sm,{arrows:()=>bm,banner:()=>Rl,blessings:()=>pm,closeSheet:()=>_i,dmgNum:()=>wm,endMode:()=>Mm,endScreen:()=>ym,hideHint:()=>gm,hud:()=>xm,hudStart:()=>mm,init:()=>hm,joy:()=>to,openLogin:()=>Hh,openPause:()=>Tl,openSheet:()=>vm,press:()=>nr,rewards:()=>Cn,screen:()=>yE,setLoad:()=>El,sheetOpen:()=>Cl,sheetRefresh:()=>Gh,show:()=>Vt,showHow:()=>Al,toast:()=>at});var Uh={};Ul(Uh,{ACH:()=>Bx,CHESTS:()=>Hr,LOGIN:()=>Lh,META_KEY:()=>Rp,OFFERS:()=>Ap,PASS:()=>Jn,RUN_KEY:()=>er,STAR_CHEST:()=>Gr,achList:()=>fl,addGear:()=>Ya,afkPending:()=>Ih,afkRates:()=>Hx,badges:()=>im,bestStars:()=>Ka,buyChest:()=>Hp,buyDeal:()=>tm,buyOffer:()=>nm,buyPremium:()=>Zp,buyUp:()=>Vp,canClaimTier:()=>Qs,canGearUp:()=>Ah,canLevel:()=>Th,canLogin:()=>Vr,canStar:()=>Ja,canStarChest:()=>dl,canUp:()=>ul,claimAch:()=>qp,claimAfk:()=>jp,claimAllPass:()=>Qp,claimLogin:()=>Yp,claimQuest:()=>Kp,claimQuestBonus:()=>Jp,claimStarChest:()=>Xp,claimTier:()=>Dh,daily:()=>Za,deals:()=>gl,equip:()=>Np,finishMode:()=>$p,finishStage:()=>Wp,freeChestIn:()=>hl,fresh:()=>rl,gearMods:()=>ol,gearName:()=>Up,gearUp:()=>Fp,heroGear:()=>Ux,levelUp:()=>Lp,load:()=>Pp,merge:()=>Nx,mergeAll:()=>zp,mergeGroups:()=>cl,modeOpen:()=>Ch,offers:()=>kh,openChest:()=>zr,passLevel:()=>Qa,passReward:()=>ml,power:()=>ls,questList:()=>pl,rollOne:()=>Ox,save:()=>Ip,stageReady:()=>bE,starChestReward:()=>zx,starUp:()=>Dp,summon:()=>Gp,teamOpts:()=>ll,teamPower:()=>cs,teamSize:()=>Br,today:()=>al,totalStars:()=>Ph,unequip:()=>Op,unlocked:()=>Rh});var Rp="hollowfire.meta.v1",er="hollowfire.run.v1",al=(n=Date.now())=>{let e=new Date(n);return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},kx=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0},Cp=n=>()=>{let e=n=n+1831565813|0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296};function rl(n=Date.now()){return{v:2,gold:1500,gems:600,scrolls:3,stones:20,heroes:{bran:{lv:1,stars:1,shards:0},wren:{lv:1,stars:1,shards:0}},gear:[],gid:1,pity:0,pulls:0,ups:{},team:["bran","wren"],diff:"normal",stage:1,stars:{},runs:0,wins:0,settings:{sound:!0,music:!0,gfx:"high"},seenHow:!1,newHeroes:[],stats:{wins:0,kills:0,summons:0,levels:0,chests:0,afk:0,buys:0,gearUps:0,stars:0,nights:0,bosses:0,elites:0,goblins:0},records:{endless:0,rush:0},starChests:0,ach:{},daily:null,login:{day:0,last:""},pass:{xp:0,prem:!1,free:[],paid:[]},shop:{day:"",bought:[],freeChest:0},offers:{bought:[]},afk:{since:n},firstGear:!1}}function Pp(n=globalThis.localStorage,e=Date.now()){let t=null;try{t=JSON.parse(n.getItem(Rp))}catch{t=null}if(!t||typeof t!="object")return rl(e);(!t.v||t.v<2)&&(t=xE(t,e));let i=rl(e);for(let s of Object.keys(i))t[s]===void 0&&(t[s]=i[s]);t.settings=Object.assign({},i.settings,t.settings||{}),t.stats=Object.assign({},i.stats,t.stats||{});for(let s of["login","pass","shop","offers","afk","records","ach"])t[s]=Object.assign({},i[s],t[s]||{});for(let s of Object.keys(t.heroes)){if(!pt[s]){delete t.heroes[s];continue}let r=t.heroes[s];r.lv=Math.max(1,Math.min(Ei,r.lv|0||1)),r.stars=Math.max(1,Math.min(bs,r.stars|0||1)),r.shards=r.shards|0}return t.team=(t.team||[]).filter(s=>t.heroes[s]),t.team.length||(t.team=Object.keys(t.heroes).slice(0,2)),t.gear=(t.gear||[]).filter(s=>Ti[s.slot]&&oo.includes(s.rar)).map(s=>s.eq&&!t.heroes[s.eq]?Object.assign(s,{eq:null}):s),t.stage=Math.max(1,Math.min(ur,t.stage|0||1)),t}function xE(n,e){let t=rl(e),i={moss:"mira",lyra:"corvin"};t.gold+=Math.round((n.embers||0)*8),t.gems+=Math.round((n.shards||0)*3),t.heroes={};for(let[s,r]of Object.entries(n.heroes||{})){let a=i[s]||s;pt[a]&&(t.heroes[a]={lv:Math.max(1,r.lv|0),stars:Math.max(1,Math.min(bs,r.stars|0||1)),shards:(r.dupes|0)*10})}return Object.keys(t.heroes).length||(t.heroes=rl(e).heroes),t.team=(n.team||[]).map(s=>i[s]||s).filter(s=>t.heroes[s]),t.ups=n.ups||{},t.pity=n.pity|0,t.pulls=n.pulls|0,t.runs=n.runs|0,t.wins=n.wins|0,t.diff=n.diff||"normal",t.settings=Object.assign(t.settings,n.settings||{}),t.seenHow=!!n.seenHow,n.best&&Object.values(n.best).some(s=>s>=8)&&(t.stage=3,t.gems+=200),t}function Ip(n,e=globalThis.localStorage){try{e.setItem(Rp,JSON.stringify(n))}catch{}}var Br=n=>2+(n.ups.slot3?1:0);function Ux(n,e){return n.gear.filter(t=>t.eq===e)}function ol(n,e){let t={dmg:0,hp:0,rate:0,cd:0};for(let i of Ux(n,e)){let s=Hl(i);for(let r in t)t[r]+=s[r]}return t}function ls(n,e){let t=n.heroes[e];return t?tg(e,t.lv,t.stars,ol(n,e)):0}function cs(n){return n.team.slice(0,Br(n)).reduce((e,t)=>e+ls(n,t),0)}function ll(n){return n.team.slice(0,Br(n)).filter(e=>n.heroes[e]).map(e=>({id:e,lv:n.heroes[e].lv,stars:n.heroes[e].stars,gm:ol(n,e)}))}function Th(n,e){let t=n.heroes[e];return!!t&&t.lv<Ei&&n.gold>=ao(t.lv)}function Lp(n,e){if(!Th(n,e))return!1;let t=n.heroes[e];return n.gold-=ao(t.lv),t.lv++,n.stats.levels++,!0}function Ja(n,e){let t=n.heroes[e];return!!t&&t.stars<bs&&t.shards>=ro[t.stars]}function Dp(n,e){if(!Ja(n,e))return!1;let t=n.heroes[e];return t.shards-=ro[t.stars],t.stars++,!0}function kp(n,e,t){n.heroes[e]?n.heroes[e].shards+=t:(n.heroes[e]={lv:1,stars:1,shards:Math.max(0,t-Bl[pt[e].rar]*2)},n.newHeroes.includes(e)||n.newHeroes.push(e))}function Ya(n,e,t){let i={uid:n.gid++,slot:e,rar:t,lv:1,eq:null};return n.gear.push(i),i}var Up=n=>Ti[n.slot].names[oo.indexOf(n.rar)];function Np(n,e,t){let i=n.gear.find(s=>s.uid===e);if(!i||!n.heroes[t])return!1;for(let s of n.gear)s.eq===t&&s.slot===i.slot&&(s.eq=null);return i.eq=t,!0}function Op(n,e){let t=n.gear.find(i=>i.uid===e);t&&(t.eq=null)}function Ah(n,e){let t=co(e.lv);return e.lv<Zr[e.rar]&&n.gold>=t.gold&&n.stones>=t.stones}function Fp(n,e){let t=n.gear.find(s=>s.uid===e);if(!t||!Ah(n,t))return!1;let i=co(t.lv);return n.gold-=i.gold,n.stones-=i.stones,t.lv++,n.stats.gearUps++,!0}function cl(n){let e={};for(let t of n.gear){if(t.rar==="M")continue;let i=t.slot+t.rar;(e[i]||(e[i]=[])).push(t)}return Object.values(e).filter(t=>t.length>=3)}function Nx(n,e,t){let i=n.gear.filter(o=>o.slot===e&&o.rar===t).sort((o,l)=>(l.eq?1:0)-(o.eq?1:0)||l.lv-o.lv);if(i.length<3||t==="M")return null;let[s,...r]=i.slice(0,3),a=oo[oo.indexOf(t)+1];for(let o of r)n.gear.splice(n.gear.indexOf(o),1);return s.rar=a,s.lv=Math.max(1,Math.round(s.lv*.7)),s}function zp(n){let e=[],t,i=0;for(;i++<200;){let s=cl(n)[0];if(!s)break;t=Nx(n,s[0].slot,s[0].rar),t&&e.push(t)}return e}var Zs=Object.keys(Ti);function Bp(n,e){let t=0;for(let[i,s]of e)if(t+=s,n<t)return i;return e[e.length-1][0]}var Hr={wood:{name:"Wooden Chest",gems:60,free:4*36e5,gear:[1,[["C",.7],["R",.28],["E",.02]]],gold:[300,700],stones:6,shards:0},silver:{name:"Silver Chest",gems:180,gear:[2,[["C",.25],["R",.55],["E",.18],["L",.02]]],gold:[800,1500],stones:15,shards:10},gold:{name:"Golden Chest",gems:480,gear:[3,[["R",.35],["E",.5],["L",.14],["M",.01]]],gold:[2e3,3500],stones:35,shards:30,scroll:1}};function zr(n,e,t=Math.random){let i=Hr[e],s=[];for(let a=0;a<i.gear[0];a++){let o=Ya(n,Zs[Math.floor(t()*Zs.length)],Bp(t(),i.gear[1]));s.push({k:"gear",g:o})}let r=Math.round(i.gold[0]+t()*(i.gold[1]-i.gold[0]));if(n.gold+=r,s.push({k:"gold",n:r}),n.stones+=i.stones,s.push({k:"stones",n:i.stones}),i.shards){let a=Si.filter(l=>pt[l].rar!=="R"||t()<.5),o=a[Math.floor(t()*a.length)];kp(n,o,i.shards),s.push({k:"shards",id:o,n:i.shards})}return i.scroll&&(n.scrolls+=i.scroll,s.push({k:"scrolls",n:i.scroll})),n.stats.chests++,s}function Hp(n,e,t=Date.now(),i){let s=Hr[e];return e==="wood"&&t-(n.shop.freeChest||0)>=s.free?(n.shop.freeChest=t,zr(n,e,i)):n.gems<s.gems?null:(n.gems-=s.gems,n.stats.buys++,zr(n,e,i))}var hl=(n,e=Date.now())=>Math.max(0,Hr.wood.free-(e-(n.shop.freeChest||0)));function Ox(n,e=Math.random){n.pity++,n.pulls++,n.stats.summons++;let t;if(n.pity>=bn.pity)t="SSR";else{let a=e();t=a<bn.rates.SSR?"SSR":a<bn.rates.SSR+bn.rates.SR?"SR":"R"}t==="SSR"&&(n.pity=0);let i=Si.filter(a=>pt[a].rar===t),s=i[Math.floor(e()*i.length)],r=!n.heroes[s];return r?(n.heroes[s]={lv:1,stars:1,shards:0},n.newHeroes.includes(s)||n.newHeroes.push(s)):n.heroes[s].shards+=Bl[t],{id:s,rar:t,isNew:r,shards:r?0:Bl[t]}}function Gp(n,e,t){if(n.scrolls>=e)n.scrolls-=e;else{let s=e>=10?bn.gems10:bn.gems*e;if(n.gems<s)return null;n.gems-=s}let i=[];for(let s=0;s<e;s++)i.push(Ox(n,t));return i}function ul(n,e){let t=n.ups[e]||0;return t<cr[e].max&&n.gold>=ho(e,t)}function Vp(n,e){if(!ul(n,e))return!1;let t=n.ups[e]||0;return n.gold-=ho(e,t),n.ups[e]=t+1,!0}var Ka=(n,e)=>{let t=n.stars[e]||{};return Math.max(t.easy||0,t.normal||0,t.hard||0)},Rh=(n,e)=>e<=n.stage;function Wp(n,e,t,i,s,r,a,o,l=Math.random,c={}){let h=n.stars[e]||(n.stars[e]={}),u=i&&!(h[t]>0),d=ng(e,t,i,s,r,u,a);Fx(n,d,c),n.gold+=d.gold,n.stones+=d.stones,n.gems+=d.gems,n.scrolls+=d.scrolls,n.pass.xp+=d.passXp;let m=[];for(let x=0;x<d.gear;x++){let p=l(),f=_t(e),_=Bp(p,f.c===1?[["C",.65],["R",.3],["E",.05]]:f.c===2?[["C",.35],["R",.45],["E",.17],["L",.03]]:[["R",.45],["E",.42],["L",.12],["M",.01]]);m.push(Ya(n,Zs[Math.floor(l()*Zs.length)],_))}!n.firstGear&&i&&(n.firstGear=!0,m.push(Ya(n,"weapon","R"))),n.runs++,n.stats.kills+=o,n.stats.nights+=s;let g=!1;if(i){n.wins++,n.stats.wins++;let x=h[t]||0;a>x&&(n.stats.stars+=a-x,h[t]=a),e===n.stage&&e<ur&&(n.stage=e+1,g=!0)}return{rw:d,items:m,firstClear:u,newStage:g}}var bE=(n,e)=>({power:cs(n),rec:Qr(e)});function Fx(n,e,t){e.gold=Math.round(e.gold*(t.goldK||1))+(t.loot?t.loot.gold:0),e.gems+=t.loot?t.loot.gems:0,e.loot=t.loot?t.loot.gems:0,n.stats.bosses+=t.bossKills||0,n.stats.elites+=t.elites||0,n.stats.goblins+=t.goblins||0}var Ch=(n,e)=>n.stage>=Fl[e];function $p(n,e,t,i,s=Math.random,r={}){let a=n.records[e]||0,o=(e==="endless"?Gl:Vl)(t,a);Fx(n,o,r),n.gold+=o.gold,n.stones+=o.stones,n.gems+=o.gems,n.scrolls+=o.scrolls,n.pass.xp+=o.passXp;let l=[];for(let h=0;h<o.gear;h++)l.push(Ya(n,Zs[Math.floor(s()*Zs.length)],Bp(s(),[["R",.5],["E",.38],["L",.11],["M",.01]])));n.runs++,n.stats.kills+=i,e==="endless"&&(n.stats.nights+=t);let c=t>a;return c&&(n.records[e]=t),{rw:o,items:l,record:c,best:Math.max(a,t),prev:a}}var Gr=15,Ph=n=>Object.values(n.stars).reduce((e,t)=>e+(t.easy||0)+(t.normal||0)+(t.hard||0),0),zx=n=>(n+1)%3===0?{gems:200,scrolls:1,chests:{gold:1}}:{gems:150,scrolls:1},dl=n=>Ph(n)>=(n.starChests+1)*Gr;function Xp(n,e=Math.random){if(!dl(n))return null;let t=zx(n.starChests);return n.starChests++,em(n,t,{},e)}var Bx=[{id:"stage",name:"Pathfinder",text:"Clear campaign stages",tiers:[5,10,20,30],gems:[50,100,150,300],val:n=>n.stage-1+(n.stars[ur]&&Ka(n,ur)?1:0)},{id:"kills",name:"Monster Bane",text:"Defeat monsters",tiers:[500,2e3,8e3,25e3],gems:[50,100,200,300],val:n=>n.stats.kills},{id:"heroes",name:"Gathering",text:"Own different heroes",tiers:[4,8,12,15],gems:[50,100,200,400],val:n=>Object.keys(n.heroes).length},{id:"bosses",name:"Giant Slayer",text:"Defeat bosses",tiers:[3,10,30,80],gems:[50,100,200,300],val:n=>n.stats.bosses},{id:"elites",name:"Glow Hunter",text:"Defeat elite monsters",tiers:[10,50,200,600],gems:[50,100,200,300],val:n=>n.stats.elites},{id:"goblins",name:"Thief Catcher",text:"Catch treasure goblins",tiers:[3,15,50,120],gems:[50,100,200,300],val:n=>n.stats.goblins},{id:"stars3",name:"Perfectionist",text:"Stages with 3 stars",tiers:[5,15,30],gems:[80,150,300],val:n=>Object.keys(n.stars).filter(e=>Ka(n,+e)>=3).length},{id:"endless",name:"Night Watch",text:"Endless: best night",tiers:[5,10,15,20,25],gems:[50,100,150,250,400],val:n=>n.records.endless||0},{id:"rush",name:"Boss Breaker",text:"Boss rush: best round",tiers:[2,4,6,8],gems:[60,120,200,400],val:n=>n.records.rush||0},{id:"summons",name:"Spirit Caller",text:"Summon heroes",tiers:[10,50,150],gems:[50,120,250],val:n=>n.stats.summons},{id:"power",name:"Rising Power",text:"Reach team power",tiers:[2e3,5e3,1e4,2e4],gems:[50,100,200,300],val:n=>cs(n)}];function fl(n){return Bx.map(e=>{let t=n.ach[e.id]||0,i=e.val(n),s=t>=e.tiers.length,r=e.tiers[Math.min(t,e.tiers.length-1)];return{id:e.id,name:e.name,text:e.text,tier:t,tiers:e.tiers.length,val:i,goal:r,gems:s?0:e.gems[t],done:s,ready:!s&&i>=r}})}function qp(n,e){let t=fl(n).find(i=>i.id===e);return!t||!t.ready?null:(n.ach[e]=t.tier+1,n.gems+=t.gems,[{k:"gems",n:t.gems}])}function Hx(n){return{gold:240+45*n.stage,stones:1+Math.floor(n.stage/6)}}function Ih(n,e=Date.now()){let t=Math.min(12,(e-n.afk.since)/36e5),i=Hx(n);return{hours:t,gold:Math.floor(i.gold*t),stones:Math.floor(i.stones*t)}}function jp(n,e=Date.now()){let t=Ih(n,e);return t.gold<1?null:(n.gold+=t.gold,n.stones+=t.stones,n.afk.since=e,n.stats.afk++,t)}var Lh=[{gems:100},{gold:5e3},{scrolls:1},{chest:"silver"},{gems:200},{stones:40},{chest:"gold",scrolls:2}],Vr=(n,e=Date.now())=>n.login.last!==al(e);function Yp(n,e=Date.now(),t){if(!Vr(n,e))return null;let i=Lh[n.login.day%7],s=[];return i.gems&&(n.gems+=i.gems,s.push({k:"gems",n:i.gems})),i.gold&&(n.gold+=i.gold,s.push({k:"gold",n:i.gold})),i.scrolls&&(n.scrolls+=i.scrolls,s.push({k:"scrolls",n:i.scrolls})),i.stones&&(n.stones+=i.stones,s.push({k:"stones",n:i.stones})),i.chest&&s.push(...zr(n,i.chest,t)),n.login.day=(n.login.day+1)%7,n.login.last=al(e),s}var Gx=[{id:"win",text:"Win {n} stages",stat:"wins",n:2,gems:30,xp:30},{id:"kill",text:"Defeat {n} monsters",stat:"kills",n:250,gems:20,xp:20},{id:"nights",text:"Survive {n} nights",stat:"nights",n:6,gems:20,xp:20},{id:"summon",text:"Summon {n} hero",stat:"summons",n:1,gems:30,xp:20},{id:"level",text:"Level up heroes {n} times",stat:"levels",n:3,gems:20,xp:20},{id:"chest",text:"Open {n} chest",stat:"chests",n:1,gems:20,xp:20},{id:"afk",text:"Collect camp income",stat:"afk",n:1,gems:20,xp:20},{id:"gear",text:"Upgrade gear {n} times",stat:"gearUps",n:2,gems:20,xp:20},{id:"stars",text:"Earn {n} new stars",stat:"stars",n:2,gems:40,xp:30}];function Za(n,e=Date.now()){let t=al(e);if(!n.daily||n.daily.day!==t){let i=Cp(kx(t)),s=Gx.slice(),r=[];for(;r.length<5;)r.push(s.splice(Math.floor(i()*s.length),1)[0]);n.daily={day:t,quests:r.map(a=>({id:a.id,base:n.stats[a.stat],done:!1})),bonus:!1}}return n.daily}function pl(n,e){return Za(n,e).quests.map(i=>{let s=Gx.find(a=>a.id===i.id),r=Math.min(s.n,n.stats[s.stat]-i.base);return{...s,text:s.text.replace("{n}",s.n),prog:r,ready:r>=s.n&&!i.done,done:i.done}})}function Kp(n,e,t){let i=Za(n,t),s=i.quests.find(a=>a.id===e),r=pl(n,t).find(a=>a.id===e);return!s||!r||!r.ready?null:(s.done=!0,n.gems+=r.gems,n.pass.xp+=r.xp,[{k:"gems",n:r.gems},{k:"xp",n:r.xp}])}function Jp(n,e,t){let i=Za(n,e);return i.bonus||!i.quests.every(s=>s.done)?null:(i.bonus=!0,zr(n,"silver",t))}var Jn={tiers:30,xp:100,premGems:1200};function ml(n,e){return n==="free"?e%10===0?{chest:"gold"}:e%5===0?{scrolls:1}:e%2?{gold:1e3+e*100}:{gems:40}:e===30?{ssr:1}:e%5===0?{scrolls:2,gems:150}:e%3===0?{chest:"silver"}:e%2?{stones:25}:{gems:80}}var Qa=n=>Math.min(Jn.tiers,Math.floor(n.pass.xp/Jn.xp));function Qs(n,e,t){return t<=Qa(n)&&!n.pass[e==="free"?"free":"paid"].includes(t)&&(e==="free"||n.pass.prem)}function Dh(n,e,t,i=Math.random){if(!Qs(n,e,t))return null;n.pass[e==="free"?"free":"paid"].push(t);let s=ml(e,t),r=[];if(s.gems&&(n.gems+=s.gems,r.push({k:"gems",n:s.gems})),s.gold&&(n.gold+=s.gold,r.push({k:"gold",n:s.gold})),s.scrolls&&(n.scrolls+=s.scrolls,r.push({k:"scrolls",n:s.scrolls})),s.stones&&(n.stones+=s.stones,r.push({k:"stones",n:s.stones})),s.chest&&r.push(...zr(n,s.chest,i)),s.ssr){let a=Si.filter(l=>pt[l].rar==="SSR"),o=a.find(l=>!n.heroes[l])||a[Math.floor(i()*a.length)];kp(n,o,60),r.push({k:"hero",id:o})}return r}function Zp(n){return n.pass.prem||n.gems<Jn.premGems?!1:(n.gems-=Jn.premGems,n.pass.prem=!0,n.stats.buys++,!0)}function Qp(n,e){let t=[];for(let i=1;i<=Qa(n);i++)for(let s of["free","prem"]){let r=Qs(n,s,i)&&Dh(n,s,i,e);r&&t.push(...r)}return t}var vE=[{id:"gold5",name:"Pile of Gold",give:{gold:5e3},gems:80},{id:"gold20",name:"Chest of Gold",give:{gold:22e3},gems:300,tag:"-25%"},{id:"scroll1",name:"Spirit Scroll",give:{scrolls:1},gems:240,tag:"-20%"},{id:"scroll5",name:"Bundle of Scrolls",give:{scrolls:5},gems:1150,tag:"-23%"},{id:"stones",name:"Forge Stones",give:{stones:60},gold:6e3},{id:"stones2",name:"Forge Stones",give:{stones:120},gems:150},{id:"epic",name:"Epic Gear",give:{gear:"E"},gems:520},{id:"rare",name:"Rare Gear",give:{gear:"R"},gold:9e3},{id:"shardsSR",name:"SR Hero Shards",give:{shards:"SR",n:15},gems:260},{id:"shardsSSR",name:"SSR Hero Shards",give:{shards:"SSR",n:15},gems:520,tag:"HOT"}];function gl(n,e=Date.now()){let t=al(e);n.shop.day!==t&&(n.shop.day=t,n.shop.bought=[]);let i=Cp(kx("deals"+t)),s=vE.slice(),r=[{id:"gift",name:"Daily Gift",give:{gems:50},free:!0}];for(;r.length<6;)r.push(s.splice(Math.floor(i()*s.length),1)[0]);return r.map(a=>a.give.shards?{...a,hero:Si.filter(o=>pt[o].rar===a.give.shards)[Math.floor(i()*5)%Si.filter(o=>pt[o].rar===a.give.shards).length]}:a)}function em(n,e,t,i){let s=[];if(e.gold&&(n.gold+=e.gold,s.push({k:"gold",n:e.gold})),e.gems&&(n.gems+=e.gems,s.push({k:"gems",n:e.gems})),e.scrolls&&(n.scrolls+=e.scrolls,s.push({k:"scrolls",n:e.scrolls})),e.stones&&(n.stones+=e.stones,s.push({k:"stones",n:e.stones})),e.gear){let r=Ya(n,Zs[Math.floor(i()*Zs.length)],e.gear);s.push({k:"gear",g:r})}if(e.shards&&t.hero&&(kp(n,t.hero,e.n),s.push({k:"shards",id:t.hero,n:e.n})),e.chests)for(let[r,a]of Object.entries(e.chests))for(let o=0;o<a;o++)s.push(...zr(n,r,i));return s}function tm(n,e,t=Date.now(),i=Math.random){let s=gl(n,t).find(r=>r.id===e);return!s||n.shop.bought.includes(e)||s.gems&&n.gems<s.gems||s.gold&&n.gold<s.gold?null:(s.gems&&(n.gems-=s.gems),s.gold&&(n.gold-=s.gold),n.shop.bought.push(e),s.free||n.stats.buys++,em(n,s.give,s,i))}var Ap=[{id:"starter",name:"Starter Pack",give:{scrolls:5,gold:2e4,chests:{gold:1}},gems:980,value:"x5 VALUE",once:!0},{id:"hero",name:"Hero Bundle",give:{scrolls:10,chests:{silver:2}},gems:2200,value:"x3 VALUE"},{id:"forge",name:"Forge Bundle",give:{stones:300,gold:4e4,gear:"L"},gems:1500,value:"x4 VALUE"},{id:"chests",name:"Treasure Hoard",give:{chests:{gold:3,silver:3}},gems:1800,value:"x2 VALUE"}];function kh(n,e=Date.now()){let t=Math.floor(e/2592e5),i=Cp(t*7+3),s=Ap.filter(l=>l.id!=="starter"),r=[Ap[0],s[Math.floor(i()*s.length)]],a=s.filter(l=>l!==r[1]);r.push(a[Math.floor(i()*a.length)]);let o=(t+1)*3*864e5;return r.filter(l=>!(l.once&&n.offers.bought.includes(l.id))).map(l=>({...l,key:l.once?l.id:l.id+t,ends:o}))}function nm(n,e,t=Date.now(),i=Math.random){let s=kh(n,t).find(r=>r.key===e);return!s||n.offers.bought.includes(e)||n.gems<s.gems?null:(n.gems-=s.gems,n.offers.bought.push(e),n.stats.buys++,em(n,s.give,s,i))}function im(n,e=Date.now()){let t=pl(n,e);return{heroes:Object.keys(n.heroes).some(i=>Ja(n,i))||n.newHeroes.length>0,summon:n.scrolls>0||n.gems>=bn.gems,quests:t.some(i=>i.ready)||!n.daily.bonus&&t.every(i=>i.done)||fl(n).some(i=>i.ready),battle:dl(n),login:Vr(n,e),pass:Array.from({length:Qa(n)},(i,s)=>s+1).some(i=>Qs(n,"free",i)||Qs(n,"prem",i)),shop:hl(n,e)===0||!gl(n,e).length||!n.shop.bought.includes("gift"),tribe:Object.keys(cr).some(i=>ul(n,i)),gear:cl(n).length>0}}var X=(n,e=document)=>e.querySelector(n),Je=(n,e=document)=>[...e.querySelectorAll(n)],yl=n=>{let e=document.createElement("template");return e.innerHTML=n.trim(),e.content.firstChild},He=n=>`assets/ui/i_${n}.png`,Zn=n=>`assets/ui/p_${n}.png`,tb=n=>`assets/ui/b_${n}.png`,kt=(n,e="ic")=>`<img class="${e}" src="${He(n)}" alt="">`,Ge=n=>n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,"")+"M":n>=1e4?Math.floor(n/1e3)+"K":Math.floor(n).toLocaleString("en-US"),Qn={back:'<svg width="22" height="22" viewBox="0 0 20 20"><path d="M13 3l-7 7 7 7" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',x:'<svg width="16" height="16" viewBox="0 0 14 14"><path d="M2 2l10 10M12 2L2 12" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',pause:'<svg width="18" height="18" viewBox="0 0 18 18"><rect x="3" y="2" width="4.5" height="14" rx="1.5" fill="#fff"/><rect x="10.5" y="2" width="4.5" height="14" rx="1.5" fill="#fff"/></svg>',gear:'<svg width="22" height="22" viewBox="0 0 20 20"><circle cx="10" cy="10" r="3" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M10 1.5v3M10 15.5v3M1.5 10h3M15.5 10h3M4 4l2 2M14 14l2 2M4 16l2-2M14 6l2-2" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>',sun:'<svg width="18" height="18" viewBox="0 0 20 20"><circle cx="10" cy="10" r="4.5" fill="#fff8d0"/></svg>',moon:'<svg width="16" height="16" viewBox="0 0 20 20"><path d="M13 2a8 8 0 1 0 5 13A7 7 0 0 1 13 2z" fill="#fff"/></svg>',soul:'<svg viewBox="0 0 20 20"><path d="M10 2c3 4 6 6 6 10a6 6 0 0 1-12 0c0-3 2-4 3-6 0 2 1 3 2 3 0-3 0-5 1-7z" fill="#6fd4ff"/><circle cx="8" cy="12" r="1.2" fill="#0a2a4a"/><circle cx="12" cy="12" r="1.2" fill="#0a2a4a"/></svg>',vill:'<svg viewBox="0 0 20 20"><circle cx="10" cy="6" r="3.5" fill="#f0c098"/><path d="M4 18c0-5 3-7 6-7s6 2 6 7z" fill="#c8843a"/></svg>',lock:'<svg width="22" height="22" viewBox="0 0 20 20"><rect x="4" y="9" width="12" height="9" rx="2" fill="#ddd"/><path d="M6.5 9V6.5a3.5 3.5 0 0 1 7 0V9" fill="none" stroke="#ddd" stroke-width="2.4"/></svg>'},nb=n=>`data:image/svg+xml,${encodeURIComponent(n.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '))}`,cm=nb(Qn.soul),_E=nb(Qn.vill);var ib={weapon:"w",armor:"a",helm:"h",charm:"c"},wl=n=>He(`${ib[n.slot]}_${n.rar}`),sb={gold:"gold",gems:"gems",scrolls:"scrolls",stones:"stones",xp:"xp"},D=null;function hm(n){D=n;let e=X("#hf-ui");e.innerHTML=`
  <div class="hf-scr" id="hf-home">
    <div class="top"><div class="me"><div class="av"><img src="${Zn("shaman")}"></div><div><div class="nm T">Hollow Shaman</div><div class="pw"><img src="${He("power")}"><span id="hf-pw"></span></div></div></div>
      <div class="curs" id="hf-curs"></div><button class="sq" id="hf-set" style="margin-top:2px">${Qn.gear}</button></div>
    <div class="logo"><h1 class="T">Hollowfire</h1></div>
    <div class="side l">
      <button class="ib" data-go="login"><div class="bb"><img src="${He("chest_gold")}"></div><div class="lb">Login</div></button>
      <button class="ib" data-go="quests"><div class="bb"><img src="${He("book")}"></div><div class="lb">Quests</div></button>
      <button class="ib" data-go="pass"><div class="bb"><img src="${He("xp")}"></div><div class="lb">Pass</div></button>
      <button class="ib" data-go="shop"><div class="bb"><img src="${He("gems")}"></div><div class="lb">Shop</div></button>
    </div>
    <div class="side r">
      <button class="ib" data-go="heroes"><div class="bb"><img src="${Zn("kael")}" style="border-radius:12px;width:48px;height:48px"></div><div class="lb">Heroes</div></button>
      <button class="ib" data-go="summon"><div class="bb"><img src="${He("scrolls")}"></div><div class="lb">Summon</div></button>
      <button class="ib" data-go="armory"><div class="bb"><img src="${He("w_L")}"></div><div class="lb">Armory</div></button>
      <button class="ib" data-go="tribe"><div class="bb"><img src="${He("wood")}"></div><div class="lb">Tribe</div></button>
    </div>
    <button class="afk" id="hf-afk"><img src="${He("chest_open")}"><span class="T" id="hf-afkt" style="font-size:15px"></span></button>
    <div class="battle"><button class="B o" id="hf-battle">Battle</button><div class="st" id="hf-stage"></div></div>
    <button class="B x sm" id="hf-cont" style="position:absolute;right:calc(var(--sr) + 84px);bottom:calc(var(--sb) + 18px);display:none">Continue run</button>
    <div class="ver">v${Nl}</div>
  </div>
  ${tr("map","Campaign",'<div class="chap" id="hf-chaps"></div><div class="map" id="hf-mapv"></div>')}
  ${tr("heroes","Heroes",'<div class="grid scroll" id="hf-hgrid" style="flex:1"></div><div class="P hdet" id="hf-hdet"></div>')}
  ${tr("armory","Armory",'<div style="flex:1;display:flex;flex-direction:column;gap:8px;min-width:0"><div class="tabs" id="hf-atabs"></div><div class="P2 gtgrid scroll" id="hf-agrid" style="flex:1"></div></div><div class="P" style="width:230px;padding:12px;display:flex;flex-direction:column;gap:8px" id="hf-aside"></div>')}
  ${tr("summon","Spirit Altar",'<div class="P" style="flex:1;position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px" id="hf-sum"></div>')}
  ${tr("shop","Shop",'<div style="flex:1;display:flex;flex-direction:column;gap:8px;min-width:0"><div class="tabs" id="hf-stabs"></div><div class="P2 hscroll" id="hf-shopv" style="flex:1;display:flex;gap:12px;padding:14px;align-items:center"></div></div>')}
  ${tr("quests","Daily Quests",'<div class="P scroll" style="flex:1;padding:10px;display:flex;flex-direction:column;gap:6px" id="hf-questsv"></div>')}
  ${tr("pass","Spirit Pass",'<div class="P" style="flex:1;padding:10px;display:flex;flex-direction:column;gap:8px;min-width:0" id="hf-passv"></div>')}
  ${tr("tribe","Tribe",'<div class="scroll" style="flex:1;display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:8px;align-content:start" id="hf-tribev"></div>')}
  <div class="hf-scr" id="hf-hud">
    <div class="tl"><div class="phase" id="hf-ph"><span class="pi" id="hf-phi"></span><span id="hf-pht"></span><span class="pb"><i id="hf-pb"></i></span></div>
      <div class="res"><span class="pill nop" id="hf-wood"></span><span class="pill nop" id="hf-soul"></span><span class="pill nop" id="hf-vill"></span></div></div>
    <div class="fuel" id="hf-fuel"><div class="lab">HOLLOWFIRE</div><div class="fb"><i id="hf-fb"></i></div></div>
    <div class="boss" id="hf-boss"><div class="lab" id="hf-bn"></div><div class="bb"><i id="hf-bb"></i></div></div>
    <div class="tr"><button class="sq" id="hf-spd">1x</button><button class="sq" id="hf-pause">${Qn.pause}</button></div>
    <div class="heroes" id="hf-hudh"></div>
    <button class="B g skip" id="hf-skip">Start night</button>
    <div class="br"><button class="feed" id="hf-feed"><img src="${He("wood")}"><span>FEED</span><span>${10}</span></button><button class="nova" id="hf-nova"><div class="cd" id="hf-ncd"></div><span>SPIRIT<br>RING</span></button></div>
    <div class="joy" id="hf-joy"><i></i></div><div class="down" id="hf-down"></div>
    <div class="hint" id="hf-hint">Drag to<br>move</div>
    <div class="ban" id="hf-ban"><h2 class="T" id="hf-bt"></h2><p id="hf-bs"></p></div>
    <div class="toast" id="hf-toast" style="opacity:0"></div><div id="hf-arrows"></div>
    <div class="P hf-sheet" id="hf-sheet"></div>
  </div>
  ${Ui("bless","Choose a blessing")}${Ui("stage","")}${Ui("reward","Rewards")}${Ui("end","")}${Ui("login","Daily Login")}${Ui("set","Settings")}${Ui("pause","Paused")}${Ui("how","How to play")}${Ui("pick","Equip")}${Ui("item","")}`,X("#hf-map .hd .ribbon").outerHTML='<div class="tabs" id="hf-mtabs"></div>',X("#hf-quests .hd .ribbon").outerHTML='<div class="tabs" id="hf-qtabs"></div>',X("#hf-hud .res").insertAdjacentHTML("beforeend",'<span class="pill nop" id="hf-loot" style="display:none"></span>'),e.insertAdjacentHTML("beforeend",'<div id="hf-dn"></div>'),Je("[data-home]").forEach(t=>t.onclick=()=>{D.sfx.tap(),Vt("home")}),Je("[data-go]").forEach(t=>t.onclick=()=>{D.sfx.tap();let i=t.dataset.go;i==="login"?Hh():Vt(i)}),Je(".M .xb").forEach(t=>t.onclick=()=>{D.sfx.tap(),Sl(t.closest(".M").id.slice(4))}),X("#hf-battle").onclick=()=>{D.sfx.tap(),Vt("map")},X("#hf-cont").onclick=()=>{D.sfx.tap(),D.continueRun()},X("#hf-set").onclick=()=>{D.sfx.tap(),hb()},X("#hf-afk").onclick=()=>{let t=jp(D.meta);if(!t){D.sfx.deny();return}D.sfx.buy(),D.saveMeta(),Cn([{k:"gold",n:t.gold},{k:"stones",n:t.stones}],"Camp income"),um()},nr(X("#hf-nova"),()=>D.act("nova")),nr(X("#hf-feed"),()=>D.act("feed")),nr(X("#hf-skip"),()=>D.act("skip")),nr(X("#hf-spd"),()=>{D.sfx.tap(),D.cycleSpeed()}),nr(X("#hf-pause"),()=>{D.sfx.tap(),Tl()}),setInterval(()=>{us==="home"&&rb(),us==="shop"&&ob()},1e3)}var tr=(n,e,t)=>`<div class="hf-scr pg" id="hf-${n}"><div class="hd"><button class="back" data-home>${Qn.back}</button><span class="ribbon">${e}</span><div class="curs" data-curs></div></div><div class="bd">${t}</div></div>`,Ui=(n,e)=>`<div class="M" id="hf-m${n}"><div class="P"><span class="ribbon" ${e?"":'style="display:none"'}>${e}</span><button class="xb">${Qn.x}</button><div class="mb"></div></div></div>`;function vi(n,e,t){let i=X(`#hf-m${n}`);if(i.querySelector(".mb").innerHTML=e,t!==void 0){let s=i.querySelector(".ribbon");s.textContent=t,s.style.display=t?"":"none"}return i.classList.add("on"),i}function Sl(n){X(`#hf-m${n}`).classList.remove("on"),n==="how"&&D.onHowClose&&(D.onHowClose(),D.onHowClose=null),n==="pause"&&D.pause(!1),n==="reward"&&db(),us&&us!=="hud"&&Vt(us)}function nr(n,e){n&&(n.style.touchAction="none",n.addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation(),e(t)}),n.addEventListener("touchstart",t=>t.stopPropagation(),{passive:!0}))}var Vx=n=>`<span class="pill"><img src="${He("gold")}">${Ge(n.gold)}<b class="plus" data-shop="gold">+</b></span><span class="pill"><img src="${He("gems")}">${Ge(n.gems)}<b class="plus" data-shop="deals">+</b></span>`;function Wx(n){Je("[data-shop]",n).forEach(e=>e.onclick=t=>{t.stopPropagation(),D.sfx.tap(),$r=e.dataset.shop==="gold"?"gold":"deals",Vt("shop")})}function xn(){Je("[data-curs]").forEach(e=>{e.innerHTML=Vx(D.meta),Wx(e)});let n=X("#hf-curs");n.innerHTML=Vx(D.meta)+`<span class="pill nop"><img src="${He("scrolls")}">${D.meta.scrolls}</span>`,Wx(n)}var us="";function Vt(n){us=n,Je(".hf-scr").forEach(e=>e.classList.toggle("on",e.id==="hf-"+n)),n!=="hud"&&xn(),({home:um,map:Fh,heroes:eo,armory:vl,summon:ab,shop:Xr,quests:_l,pass:zh,tribe:cb}[n]||(()=>{}))(),D.onScreen&&D.onScreen(n)}var yE=()=>us;function um(){let n=D.meta,e=im(n);X("#hf-pw").textContent=Ge(cs(n)),X("#hf-stage").textContent=`Stage ${_t(n.stage).name} \xB7 ${_t(n.stage).chapter.name}`,X("#hf-cont").style.display=D.hasRunSave()?"":"none";{let t=X("#hf-battle"),i=t.querySelector(".badge");e.battle&&!i&&t.appendChild(yl('<span class="badge">!</span>')),!e.battle&&i&&i.remove()}for(let[t,i]of Object.entries({login:e.login,quests:e.quests,pass:e.pass,shop:e.shop,heroes:e.heroes,summon:e.summon,armory:e.gear,tribe:e.tribe})){let s=X(`.ib[data-go="${t}"]`);if(!s)continue;let r=s.querySelector(".badge");i&&!r&&s.appendChild(yl('<span class="badge">!</span>')),!i&&r&&r.remove()}rb()}function rb(){let n=Ih(D.meta);X("#hf-afkt").innerHTML=n.gold>0?`+${Ge(n.gold)} ${kt("gold")}`:"Camp income"}function El(n){let e=X("#hf-lbar");e&&(e.style.width=Math.round(n*100)+"%")}var Wr=0,xl="stage";function Fh(){let n=D.meta;if(Wr===0&&(Wr=_t(n.stage).c),X("#hf-mtabs").innerHTML=[["stage","Campaign"],["endless","Endless"],["rush","Boss Rush"]].map(([r,a])=>`<button class="${xl===r?"on":""}" data-mm="${r}">${a}${r!=="stage"&&!Ch(n,r)?" "+Qn.lock.replace('width="22" height="22"','width="14" height="14"'):""}</button>`).join(""),Je("#hf-mtabs [data-mm]").forEach(r=>r.onclick=()=>{let a=r.dataset.mm;if(a!=="stage"&&!Ch(n,a)){D.sfx.deny(),at(`Reach stage ${_t(Fl[a]).name} to unlock`);return}D.sfx.tap(),xl=a,Fh()}),xl!=="stage")return wE(xl);X("#hf-chaps").innerHTML=xs.map((r,a)=>{let o=a*10+1,l=n.stage>=o,c=Array.from({length:10},(h,u)=>Ka(n,o+u)).reduce((h,u)=>h+u,0);return`<button class="P2" data-c="${a+1}" style="padding:8px;text-align:left;${Wr===a+1?"border-color:#ffd257;box-shadow:0 0 12px rgba(255,210,90,.5)":""};${l?"":"opacity:.5"}"><div class="T" style="font-size:16px">Chapter ${a+1}</div><div style="font-size:13px">${r.name}</div><div class="sub">${l?`${c}/30 stars`:"Locked"}</div></button>`}).join("")+ME(n);let e=X("#hf-schest");e&&(e.onclick=()=>{let r=Xp(n);if(!r){D.sfx.deny(),at(`Collect ${Gr} stars for each chest: win stages on any difficulty`);return}D.sfx.ssr(),D.saveMeta(),Cn(r,"Star chest"),Fh(),xn()}),Je("#hf-chaps [data-c]").forEach(r=>r.onclick=()=>{let a=+r.dataset.c;if(n.stage<(a-1)*10+1){D.sfx.deny(),at("Clear the previous chapter first");return}D.sfx.tap(),Wr=a,Fh()});let t=xs[Wr-1],i=X("#hf-mapv");i.className="map "+t.theme,X("#hf-chaps").style.display="";let s=Array.from({length:10},(r,a)=>({x:7+a*9.6,y:a%2?30+(a%4===1?0:6):70-(a%4===0?0:6)}));i.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M${s.map(r=>`${r.x} ${r.y}`).join(" L")}" fill="none" stroke="rgba(255,230,160,.55)" stroke-width="1.4" stroke-dasharray="2 2" vector-effect="non-scaling-stroke" style="stroke-width:5px"/></svg>`+s.map((r,a)=>{let o=(Wr-1)*10+a+1,l=_t(o),c=Rh(n,o),h=Ka(n,o);return`<button class="node ${l.boss?"boss":""} ${c?"":"lock"} ${o===n.stage?"cur":""}" data-n="${o}" style="left:${r.x}%;top:${r.y}%">${c?l.boss?`<img src="${He("skull")}">`:l.name:Qn.lock}${c?`<span class="stars">${[1,2,3].map(u=>`<i class="star ${u<=h?"on":""}"></i>`).join("")}</span>`:""}</button>`}).join(""),Je("#hf-mapv .node").forEach(r=>r.onclick=()=>{let a=+r.dataset.n;if(!Rh(n,a)){D.sfx.deny(),at("Clear the stage before it first");return}D.sfx.tap(),Ml(a)})}function ME(n){let e=Ph(n),t=(n.starChests+1)*Gr,i=dl(n),s=e-n.starChests*Gr;return`<button class="P2" id="hf-schest" style="padding:6px 8px;margin-top:auto;display:flex;align-items:center;gap:6px;text-align:left;${i?"border-color:#ffd257;box-shadow:0 0 14px rgba(255,210,90,.6)":""}"><img src="${He(i?"chest_gold":"chest_silver")}" style="width:38px;height:38px;${i?"animation:hfbob 1s infinite":""}"><div style="flex:1"><div class="T" style="font-size:13px">${i?"Open chest!":"Star chest"}</div><div class="sbar" style="height:12px;margin-top:3px"><i style="width:${Math.min(100,s/Gr*100)}%"></i><span style="font-size:9px">${Math.min(e,t)}/${t}</span></div></div></button>`}function wE(n){let e=D.meta,t=e.records[n]||0,i=cs(e),s=Br(e);X("#hf-chaps").style.display="none";let r=X("#hf-mapv");r.className="map "+(n==="endless"?"marsh":"frost");let a=n==="endless"?Gl(Math.max(5,t+3),t):Vl(Math.min(8,t+1),t),o=n==="endless"?"Survive night after night. Monsters get stronger every night and a boss comes every 5 nights. Each night survived pays gold and gems, and nights past your record pay 20 extra gems.":`${In.length} boss fights in a row, each harder than the last, with a blessing between fights. Every boss beaten pays gold and gems; the first time you reach a round pays 60 extra gems.`;r.innerHTML=`<div class="P" style="position:absolute;inset:6px;padding:12px 14px;display:flex;gap:14px;background:rgba(20,14,40,.88)">
    <div style="flex:1;display:flex;flex-direction:column;gap:7px;min-width:0">
      <div class="T" style="font-size:24px">${n==="endless"?"Endless Nights":"Boss Rush"}</div>
      <div class="sub" style="font-size:12px">${o}</div>
      <div style="display:flex;gap:16px;align-items:center"><div><div class="sub">Best</div><div class="T" style="font-size:22px;color:#ffd257">${n==="endless"?`Night ${t}`:`${t} / ${In.length}`}</div></div><div><div class="sub">Team power</div><div class="pow"><img src="${He("power")}">${Ge(i)}</div></div></div>
      ${n==="rush"?`<div style="display:flex;gap:4px;flex-wrap:wrap">${In.map((l,c)=>`<span class="pill nop" style="height:24px;font-size:11px;padding:0 8px;${c<t?"color:#8cf05a":""}">${c+1}. ${l.bosses.map(h=>We[h].name.replace(/^The /,"").split(" ").pop()).join(" + ")}</span>`).join("")}</div>`:""}
    </div>
    <div style="width:200px;display:flex;flex-direction:column;gap:7px">
      <div class="sub">Team</div><div style="display:flex;gap:6px">${Array.from({length:3},(l,c)=>{let h=e.team[c];return c>=s?'<div class="card" style="width:58px;height:74px;opacity:.4;display:flex;align-items:center;justify-content:center;font-size:10px;text-align:center">Tribe<br>upgrade</div>':`<button class="card ${h?pt[h].rar:""}" data-slot="${c}" style="width:58px;height:74px">${h?`<img src="${Zn(h)}"><div class="nb"><div class="nm" style="font-size:11px">Lv ${e.heroes[h].lv}</div></div>`:'<span class="T" style="font-size:28px;line-height:70px">+</span>'}</button>`}).join("")}</div>
      <div class="sub">${n==="endless"?`Reaching night ${Math.max(5,t+3)} pays`:`Beating round ${Math.min(8,t+1)} pays`}</div><div style="display:flex;gap:6px;flex-wrap:wrap"><span class="pill nop" style="height:28px"><img src="${He("gems")}">${Ge(a.gems)}</span><span class="pill nop" style="height:28px"><img src="${He("gold")}">${Ge(a.gold)}</span></div>
      <button class="B g" id="hf-mgo" style="margin-top:auto;min-height:54px;font-size:24px">Start</button>
    </div></div>`,Je("#hf-mapv [data-slot]").forEach(l=>l.onclick=()=>{D.sfx.tap(),dm(0,()=>{Vt("map")})}),X("#hf-mgo").onclick=()=>{if(!e.team.length){D.sfx.deny();return}D.sfx.tap(),D.startMode(n)}}var Vn="normal";function Ml(n){let e=D.meta,t=_t(n),i=cs(e),s=e.stars[n]||{};Vn==="hard"&&!(s.normal>0)&&(Vn="normal");let r=Math.round(Qr(n)*{easy:.7,normal:1,hard:1.45}[Vn]/10)*10,a=Br(e),o=Object.keys(We).filter(l=>!We[l].boss&&t.chapter.pool.includes(l));vi("stage",`<div style="display:flex;gap:14px;min-width:min(560px,80vw)">
    <div style="flex:1;display:flex;flex-direction:column;gap:7px">
      <div class="T" style="font-size:26px">Stage ${t.name}${t.boss?' <span style="color:#ff8a7a">\xB7 Boss</span>':""}</div>
      <div class="sub">${t.chapter.name} \xB7 ${t.nights} nights${t.boss?` \xB7 ${t.boss.map(l=>We[l].name).join(" + ")}`:""}</div>
      <div class="sub" style="font-size:12px">Monsters: ${o.map(l=>We[l].name).join(", ")}</div>
      <div style="display:flex;gap:16px;align-items:center"><div><div class="sub">Your power</div><div class="pow ${i>=r?"ok":"bad"}"><img src="${He("power")}">${Ge(i)}</div></div><div><div class="sub">Recommended</div><div class="pow"><img src="${He("power")}">${Ge(r)}</div></div></div>
      ${i<r*.8?'<div style="color:#ff8a7a;font-size:13px">Your heroes look too weak. Level them up, star them up or equip better gear.</div>':""}
      <div class="diff">${Object.entries(hr).map(([l,c])=>`<button data-d="${l}" class="${Vn===l?"on":""} ${l==="hard"&&!(s.normal>0)?"lock":""}">${c.name}${s[l]?` ${"\u2605".repeat(0)}`:""}</button>`).join("")}</div>
      <div class="sub" style="font-size:12px">${Vn==="easy"?"Weaker monsters, 70% gold.":Vn==="hard"?"Unlocked by clearing Normal. 1.6x gold, more gems.":"The intended challenge."} Elites and treasure goblins drop extra gems.</div>
    </div>
    <div style="width:210px;display:flex;flex-direction:column;gap:7px">
      <div class="sub">Team</div><div style="display:flex;gap:6px" id="hf-team">${Array.from({length:3},(l,c)=>{let h=e.team[c];return c>=a?'<div class="card" style="width:62px;height:80px;opacity:.4;display:flex;align-items:center;justify-content:center;font-size:10px;text-align:center">Tribe<br>upgrade</div>':`<button class="card ${h?pt[h].rar:""}" data-slot="${c}" style="width:62px;height:80px">${h?`<img src="${Zn(h)}"><div class="nb"><div class="nm" style="font-size:11px">Lv ${e.heroes[h].lv}</div></div>`:'<span class="T" style="font-size:28px;line-height:74px">+</span>'}</button>`}).join("")}</div>
      <div class="sub">Win rewards${s[Vn]?"":" (first clear)"}</div><div style="display:flex;gap:6px;flex-wrap:wrap"><span class="pill nop" style="height:28px"><img src="${He("gems")}">${Zh[Vn]+(s[Vn]?0:(t.boss?120:40)+(Vn==="hard"?60:0))}</span><span class="pill nop" style="height:28px"><img src="${He("gold")}">${Ge(Math.round((150+40*n)*hr[Vn].reward))}</span></div>
      <button class="B g" id="hf-fight" style="margin-top:auto;min-height:54px;font-size:24px">Fight</button>
    </div></div>`,""),Je("#hf-mstage [data-d]").forEach(l=>l.onclick=()=>{if(l.classList.contains("lock")){D.sfx.deny(),at("Clear this stage on Normal first");return}D.sfx.tap(),Vn=l.dataset.d,Ml(n)}),Je("#hf-mstage [data-slot]").forEach(l=>l.onclick=()=>{D.sfx.tap(),dm(n)}),X("#hf-fight").onclick=()=>{if(!e.team.length){D.sfx.deny();return}D.sfx.tap(),Sl("stage"),D.startStage(n,Vn)}}function dm(n,e){let t=D.meta,i=Br(t),s=Si.filter(r=>t.heroes[r]).sort((r,a)=>ls(t,a)-ls(t,r));vi("pick",`<div class="sub" style="text-align:center;margin-bottom:6px">Pick up to ${i} heroes</div><div class="grid" style="width:min(560px,80vw);grid-template-columns:repeat(auto-fill,minmax(88px,1fr))">${s.map(r=>fm(r,{sel:t.team.includes(r),pick:t.team.includes(r)?t.team.indexOf(r)+1:0,power:!0})).join("")}</div><div style="text-align:center;margin-top:8px"><button class="B g" id="hf-pdone">Done</button></div>`,"Team"),Je("#hf-mpick .card").forEach(r=>r.onclick=()=>{D.sfx.tap();let a=r.dataset.id,o=t.team.indexOf(a);o>=0?t.team.splice(o,1):(t.team.length>=i&&t.team.pop(),t.team.push(a)),D.saveMeta(),dm(n,e)}),X("#hf-pdone").onclick=()=>{D.sfx.tap(),X("#hf-mpick").classList.remove("on"),e?e():Ml(n)}}var fm=(n,e={})=>{let t=pt[n],i=D.meta.heroes[n];return`<button class="card ${t.rar} ${i?"":"lock"} ${e.sel?"sel":""}" data-id="${n}"><img src="${Zn(n)}"><span class="rr" style="color:${t.rar==="SSR"?"#ffd257":t.rar==="SR"?"#e0a8ff":"#a8d4ff"}">${t.rar}</span>${i?`<span class="lv">Lv ${i.lv}</span>`:""}${e.pick?`<span class="pick">${e.pick}</span>`:""}${e.badge?'<span class="badge">!</span>':""}
  <div class="nb"><div class="nm">${t.name}</div>${i?`<div class="stars">${Array.from({length:bs},(s,r)=>`<i class="star ${r<i.stars?"on":""}"></i>`).join("")}</div>`:'<div class="sub" style="font-size:10px">Not found</div>'}${e.power&&i?`<div style="font-size:11px;color:#ffd257">${Ge(ls(D.meta,n))}</div>`:""}</div></button>`},bl="bran";function eo(){let n=D.meta;n.heroes[bl]||(bl=Object.keys(n.heroes)[0]);let e=Si.slice().sort((t,i)=>(n.heroes[i]?1:0)-(n.heroes[t]?1:0)||ls(n,i)-ls(n,t));X("#hf-hgrid").innerHTML=e.map(t=>fm(t,{sel:t===bl,badge:n.heroes[t]&&(Ja(n,t)||n.newHeroes.includes(t))})).join(""),Je("#hf-hgrid .card").forEach(t=>t.onclick=()=>{D.sfx.tap(),bl=t.dataset.id,eo()}),SE()}function SE(){let n=D.meta,e=bl,t=pt[e],i=n.heroes[e],s=ol(n,e);i&&n.newHeroes.includes(e)&&(n.newHeroes=n.newHeroes.filter(u=>u!==e),D.saveMeta());let r=i?Kr(i.lv,i.stars):1,a=i?Kr(Math.min(Ei,i.lv+1),i.stars):1,o={melee:"Melee",ranged:"Ranged",healer:"Healer",mage:"Mage",tank:"Tank",summoner:"Summoner"}[t.role],l=i&&i.stars<bs?ro[i.stars]:0;X("#hf-hdet").innerHTML=`<div class="art"><img src="${tb(e)}" style="${i?"":"filter:brightness(0) opacity(.55)"}"></div><div class="info">
    <h3 class="T">${t.name}</h3><div class="sub">${t.title} \xB7 ${o} \xB7 <span style="color:${t.rar==="SSR"?"#ffd257":t.rar==="SR"?"#e0a8ff":"#a8d4ff"}">${t.rar}</span></div>
    ${i?`<div class="pow" style="font-size:17px"><img src="${He("power")}" style="width:24px;height:24px">${Ge(ls(n,e))}</div>
    <div class="stat"><span>Level</span><b>${i.lv} / ${Ei}</b></div>
    <div class="stat"><span>Health</span><b>${Ge(t.hp*r*(1+s.hp/100))}${i.lv<Ei?` <span style="color:#8cf05a">+${Ge(t.hp*(a-r)*(1+s.hp/100))}</span>`:""}</b></div>
    <div class="stat"><span>Damage</span><b>${Ge(t.dmg*r*(1+s.dmg/100))}${i.lv<Ei?` <span style="color:#8cf05a">+${Ge(t.dmg*(a-r)*(1+s.dmg/100))}</span>`:""}</b></div>
    <div class="slots">${Object.keys(Ti).map(u=>{let d=n.gear.find(m=>m.eq===e&&m.slot===u);return`<button class="gslot ${d?"gt "+d.rar:""}" data-slot="${u}" style="${d?"width:50px;height:50px;border-style:solid":""}">${d?`<img src="${wl(d)}"><span class="gl">${d.lv}</span>`:`<img src="${He(ib[u]+"_C")}" style="opacity:.25">`}</button>`}).join("")}</div>
    <div class="sbar"><i style="width:${l?Math.min(100,i.shards/l*100):100}%"></i><span>${i.stars>=bs?"Max stars":`${i.shards} / ${l} shards`}</span></div>
    <div style="display:flex;gap:6px"><button class="B ${Th(n,e)?"g":"off"} sm" id="hf-lv" style="flex:1">${i.lv>=Ei?"Max":`Level ${kt("gold")}${Ge(ao(i.lv))}`}</button><button class="B ${Ja(n,e)?"p":"off"} sm" id="hf-st">Star up</button></div>
    <div class="skill"><b>${t.skill.name}</b> (${t.skill.cd} s): ${t.skill.desc}</div>`:`<div class="skill"><b>${t.skill.name}</b>: ${t.skill.desc}</div><div class="sub">Summon this hero at the Spirit Altar, or collect shards from chests and deals.</div><button class="B o sm" data-go2="summon">Go to the Altar</button>`}</div>`;let c=X("#hf-lv"),h=X("#hf-st");c&&(c.onclick=()=>{Lp(n,e)?(D.sfx.buy(),D.saveMeta(),eo(),xn(),$x("#hf-hdet .art")):(D.sfx.deny(),at(i.lv>=Ei?"Max level":"Not enough gold"))}),h&&(h.onclick=()=>{Dp(n,e)?(D.sfx.ssr(),D.saveMeta(),eo(),$x("#hf-hdet .art")):(D.sfx.deny(),at("Not enough shards"))}),Je("#hf-hdet [data-slot]").forEach(u=>u.onclick=()=>{D.sfx.tap(),EE(e,u.dataset.slot)}),Je("#hf-hdet [data-go2]").forEach(u=>u.onclick=()=>{D.sfx.tap(),Vt(u.dataset.go2)})}function $x(n){let e=X(n);e&&e.animate([{filter:"brightness(2.2)",transform:"scale(1.06)"},{filter:"none",transform:"none"}],{duration:450})}function EE(n,e){let t=D.meta,i=t.gear.filter(a=>a.slot===e).sort((a,o)=>"MLERC".indexOf(a.rar)-"MLERC".indexOf(o.rar)||o.lv-a.lv),s=t.gear.find(a=>a.eq===n&&a.slot===e);vi("pick",`<div class="sub" style="text-align:center;margin-bottom:6px">${Ti[e].name} for ${pt[n].name}</div><div class="gtgrid" style="width:min(520px,80vw);max-height:60vh;overflow:auto">${i.map(a=>am(a)).join("")||'<div class="sub">No items of this kind yet. Open chests in the Shop or win stages.</div>'}</div>${s?'<div style="text-align:center;margin-top:8px"><button class="B r sm" id="hf-unq">Take off</button></div>':""}`,"Equip"),Je("#hf-mpick .gt").forEach(a=>a.onclick=()=>{D.sfx.buy(),Np(t,+a.dataset.uid,n),D.saveMeta(),X("#hf-mpick").classList.remove("on"),eo()});let r=X("#hf-unq");r&&(r.onclick=()=>{D.sfx.tap(),Op(t,s.uid),D.saveMeta(),X("#hf-mpick").classList.remove("on"),eo()})}var am=n=>`<button class="gt ${n.rar}" data-uid="${n.uid}"><img src="${wl(n)}"><span class="gl">Lv ${n.lv}</span>${n.eq?`<span class="ge"><img src="${Zn(n.eq)}"></span>`:""}</button>`,Nh="all",Xx=0;function vl(){let n=D.meta;X("#hf-atabs").innerHTML=[["all","All"],...Object.entries(Ti).map(([r,a])=>[r,a.name])].map(([r,a])=>`<button class="${Nh===r?"on":""}" data-t="${r}">${a}</button>`).join(""),Je("#hf-atabs button").forEach(r=>r.onclick=()=>{D.sfx.tap(),Nh=r.dataset.t,vl()});let e=n.gear.filter(r=>Nh==="all"||r.slot===Nh).sort((r,a)=>"MLERC".indexOf(r.rar)-"MLERC".indexOf(a.rar)||a.lv-r.lv);X("#hf-agrid").innerHTML=e.map(am).join("")||'<div class="sub" style="padding:10px">Your armory is empty. Win stages and open chests to find gear.</div>',Je("#hf-agrid .gt").forEach(r=>r.onclick=()=>{D.sfx.tap(),Xx=+r.dataset.uid,vl()});let t=n.gear.find(r=>r.uid===Xx),i=cl(n),s=X("#hf-aside");if(t){let r=Hl(t),a=co(t.lv),o=Ti[t.slot];s.innerHTML=`<div style="display:flex;gap:8px;align-items:center">${am(t)}<div><div class="T" style="font-size:16px;color:${lo[t.rar]}">${Up(t)}</div><div class="sub">${Jr[t.rar]} ${o.name} \xB7 Lv ${t.lv}/${Zr[t.rar]}</div></div></div>
      ${Object.entries(r).filter(([,l])=>l>0).map(([l,c])=>`<div class="stat"><span>${{dmg:"Damage",hp:"Health",rate:"Attack speed",cd:"Skill cooldown"}[l]}</span><b>${l==="cd"?"-":"+"}${c.toFixed(1)}%</b></div>`).join("")}
      <button class="B ${Ah(n,t)?"g":"off"} sm" id="hf-gup">${t.lv>=Zr[t.rar]?"Max level":`Upgrade ${kt("gold")}${Ge(a.gold)} ${kt("stones")}${a.stones}`}</button>
      <div class="sub">${t.eq?`Worn by ${pt[t.eq].name}`:"Not equipped"}</div>`,X("#hf-gup").onclick=()=>{Fp(n,t.uid)?(D.sfx.buy(),D.saveMeta(),vl(),xn()):(D.sfx.deny(),at(t.lv>=Zr[t.rar]?"Max level: merge 3 to raise the rarity":"Not enough gold or stones"))}}else s.innerHTML=`<div class="T" style="font-size:17px">Forge</div><div class="sub">Merge 3 items of the same kind and rarity into one of the next rarity: Common, Rare, Epic, Legendary, Mythic.</div><div class="pill nop" style="height:30px"><img src="${He("stones")}">${Ge(n.stones)} stones</div>`;s.appendChild(yl(`<button class="B ${i.length?"p":"off"} sm" id="hf-merge" style="margin-top:auto">Merge all${i.length?` (${i.length})`:""}</button>`)),X("#hf-merge").onclick=()=>{let r=zp(n);if(!r.length){D.sfx.deny(),at("Nothing to merge yet");return}D.sfx.ssr(),D.saveMeta(),Cn(r.map(a=>({k:"gear",g:a})),"Merged!"),vl()}}function ab(n){let e=D.meta,t=bn.rates,i=bn.pity-e.pity,s=Si.filter(a=>pt[a].rar==="SSR");X("#hf-sum").innerHTML='<div class="rays"></div>'+(n?`<div class="rw" style="max-width:640px">${n.map((a,o)=>`<div style="animation:hfpop .45s ${o*.09}s backwards;position:relative;width:${n.length>5?84:100}px">${fm(a.id)}<div class="T" style="position:absolute;left:0;right:0;top:44%;text-align:center;font-size:${a.isNew?18:12}px;color:${a.isNew?"#ffd257":"#fff"}">${a.isNew?"NEW!":`+${a.shards} shards`}</div></div>`).join("")}</div>`:`<div style="display:flex;gap:4px;align-items:flex-end">${s.slice(0,5).map((a,o)=>`<img src="${tb(a)}" style="height:${o===2?170:130}px;filter:drop-shadow(0 0 10px rgba(255,200,80,.5))">`).join("")}</div><div class="T" style="font-size:20px;margin-top:-6px">Summon legendary heroes!</div>`)+`<div style="display:flex;gap:12px"><button class="B ${e.scrolls>=1||e.gems>=bn.gems?"o":"off"}" id="hf-s1">Summon x1 ${e.scrolls>=1?`${kt("scrolls")}1`:`${kt("gems")}${bn.gems}`}</button><button class="B ${e.scrolls>=10||e.gems>=bn.gems10?"p":"off"}" id="hf-s10">Summon x10 ${e.scrolls>=10?`${kt("scrolls")}10`:`${kt("gems")}${Ge(bn.gems10)}`}</button></div>
    <div class="sub" style="${n?"display:none":""}">You have ${e.scrolls} scroll${e.scrolls===1?"":"s"} \xB7 R ${Math.round(t.R*100)}% \xB7 SR ${Math.round(t.SR*100)}% \xB7 SSR ${Math.round(t.SSR*100)}% \xB7 <span style="color:#ffd257">SSR guaranteed in ${i}</span></div>`;let r=a=>{let o=Gp(e,a);if(!o){D.sfx.deny(),at("Not enough gems or scrolls");return}o.some(l=>l.rar==="SSR")?D.sfx.ssr():D.sfx.summon(),D.saveMeta(),xn(),ab(o)};X("#hf-s1").onclick=()=>r(1),X("#hf-s10").onclick=()=>r(10)}var $r="deals",qx=(n,e={})=>Object.entries(n).map(([t,i])=>t==="chests"?Object.entries(i).map(([s,r])=>`<span>${kt("chest_"+s)}x${r}</span>`).join(""):t==="gear"?`<span>${kt("w_"+i)}${Jr[i]}</span>`:t==="shards"?`<span><img class="ic" src="${Zn(e.hero)}" style="border-radius:6px">x${n.n}</span>`:t==="n"?"":`<span>${kt(sb[t]||t)}${Ge(i)}</span>`).join("");function Xr(){let n=D.meta;X("#hf-stabs").innerHTML=[["deals","Daily Deals"],["chests","Chests"],["offers","Offers"],["gold","Gold"]].map(([i,s])=>`<button class="${$r===i?"on":""}" data-t="${i}">${s}</button>`).join(""),Je("#hf-stabs button").forEach(i=>i.onclick=()=>{D.sfx.tap(),$r=i.dataset.t,Xr()});let e=X("#hf-shopv"),t=Date.now();if($r==="deals")e.innerHTML=gl(n,t).map(i=>{let s=n.shop.bought.includes(i.id),r=i.give.gold?"gold":i.give.gems?"gems":i.give.scrolls?"scrolls":i.give.stones?"stones":i.give.gear?"w_"+i.give.gear:null;return`<div class="P2 deal ${s?"sold":""}">${i.tag?`<span class="tag">${i.tag}</span>`:""}${r?`<img class="big" src="${He(r)}">`:`<img class="big" src="${Zn(i.hero)}" style="border-radius:14px">`}<div class="dn">${i.name}${i.hero?`<br>${pt[i.hero].name}`:""}</div><div style="font-size:12px">${qx(i.give,i)}</div>
        <button class="B ${s?"x":i.free?"g":i.gold?"o":"p"} sm" data-deal="${i.id}" style="width:100%">${s?"Sold":i.free?"Free":i.gold?`${kt("gold")}${Ge(i.gold)}`:`${kt("gems")}${Ge(i.gems)}`}</button></div>`}).join("")+'<div class="timer" style="flex:none;width:90px;text-align:center" id="hf-dtime"></div>',Je("[data-deal]").forEach(i=>i.onclick=()=>{let s=tm(n,i.dataset.deal,Date.now());if(!s){D.sfx.deny(),at("Not enough gems or gold");return}D.sfx.buy(),D.saveMeta(),Cn(s),Xr(),xn()});else if($r==="chests"){let i=hl(n,t);e.innerHTML=Object.entries(Hr).map(([s,r])=>`<div class="P2 deal" style="width:170px"><img class="big" src="${He("chest_"+s)}" style="width:96px;height:96px"><div class="dn T" style="font-size:17px">${r.name}</div><div class="sub" style="text-align:center;font-size:11px">${r.gear[0]} gear${r.shards?`, ${r.shards} hero shards`:""}${r.scroll?", 1 scroll":""}, gold, stones${s==="gold"?"<br>Legendary chance 14%":""}</div>
      <button class="B ${s==="wood"&&i===0?"g":"p"} sm" data-chest="${s}" style="width:100%" id="hf-ch-${s}">${s==="wood"&&i===0?"Open free":`${kt("gems")}${r.gems}`}</button>${s==="wood"&&i>0?'<div class="timer" id="hf-ftime"></div>':""}</div>`).join(""),Je("[data-chest]").forEach(s=>s.onclick=()=>{let r=Hp(n,s.dataset.chest,Date.now());if(!r){D.sfx.deny(),at("Not enough gems");return}D.sfx.ssr(),D.saveMeta(),Cn(r,Hr[s.dataset.chest].name),Xr(),xn()})}else if($r==="offers")e.innerHTML=kh(n,t).map(i=>{let s=n.offers.bought.includes(i.key);return`<div class="P offer ${s?"deal sold":""}"><span class="val">${i.value}</span><h4 class="T">${i.name}</h4><div class="items">${qx(i.give)}</div><div class="timer" data-ends="${i.ends}">${i.once?"One time only":""}</div><button class="B ${s?"x":"o"}" data-offer="${i.key}">${s?"Bought":`${kt("gems")}${Ge(i.gems)}`}</button></div>`}).join(""),Je("[data-offer]").forEach(i=>i.onclick=()=>{let s=nm(n,i.dataset.offer,Date.now());if(!s){D.sfx.deny(),at("Not enough gems");return}D.sfx.ssr(),D.saveMeta(),Cn(s,"Bundle unlocked!"),Xr(),xn()});else{let i=[[100,6e3],[450,3e4],[1200,9e4]];e.innerHTML=i.map(([s,r],a)=>`<div class="P2 deal" style="width:160px"><img class="big" src="${He("gold")}" style="width:${70+a*14}px;height:${70+a*14}px"><div class="dn T" style="font-size:20px">${Ge(r)}</div><button class="B p sm" data-gold="${a}" style="width:100%">${kt("gems")}${Ge(s)}</button></div>`).join(""),Je("[data-gold]").forEach(s=>s.onclick=()=>{let[r,a]=i[+s.dataset.gold];if(n.gems<r){D.sfx.deny(),at("Not enough gems");return}n.gems-=r,n.gold+=a,n.stats.buys++,D.sfx.buy(),D.saveMeta(),Cn([{k:"gold",n:a}]),Xr(),xn()})}ob()}var sm=n=>{let e=Math.max(0,Math.floor(n/1e3));return`${Math.floor(e/3600)}h ${String(Math.floor(e/60)%60).padStart(2,"0")}m ${String(e%60).padStart(2,"0")}s`};function ob(){let n=Date.now(),e=new Date(n),t=new Date(e.getFullYear(),e.getMonth(),e.getDate()+1).getTime(),i=X("#hf-dtime");i&&(i.innerHTML=`New deals in<br>${sm(t-n)}`);let s=X("#hf-ftime");if(s){let r=hl(D.meta,n);s.textContent=r>0?`Free in ${sm(r)}`:"Free now!",r===0&&$r==="chests"&&Xr()}Je("[data-ends]").forEach(r=>{r.textContent.startsWith("One")||(r.textContent=`Ends in ${sm(+r.dataset.ends-n)}`)})}var rm="daily";function _l(){let n=D.meta,e=fl(n);if(X("#hf-qtabs").innerHTML=[["daily","Daily Quests"],["ach","Achievements"]].map(([r,a])=>`<button class="${rm===r?"on":""}" data-qt="${r}">${a}${r==="ach"&&e.some(o=>o.ready)?'<span class="badge" style="top:-6px;right:-6px">!</span>':""}</button>`).join(""),Je("#hf-qtabs [data-qt]").forEach(r=>r.onclick=()=>{D.sfx.tap(),rm=r.dataset.qt,_l()}),rm==="ach")return TE(e);let t=pl(n),i=Za(n),s=t.every(r=>r.done);X("#hf-questsv").innerHTML=t.map(r=>`<div class="P2 q ${r.done?"done":""}"><div class="qt"><b>${r.text}</b><div class="sbar" style="margin-top:4px"><i style="width:${r.prog/r.n*100}%;background:linear-gradient(#8cf05a,#2f8c1c)"></i><span>${r.prog} / ${r.n}</span></div></div><div class="qr">${kt("gems","")}${r.gems} ${kt("xp","")}${r.xp}</div>
    <button class="B ${r.ready?"g":"x"} sm" data-q="${r.id}" style="width:90px">${r.done?"Done":r.ready?"Claim":"Go"}</button></div>`).join("")+`<div class="P2 q"><div class="qt"><b>Finish all 5 quests</b><div class="sub">Silver Chest</div></div><img src="${He("chest_silver")}" style="width:46px;height:46px"><button class="B ${s&&!i.bonus?"o":"x"} sm" id="hf-qb" style="width:90px">${i.bonus?"Done":"Claim"}</button></div>`,Je("[data-q]").forEach(r=>r.onclick=()=>{let a=t.find(l=>l.id===r.dataset.q);if(a.done)return;if(!a.ready){D.sfx.tap(),Vt(a.id==="summon"?"summon":a.id==="level"?"heroes":a.id==="chest"?"shop":a.id==="gear"?"armory":a.id==="afk"?"home":"map");return}let o=Kp(n,a.id);o&&(D.sfx.buy(),D.saveMeta(),Cn(o),_l(),xn())}),X("#hf-qb").onclick=()=>{let r=Jp(n);if(!r){D.sfx.deny();return}D.sfx.ssr(),D.saveMeta(),Cn(r,"All quests done!"),_l(),xn()}}var lb=n=>n.chest?"chest_"+n.chest:n.gems?"gems":n.gold?"gold":n.scrolls?"scrolls":"stones",Bh=n=>n.gems||n.gold||n.scrolls||n.stones||"";function Hh(){let n=D.meta,e=Vr(n),t=n.login.day%7;vi("login",`<div class="login" style="width:min(620px,84vw)">${Lh.map((i,s)=>`<div class="P2 lday ${s<t||s===t-1?"got":""} ${s===t&&e?"today":""}"><span class="d">Day ${s+1}</span><img src="${He(lb(i))}"><span class="n">${Bh(i)?Ge(Bh(i)):""}</span></div>`).join("")}</div>
    <div style="text-align:center;margin-top:10px"><button class="B ${e?"g":"x"}" id="hf-lg">${e?"Claim":"Come back tomorrow"}</button></div>`,"Daily Login"),X("#hf-lg").onclick=()=>{let i=Yp(n);if(!i){D.sfx.deny();return}D.sfx.ssr(),D.saveMeta(),X("#hf-mlogin").classList.remove("on"),Cn(i,`Day ${t+1} reward`),us==="home"&&um()}}var jx=(n,e)=>{let t=n.ssr?null:lb(n);return`<div class="prize ${e}">${n.ssr?`<img src="${He("shards")}"><b>SSR</b>`:`<img src="${He(t)}"><b>${Bh(n)?Ge(Bh(n)):""}</b>`}</div>`};function zh(){let n=D.meta,e=Qa(n),t=n.pass.xp-e*Jn.xp,i=Array.from({length:Jn.tiers},(a,o)=>o+1);X("#hf-passv").innerHTML=`<div style="display:flex;align-items:center;gap:12px"><div class="T" style="font-size:20px">Level ${e}</div><div class="sbar" style="flex:1;height:16px"><i style="width:${e>=Jn.tiers?100:t}%;background:linear-gradient(#ffe08a,#f08a12)"></i><span>${e>=Jn.tiers?"Complete":`${t} / ${Jn.xp} XP`}</span></div>
    ${n.pass.prem?'<span class="pill nop" style="color:#ffd257">Premium</span>':`<button class="B p sm" id="hf-prem">Unlock Premium ${kt("gems")}${Ge(Jn.premGems)}</button>`}<button class="B g sm" id="hf-pall">Claim all</button></div>
    <div class="sub" style="font-size:12px">Earn pass XP from stages and daily quests. Premium track: scrolls, chests, gems and a free SSR hero at level 30.</div>
    <div class="pass hscroll" id="hf-ptrack">${i.map(a=>`<div class="tier ${a<=e?"reached":""}"><div class="tn">${a}</div>
      <button data-tr="free" data-t="${a}" style="padding:0">${jx(ml("free",a),"free "+(n.pass.free.includes(a)?"got":Qs(n,"free",a)?"ready":""))}</button>
      <button data-tr="prem" data-t="${a}" style="padding:0">${jx(ml("prem",a),"paid "+(n.pass.paid.includes(a)?"got":Qs(n,"prem",a)?"ready":n.pass.prem?"":"locked"))}</button></div>`).join("")}</div>`,Je("#hf-passv [data-tr]").forEach(a=>a.onclick=()=>{let o=Dh(n,a.dataset.tr,+a.dataset.t);if(!o){D.sfx.deny(),a.dataset.tr==="prem"&&!n.pass.prem&&at("Unlock Premium to claim");return}D.sfx.buy(),D.saveMeta(),Cn(o),zh(),xn()});let s=X("#hf-prem");s&&(s.onclick=()=>{if(!Zp(n)){D.sfx.deny(),at("Not enough gems");return}D.sfx.ssr(),D.saveMeta(),zh(),xn()}),X("#hf-pall").onclick=()=>{let a=Qp(n);if(!a.length){D.sfx.deny();return}D.sfx.ssr(),D.saveMeta(),Cn(a),zh(),xn()};let r=X("#hf-ptrack");r&&(r.scrollLeft=Math.max(0,(e-2)*82))}function cb(){let n=D.meta;X("#hf-tribev").innerHTML=Object.entries(cr).map(([e,t])=>{let i=n.ups[e]||0,s=i>=t.max;return`<div class="P2 up"><div class="tx"><b>${t.name}</b><span>${t.desc}</span><div class="pips">${Array.from({length:t.max},(r,a)=>`<i class="${a<i?"on":""}"></i>`).join("")}</div></div>
      <button class="B ${s?"x":ul(n,e)?"g":"off"} sm" data-u="${e}">${s?"Max":`${kt("gold")}${Ge(ho(e,i))}`}</button></div>`}).join(""),Je("#hf-tribev [data-u]").forEach(e=>e.onclick=()=>{Vp(n,e.dataset.u)?(D.sfx.buy(),D.saveMeta(),cb(),xn()):D.sfx.deny()})}function hb(){let n=D.meta.settings;vi("set",`<div class="toggles">${[["sound","Sound"],["music","Music"],["gfx","Graphics"]].map(([e,t])=>`<button class="B ${e==="gfx"?n.gfx==="high"?"g":"x":n[e]?"g":"x"} sm" data-k="${e}">${t}: ${e==="gfx"?n.gfx==="high"?"High":"Low":n[e]?"On":"Off"}</button>`).join("")}</div><div class="sub" style="text-align:center">High: shadows and glow. Low: smoother on older phones.</div><div style="text-align:center;margin-top:8px"><button class="B sm" id="hf-howb">How to play</button></div><div class="sub" style="text-align:center;margin-top:8px;font-size:10px;opacity:.75">Art: KayKit (Kay Lousberg), Quaternius. Effects: Super Pixel Effects Gigapack - Will Tice / unTied Games.</div>`,"Settings"),Je("#hf-mset [data-k]").forEach(e=>e.onclick=()=>{let t=e.dataset.k;t==="gfx"?n.gfx=n.gfx==="high"?"low":"high":n[t]=!n[t],D.applySettings(),D.saveMeta(),hb()}),X("#hf-howb").onclick=()=>{D.sfx.tap(),Al()}}function TE(n){let e=D.meta;n=n.slice().sort((t,i)=>i.ready-t.ready||t.done-i.done),X("#hf-questsv").innerHTML=n.map(t=>`<div class="P2 q ${t.done?"done":""}"><div class="qt"><b>${t.name} <span class="sub" style="font-size:11px">${t.done?"complete":`tier ${t.tier+1}/${t.tiers}`}</span></b><div class="sub" style="font-size:11px">${t.text}</div><div class="sbar" style="margin-top:3px"><i style="width:${t.done?100:Math.min(100,t.val/t.goal*100)}%;background:linear-gradient(#ffe08a,#f08a12)"></i><span>${t.done?"Done":`${Ge(Math.min(t.val,t.goal))} / ${Ge(t.goal)}`}</span></div></div><div class="qr">${t.done?"":`${kt("gems","")}${t.gems}`}</div>
    <button class="B ${t.ready?"g":"x"} sm" data-ach="${t.id}" style="width:90px">${t.done?"Done":t.ready?"Claim":"..."}</button></div>`).join(""),Je("[data-ach]").forEach(t=>t.onclick=()=>{let i=qp(e,t.dataset.ach);if(!i){D.sfx.deny();return}D.sfx.buy(),D.saveMeta(),Cn(i,"Achievement"),_l(),xn()})}var AE=(n,e)=>{let t=gs[e].icon;return t==="wood"||t==="gold"?`<img src="${He(t)}">`:t==="soul"?`<img src="${cm}">`:t==="shaman"?`<img src="${Zn("shaman")}" style="border-radius:14px">`:t==="hero"?`<img src="${Zn(n.heroes[0]?n.heroes[0].id:"bran")}" style="border-radius:14px">`:t==="fire"?'<svg width="56" height="56" viewBox="0 0 40 40"><path d="M20 3c6 8 12 12 12 21a12 12 0 0 1-24 0c0-6 4-8 6-12 0 4 2 6 4 6 0-6 0-10 2-15z" fill="#4fc6ff"/><path d="M20 16c3 4 6 6 6 10a6 6 0 0 1-12 0c0-3 2-4 3-6 0 2 1 3 2 3 0-3 0-4 1-7z" fill="#e8fbff"/></svg>':lm[t]?lm[t].replace('width="44" height="40"','width="60" height="54"'):""};function pm(n){if(!n.choice)return;let e=Object.entries(n.bless).filter(([,t])=>t>0);vi("bless",`<div class="sub" style="text-align:center;margin-bottom:8px">${n.night===1&&n.phase==="day"&&n.pt===0?"A gift for the start of the battle.":"You made it through the night."} Pick one:</div>
    <div style="display:flex;gap:10px;justify-content:center">${n.choice.map((t,i)=>{let s=gs[t],r=n.bless[t]||0;return`<button class="P2 bcard" data-b="${t}" style="animation-delay:${i*.08}s"><div class="bic">${AE(n,t)}</div><div class="T" style="font-size:16px">${s.name}</div><div class="sub" style="font-size:12px;line-height:1.25">${s.desc}</div>${r?`<div class="sub" style="font-size:11px;color:#8cf05a">Taken ${r}x</div>`:""}</button>`}).join("")}</div>
    ${e.length?`<div class="sub" style="text-align:center;margin-top:8px;font-size:11px">Your blessings: ${e.map(([t,i])=>`${gs[t].name}${i>1?" x"+i:""}`).join(", ")}</div>`:""}`,"Choose a blessing"),X("#hf-mbless .xb").style.display="none",Je("#hf-mbless [data-b]").forEach(t=>nr(t,()=>{X("#hf-mbless").classList.remove("on"),D.choose(t.dataset.b)}))}function Tl(){D.pause(!0);let n=D.meta.settings;vi("pause",`<div class="toggles">${[["sound","Sound"],["music","Music"],["gfx","Graphics"]].map(([e,t])=>`<button class="B ${e==="gfx"?n.gfx==="high"?"g":"x":n[e]?"g":"x"} sm" data-k="${e}">${t}: ${e==="gfx"?n.gfx==="high"?"High":"Low":n[e]?"On":"Off"}</button>`).join("")}</div>
    ${D.runBless&&D.runBless().length?`<div class="sub" style="text-align:center;margin-top:8px;font-size:12px">Blessings: ${D.runBless().map(([e,t])=>`${gs[e].name}${t>1?" x"+t:""}`).join(", ")}</div>`:""}
    <div style="display:flex;gap:10px;justify-content:center;margin-top:8px"><button class="B sm" id="hf-phow">How to play</button><button class="B r sm" id="hf-quit">${D.runMode&&D.runMode()!=="stage"?"End run":"Give up"}</button><button class="B g" id="hf-res">Resume</button></div>`,"Paused"),Je("#hf-mpause [data-k]").forEach(e=>e.onclick=()=>{let t=e.dataset.k;t==="gfx"?n.gfx=n.gfx==="high"?"low":"high":n[t]=!n[t],D.applySettings(),D.saveMeta(),Tl()}),X("#hf-res").onclick=()=>{D.sfx.tap(),Sl("pause")},X("#hf-quit").onclick=()=>{D.sfx.tap(),X("#hf-mpause").classList.remove("on"),D.giveUp()},X("#hf-phow").onclick=()=>{D.sfx.tap(),Al()}}function Al(){vi("how",`<div class="howto"><p><b>Keep the Hollowfire burning.</b> Its fuel is your light and your life: if it goes out, the night wins.</p>
    <p><b>Day:</b> villagers chop trees inside the light. Tap a glowing rune to build. Tap <b>Feed</b> to turn ${10} wood into fuel; more fuel means more light.</p>
    <p><b>Night:</b> monsters pour out of the dark. Light burns and slows them. Drag anywhere to move the shaman; he attacks on his own. Tap <b>Spirit Ring</b> to blast everything close.</p>
    <p><b>Blessings:</b> at the start and after every night, pick 1 of 3 upgrades for this battle. <b>Glowing elites</b> and the <b>Treasure Goblin</b> (chase it before it escapes) drop gems.</p>
    <p><b>Heroes</b> fight by themselves. Tap a hero's picture to make them follow you or guard the fire.</p>
    <p><b>Between battles:</b> level heroes with gold, collect shards for stars, equip and merge gear, and summon new heroes. Your <b>Power</b> should match the stage.</p></div>
    <div style="text-align:center;margin-top:8px"><button class="B g" id="hf-hok">Got it</button></div>`,"How to play"),X("#hf-hok").onclick=()=>{D.sfx.tap(),Sl("how")}}var ub=[];function Cn(n,e="You got"){!n||!n.length||(ub.push({list:n,title:e}),X("#hf-mreward").classList.contains("on")||db())}function db(){let n=ub.shift();if(!n)return;let e=[];for(let t of n.list){let i=t.k==="shards"||t.k==="hero"?t.k+t.id:t.k,s=e.find(r=>r.key===i&&t.k!=="gear");s?s.n+=t.n||0:e.push({...t,key:i})}vi("reward",`<div class="rays" style="inset:-30%"></div><div class="rw" style="max-width:520px;margin-top:4px">${e.map((t,i)=>{let s=t.k==="gear"?wl(t.g):t.k==="shards"||t.k==="hero"?Zn(t.id):He(sb[t.k]||t.k),r=t.k==="gear"?`<span style="color:${lo[t.g.rar]}">${Jr[t.g.rar]}</span>`:t.k==="hero"?pt[t.id].name:t.k==="shards"?`${pt[t.id].name} x${t.n}`:Ge(t.n);return`<div class="rwi ${t.k==="gear"?"gt "+t.g.rar:""}" style="animation-delay:${i*.08}s;${t.k==="gear"?"width:72px;height:76px":""}"><img src="${s}" style="${t.k==="shards"||t.k==="hero"?"border-radius:12px":""}"><b style="font-size:${t.k==="shards"?10:14}px">${r}</b></div>`}).join("")}</div>
    <div style="text-align:center;margin-top:12px"><button class="B g" id="hf-rok">Collect</button></div>`,n.title),X("#hf-rok").onclick=()=>{D.sfx.tap(),Sl("reward")}}var fb=[],bi=-1,om={};function mm(n){let e=X("#hf-hudh");e.innerHTML="",fb=n.heroes.map((t,i)=>{let s=yl(`<button class="hp"><img src="${Zn(t.id)}"><div class="md">GUARD</div><div class="hb"><i></i></div><div class="rs" style="display:none"></div></button>`);return nr(s,()=>D.act("follow",i)),e.appendChild(s),s}),_i(),om={},X("#hf-arrows").innerHTML="",X("#hf-hint").style.display=D.meta.runs<2?"":"none"}function gm(){X("#hf-hint").style.display="none"}var hs=(n,e)=>{if(om[n]===e)return;om[n]=e;let t=document.getElementById(n);t&&(t.innerHTML=e)};function xm(n,e){let t=n.phase==="night";hs("hf-phi",t?Qn.moon:Qn.sun),hs("hf-pht",n.mode==="endless"?`${t?"Night":"Day"} ${n.night}`:n.mode==="rush"?`${t?"Boss":"Day"} ${n.night}/${n.nights}`:`${t?"Night":"Day"} ${n.night}/${n.nights}`);let i=X("#hf-loot");n.loot&&n.loot.gems>0?(i.style.display="",hs("hf-loot",`<img src="${He("gems")}">${n.loot.gems}`)):i.style.display="none",X("#hf-ph").classList.toggle("night",t),X("#hf-pb").style.width=Math.min(100,n.pt/n.plen*100)+"%",hs("hf-wood",`<img src="${He("wood")}">${n.wood}`),hs("hf-soul",`<img src="${cm}" style="width:28px;height:28px;left:-3px;top:-2px">${n.souls}`),hs("hf-vill",`<img src="${_E}" style="width:28px;height:28px;left:-3px;top:-2px">${n.vill.length}/${fo(n)}`),X("#hf-fb").style.width=Math.max(0,n.fuel/n.fuelMax*100)+"%",X("#hf-fuel").classList.toggle("low",n.fuel<n.fuelMax*.25),hs("hf-spd",e+"x");let s=n.sh;X("#hf-ncd").style.setProperty("--p",(s.nova>0?s.nova/nn.nova.cd*100:0)+"%"),X("#hf-nova").style.opacity=s.dead>0?.4:1;let r=X("#hf-down");r.style.display=s.dead>0?"block":"none",s.dead>0&&hs("hf-down",`The shaman fell<b>Back in ${Math.ceil(s.dead)}</b>`),X("#hf-feed").classList.toggle("off",n.wood<10||n.fuel>=n.fuelMax-.5),X("#hf-skip").style.display=!t&&n.pt>1&&bi<0?"":"none",n.heroes.forEach((o,l)=>{let c=fb[l];if(!c)return;c.classList.toggle("follow",o.follow),c.classList.toggle("dead",o.dead>0),c.querySelector(".md").textContent=o.follow?"FOLLOW":"GUARD",c.querySelector(".hb i").style.width=o.hp/o.max*100+"%";let h=c.querySelector(".rs");h.style.display=o.dead>0?"":"none",o.dead>0&&(h.textContent=Math.ceil(o.dead))});let a=n.en.find(o=>We[o.type].boss&&o.hp>0);X("#hf-boss").style.display=a?"block":"none",a&&(hs("hf-bn",We[a.type].name),X("#hf-bb").style.width=a.hp/a.max*100+"%"),bi>=0&&PE(n)}var Yx=0,Kx=0;function Rl(n,e,t=2400){X("#hf-bt").textContent=n,X("#hf-bs").textContent=e||"";let i=X("#hf-ban");i.classList.add("on"),clearTimeout(Yx),Yx=setTimeout(()=>i.classList.remove("on"),t)}function at(n,e=1800){let t=X("#hf-toast");t&&(t.textContent=n,t.style.opacity=1,us!=="hud"&&(t.style.position="fixed",t.style.zIndex=40),clearTimeout(Kx),Kx=setTimeout(()=>t.style.opacity=0,e))}function bm(n){let e=X("#hf-arrows");e.innerHTML="";for(let t of n){let i=yl('<div class="arrow"></div>');i.style.left=t.x-15+"px",i.style.top=t.y-14+"px",i.style.transform=`rotate(${t.rot}rad)`,e.appendChild(i)}setTimeout(()=>e.innerHTML="",4500)}function to(n,e,t,i,s){let r=X("#hf-joy");r.style.display=n?"block":"none",n&&(r.style.left=e-55+"px",r.style.top=t-55+"px",r.firstChild.style.transform=`translate(${i}px,${s}px)`)}function vm(n,e){bi=e,_m(n),X("#hf-sheet").classList.add("on")}function _i(){bi=-1,X("#hf-sheet").classList.remove("on"),D&&D.onSheetClose&&D.onSheetClose()}var Cl=()=>bi>=0,Jx=n=>`${n[0]?`<span>${kt("wood")}${n[0]}</span>`:""}${n[1]?`<span><img class="ic" src="${cm}">${n[1]}</span>`:""}`;function _m(n){let e=X("#hf-sheet"),t=n.plots[bi],i=t&&t.b;if(!i)e.innerHTML=`<div class="sh"><b>Build</b><button class="xs" id="hf-sx">${Qn.x}</button></div><div class="bl hscroll">${Xm.map(s=>{let r=Wt[s];return`<button class="bc ${Ri(n,r.cost[0])?"":"no"}" data-t="${s}"><div class="bi">${Zx(s)}</div><div class="bn">${r.name}</div><div class="bp">${Jx(mr(n,r.cost[0]))}</div><div class="bd2">${RE[s]}</div></button>`}).join("")}</div>`,Je(".bc",e).forEach(s=>{s.onclick=()=>D.act("build",bi,s.dataset.t),s.addEventListener("touchstart",r=>r.stopPropagation(),{passive:!0})});else{let s=Wt[i.type],r=i.lv<3?s.cost[i.lv]:null;e.innerHTML=`<div class="sh"><b>${s.name} \xB7 level ${i.lv}</b><button class="xs" id="hf-sx">${Qn.x}</button></div><div class="binfo"><div class="bi">${Zx(i.type)}</div><div class="tx">${s.desc}<br>${Qx(i.type,i.lv)}${r?`<br><span style="color:#8cf05a">Next: ${Qx(i.type,i.lv+1)}</span>`:""}<br><span style="color:#ffd27a">${CE(n,i)}</span></div>
      <div style="display:flex;flex-direction:column;gap:6px">${r?`<button class="B ${Ri(n,r)?"g":"off"} sm" id="hf-sup">Upgrade ${Jx(mr(n,r))}</button>`:'<span class="sub">Max level</span>'}<button class="B x sm" id="hf-sdel">Tear down +${kt("wood")}${Math.floor(i.spent*.5)}</button></div></div>`;let a=X("#hf-sup");a&&(a.onclick=()=>D.act("upgrade",bi)),X("#hf-sdel").onclick=()=>D.act("demolish",bi)}Je("button",e).forEach(s=>s.addEventListener("touchstart",r=>r.stopPropagation(),{passive:!0})),X("#hf-sx").onclick=()=>{D.sfx.tap(),_i()},e.dataset.sig=pb(n)}var lm={hut:'<svg width="44" height="40" viewBox="0 0 40 36"><path d="M4 18L20 3l16 15z" fill="#e0a850"/><rect x="8" y="17" width="24" height="16" rx="2" fill="#9a6a40"/><rect x="17" y="23" width="6" height="10" fill="#2a1a10"/></svg>',torch:'<svg width="44" height="40" viewBox="0 0 40 36"><rect x="18" y="14" width="4" height="20" fill="#5a3a22"/><rect x="13" y="8" width="14" height="9" rx="2" fill="#3a3a40"/><rect x="15" y="10" width="10" height="5" fill="#ffd27a"/></svg>',tower:'<svg width="44" height="40" viewBox="0 0 40 36"><path d="M10 12L20 2l10 10z" fill="#4a7ad0"/><rect x="12" y="12" width="16" height="22" fill="#a8acb8"/><rect x="18" y="26" width="5" height="8" fill="#5a3a22"/></svg>',totem:'<svg width="44" height="40" viewBox="0 0 40 36"><rect x="11" y="18" width="18" height="16" fill="#a8acb8"/><rect x="14" y="10" width="12" height="9" fill="#c8ccd8"/><circle cx="20" cy="6" r="4.5" fill="#7fe3ff"/></svg>',lodge:'<svg width="44" height="40" viewBox="0 0 40 36"><path d="M5 17L20 6l15 11z" fill="#4a7ad0"/><rect x="8" y="17" width="24" height="15" fill="#9a6a40"/><circle cx="34" cy="28" r="3" fill="#e0b080"/><circle cx="34" cy="22" r="3" fill="#e0b080"/></svg>',well:'<svg width="44" height="40" viewBox="0 0 40 36"><path d="M6 12L20 4l14 8z" fill="#4a7ad0"/><path d="M10 12v12M30 12v12" stroke="#5a3a22" stroke-width="3"/><ellipse cx="20" cy="26" rx="12" ry="5" fill="#a8acb8"/><ellipse cx="20" cy="25" rx="8" ry="3" fill="#4fc0ff"/></svg>'},Zx=n=>lm[n],RE={hut:"+villagers",torch:"light, burns",tower:"archer",totem:"lightning",lodge:"chop faster",well:"feeds fire"};function CE(n,e){let t=Math.round(e.dealt||0),i=n.plots.findIndex(s=>s.b===e);return e.type==="tower"||e.type==="totem"?`This battle: ${Ge(t)} damage dealt`:e.type==="torch"?`This battle: ${Ge(t)} burn damage \xB7 also lets villagers chop here`:e.type==="well"?`This battle: ${Ge(t)} fuel added`:e.type==="hut"?`Sheltering ${n.vill.filter(s=>s.home===i).length} at night \xB7 camp holds ${fo(n)} villagers`:e.type==="lodge"?"All villagers chop faster while it stands":""}function Qx(n,e){let t=Wt[n],i=e-1;return{hut:()=>`Room for ${t.cap[i]} villagers`,torch:()=>`Light radius ${t.light[i]}`,tower:()=>`Damage ${t.dmg[i]}, range ${t.range[i]}`,totem:()=>`Damage ${t.dmg[i]}, ${t.jumps[i]} jumps every ${t.every[i]} s`,lodge:()=>`Chopping +${Math.round(t.chop[i]*100)}%`,well:()=>`+${t.fuel[i]} fuel per second`}[n]()+` \xB7 health ${t.hp[i]}`}var pb=n=>{let e=n.plots[bi],t=e&&e.b;return(t?t.type+t.lv+"|"+Math.round((t.dealt||0)/10):"-")+"|"+Math.min(n.wood,999)+"|"+Math.min(n.souls,999)};function PE(n){X("#hf-sheet").dataset.sig!==pb(n)&&_m(n)}function Gh(n){bi>=0&&_m(n)}function ym(n,e){let t=_t(n.stage),i=e.stars;vi("end",`${n.won?'<div class="rays" style="inset:-30%"></div>':""}<div style="text-align:center;min-width:min(520px,80vw)">
    <div class="T" style="font-size:34px;color:${n.won?"#ffd257":"#b9b2d6"}">${n.won?"Victory!":"The flame went out"}</div>
    ${n.won?`<div class="endst">${[1,2,3].map(a=>`<i class="star ${a<=i?"on":""}" style="animation-delay:${a*.15}s"></i>`).join("")}</div>`:""}
    <div class="sub">Stage ${t.name} \xB7 ${hr[n.diff].name} \xB7 ${e.nights}/${n.nights} nights \xB7 ${n.kills} monsters${n.won?` \xB7 ${i<3?(n.minFuelPct<.4?"Keep the fire above 40% for a star. ":"")+(n.ruins?"Lose no building for a star.":""):"Perfect!"}`:""}</div>
    <div class="rw" style="margin:10px 0">${[["gold",e.rw.gold],["stones",e.rw.stones],["gems",e.rw.gems],["scrolls",e.rw.scrolls],["xp",e.rw.passXp]].filter(([,a])=>a>0).map(([a,o],l)=>`<div class="rwi" style="animation-delay:${l*.08}s"><img src="${He(a)}"><b>${Ge(o)}</b></div>`).join("")}${e.items.map((a,o)=>`<div class="rwi gt ${a.rar}" style="animation-delay:${.4+o*.08}s;width:72px;height:76px"><img src="${wl(a)}"><b style="font-size:11px;color:${lo[a.rar]}">${Jr[a.rar]}</b></div>`).join("")}</div>
    ${e.rw.loot?`<div class="sub" style="margin-bottom:6px;color:#ffd257">Elites and goblins: +${e.rw.loot} gems</div>`:""}
    ${n.won?"":`<div class="sub" style="margin-bottom:8px">Tip: your power is ${Ge(e.power)} and this stage suggests ${Ge(e.rec)}. Level up heroes, merge gear or summon.</div>`}
    <div style="display:flex;gap:10px;justify-content:center"><button class="B x sm" id="hf-eh">Home</button><button class="B sm" id="hf-eu">Heroes</button><button class="B ${n.won?"x":"o"} sm" id="hf-er">Retry</button>${n.won&&n.stage<ur?'<button class="B g" id="hf-en">Next stage</button>':""}</div></div>`,""),X("#hf-mend .xb").style.display="none";let s=()=>X("#hf-mend").classList.remove("on");X("#hf-eh").onclick=()=>{D.sfx.tap(),s(),D.toHome()},X("#hf-eu").onclick=()=>{D.sfx.tap(),s(),D.toHome(),Vt("heroes")},X("#hf-er").onclick=()=>{D.sfx.tap(),s(),D.toHome(),Vt("map"),Ml(n.stage)};let r=X("#hf-en");r&&(r.onclick=()=>{D.sfx.tap(),s(),D.toHome(),Wr=_t(n.stage+1).c,Vt("map"),Ml(n.stage+1)})}function Mm(n,e){let t=n.mode==="endless";vi("end",`${e.record?'<div class="rays" style="inset:-30%"></div>':""}<div style="text-align:center;min-width:min(520px,80vw)">
    <div class="T" style="font-size:32px;color:${e.record?"#ffd257":"#b9b2d6"}">${e.record?"New record!":t?"The night won":n.won?"All bosses beaten!":"The flame went out"}</div>
    <div class="T" style="font-size:22px">${t?`${e.nights} night${e.nights===1?"":"s"} survived`:`${e.nights} / ${In.length} bosses beaten`}</div>
    <div class="sub">Best: ${t?`night ${e.best}`:`${e.best} / ${In.length}`} \xB7 ${n.kills} monsters \xB7 ${n.elites} elites${n.goblins?` \xB7 ${n.goblins} goblin${n.goblins>1?"s":""}`:""}</div>
    <div class="rw" style="margin:10px 0">${[["gold",e.rw.gold],["stones",e.rw.stones],["gems",e.rw.gems],["scrolls",e.rw.scrolls],["xp",e.rw.passXp]].filter(([,s])=>s>0).map(([s,r],a)=>`<div class="rwi" style="animation-delay:${a*.08}s"><img src="${He(s)}"><b>${Ge(r)}</b></div>`).join("")}${e.items.map((s,r)=>`<div class="rwi gt ${s.rar}" style="animation-delay:${.4+r*.08}s;width:72px;height:76px"><img src="${wl(s)}"><b style="font-size:11px;color:${lo[s.rar]}">${Jr[s.rar]}</b></div>`).join("")}</div>
    <div style="display:flex;gap:10px;justify-content:center"><button class="B x sm" id="hf-eh">Home</button><button class="B sm" id="hf-eu">Heroes</button><button class="B o" id="hf-er">Play again</button></div></div>`,""),X("#hf-mend .xb").style.display="none";let i=()=>X("#hf-mend").classList.remove("on");X("#hf-eh").onclick=()=>{D.sfx.tap(),i(),D.toHome()},X("#hf-eu").onclick=()=>{D.sfx.tap(),i(),D.toHome(),Vt("heroes")},X("#hf-er").onclick=()=>{D.sfx.tap(),i(),D.toHome(),xl=n.mode,Vt("map")}}var IE={tarrow:"#ffd27a",totem:"#d6b4ff",skull:"#9fe8ff",nova:"#9fe8ff",meteor:"#ffab6a",strike:"#ffab6a",fire:"#ffab6a"},Oh=[],LE=0,eb=0;function wm(n,e,t,i,s){let r=performance.now(),a=i==="tarrow"||i==="totem";if(!a&&!s&&r-eb<70)return;eb=r;let o=X("#hf-dn");if(!o)return;if(Oh.length<28){let c=document.createElement("div");c.className="dn",o.appendChild(c),Oh.push(c)}let l=Oh[LE++%Oh.length];l.textContent=t,l.style.color=IE[i]||"#ffffff",l.style.fontSize=(s?20:a?15:13)+"px",l.style.left=n+(Math.random()-.5)*24+"px",l.style.top=e+"px",l.classList.remove("go"),l.offsetWidth,l.classList.add("go")}var dt=null,no=null,Am=!0,Rm=!0,sr=null,DE=null;function mb(n){Am=n}function Cm(n){Rm=n,sr&&dt&&sr.gain.setTargetAtTime(n?Tm:0,dt.currentTime,.3)}function Vh(){if(dt){dt.state==="suspended"&&dt.resume();return}try{dt=new(window.AudioContext||window.webkitAudioContext),no=dt.createGain(),no.gain.value=.32,no.connect(dt.destination),kE()}catch{dt=null}}function Ut(n,e,t="sine",i=.3,s=0,r=0){if(!Am||!dt)return;let a=dt.currentTime+r,o=dt.createOscillator(),l=dt.createGain();o.type=t,o.frequency.setValueAtTime(n,a),s&&o.frequency.exponentialRampToValueAtTime(Math.max(30,n*s),a+e),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(i,a+.01),l.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l),l.connect(no),o.start(a),o.stop(a+e+.05)}function ds(n,e=.2,t=800,i=0){if(!Am||!dt)return;let s=dt.currentTime+i,r=Math.floor(dt.sampleRate*n),a=dt.createBuffer(1,r,dt.sampleRate),o=a.getChannelData(0);for(let u=0;u<r;u++)o[u]=(Math.random()*2-1)*(1-u/r);let l=dt.createBufferSource(),c=dt.createBiquadFilter(),h=dt.createGain();l.buffer=a,c.type="lowpass",c.frequency.value=t,h.gain.value=e,l.connect(c),c.connect(h),h.connect(no),l.start(s)}var Em={},ir=(n,e)=>{let t=performance.now();return Em[n]&&t-Em[n]<e?!1:(Em[n]=t,!0)},st={cast:()=>ir("c",90)&&Ut(760,.09,"triangle",.06,1.6),arrow:()=>ir("a",70)&&ds(.06,.06,2400),hit:()=>ir("h",50)&&Ut(220,.05,"square",.04,.6),die:()=>ir("d",60)&&Ut(150+Math.random()*60,.14,"triangle",.09,.4),nova:()=>{Ut(220,.5,"sawtooth",.12,3),ds(.4,.18,1400)},chain:()=>ir("ch",120)&&ds(.15,.14,4e3),boom:()=>{ds(.5,.35,500),Ut(70,.5,"sine",.3,.5)},feed:()=>{ds(.25,.12,900),Ut(330,.2,"sine",.1,1.5)},build:()=>{ds(.08,.15,600),ds(.08,.15,600,.12),Ut(523,.15,"triangle",.12,0,.2)},ruin:()=>{ds(.45,.3,400)},wood:()=>ir("w",200)&&Ut(300,.05,"square",.04,1.2),night:()=>{Ut(110,1.4,"sawtooth",.12,.8),Ut(82,1.8,"sine",.2,.9,.2)},dawn:()=>[392,494,587,784].forEach((n,e)=>Ut(n,.4,"triangle",.14,0,e*.1)),boss:()=>{Ut(60,1.6,"sawtooth",.22,.6),ds(1.2,.2,300,.2)},hurt:()=>ir("hu",250)&&Ut(140,.2,"sawtooth",.12,.5),skill:()=>[523,784].forEach((n,e)=>Ut(n,.18,"triangle",.1,0,e*.06)),tap:()=>Ut(700,.04,"sine",.09),buy:()=>{Ut(880,.08,"square",.07),Ut(1320,.12,"square",.07,0,.06)},deny:()=>Ut(150,.14,"square",.09,.8),win:()=>[523,659,784,1047,1319].forEach((n,e)=>Ut(n,.45,"triangle",.2,0,e*.14)),lose:()=>[392,330,262,196].forEach((n,e)=>Ut(n,.5,"triangle",.2,0,e*.18)),summon:()=>[330,440,554,659,880].forEach((n,e)=>Ut(n,.35,"sine",.14,0,e*.08)),ssr:()=>[523,659,784,1047,1319,1568].forEach((n,e)=>Ut(n,.5,"triangle",.16,0,e*.07)),warn:()=>ir("wa",1500)&&[880,660].forEach((n,e)=>Ut(n,.15,"square",.08,0,e*.18))},Tm=.05;function kE(){sr=dt.createGain(),sr.gain.value=0,sr.connect(no);let n=dt.createBiquadFilter();n.type="lowpass",n.frequency.value=420,n.connect(sr),DE=[55,82.4,110.2,164.8].map((i,s)=>{let r=dt.createOscillator();r.type=s%2?"triangle":"sawtooth",r.frequency.value=i,r.detune.value=(s-1.5)*6;let a=dt.createGain();return a.gain.value=.25/(s+1),r.connect(a),a.connect(n),r.start(),r});let e=dt.createOscillator(),t=dt.createGain();e.frequency.value=.08,t.gain.value=180,e.connect(t),t.connect(n.frequency),e.start(),Cm(Rm)}function Pl(n){Tm=n?.16:.05,sr&&dt&&sr.gain.setTargetAtTime(Rm?Tm:0,dt.currentTime,1.2)}var Pm=[["tower",6],["hut",0],["tower",11],["torch",8],["lodge",3],["tower",13],["totem",1],["hut",2],["torch",14],["tower",9],["up",6],["up",11],["well",4],["totem",5],["up",13],["up",1],["torch",10],["tower",15],["tower",7],["up",9],["up",0],["up",6],["up",11],["up",5],["up",1],["tower",12],["up",4],["up",13],["up",9],["up",15],["up",7],["up",3]];function gb(n={}){let e=n.skill??.8,t=0,i=0,s=n.rnd||Math.random;return function(a,o){if(a.choice){sa(a,n.pick?n.pick(a.choice):a.choice[Math.floor(s()*a.choice.length)]);return}t-=o;let l=a.sh;if(a.fuel<a.fuelMax*(a.phase==="night"?.55:.45)&&a.wood>=10)na(a);else if(i<Pm.length){let[A,w]=Pm[i],R=a.plots[w].b;A==="up"?R?R.lv>=3?i++:Ri(a,Wt[R.type].cost[R.lv])&&(a.fuel>a.fuelMax*.5||a.phase==="day")&&(po(a,w),i++):i++:R?i++:Ri(a,Wt[A].cost[0])&&a.fuel>a.fuelMax*.4&&(ia(a,w,A),i++)}else a.wood>60&&a.fuel<a.fuelMax-15&&na(a);if(a.phase==="day"&&i>0)for(let A=0;A<i;A++){let[w,R]=Pm[A];w!=="up"&&!a.plots[R].b&&Ri(a,Wt[w].cost[0])&&ia(a,R,w)}if(t>0||(t=.25+(1-e)*.3,l.dead>0))return;let h=_s(a),u=null,d=1e9;for(let A of a.en){let w=Math.hypot(A.x,A.z);if(w>h+4)continue;let R=w-(We[A.type].fly?2:0);R<d&&(d=R,u=A)}let m=0,g=1.8,x=a.en.find(A=>We[A.type].thief&&A.hp>0);if(l.hp<l.max*.35)m=0,g=1.4;else if(x&&s()<e+.15)m=x.x,g=x.z;else if(u){let A=Math.hypot(u.x,u.z)||1,w=Math.max(1.4,A-nn.range*.6);m=u.x/A*w,g=u.z/A*w}let p=m-l.x,f=g-l.z,_=Math.hypot(p,f);_>.4?(l.vx=p/_,l.vz=f/_):(l.vx=0,l.vz=0);let v=0,b=!1;for(let A of a.en)Math.hypot(A.x-l.x,A.z-l.z)<nn.nova.r&&(v++,We[A.type].boss&&(b=!0));(v>=4||b)&&s()<e&&mo(a)}}var Nt=Pp(),J=null,Mi="home",ar=1,yi=!1,Wh=null,Il=0,or=document.getElementById("hf-c");yp(or,Nt.settings.gfx);var fs=ta({stage:Math.min(Nt.stage,30),diff:"normal",heroes:ll(Nt),seed:7});for(let[n,e,t]of[[0,"hut",2],[3,"tower",2],[8,"torch",2],[13,"torch",1],[1,"totem",2],[5,"lodge",1],[10,"tower",3]])fs.plots[n].b={type:e,lv:t,hp:1,max:1,spent:0};fs.phase="night";fs.pt=5;fs.plen=1e9;fs.fuel=85;il(fs,"home");var UE=()=>{try{return!!localStorage.getItem(er)}catch{return!1}},Ll=()=>Ip(Nt);function bb(){mb(Nt.settings.sound),Cm(Nt.settings.music),Sp(Nt.settings.gfx)}var qr={meta:Nt,sfx:st,saveMeta:Ll,applySettings:bb,hasRunSave:UE,startStage(n,e){Nt.diff=e,Ll(),J=ta({stage:n,diff:e,heroes:ll(Nt),ups:Nt.ups}),at("Lighting the fire\u2026",3e3),ja(J).then(()=>Im())},startMode(n){let e=Math.min(xs.length,_t(Math.min(30,Nt.stage)).c);J=ta({mode:n,heroes:ll(Nt),ups:Nt.ups,theme:xs[Math.floor(Math.random()*e)].theme}),at("Lighting the fire\u2026",3e3),ja(J).then(()=>Im())},runBless(){return J?Object.entries(J.bless||{}).filter(([,n])=>n>0):[]},runMode(){return J?J.mode:"stage"},choose(n){J&&sa(J,n)&&(st.buy(),yi=!1,$h())},continueRun(){try{J=lu(localStorage.getItem(er))}catch{J=null}if(!J){try{localStorage.removeItem(er)}catch{}Vt("home");return}ja(J).then(()=>Im(!0))},pause(n){yi=n},giveUp(){J&&(J.lost=!0,J.over=!0,_b())},cycleSpeed(){ar=ar>=3?1:ar+1},toHome(){if(qr._pendingReload){location.reload();return}Mi="home",J=null,il(fs,"home"),Pl(!1),Vt("home")},onSheetClose(){wh(-1)},act(n,e,t){if(!(!J||J.over))if(n==="nova")mo(J)?st.nova():st.deny();else if(n==="feed")na(J)?st.feed():(st.deny(),J.wood<10&&at("Not enough wood"));else if(n==="skip")iu(J)&&st.tap();else if(n==="follow"){let i=J.heroes[e];i&&(su(J,e,!i.follow),st.tap(),at(`${i.id[0].toUpperCase()+i.id.slice(1)} will ${i.follow?"follow you":"guard the fire"}`))}else n==="build"?ia(J,e,t)?(st.build(),_i()):(st.deny(),at("Not enough wood or souls")):n==="upgrade"?po(J,e)?(st.build(),Gh(J)):(st.deny(),at("Not enough wood or souls")):n==="demolish"&&nu(J,e)&&(st.ruin(),_i())}};hm(qr);bb();function Im(n){Mi="run",yi=!1,Il=0,ar=1,Wh=window.__auto?gb({skill:.8}):null,il(J,"run"),Vt("hud"),mm(J),Pl(J.phase==="night");let e=_t(J.stage),t=J.mode==="endless"?"Endless Nights":J.mode==="rush"?"Boss Rush":`Stage ${e.name}`,i=J.mode==="endless"?`Survive as long as you can \xB7 best ${Nt.records.endless||0}`:J.mode==="rush"?`${J.nights} boss fights \xB7 best ${Nt.records.rush||0}`:`${e.chapter.name} \xB7 survive ${J.nights} nights`;Rl(n?`Day ${J.night}`:t,n?"Your camp waits":i),J.choice&&vb(),Nt.seenHow||(Nt.seenHow=!0,Ll(),yi=!0,Al(),qr.onHowClose=()=>{yi=!1})}function vb(){if(!(!J||!J.choice)){if(Wh){sa(J,J.choice[0]);return}yi=!0,_i(),pm(J)}}function _b(){_i();let n=J.won?J.nights:J.night-1,e=ru(J),t={loot:J.loot,goldK:J.goldK,elites:J.elites,goblins:J.goblins,bossKills:J.bossKills};if(J.mode!=="stage"){let s=$p(Nt,J.mode,n,J.kills,Math.random,t);Ll();try{localStorage.removeItem(er)}catch{}s.record?st.win():st.lose(),Mm(J,{...s,nights:n}),window.__lastResult={mode:J.mode,nights:n,rw:s.rw,record:s.record};return}let i=Wp(Nt,J.stage,J.diff,J.won,n,J.nights,e,J.kills,Math.random,t);Ll();try{localStorage.removeItem(er)}catch{}J.won?st.win():st.lose(),ym(J,{...i,stars:e,nights:n,power:cs(Nt),rec:Qr(J.stage)}),window.__lastResult={won:J.won,nights:n,stars:e,rw:i.rw}}function NE(n){for(let e of n)switch(e.t){case"night":st.night(),Pl(!0),Rl(e.mode==="rush"?`Boss ${e.n}/${e.of}`:`Night ${e.n}`,e.boss?`${e.boss.map(t=>We[t].name).join(" and ")} awakens!`:e.n===e.of?"The last night":"They are coming",2400),_i(),OE(e.paths);break;case"dawn":st.dawn(),Pl(!1),Rl(`Day ${e.n}`,"The light holds. Choose a blessing."),$h();break;case"choice":setTimeout(vb,J&&J.night>1?900:300);break;case"goblin":st.boss(),at("A Treasure Goblin! Catch it before it escapes",3200);break;case"escape":at("The Treasure Goblin escaped");break;case"loot":st.buy(),at(e.goblin?`Goblin caught! +${e.gems} gems, +${e.gold} gold`:`Elite defeated: +${e.gems} gems`,2200);break;case"recruit":setTimeout(()=>at(`${e.n} new villager${e.n>1?"s":""} joined the camp`),1500);break;case"boss":st.boss(),at(`${We[e.type].name} approaches!`,2600);break;case"die":e.boss?st.boom():st.die();break;case"cast":st.cast();break;case"dn":if(Mi==="run"&&!yi){let t=sl(e.x,1.7,e.z);wm(t.x,t.y,e.n,e.s,e.big)}break;case"chain":st.chain();break;case"boom":st.boom();break;case"skill":st.skill();break;case"ruin":st.ruin(),at("A building was destroyed"),Cl()&&Gh(J);break;case"vdie":at("A villager was lost");break;case"hurt":st.hurt();break;case"hattack":{let t=J.heroes[e.i];t&&(t.id==="wren"||t.id==="corvin")&&st.arrow();break}case"win":case"lose":setTimeout(_b,1600);break}}function $h(){if(!(!J||J.over))try{localStorage.setItem(er,ou(J))}catch{}}function OE(n){let e=innerWidth,t=innerHeight,i=[];for(let s of n){let r=sl(Math.cos(s)*12,0,Math.sin(s)*12),a=sl(0,0,0),o=r.x-a.x,l=r.y-a.y,c=Math.hypot(o,l)||1;o/=c,l/=c;let h=50,u=Math.min((e/2-h)/Math.abs(o||1e-6),(t/2-h)/Math.abs(l||1e-6));i.push({x:e/2+o*u,y:t/2+l*u,rot:Math.atan2(l,o)+Math.PI/2})}bm(i)}var Ve=null,ei=null,rr=48;function yb(n,e,t){Mi!=="run"||yi||(Ve={id:n,x0:e,y0:t,x:e,y:t,t:performance.now(),drag:!1},Vh())}function Mb(n,e,t){if(!Ve||Ve.id!==n)return;Ve.x=e,Ve.y=t;let i=e-Ve.x0,s=t-Ve.y0,r=Math.hypot(i,s);if(!Ve.drag&&r>10&&(Ve.drag=!0,gm(),Cl()&&_i()),Ve.drag){r>rr*1.3&&(Ve.x0=e-i/r*rr*1.3,Ve.y0=t-s/r*rr*1.3,i=e-Ve.x0,s=t-Ve.y0);let a=Math.min(1,Math.hypot(i,s)/rr),o=Math.hypot(i,s)||1;J&&(J.sh.vx=i/o*Math.max(.35,a),J.sh.vz=s/o*Math.max(.35,a)),to(!0,Ve.x0,Ve.y0,Math.max(-rr,Math.min(rr,i)),Math.max(-rr,Math.min(rr,s)))}}function Xh(n){!Ve||Ve.id!==n||(!Ve.drag&&performance.now()-Ve.t<400&&J&&!J.over&&FE(Ve.x,Ve.y),Ve=null,J&&(J.sh.vx=0,J.sh.vz=0),to(!1))}function FE(n,e){let t=Ep(n,e);if(!t)return;let i=-1,s=1.7*1.7;Ne.forEach((r,a)=>{let o=(r.x-t.x)**2+(r.z-t.z)**2;o<s&&(s=o,i=a)}),i>=0?(st.tap(),wh(i),vm(J,i)):Cl()&&_i()}var wb=n=>Math.hypot(n[0].clientX-n[1].clientX,n[0].clientY-n[1].clientY);or.addEventListener("touchstart",n=>{n.preventDefault(),Ve&&Ve.id!=="m"&&![...n.touches].some(t=>t.identifier===Ve.id)&&(Ve=null,J&&(J.sh.vx=0,J.sh.vz=0),to(!1));let e=[...n.touches].filter(t=>t.target===or);if(Mi==="run"&&e.length>=2){ei={d0:wb(e),z0:Eh(),ids:[e[0].identifier,e[1].identifier]},Ve&&(Ve=null,J&&(J.sh.vx=0,J.sh.vz=0),to(!1));return}for(let t of n.changedTouches)!Ve&&!ei&&yb(t.identifier,t.clientX,t.clientY)},{passive:!1});or.addEventListener("touchmove",n=>{if(n.preventDefault(),ei){let e=ei.ids.map(t=>[...n.touches].find(i=>i.identifier===t)).filter(Boolean);e.length===2&&Sh(ei.z0*ei.d0/Math.max(20,wb(e)));return}for(let e of n.changedTouches)Mb(e.identifier,e.clientX,e.clientY)},{passive:!1});var Sb=n=>{if(ei&&[...n.changedTouches].some(e=>ei.ids.includes(e.identifier))){ei=null;return}for(let e of n.changedTouches)Xh(e.identifier)};or.addEventListener("touchend",Sb);or.addEventListener("touchcancel",Sb);document.addEventListener("touchend",n=>{Ve&&Ve.id!=="m"&&![...n.touches].some(e=>e.identifier===Ve.id)&&Xh(Ve.id),ei&&n.touches.length<2&&(ei=null)},{passive:!0});document.addEventListener("touchcancel",n=>{Ve&&Ve.id!=="m"&&![...n.touches].some(e=>e.identifier===Ve.id)&&Xh(Ve.id),ei=null},{passive:!0});or.addEventListener("mousedown",n=>yb("m",n.clientX,n.clientY));addEventListener("mousemove",n=>Mb("m",n.clientX,n.clientY));addEventListener("mouseup",()=>Xh("m"));or.addEventListener("wheel",n=>{Mi==="run"&&Sh(Eh()*(1+Math.sign(n.deltaY)*.08))},{passive:!0});document.addEventListener("touchstart",()=>Vh(),{passive:!0});document.addEventListener("click",()=>Vh());var Ni={};addEventListener("keydown",n=>{Ni[n.key.toLowerCase()]=!0,n.key===" "&&qr.act("nova"),n.key.toLowerCase()==="f"&&qr.act("feed")});addEventListener("keyup",n=>{Ni[n.key.toLowerCase()]=!1});function Dm(){if(!J||Ve)return;let n=(Ni.d||Ni.arrowright?1:0)-(Ni.a||Ni.arrowleft?1:0),e=(Ni.s||Ni.arrowdown?1:0)-(Ni.w||Ni.arrowup?1:0);(n||e||Dm.was)&&(J.sh.vx=n,J.sh.vz=e,Dm.was=!!(n||e))}var xb=performance.now(),Lm=0;function Eb(n){requestAnimationFrame(Eb);let e=Math.min(.1,(n-xb)/1e3);if(xb=n,Mi==="run"&&J){if(!yi&&!J.over){Dm(),Il+=e*ar;let t=0,i=1/30;for(;Il>=i&&t<12;)Wh&&Wh(J,i),au(J,i),Il-=i,t++;t>=12&&(Il=0)}if(J.ev.length){let t=J.ev.splice(0);Mp(J,t),NE(t)}Lm-=e,Lm<=0&&(Lm=.1,xm(J,ar))}else fs.ev.length=0;wp(yi?0:e*(Mi==="run"?Math.min(ar,2):1))}requestAnimationFrame(Eb);(async()=>{let n=0,e=setInterval(()=>{n=Math.min(.9,n+.04),El(n)},120);await Yo(),El(.7),await ja(fs).catch(()=>{}),clearInterval(e),El(1);let t=document.getElementById("hf-load");setTimeout(()=>{t.style.opacity=0,setTimeout(()=>t.remove(),500)},200),Vt("home"),Vr(Nt)&&setTimeout(()=>Hh(),600)})();Vt("home");document.addEventListener("visibilitychange",()=>{document.hidden&&Mi==="run"&&J&&!J.over&&($h(),yi||Tl()),document.hidden||Um()});var km=(document.querySelector('script[src^="app.js"]')||{}).getAttribute?.("src")?.split("v=")[1]||"";async function Um(){if(!(!km||!/^https?:$/.test(location.protocol)))try{let e=(await(await fetch(`index.html?check=${Date.now()}`,{cache:"no-store"})).text()).match(/app\.js\?v=([a-f0-9]+)/);if(!e||e[1]===km)return;Mi!=="run"?location.reload():($h(),at("Update ready: it installs when you return home",4e3),qr._pendingReload=!0)}catch{}}"serviceWorker"in navigator&&km&&(location.protocol==="https:"||location.hostname==="localhost")&&navigator.serviceWorker.register("sw.js").catch(()=>{});setInterval(Um,300*1e3);Um();window.__hf={get S(){return J},meta:Nt,app:qr,R:Tp,Sim:cu,M:Uh,UI:Sm,VERSION:Nl,setSpeed(n){ar=n},get mode(){return Mi}};})();
