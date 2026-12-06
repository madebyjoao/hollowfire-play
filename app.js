(()=>{var bv=Object.defineProperty;var Ql=(n,e)=>{for(var t in e)bv(n,t,{get:e[t],enumerable:!0})};var ec="0.4.0";var br={easy:{name:"Easy",hp:.75,dmg:.78,count:.8,drain:.75,reward:.7},normal:{name:"Normal",hp:1.18,dmg:1.12,count:1.04,drain:1.08,reward:1},hard:{name:"Hard",hp:1.55,dmg:1.4,count:1.2,drain:1.3,reward:1.6}},Mu=n=>n===1?40:28,Ag=n=>46+Math.min(n,7)*4,rn={hp:220,speed:4.3,dmg:18,rate:1.6,range:6.2,regen:4,respawn:6,nova:{cd:13,dmg:70,r:3.8,push:2.2,slow:2.5}},Xt={hut:{name:"Hut",desc:"Room for more villagers. They hide inside at night.",cost:[[20,0],[30,10],[50,25]],hp:[140,220,320],cap:[2,3,4]},torch:{name:"Lantern",desc:"Spreads light around it. Light burns and slows monsters.",cost:[[12,0],[20,8],[32,20]],hp:[70,110,160],light:[3.2,3.8,4.4]},tower:{name:"Watchtower",desc:"An archer shoots monsters in range.",cost:[[30,0],[35,15],[55,35]],hp:[160,240,340],dmg:[15,24,36],rate:[1,1.2,1.45],range:[7,7.6,8.2]},totem:{name:"Spirit Shrine",desc:"Chain lightning jumps between monsters.",cost:[[25,12],[35,25],[55,45]],hp:[130,200,290],dmg:[30,46,66],jumps:[3,4,5],every:[2.6,2.3,2],range:[5.5,6,6.5]},lodge:{name:"Lumber Mill",desc:"Villagers chop faster.",cost:[[25,0],[30,10],[45,25]],hp:[110,170,240],chop:[.3,.5,.75]},well:{name:"Ember Well",desc:"Slowly feeds the fire by itself.",cost:[[40,20],[45,35],[60,55]],hp:[120,180,260],fuel:[.25,.45,.7]}},Rg=["hut","torch","tower","totem","lodge","well"],ke=(()=>{let n=[];for(let e=0;e<6;e++){let t=e/6*Math.PI*2+Math.PI/6;n.push({x:Math.cos(t)*3.8,z:Math.sin(t)*3.8})}for(let e=0;e<10;e++){let t=e/10*Math.PI*2;n.push({x:Math.cos(t)*7.2,z:Math.sin(t)*7.2})}return n})(),Un={hp:40,speed:2.3,chop:2.6,carry:4},wu=20,Cg=70,$e={spider:{name:"Gloom Spider",hp:34,speed:3,dmg:5,rate:1.2,drain:.7,souls:1,r:.35,burn:1},husk:{name:"Ghoul",hp:110,speed:1.6,dmg:12,rate:.9,drain:1.4,souls:2,r:.45,burn:1},rogue:{name:"Bone Stalker",hp:75,speed:3.2,dmg:9,rate:1.4,drain:1.2,souls:2,r:.4,burn:1},caster:{name:"Grave Caster",hp:95,speed:1.7,dmg:13,rate:.6,drain:1.5,souls:3,r:.45,burn:1,ranged:5},shade:{name:"Shade",hp:62,speed:2.5,dmg:0,rate:0,drain:2.6,souls:3,r:.45,burn:2,fly:!0},wolf:{name:"Dire Wolf",hp:150,speed:3.7,dmg:14,rate:1.1,drain:2,souls:4,r:.55,burn:.8},brute:{name:"Bone Brute",hp:480,speed:1.25,dmg:28,rate:.8,drain:4,souls:8,r:.7,burn:.6,wreck:!0},fiend:{name:"Hollow Fiend",hp:300,speed:1.6,dmg:18,rate:.6,drain:3,souls:6,r:.8,burn:.6,ranged:4.4},colossus:{name:"Bone Colossus",hp:2300,speed:1,dmg:55,rate:.5,drain:10,souls:60,r:1.2,burn:.3,boss:!0,slam:2.2,wreck:!0},necro:{name:"The Pale Necromancer",hp:2600,speed:1.1,dmg:26,rate:.7,drain:10,souls:80,r:.8,burn:.3,boss:!0,ranged:5.5,raise:7},frost:{name:"Frostfang Golem",hp:3800,speed:.95,dmg:60,rate:.5,drain:12,souls:100,r:1.3,burn:.3,boss:!0,slam:2.6,chill:!0,wreck:!0},goblin:{name:"Treasure Goblin",hp:230,speed:3.6,dmg:0,rate:0,drain:0,souls:10,r:.45,burn:.5,thief:!0},brood:{name:"Brood Mother",hp:4200,speed:1.05,dmg:45,rate:.6,drain:14,souls:150,r:1.5,burn:.3,boss:!0,spawn:6}},Pg=3,Su=.68,ra={hp:4,dmg:1.5,r:1.3,souls:5,gems:3},tc={life:24,gems:15,gold:200},Ig=(n,e,t)=>n==="rush"?1:n==="endless"?Math.min(4,1+Math.floor(e/5)):e<2?0:1+(e>=4?1:0)+(t==="hard"?1:0),_s={kindling:{name:"Kindling Cache",desc:"+40 wood now",icon:"wood",max:9},souls:{name:"Soul Harvest",desc:"+15 souls now",icon:"soul",max:9},roots:{name:"Deep Roots",desc:"+20 max fuel and +20 fuel",icon:"fire",max:3},bright:{name:"Bright Flame",desc:"The fire's light reaches further",icon:"fire",max:3},slow:{name:"Slow Burn",desc:"The fire burns 20% slower",icon:"fire",max:3},bolts:{name:"Skull Bolts",desc:"Shaman deals +30% damage",icon:"shaman",max:5},haste:{name:"Swift Spirit",desc:"Shaman attacks 25% faster",icon:"shaman",max:4},ring:{name:"Wide Ring",desc:"Spirit Ring: +40% damage, 20% shorter cooldown",icon:"shaman",max:3},valor:{name:"Valor",desc:"Heroes deal +20% damage",icon:"hero",max:5},vigor:{name:"Vigor",desc:"Heroes get +25% health and are healed",icon:"hero",max:4},archers:{name:"Eagle Eyes",desc:"Watchtowers: +35% damage, +1 range",icon:"tower",max:4},storm:{name:"Storm Shrines",desc:"Spirit Shrines: +1 jump, +25% damage",icon:"totem",max:4},lanterns:{name:"Bright Lanterns",desc:"Lanterns light 25% wider, all light burns 30% more",icon:"torch",max:3},masons:{name:"Master Masons",desc:"Buildings: +30% health, cost 20% less",icon:"hut",max:2},woodsmen:{name:"Woodsmen",desc:"+30% chopping speed and 1 new villager",icon:"lodge",max:3},bounty:{name:"Bounty",desc:"+25% gold from this battle",icon:"gold",max:4}},Lg=n=>Math.min(xv,1+(n-1)*2),kg=n=>n>15?Math.pow(1.12,n-15):1,Dg=1.6,Eu=n=>n%5===0?Dn[(n/5-1)%Dn.length].bosses:null,Dn=[{stage:5,bosses:["colossus"]},{stage:9,bosses:["necro"]},{stage:13,bosses:["brood"]},{stage:17,bosses:["frost"]},{stage:21,bosses:["colossus","necro"]},{stage:24,bosses:["brood","frost"]},{stage:27,bosses:["necro","frost"]},{stage:30,bosses:["colossus","brood","frost"]}],nc={endless:6,rush:11},Ms=[{name:"Hollow Wood",theme:"wood",pool:["spider","husk","shade","brute","fiend"],bosses:{5:["colossus"],10:["brood"]}},{name:"Bone Marsh",theme:"marsh",pool:["spider","husk","rogue","caster","shade","wolf","brute"],bosses:{5:["necro"],10:["necro","colossus"]}},{name:"Frostfang",theme:"frost",pool:["wolf","rogue","caster","husk","shade","brute","fiend"],bosses:{5:["frost"],10:["frost","necro"]}}],xr=Ms.length*10,xv=30,vv=[0,3,3,4,4,4,5,5,6,6,7];function pt(n){let e=Math.ceil(n/10),t=(n-1)%10+1,i=Ms[e-1];return{n,c:e,k:t,chapter:i,name:`${e}-${t}`,nights:vv[t],boss:i.bosses[t]||null,hpK:Math.pow(1.075,n-1),dmgK:Math.pow(1.05,n-1),countK:Math.min(1.35,1+.012*(n-1)),theme:i.theme}}var yv={spider:1,husk:2.5,rogue:2,caster:3,shade:2.5,wolf:4,brute:10,fiend:8},_v={spider:0,husk:0,rogue:0,caster:1.5,shade:2,wolf:2,brute:3,fiend:4},Mv=[{spider:.4,husk:.3,shade:.15,brute:.1,fiend:.05},{spider:.2,husk:.2,rogue:.2,caster:.1,shade:.1,wolf:.1,brute:.1},{wolf:.2,rogue:.2,caster:.15,husk:.15,shade:.1,brute:.1,fiend:.1}],Tg={spider:[0,.75],husk:[.1,.8],rogue:[.05,.75],caster:[.2,.8],shade:[.2,.85],wolf:[.15,.8],brute:[.35,.8],fiend:[.25,.85]};function ic(n,e){let t=pt(n),i=e+(t.k-1)*.1+(t.c-1)*.2,s=(14+24*i)*t.countK,r=[],a=Object.entries(Mv[t.c-1]).filter(([l])=>i>=_v[l]),o=a.reduce((l,[,c])=>l+c,0);for(let[l,c]of a){let h=Math.round(s*c/o/yv[l]);h>=1&&r.push({type:l,n:h,t0:Tg[l][0],t1:Tg[l][1]})}return t.boss&&e===t.nights&&t.boss.forEach((l,c)=>r.push({type:l,n:1,t0:.3+c*.15,t1:.3+c*.15})),r}var gt={bran:{name:"Bran",title:"the Woodsman",rar:"R",role:"melee",hp:420,dmg:24,rate:1.1,range:1.5,speed:3.4,cleave:1.3,skill:{id:"whirl",name:"Timber Whirl",desc:"Spins his axe, hitting everything close for 2.2x damage.",cd:9,k:2.2,r:2.3}},wren:{name:"Wren",title:"the Ranger",rar:"R",role:"ranged",hp:220,dmg:19,rate:1.3,range:7,speed:3.8,skill:{id:"volley",name:"Volley",desc:"Looses 5 arrows at once.",cd:8,n:5}},sly:{name:"Sly",title:"the Cutpurse",rar:"R",role:"melee",hp:260,dmg:12,rate:2.4,range:1.3,speed:4.2,crit:.25,skill:{id:"step",name:"Shadow Step",desc:"Vanishes and strikes the weakest monster in reach for 5x damage.",cd:7,k:5}},garrick:{name:"Garrick",title:"Shieldbearer",rar:"R",role:"tank",hp:700,dmg:18,rate:1,range:1.5,speed:3.2,cleave:1,skill:{id:"wall",name:"Shield Wall",desc:"Taunts monsters nearby and takes 40% less damage for 3 s.",cd:11,r:3.5,dur:3,cut:.4}},mira:{name:"Mira",title:"the Cleric",rar:"SR",role:"healer",hp:270,dmg:13,rate:1,range:6,speed:3.6,heal:28,skill:{id:"bless",name:"Blessing",desc:"Heals everyone nearby and feeds the fire 6 fuel.",cd:12,heal:60,fuel:6,r:4}},sable:{name:"Sable",title:"the Hexer",rar:"SR",role:"mage",hp:220,dmg:17,rate:.9,range:6.5,speed:3.5,splash:1.3,skill:{id:"hex",name:"Withering Hex",desc:"Curses an area: monsters are slowed 45% and take 30% more damage.",cd:11,r:3,dur:4.5}},corvin:{name:"Corvin",title:"Deadeye",rar:"SR",role:"ranged",hp:230,dmg:42,rate:.6,range:9,speed:3.6,pierce:!0,skill:{id:"deadeye",name:"Deadeye",desc:"A charged bolt that hits the toughest monster for 6x damage.",cd:9,k:6}},thorne:{name:"Thorne",title:"the Bramble Knight",rar:"SR",role:"melee",hp:520,dmg:18,rate:1,range:1.5,speed:3.3,cleave:1.1,poison:8,skill:{id:"bramble",name:"Bramble Field",desc:"Thorns spring up: monsters in them are slowed and poisoned.",cd:11,r:2.8,dur:5,dps:22}},elder:{name:"Elder Vael",title:"the Lorekeeper",rar:"SR",role:"mage",hp:240,dmg:16,rate:1,range:6.5,speed:3.4,splash:.9,skill:{id:"lore",name:"Old Lore",desc:"All heroes and the shaman attack 40% faster for 5 s.",cd:14,k:.4,dur:5}},kael:{name:"Kael",title:"the Black Knight",rar:"SSR",role:"tank",hp:980,dmg:32,rate:.9,range:1.7,speed:3.2,cleave:1.3,skill:{id:"oath",name:"Grave Oath",desc:"Taunts monsters nearby and takes half damage for 4 s.",cd:12,r:4.5,dur:4,cut:.5}},ember:{name:"Ember",title:"the Pyre Mage",rar:"SSR",role:"mage",hp:240,dmg:22,rate:1,range:7,speed:3.6,splash:1,burn:6,skill:{id:"meteor",name:"Cinder Meteor",desc:"Drops a meteor on the thickest crowd for 7x damage.",cd:12,k:7,r:2.6}},seraph:{name:"Seraph",title:"the Dawn Paladin",rar:"SSR",role:"tank",hp:820,dmg:26,rate:1,range:1.6,speed:3.3,cleave:1.2,aura:6,skill:{id:"holy",name:"Holy Light",desc:"Heals every ally 30% and burns undead nearby for 4x damage.",cd:13,k:4,r:4.2,heal:.3}},fenrir:{name:"Fenrir",title:"the Moon Wolf",rar:"SSR",role:"melee",hp:620,dmg:30,rate:1.6,range:1.5,speed:4.4,cleave:.9,steal:.2,skill:{id:"leap",name:"Savage Leap",desc:"Leaps onto the farthest monster and mauls everything around it for 3x.",cd:8,k:3,r:2.2}},mordra:{name:"Mordra",title:"the Necromancer",rar:"SSR",role:"summoner",hp:260,dmg:18,rate:1,range:6.5,speed:3.5,skill:{id:"raise",name:"Raise Dead",desc:"Raises 3 skeletons that fight for you for 14 s.",cd:14,n:3,dur:14,hp:140,dmg:14}},vex:{name:"Vex",title:"the Hellborn",rar:"SSR",role:"mage",hp:250,dmg:20,rate:1.1,range:7,speed:3.7,bounce:2,skill:{id:"hellfire",name:"Hellfire Rain",desc:"Eight fire strikes fall on monsters in the light for 3x damage each.",cd:11,n:8,k:3}}},Ri=Object.keys(gt),Ug=10,Ci=60,ws=6,Mo=[0,10,20,40,80,120],sc={R:10,SR:15,SSR:25},aa=(n=1,e=1)=>(1+.075*(n-1))*(1+.18*(e-1)),rc=n=>Math.round(40+18*Math.pow(n,1.45)),Ng=new Set(["husk","rogue","caster","brute","colossus","necro","shade"]),wo=["C","R","E","L","M"],oa={C:"Common",R:"Rare",E:"Epic",L:"Legendary",M:"Mythic"},So={C:"#9aa6b8",R:"#4aa3ff",E:"#b46bff",L:"#ffb020",M:"#ff4a6a"},la={C:10,R:15,E:20,L:30,M:40},Pi={weapon:{name:"Weapon",main:"dmg",vals:{C:8,R:15,E:25,L:40,M:60},names:["Rusted Blade","Hunter Steel","Moonsilver Edge","Hollowfire Fang","Eclipse Reaver"]},armor:{name:"Armor",main:"hp",vals:{C:10,R:18,E:30,L:48,M:70},names:["Patched Leather","Ringmail","Warden Plate","Spiritbark Mail","Starforged Aegis"]},helm:{name:"Shield",main:"hp",vals:{C:6,R:11,E:18,L:28,M:40},sub:"dmg",subv:{C:3,R:6,E:10,L:15,M:22},names:["Plank Shield","Iron Buckler","Warden Kite","Spiritbark Ward","Aegis of Ash"]},charm:{name:"Charm",main:"rate",vals:{C:4,R:7,E:11,L:16,M:22},sub:"cd",subv:{C:3,R:5,E:8,L:12,M:16},names:["Bone Charm","Ember Ring","Wisp Locket","Heart of the Hollow","Eye of Night"]}},Eo=n=>({gold:Math.round(120*Math.pow(n,1.35)),stones:2+Math.floor(n*1.2)});function ac(n){let e=Pi[n.slot],t=1+.08*(n.lv-1),i={dmg:0,hp:0,rate:0,cd:0};return i[e.main]+=e.vals[n.rar]*t,e.sub&&(i[e.sub]+=e.subv[n.rar]*t),i}var yn={gems:300,gems10:2700,rates:{R:.62,SR:.31,SSR:.07},pity:30};function Og(n,e,t,i={dmg:0,hp:0,rate:0}){let s=gt[n],r=aa(e,t);return Math.round((s.hp*r*(1+i.hp/100)*.35+s.dmg*r*(1+i.dmg/100)*s.rate*(1+i.rate/100)*9)*{R:1,SR:1.12,SSR:1.25}[s.rar])}var ca=n=>{let e=(n-1)%10+1;return Math.round(600*Math.pow(1.115,n-1)*(e===10?1.4:e===5?1.1:1)/10)*10},_o={roots:{name:"Deep Roots",desc:"+10 max fuel",max:5,base:600,grow:1.7},kindle:{name:"Kindling",desc:"+15 starting wood",max:5,base:400,grow:1.6},kin:{name:"Kinfolk",desc:"+1 starting villager",max:3,base:1200,grow:2.2},mastery:{name:"Spirit Mastery",desc:"+10% shaman damage",max:10,base:500,grow:1.45},axes:{name:"Sharp Axes",desc:"+8% chopping speed",max:5,base:450,grow:1.6},wards:{name:"Hearth Wards",desc:"+12% building health",max:5,base:450,grow:1.6},slot3:{name:"Third Hero",desc:"Bring a third hero",max:1,base:6e3,grow:1}},Tu=(n,e)=>Math.round(_o[n].base*Math.pow(_o[n].grow,e)/10)*10,Au={easy:15,normal:30,hard:50};function Fg(n,e,t,i,s,r,a){let o=br[e].reward,l=t?1:.35*i/s,c={gold:Math.round((150+40*n)*o*l/5)*5,stones:Math.round((3+n*.4)*o*l),passXp:t?20+2*n:5,gems:0,scrolls:0,gear:0,...Cu(n,o,t?1:.5*i/s)};return t&&(c.gems=Au[e]+(a>=3?10:0)),t&&r&&(c.gems+=pt(n).boss?120:40,pt(n).k===10&&(c.scrolls=2)),t&&r&&e==="hard"&&(c.gems+=60),t&&(c.gear=1+(a>=3?1:0)),c}function oc(n,e){return{...Cu(Math.min(30,1+2*n),.25*n,1),gold:Math.round((100*n+12*n*(n+1))/5)*5,gems:8*n+20*Math.max(0,n-e),stones:2*n,passXp:5*n,scrolls:n>=20&&e<20?2:0,gear:Math.floor(n/6)}}function lc(n,e){return{...Cu(20,.6*n,1),gold:500*n+60*n*n,gems:30*n+60*Math.max(0,n-e),stones:6*n,passXp:12*n,scrolls:n>=8&&e<8?3:0,gear:Math.floor(n/2)}}var Ss=["wood","stone","food"],Tt={keep:{name:"Keep",desc:"The heart of your village. Its level limits every other building and unlocks new ones. Heroes +2% health and damage per level.",max:10,c:{wood:300,stone:220,food:150},g:1.75,t0:120,tg:2,unlock:0},lumber:{name:"Lumber Camp",desc:"Produces wood.",max:15,c:{wood:50,stone:40,food:20},g:1.5,t0:20,tg:1.65,unlock:1,cap:"keep2",prod:"wood"},quarry:{name:"Quarry",desc:"Produces stone.",max:15,c:{wood:60,stone:30,food:20},g:1.5,t0:20,tg:1.65,unlock:1,cap:"keep2",prod:"stone"},farm:{name:"Farm",desc:"Produces food.",max:15,c:{wood:60,stone:40,food:10},g:1.5,t0:20,tg:1.65,unlock:1,cap:"keep2",prod:"food"},store:{name:"Storehouse",desc:"Holds wood, stone and food. Production stops when it is full.",max:15,c:{wood:90,stone:80,food:0},g:1.55,t0:30,tg:1.6,unlock:1,cap:"keep2"},market:{name:"Market",desc:"Earns gold while you are away. Pays more as you clear more of the campaign.",max:10,c:{wood:120,stone:100,food:60},g:1.55,t0:40,tg:1.7,unlock:1,cap:"keep",prod:"gold"},forge:{name:"Forge",desc:"Makes forge stones while you are away. Tap Open for the Armory.",max:10,c:{wood:150,stone:150,food:0},g:1.6,t0:40,tg:1.7,unlock:1,cap:"keep",prod:"stones",open:"armory"},altar:{name:"Spirit Altar",desc:"Slowly grows summon scrolls. Tap Open to summon heroes.",max:5,c:{wood:200,stone:300,food:100},g:2,t0:90,tg:2.2,unlock:1,cap:"keep",prod:"scrolls",open:"summon"},tavern:{name:"Tavern",desc:"Your heroes rest here. Each level makes hero level-ups 3% cheaper. Tap Open for your heroes.",max:10,c:{wood:100,stone:60,food:80},g:1.6,t0:40,tg:1.7,unlock:1,cap:"keep",open:"heroes"},hearth:{name:"Hearth",desc:"Battles start with +10 max fuel and +15 wood per level.",max:5,c:{wood:150,stone:80,food:50,gold:400},g:1.7,t0:60,tg:1.9,unlock:2,cap:"keep",ups:["roots","kindle"]},workshop:{name:"Workshop",desc:"In battles villagers chop 8% faster and buildings get 12% more health per level.",max:5,c:{wood:200,stone:150,food:0,gold:450},g:1.6,t0:60,tg:1.9,unlock:2,cap:"keep",ups:["axes","wards"]},longhouse:{name:"Longhouse",desc:"Battles start with 1 more villager per level.",max:3,c:{wood:300,stone:200,food:200,gold:1200},g:2.2,t0:300,tg:2.4,unlock:3,cap:"keep",ups:["kin"]},shrine:{name:"Shrine of Spirits",desc:"The shaman deals 10% more damage per level.",max:10,c:{wood:200,stone:250,food:0,gold:500},g:1.45,t0:90,tg:1.7,unlock:3,cap:"keep",ups:["mastery"]},warhall:{name:"War Hall",desc:"Lets you bring a third hero into battle.",max:1,c:{wood:1500,stone:1500,food:1e3,gold:6e3},g:1,t0:1800,tg:1,unlock:4,cap:"keep",ups:["slot3"]}},Ii=["keep","lumber","quarry","farm","store","market","forge","altar","tavern","hearth","workshop","longhouse","shrine","warhall"],cc={keep:13,shrine:14,tavern:12,forge:15,market:6,store:7,quarry:10,lumber:11,farm:0,altar:1,hearth:2,workshop:3,warhall:4,longhouse:5},To=[0,0,3,6,11,14,18,21,24,27,30],zg=(n,e)=>{let t=Tt[n],i=Math.pow(t.g,e),s={};for(let r of[...Ss,"gold"])t.c[r]&&(s[r]=Math.round(t.c[r]*i/10)*10);return s},Bg=(n,e)=>Math.round(Math.min(12*3600,Tt[n].t0*Math.pow(Tt[n].tg,e))),Ao=(n,e)=>{let t=Tt[n];return Math.min(t.max,t.cap==="keep2"?e*2:t.cap==="keep"?e:t.max)},hc=n=>Math.round(800*Math.pow(1.45,Math.max(0,n-1))/10)*10;function ha(n,e,t=1){return e?n==="lumber"||n==="quarry"||n==="farm"?Math.round(40*e*Math.pow(1.15,e-1)*{lumber:1,quarry:.75,farm:.9}[n]):n==="market"?Math.round((240+45*t)*(.5+.1*e)):n==="forge"?+((1+t/6)*(.6+.1*e)).toFixed(2):n==="altar"?+(e/48).toFixed(4):0:0}var Ru=10,Hg=n=>n<=60?0:Math.ceil(n/120),Ro=800,Cu=(n,e,t)=>({wood:Math.round((80+15*n)*e*t),stone:Math.round((50+10*n)*e*t),food:Math.round((60+12*n)*e*t)});var Bu={};Ql(Bu,{bossNight:()=>Xg,build:()=>pa,canAfford:()=>ki,choose:()=>ma,costOf:()=>Mr,d2:()=>_n,debugSpawn:()=>Wv,demolish:()=>ku,deserialize:()=>zu,dist:()=>Mt,feed:()=>fa,fireR:()=>Ts,lights:()=>dc,newRun:()=>da,nova:()=>Lo,serialize:()=>Fu,setFollow:()=>Uu,skipDay:()=>Du,starsOf:()=>Nu,update:()=>Ou,upgrade:()=>Io,villagerCap:()=>Po});var yr=Math.PI*2,_n=(n,e,t,i)=>(n-t)*(n-t)+(e-i)*(e-i),Mt=(n,e,t,i)=>Math.sqrt(_n(n,e,t,i));function bt(n){let e=n.rng=n.rng+1831565813|0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function da(n){let e=n.mode||"stage",t=n.ups||{},i=e==="endless"?1:e==="rush"?Dn[0].stage:n.stage||1,s=pt(i),r={v:2,rng:(n.seed??Math.random()*1e9)|0,t:0,mode:e,diff:e==="stage"&&n.diff||"normal",stage:i,nights:e==="endless"?999:e==="rush"?Dn.length:s.nights,theme:n.theme||s.theme,extraK:1,night:1,phase:"day",pt:0,plen:Mu(1),fuelMax:100+10*(t.roots||0),fuel:0,wood:30+15*(t.kindle||0),souls:0,kills:0,mods:{sdmg:1+.1*(t.mastery||0),chop:1+.08*(t.axes||0),bhp:1+.12*(t.wards||0),srate:1,novaDmg:1,novaCd:1,tdmg:1,trange:0,zdmg:1,jumps:0,lightR:1,burn:1,fireR:0,fuelBurn:1,costK:1},bless:{},choice:null,goldK:1,loot:{gems:0,gold:0},elites:0,goblins:0,bossKills:0,fireDealt:0,baseCap:3+(t.kin||0),haste:0,minFuelPct:1,ruins:0,campK:1,sh:{x:0,z:2.2,hp:rn.hp,max:rn.hp,at:0,nova:0,dead:0,vx:0,vz:0,face:0,hurtT:0,inv:0,chill:0},heroes:[],allies:[],vill:[],trees:[],plots:ke.map(()=>({b:null})),en:[],shots:[],zones:[],spawnQ:[],paths:[],won:!1,lost:!1,over:!1,nextId:1,ev:[]};r.fuel=Math.min(r.fuelMax,85),Wg(r);let a=(n.heroes||[]).reduce((l,c)=>l+(c.lv||1),0)/Math.max(1,(n.heroes||[]).length)||1;r.campK=1+.05*(a-1),r.mods.sdmg*=r.campK,r.sh.max=r.sh.hp=rn.hp*r.campK,r.mods.bhp*=1+.03*(a-1),(n.heroes||[]).forEach((l,c)=>{let h=gt[l.id],u=aa(l.lv,l.stars),d=l.gm||{dmg:0,hp:0,rate:0,cd:0},p=c/Math.max(1,n.heroes.length)*yr+.6,g=h.hp*u*(1+d.hp/100);r.heroes.push({id:l.id,lv:l.lv||1,stars:l.stars||1,dm:u*(1+d.dmg/100),rk:1+d.rate/100,ck:1-d.cd/100,x:Math.cos(p)*2.2,z:Math.sin(p)*2.2,hp:g,max:g,at:0,cd:h.skill.cd*.5,ht:0,dead:0,follow:!1,taunt:0,face:p,st:"idle",slot:c,chill:0})});for(let l=0;l<r.baseCap;l++)Iu(r,Math.cos(l*2.1)*1.8,Math.sin(l*2.1)*1.8);let o=0;for(;r.trees.length<150&&o++<4e3;){let l=5.2+Math.pow(bt(r),.8)*(24-5.2),c=bt(r)*yr,h=Math.cos(c)*l,u=Math.sin(c)*l;ke.some(d=>_n(d.x,d.z,h,u)<1.7*1.7)||r.trees.some(d=>_n(d.x,d.z,h,u)<1.3*1.3)||r.trees.push({x:h,z:u,wood:wu,regrow:0,s:.8+bt(r)*.5,v:Math.floor(bt(r)*6)})}return r}function Iu(n,e,t){n.vill.push({id:n.nextId++,x:e,z:t,hp:Un.hp,st:"idle",tree:-1,carry:0,t:0,home:-1,face:0,look:Math.floor(bt(n)*3)})}var Ts=n=>4.2+(n.mods?n.mods.fireR:0)+7*Math.max(0,n.fuel)/100;function dc(n){let e=[{x:0,z:0,r:Ts(n),k:1}];return n.plots.forEach((t,i)=>{let s=t.b;s&&s.type==="torch"&&e.push({x:ke[i].x,z:ke[i].z,r:Xt.torch.light[s.lv-1]*n.mods.lightR,k:1.5,p:i})}),e}function _r(n,e,t){let i=0;for(let s of n)_n(s.x,s.z,e,t)<s.r*s.r&&s.k>i&&(i=s.k);return i}function Tv(n,e,t){for(let i=1;i<n.length;i++){let s=n[i];if(_n(s.x,s.z,e,t)<s.r*s.r)return s.p}return-1}function Po(n){let e=n.baseCap;return n.plots.forEach(t=>{t.b&&t.b.type==="hut"&&(e+=Xt.hut.cap[t.b.lv-1])}),e}function Av(n){let e=0;return n.plots.forEach(t=>{t.b&&t.b.type==="lodge"&&(e+=Xt.lodge.chop[t.b.lv-1])}),(1+e)*n.mods.chop}var Lu=n=>br[n.diff];function fa(n){return n.over||n.wood<10||n.fuel>=n.fuelMax-.5?!1:(n.wood-=10,n.fuel=Math.min(n.fuelMax,n.fuel+10*1.5),n.ev.push({t:"feed"}),!0)}var Mr=(n,e)=>n.mods.costK===1?e:[Math.round(e[0]*n.mods.costK),Math.round(e[1]*n.mods.costK)];function ki(n,e){return e=Mr(n,e),n.wood>=e[0]&&n.souls>=e[1]}function pa(n,e,t){let i=n.plots[e],s=Xt[t];if(!i||i.b||!s||n.over)return!1;let r=Mr(n,s.cost[0]);if(!ki(n,s.cost[0]))return!1;n.wood-=r[0],n.souls-=r[1];let a=s.hp[0]*n.mods.bhp;return i.b={type:t,lv:1,hp:a,max:a,t:0,spent:r[0],dealt:0},n.ev.push({t:"build",i:e,type:t}),!0}function Io(n,e){let t=n.plots[e],i=t&&t.b;if(!i||i.lv>=3||n.over)return!1;let s=Xt[i.type],r=Mr(n,s.cost[i.lv]);if(!ki(n,s.cost[i.lv]))return!1;n.wood-=r[0],n.souls-=r[1],i.spent+=r[0],i.lv++;let a=s.hp[i.lv-1]*n.mods.bhp;return i.hp+=a-i.max,i.max=a,n.ev.push({t:"upgrade",i:e,type:i.type,lv:i.lv}),!0}function ku(n,e){let t=n.plots[e];return!t||!t.b?!1:(n.wood+=Math.floor(t.b.spent*.5),$g(n,e),t.b=null,n.ev.push({t:"demolish",i:e}),!0)}function Lo(n){let e=n.sh,t=rn.nova;if(e.dead>0||e.nova>0||n.over)return!1;e.nova=t.cd*n.mods.novaCd;for(let i of n.en){let s=Mt(e.x,e.z,i.x,i.z);if(!(s>t.r+i.r)){if(un(n,i,t.dmg*n.mods.sdmg*n.mods.novaDmg,"nova"),!$e[i.type].boss&&s>.01){let r=t.push*(1-s/(t.r+i.r))+.6;i.x+=(i.x-e.x)/s*r,i.z+=(i.z-e.z)/s*r}i.slow=Math.max(i.slow,t.slow)}}return n.ev.push({t:"nova",x:e.x,z:e.z,r:t.r}),!0}function Du(n){if(n.phase!=="day"||n.over)return!1;let e=n.plen-n.pt;return n.souls+=Math.floor(e/3),n.pt=n.plen,!0}function Uu(n,e,t){let i=n.heroes[e];i&&(i.follow=t)}function Wg(n){let e=Object.keys(_s).filter(i=>(n.bless[i]||0)<_s[i].max&&!(i==="storm"&&!1)),t=[];for(;t.length<3&&e.length;)t.push(e.splice(Math.floor(bt(n)*e.length),1)[0]);n.choice=t,n.ev.push({t:"choice",ids:t.slice()})}function ma(n,e){if(!n.choice||!n.choice.includes(e))return!1;n.choice=null,n.bless[e]=(n.bless[e]||0)+1;let t=n.mods;switch(e){case"kindling":n.wood+=40;break;case"souls":n.souls+=15;break;case"roots":n.fuelMax+=20,n.fuel=Math.min(n.fuelMax,n.fuel+20);break;case"bright":t.fireR+=1;break;case"slow":t.fuelBurn*=.8;break;case"bolts":t.sdmg*=1.3;break;case"haste":t.srate*=1.25;break;case"ring":t.novaDmg*=1.4,t.novaCd*=.8;break;case"valor":for(let i of n.heroes)i.dm*=1.2;break;case"vigor":for(let i of n.heroes)i.max*=1.25,i.hp=i.max;break;case"archers":t.tdmg*=1.35,t.trange+=1;break;case"storm":t.zdmg*=1.25,t.jumps+=1;break;case"lanterns":t.lightR*=1.25,t.burn*=1.3;break;case"masons":t.bhp*=1.3,t.costK*=.8;for(let i of n.plots)i.b&&(i.b.max*=1.3,i.b.hp*=1.3);break;case"woodsmen":t.chop*=1.3,Iu(n,.8,.8),n.baseCap++;break;case"bounty":n.goldK+=.25;break}return n.ev.push({t:"blessed",id:e}),!0}var Rv={light:1,burn:1,poison:1};function un(n,e,t,i,s){if(e.hp<=0)return;e.hex>0&&(t*=1.3);let r=Math.min(e.hp,t);if(e.hp-=t,s!==void 0&&s>=0){let a=n.plots[s].b;a&&(a.dealt=(a.dealt||0)+r)}else i==="light"&&s===-1&&(n.fireDealt+=r);if(Rv[i]||(e.flash=.1,n.ev.push({t:"dn",x:e.x,z:e.z,n:Math.round(t),s:i,big:t>=120})),e.hp<=0){let a=$e[e.type],o=a.souls*(e.elite?ra.souls:1);if(n.souls+=o,n.kills++,n.ev.push({t:"die",id:e.id,type:e.type,x:e.x,z:e.z,boss:!!a.boss,souls:o,elite:!!e.elite}),a.boss&&n.bossKills++,e.elite){let l=ra.gems+pt(n.stage).c-1;n.loot.gems+=l,n.elites++,n.ev.push({t:"loot",x:e.x,z:e.z,gems:l})}if(a.thief){let l=tc.gems+5*(pt(n.stage).c-1),c=Math.round(tc.gold*(1+n.stage*.1));n.loot.gems+=l,n.loot.gold+=c,n.goblins++,n.ev.push({t:"loot",x:e.x,z:e.z,gems:l,gold:c,goblin:!0})}}}function ua(n,e,t,i){if(e.k==="s"){let s=n.sh;if(s.dead>0||s.inv>0)return;s.hp-=t,s.hurtT=2,i&&(s.chill=2.5),n.ev.push({t:"hurt",k:"s"}),s.hp<=0&&(s.hp=0,s.dead=rn.respawn,n.ev.push({t:"down",k:"s"}))}else if(e.k==="h"){let s=n.heroes[e.i];if(!s||s.dead>0)return;s.taunt>0&&(t*=1-(gt[s.id].skill.cut||0)),s.hp-=t,i&&(s.chill=2.5),n.ev.push({t:"hhurt",i:e.i}),s.hp<=0&&(s.hp=0,s.dead=Ug,n.ev.push({t:"down",k:"h",i:e.i}))}else if(e.k==="a"){let s=n.allies.find(r=>r.id===e.id);if(!s)return;s.hp-=t}else if(e.k==="v"){let s=n.vill.find(r=>r.id===e.id);if(!s)return;s.hp-=t,s.hp<=0&&(n.vill.splice(n.vill.indexOf(s),1),n.ev.push({t:"vdie",id:s.id,x:s.x,z:s.z}))}else if(e.k==="b"){let s=n.plots[e.p];if(!s.b)return;s.b.hp-=t,s.b.hitT=.15,s.b.hp<=0&&($g(n,e.p),n.ruins++,n.ev.push({t:"ruin",i:e.p,type:s.b.type}),s.b=null)}else e.k==="f"&&(n.fuel-=t)}function $g(n,e){for(let t of n.vill)t.home===e&&(t.home=-1,t.st="idle",t.x=ke[e].x,t.z=ke[e].z)}function Pu(n,e){if(!e)return null;if(e.k==="s")return n.sh.dead>0?null:{x:n.sh.x,z:n.sh.z,r:.4};if(e.k==="h"){let t=n.heroes[e.i];return!t||t.dead>0?null:{x:t.x,z:t.z,r:.45}}if(e.k==="a"){let t=n.allies.find(i=>i.id===e.id);return!t||t.hp<=0?null:{x:t.x,z:t.z,r:.4}}if(e.k==="v"){let t=n.vill.find(i=>i.id===e.id);return!t||t.st==="home"?null:{x:t.x,z:t.z,r:.3}}return e.k==="b"?n.plots[e.p].b?{x:ke[e.p].x,z:ke[e.p].z,r:.9}:null:e.k==="f"?{x:0,z:0,r:1.1}:null}function Cv(n){if(n.mode==="endless"){n.stage=Lg(n.night),n.extraK=kg(n.night);let e=pt(n.stage),t=Eu(n.night)||[];return ic(n.stage,e.nights).filter(i=>!$e[i.type].boss).concat(t.map((i,s)=>({type:i,n:1,t0:.3+s*.12,t1:.3+s*.12})))}if(n.mode==="rush"){let e=Dn[n.night-1];return n.stage=e.stage,n.extraK=Dg,ic(e.stage,1).map(t=>({...t,n:Math.max(1,Math.round(t.n*.7))})).concat(e.bosses.map((t,i)=>({type:t,n:1,t0:.12+i*.12,t1:.12+i*.12})))}return ic(n.stage,n.night)}var Xg=n=>n.mode==="rush"?Dn[n.night-1].bosses:n.mode==="endless"?Eu(n.night):pt(n.stage).boss&&n.night===n.nights?pt(n.stage).boss:null;function Pv(n){let e=Cv(n);n.phase="night",n.pt=0,n.plen=n.mode==="rush"?40:Ag(n.mode==="endless"?n.night:n.night+(pt(n.stage).k-1)*.3);let t=Lu(n);n.spawnQ=[];let i=n.night>=4||n.stage>10?3:2;n.paths=[];let s=bt(n)*yr;for(let a=0;a<i;a++)n.paths.push(s+a/i*yr+(bt(n)-.5)*.8);for(let a of e){let o=$e[a.type].boss?a.n:Math.max(1,Math.round(a.n*t.count));for(let l=0;l<o;l++){let c=o===1?a.t0:a.t0+(a.t1-a.t0)*(l/(o-1))+(bt(n)-.5)*.03;n.spawnQ.push({type:a.type,at:Math.max(0,c)*n.plen,p:Math.floor(bt(n)*n.paths.length)})}}let r=n.spawnQ.filter(a=>!$e[a.type].boss&&a.type!=="spider");for(let a=Ig(n.mode,n.night,n.diff);a>0&&r.length;a--)r.splice(Math.floor(bt(n)*r.length),1)[0].elite=!0;n.mode!=="rush"&&n.night>=2&&bt(n)<.55&&n.spawnQ.push({type:"goblin",at:(.15+bt(n)*.35)*n.plen,p:Math.floor(bt(n)*n.paths.length)}),n.spawnQ.sort((a,o)=>a.at-o.at),n.ev.push({t:"night",n:n.night,of:n.nights,mode:n.mode,paths:n.paths.slice(),boss:Xg(n)})}function uc(n,e,t,i,s){let r=$e[e],a=Lu(n),o=pt(n.stage),l=n.extraK||1,c=r.hp*a.hp*(r.boss?Math.pow(o.hpK,.75):r.thief?Math.pow(o.hpK,.6):o.hpK)*l*(s?ra.hp:1),h={id:n.nextId++,type:e,x:t,z:i,r:r.r*(s?ra.r:1),hp:c,max:c,dk:o.dmgK*Math.sqrt(l)*(s?ra.dmg:1),at:bt(n),tgt:null,rt:bt(n)*.5,slow:0,hex:0,burn:0,taunt:0,tauntBy:-1,sp:0,face:Math.atan2(-i,-t),flash:0,act:0};return s&&(h.elite=1),r.thief&&(h.life=tc.life,h.ang=Math.atan2(i,t),h.dir=bt(n)<.5?1:-1),n.en.push(h),r.boss&&n.ev.push({t:"boss",type:e,id:h.id}),r.thief&&n.ev.push({t:"goblin",id:h.id}),h}function Iv(n){for(let i of n.en)$e[i.type].boss||n.ev.push($e[i.type].thief?{t:"escape",id:i.id,x:i.x,z:i.z}:{t:"burnup",id:i.id,x:i.x,z:i.z,type:i.type});if(n.en=n.en.filter(i=>$e[i.type].boss),n.shots=n.shots.filter(i=>i.team!=="e"),n.night>=n.nights){n.won=!0,n.over=!0,n.ev.push({t:"win"});return}n.night++,n.phase="day",n.pt=0,n.plen=Mu(n.night);for(let i of n.plots)i.b&&(i.b.hp=i.b.max);let e=Po(n),t=Math.min(2,e-n.vill.length);for(let i=0;i<t;i++)Iu(n,(bt(n)-.5)*2,(bt(n)-.5)*2);t>0&&n.ev.push({t:"recruit",n:t});for(let i of n.vill)i.st==="home"&&(i.st="idle",i.home=-1);n.ev.push({t:"dawn",n:n.night,of:n.nights,mode:n.mode}),Wg(n)}var Nu=n=>n.won?1+(n.minFuelPct>=.4?1:0)+(n.ruins===0?1:0):0;function Ou(n,e){if(n.over||n.choice)return;n.t+=e,n.pt+=e;let t=dc(n),i=t[0].r;if(n.fuel-=(n.phase==="night"?.4:.22)*n.mods.fuelBurn*e,n.plots.forEach(s=>{if(s.b&&s.b.type==="well"){let r=Math.min(n.fuelMax-n.fuel,Xt.well.fuel[s.b.lv-1]*e);r>0&&(n.fuel+=r,s.b.dealt=(s.b.dealt||0)+r)}}),n.fuel<=0){n.fuel=0,n.lost=!0,n.over=!0,n.ev.push({t:"lose"});return}if(n.phase==="night"&&(n.minFuelPct=Math.min(n.minFuelPct,n.fuel/n.fuelMax)),n.haste>0&&(n.haste-=e),n.phase==="day"&&n.pt>=n.plen)Pv(n);else if(n.phase==="night"){for(;n.spawnQ.length&&n.spawnQ[0].at<=n.pt;){let s=n.spawnQ.shift(),r=n.paths[s.p]+(bt(n)-.5)*.7,a=21+bt(n)*1.5;uc(n,s.type,Math.cos(r)*a,Math.sin(r)*a,s.elite)}if(n.pt>=n.plen&&!n.spawnQ.length&&!n.en.some(s=>$e[s.type].boss)&&(Iv(n),n.over))return}Lv(n,e,t),kv(n,e,t,i),Uv(n,e),Nv(n,e,t),Ov(n,e),zv(n,e,t),Gv(n,e),Vv(n,e);for(let s of n.trees)s.wood<=0&&(s.regrow+=e,s.regrow>=Cg&&(s.wood=wu,s.regrow=0));n.en.length&&(n.en=n.en.filter(s=>s.hp>0))}var Co=n=>$e[n.type].thief;function vr(n,e,t,i,s,r){let a=null,o=i*i;for(let l of n.en){if(l.hp<=0||s&&!s(l)||!r&&Co(l))continue;let c=_n(e,t,l.x,l.z);c<o&&(o=c,a=l)}return a}function Es(n,e,t,i,s,r){n.shots.push(Object.assign({x:e.x,z:e.z,tid:t.id,tx:t.x,tz:t.z,dmg:i,k:s,team:"p",spd:14,id:n.nextId++},r||{}))}function Lv(n,e,t){let i=n.sh;if(i.nova>0&&(i.nova-=e),i.dead>0){i.dead-=e,i.dead<=0&&(i.dead=0,i.hp=i.max,i.x=0,i.z=1.6,i.inv=2.5,n.ev.push({t:"respawn",k:"s"}));return}i.inv>0&&(i.inv-=e),i.chill>0&&(i.chill-=e);let s=Math.hypot(i.vx,i.vz);if(s>.01){let r=Math.min(1,s)*(i.chill>0?.6:1);i.x+=i.vx/s*r*rn.speed*e,i.z+=i.vz/s*r*rn.speed*e;let a=Math.hypot(i.x,i.z);a>20&&(i.x*=20/a,i.z*=20/a),a<1&&(i.x*=1/(a||1),i.z*=1/(a||1)),i.face=Math.atan2(i.vz,i.vx),i.moving=!0}else i.moving=!1;if(i.hurtT>0&&(i.hurtT-=e),_r(t,i.x,i.z)>0&&i.hurtT<=0&&(i.hp=Math.min(i.max,i.hp+rn.regen*e)),i.at-=e*(n.haste>0?1.4:1),i.at<=0){let r=vr(n,i.x,i.z,rn.range,null,!0);r&&(i.at=1/(rn.rate*n.mods.srate),Es(n,i,r,rn.dmg*n.mods.sdmg,"skull"),i.moving||(i.face=Math.atan2(r.z-i.z,r.x-i.x)),i.cast=.3,n.ev.push({t:"cast",k:"s"}))}i.cast>0&&(i.cast-=e)}var Gg=n=>n==="melee"||n==="tank";function kv(n,e,t,i){let s=n.sh;n.heroes.forEach((r,a)=>{let o=gt[r.id];if(r.dead>0){r.dead-=e,r.dead<=0&&(r.dead=0,r.hp=r.max,r.x=Math.cos(a*2)*1.5,r.z=Math.sin(a*2)*1.5,n.ev.push({t:"respawn",k:"h",i:a}));return}if(r.taunt>0&&(r.taunt-=e),r.chill>0&&(r.chill-=e),_r(t,r.x,r.z)>0&&(r.hp=Math.min(r.max,r.hp+r.max*.012*e)),o.aura)for(let y of[...n.heroes,s])y.dead<=0&&y!==r&&Mt(r.x,r.z,y.x,y.z)<3&&(y.hp=Math.min(y.max,y.hp+o.aura*r.dm*.3*e));let l,c;if(r.follow&&s.dead<=0){let y=s.face+Math.PI+(a-(n.heroes.length-1)/2)*.9;l=s.x+Math.cos(y)*1.4,c=s.z+Math.sin(y)*1.4}else{let y=a/n.heroes.length*yr+.6;l=Math.cos(y)*2.3,c=Math.sin(y)*2.3}let h=r.follow?l:0,u=r.follow?c:0,d=r.follow?7:i+2.5,p=vr(n,r.x,r.z,30,y=>_n(h,u,y.x,y.z)<d*d),g=l,b=c,m=.15;p&&(g=p.x,b=p.z,m=Gg(o.role)?o.range+p.r*.6:o.range*.85);let f=Mt(r.x,r.z,g,b);if(r.st="idle",f>m){let y=o.speed*(r.chill>0?.6:1)*e,x=Math.min(y,f-m)/f;r.x+=(g-r.x)*x,r.z+=(b-r.z)*x,r.face=Math.atan2(b-r.z,g-r.x),r.st="run"}if(o.role==="healer"&&(r.ht-=e,r.ht<=0)){let y=null,x=.92;for(let v of[...n.heroes,s]){if(v.dead>0||Mt(r.x,r.z,v.x,v.z)>o.range+1)continue;let T=v.hp/v.max;T<x&&(x=T,y=v)}y&&(y.hp=Math.min(y.max,y.hp+o.heal*r.dm),r.ht=3,n.ev.push({t:"heal",x:y.x,z:y.z}),r.act=.4)}if(r.at-=e*r.rk*(n.haste>0?1.4:1),p&&r.at<=0&&Mt(r.x,r.z,p.x,p.z)<=o.range+p.r+.1){r.at=1/o.rate,r.face=Math.atan2(p.z-r.z,p.x-r.x);let x=o.dmg*r.dm;if(o.crit&&bt(n)<o.crit&&(x*=2),Gg(o.role)){let v=0;for(let T of n.en)if(T===p||!Co(T)&&Mt(p.x,p.z,T.x,T.z)<(o.cleave||0)+T.r){let M=T===p?x:x*.6;un(n,T,M,r.id),v+=M,o.poison&&(T.poison=3,T.poisonDps=o.poison*r.dm)}o.steal&&(r.hp=Math.min(r.max,r.hp+v*o.steal)),n.ev.push({t:"swing",i:a,x:p.x,z:p.z})}else o.role==="mage"?Es(n,r,p,x,r.id==="ember"||r.id==="vex"?"fire":r.id==="elder"?"arcane":"hex",{splash:o.splash,burn:o.burn||0,bounce:o.bounce||0}):o.role==="healer"?Es(n,r,p,x,"holy"):o.role==="summoner"?Es(n,r,p,x,"soul"):Es(n,r,p,x,r.id==="corvin"?"bolt":"arrow",{pierce:!!o.pierce,spd:18});n.ev.push({t:"hattack",i:a})}r.cd-=e,r.cd<=0&&(Dv(n,r,a,p,t)?(r.cd=o.skill.cd*r.ck,n.ev.push({t:"skill",i:a,id:r.id,name:o.skill.name})):r.cd=.5)})}function Dv(n,e,t,i,s){let r=gt[e.id],a=r.skill,o=e.dm,l=(h,u,d)=>n.en.filter(p=>p.hp>0&&!Co(p)&&Mt(h,u,p.x,p.z)<d+p.r),c=h=>h&&$e[h.type].boss;switch(a.id){case"whirl":{let h=l(e.x,e.z,a.r);if(h.length<2&&!c(h[0]))return!1;for(let u of h)un(n,u,r.dmg*o*a.k,e.id);return n.ev.push({t:"whirl",i:t,x:e.x,z:e.z,r:a.r}),!0}case"volley":{if(!i||Mt(e.x,e.z,i.x,i.z)>r.range+1)return!1;let h=l(e.x,e.z,r.range+1).sort((u,d)=>_n(e.x,e.z,u.x,u.z)-_n(e.x,e.z,d.x,d.z));for(let u=0;u<a.n;u++)Es(n,e,h[u%h.length],r.dmg*o,"arrow",{spd:18});return!0}case"step":{let h=l(e.x,e.z,5);if(!h.length)return!1;let u=h.sort((d,p)=>d.hp-p.hp)[0];return e.x=u.x-Math.cos(e.face)*.6,e.z=u.z-Math.sin(e.face)*.6,un(n,u,r.dmg*o*a.k,e.id),n.ev.push({t:"blink",i:t,x:u.x,z:u.z}),!0}case"wall":case"oath":{let h=l(e.x,e.z,a.r);if(h.length<2&&!c(h[0]))return!1;e.taunt=a.dur;for(let u of h)u.taunt=a.dur,u.tauntBy=t;return n.ev.push({t:"oath",i:t,x:e.x,z:e.z,r:a.r}),!0}case"bless":{if(!(n.heroes.some(u=>u.dead<=0&&u.hp<u.max*.8)||n.sh.hp<n.sh.max*.8||n.fuel<n.fuelMax-8))return!1;for(let u of[...n.heroes,n.sh])u.dead<=0&&Mt(e.x,e.z,u.x,u.z)<a.r&&(u.hp=Math.min(u.max,u.hp+a.heal*o));for(let u of n.vill)Mt(e.x,e.z,u.x,u.z)<a.r&&(u.hp=Math.min(Un.hp,u.hp+a.heal));return n.fuel=Math.min(n.fuelMax,n.fuel+a.fuel),n.ev.push({t:"grove",i:t,x:e.x,z:e.z,r:a.r}),!0}case"hex":return!i||l(i.x,i.z,a.r).length<2&&!c(i)?!1:(n.zones.push({k:"hex",x:i.x,z:i.z,r:a.r,t:a.dur}),n.ev.push({t:"hexzone",i:t,x:i.x,z:i.z,r:a.r,dur:a.dur}),!0);case"deadeye":{let h=l(e.x,e.z,r.range+1);if(!h.length)return!1;let u=h.sort((d,p)=>p.hp-d.hp)[0];return Es(n,e,u,r.dmg*o*a.k,"deadeye",{spd:26}),n.ev.push({t:"charge",i:t}),!0}case"bramble":return!i||l(i.x,i.z,a.r).length<2&&!c(i)?!1:(n.zones.push({k:"bramble",x:i.x,z:i.z,r:a.r,t:a.dur,dps:a.dps*o}),n.ev.push({t:"bramble",i:t,x:i.x,z:i.z,r:a.r,dur:a.dur}),!0);case"lore":return i?(n.haste=a.dur,n.ev.push({t:"lore",i:t,x:e.x,z:e.z}),!0):!1;case"meteor":{let h=null,u=0;for(let d of n.en){if(d.hp<=0||Co(d)||_r(s,d.x,d.z)===0&&Mt(e.x,e.z,d.x,d.z)>r.range+2)continue;let p=l(d.x,d.z,a.r).length+(c(d)?4:0);p>u&&(u=p,h=d)}return!h||u<3?!1:(n.zones.push({k:"meteor",x:h.x,z:h.z,r:a.r,t:.7,dmg:r.dmg*o*a.k}),n.ev.push({t:"meteor",i:t,x:h.x,z:h.z,r:a.r}),!0)}case"holy":{let h=n.heroes.some(d=>d.dead<=0&&d.hp<d.max*.75)||n.sh.hp<n.sh.max*.75,u=l(e.x,e.z,a.r).filter(d=>Ng.has(d.type));if(!h&&u.length<3)return!1;for(let d of[...n.heroes,n.sh])d.dead<=0&&(d.hp=Math.min(d.max,d.hp+d.max*a.heal));for(let d of u)un(n,d,r.dmg*o*a.k,e.id);return n.ev.push({t:"holy",i:t,x:e.x,z:e.z,r:a.r}),!0}case"leap":{let h=l(e.x,e.z,8);if(!h.length)return!1;let u=h.sort((d,p)=>_n(e.x,e.z,p.x,p.z)-_n(e.x,e.z,d.x,d.z))[0];e.x=u.x,e.z=u.z;for(let d of l(u.x,u.z,a.r))un(n,d,r.dmg*o*a.k,e.id);return n.ev.push({t:"leap",i:t,x:u.x,z:u.z,r:a.r}),!0}case"raise":{if(!i)return!1;for(let h=0;h<a.n;h++){let u=e.face+(h-1)*.9;n.allies.push({id:n.nextId++,x:e.x+Math.cos(u)*1.2,z:e.z+Math.sin(u)*1.2,hp:a.hp*o,max:a.hp*o,dmg:a.dmg*o,t:a.dur,at:0,face:u,owner:t})}return n.ev.push({t:"raise",i:t,x:e.x,z:e.z}),!0}case"hellfire":{let h=n.en.filter(u=>u.hp>0&&!Co(u)&&_r(s,u.x,u.z)>0);if(h.length<2)return!1;for(let u=0;u<a.n;u++){let d=h[Math.floor(bt(n)*h.length)];n.zones.push({k:"strike",x:d.x+(bt(n)-.5),z:d.z+(bt(n)-.5),r:1.2,t:.25+u*.12,dmg:r.dmg*o*a.k})}return n.ev.push({t:"hellfire",i:t}),!0}}return!1}function Uv(n,e){for(let t of n.allies){if(t.t-=e,t.t<=0||t.hp<=0){t.hp=0,n.ev.push({t:"adie",id:t.id,x:t.x,z:t.z});continue}let i=vr(n,t.x,t.z,9);if(t.moving=!1,i){let s=Mt(t.x,t.z,i.x,i.z),r=.8+i.r*.5;if(t.face=Math.atan2(i.z-t.z,i.x-t.x),s>r){let a=Math.min(2.8*e,s-r)/s;t.x+=(i.x-t.x)*a,t.z+=(i.z-t.z)*a,t.moving=!0}else t.at-=e,t.at<=0&&(t.at=1,un(n,i,t.dmg,"ally"),n.ev.push({t:"aattack",id:t.id}))}}n.allies=n.allies.filter(t=>t.hp>0)}function Nv(n,e,t){let i=n.phase==="night",s=Un.chop/Av(n),r=n.plots.map(a=>a.b&&a.b.type==="hut"?Xt.hut.cap[a.b.lv-1]:0);for(let a of n.vill)a.home>=0&&r[a.home]--;for(let a of n.vill){if(a.st==="home")continue;let o=(l,c,h)=>{let u=Mt(a.x,a.z,l,c);if(u<.15)return!0;let d=Math.min(h*e,u)/u;return a.x+=(l-a.x)*d,a.z+=(c-a.z)*d,a.face=Math.atan2(c-a.z,l-a.x),a.moving=!0,u<.3};if(a.moving=!1,i){if(a.carry>0&&(n.wood+=a.carry,a.carry=0),a.home<0){let l=r.findIndex(c=>c>0);l>=0&&(a.home=l,r[l]--)}if(a.home>=0){let l=ke[a.home];o(l.x,l.z,Un.speed*1.4)?a.st="home":a.st="flee"}else{let l=a.id*2.4;a.st="flee",o(Math.cos(l)*1.5,Math.sin(l)*1.5,Un.speed*1.4)}continue}if((a.st==="flee"||a.st==="home")&&(a.st="idle"),a.st==="idle"){if(a.carry>=Un.carry){a.st="back";continue}let l=-1,c=1e9;if(n.trees.forEach((h,u)=>{if(h.wood<=0||_r(t,h.x,h.z)===0)return;let d=0;for(let g of n.vill)g.tree===u&&g!==a&&d++;if(d>=2)return;let p=_n(a.x,a.z,h.x,h.z)+d*9;p<c&&(c=p,l=u)}),l>=0)a.tree=l,a.st="go";else if(a.carry>0)a.st="back";else{let h=a.id*2.4;o(Math.cos(h)*1.7,Math.sin(h)*1.7,Un.speed*.5)}}if(a.st==="go"){let l=n.trees[a.tree];if(!l||l.wood<=0||_r(t,l.x,l.z)===0){a.st="idle",a.tree=-1;continue}let c=Mt(a.x,a.z,l.x,l.z),h=l.x+(a.x-l.x)/(c||1)*.6,u=l.z+(a.z-l.z)/(c||1)*.6;o(h,u,Un.speed)&&(a.st="chop",a.t=0)}if(a.st==="chop"){let l=n.trees[a.tree];if(!l||l.wood<=0){a.st=a.carry>0?"back":"idle",a.tree=-1;continue}a.face=Math.atan2(l.z-a.z,l.x-a.x),a.t+=e;let c=s/Un.carry;for(;a.t>=c&&a.carry<Un.carry&&l.wood>0;)a.t-=c,a.carry++,l.wood--,n.ev.push({t:"chop",j:a.tree}),l.wood<=0&&n.ev.push({t:"fell",j:a.tree});(a.carry>=Un.carry||l.wood<=0)&&(a.st="back",a.tree=-1)}if(a.st==="back"){let l=Math.hypot(a.x,a.z)||1,c=a.x/l*1.7,h=a.z/l*1.7;o(c,h,Un.speed)&&(n.wood+=a.carry,n.ev.push({t:"wood",n:a.carry,x:a.x,z:a.z}),a.carry=0,a.st="idle")}}}function Ov(n,e){n.plots.forEach((t,i)=>{let s=t.b;if(!s)return;let r=ke[i],a=Xt[s.type],o=s.lv-1;if(s.hitT>0&&(s.hitT-=e),s.t-=e,!(s.t>0)){if(s.type==="tower"){let l=vr(n,r.x,r.z,a.range[o]+n.mods.trange);l&&(s.t=1/a.rate[o],Es(n,{x:r.x,z:r.z},l,a.dmg[o]*n.campK*n.mods.tdmg,"tarrow",{spd:18,y:2.6,by:i}),s.face=Math.atan2(l.z-r.z,l.x-r.x),n.ev.push({t:"tshot",i}))}else if(s.type==="totem"){let l=vr(n,r.x,r.z,a.range[o]);if(!l)return;s.t=a.every[o];let c=[{x:r.x,z:r.z}],h=new Set;for(let u=0;u<a.jumps[o]+n.mods.jumps&&l;u++){h.add(l),c.push({x:l.x,z:l.z}),un(n,l,a.dmg[o]*n.campK*n.mods.zdmg,"totem",i);let d=l;l=vr(n,d.x,d.z,3.2,p=>!h.has(p))}n.ev.push({t:"chain",pts:c})}}})}function Fv(n,e,t){if(t.fly)return{k:"f"};if(e.taunt>0&&e.tauntBy>=0){let o=n.heroes[e.tauntBy];if(o&&o.dead<=0)return{k:"h",i:e.tauntBy}}let i=t.boss?3.5:t.ranged?t.ranged:3,s=null,r=i*i,a=(o,l,c,h)=>{let u=_n(e.x,e.z,l,c)*h;u<r&&(r=u,s=o)};n.sh.dead<=0&&a({k:"s"},n.sh.x,n.sh.z,1),n.heroes.forEach((o,l)=>{o.dead<=0&&a({k:"h",i:l},o.x,o.z,o.taunt>0?.4:1)});for(let o of n.allies)a({k:"a",id:o.id},o.x,o.z,.9);for(let o of n.vill)o.st!=="home"&&a({k:"v",id:o.id},o.x,o.z,.8);return n.plots.forEach((o,l)=>{o.b&&a({k:"b",p:l},ke[l].x,ke[l].z,t.wreck?.35:1.1)}),s||{k:"f"}}function zv(n,e,t){let i=Lu(n);for(let r of n.en){if(r.hp<=0)continue;let a=$e[r.type];r.flash>0&&(r.flash-=e),r.slow>0&&(r.slow-=e),r.taunt>0&&(r.taunt-=e),r.act>0&&(r.act-=e),r.hex=0;let o=0;for(let p of n.zones)_n(p.x,p.z,r.x,r.z)>=p.r*p.r||(p.k==="hex"?r.hex=1:p.k==="bramble"&&(o=1,un(n,r,p.dps*e,"poison")));if(r.hp<=0)continue;let l=_r(t,r.x,r.z);if(l>0&&(un(n,r,Pg*l*a.burn*n.mods.burn*e,"light",l>1?Tv(t,r.x,r.z):-1),r.hp<=0))continue;if(a.thief){Bv(n,r,a,e,l);continue}if(r.burn>0&&(r.burn-=e,un(n,r,(r.burnDps||5)*e,"burn"),r.hp<=0)||r.poison>0&&(r.poison-=e,un(n,r,(r.poisonDps||4)*e,"poison"),r.hp<=0))continue;if(a.spawn&&(r.sp+=e,r.sp>=a.spawn)){r.sp=0;for(let p=0;p<4;p++){let g=bt(n)*yr;uc(n,"spider",r.x+Math.cos(g)*1.6,r.z+Math.sin(g)*1.6)}n.ev.push({t:"brood",x:r.x,z:r.z})}if(a.raise&&(r.sp+=e,r.sp>=a.raise)){r.sp=0;for(let p=0;p<2;p++){let g=bt(n)*yr;uc(n,"husk",r.x+Math.cos(g)*1.5,r.z+Math.sin(g)*1.5)}n.ev.push({t:"raiseE",id:r.id,x:r.x,z:r.z})}r.rt-=e,(r.rt<=0||!Pu(n,r.tgt))&&(r.rt=.5,r.tgt=Fv(n,r,a));let c=Pu(n,r.tgt)||{x:0,z:0,r:1.1},h=a.ranged&&r.tgt.k!=="f"?a.ranged:r.r+c.r+.25,u=Mt(r.x,r.z,c.x,c.z),d=a.speed*(l>0?a.boss?.85:Su:1)*(r.slow>0?.6:1)*(r.hex?.55:1)*(o?.6:1);if(r.moving=!1,u>h){let p=Math.min(d*e,u-h)/u;r.x+=(c.x-r.x)*p,r.z+=(c.z-r.z)*p,r.face=Math.atan2(c.z-r.z,c.x-r.x),r.moving=!0}else if(r.face=Math.atan2(c.z-r.z,c.x-r.x),r.tgt.k==="f"?(n.fuel-=a.drain*i.drain*e,r.draining=!0):r.draining=!1,r.at-=e,a.rate>0&&r.at<=0&&r.tgt.k!=="f"){r.at=1/a.rate,r.act=.4;let p=a.dmg*i.dmg*r.dk;a.ranged?n.shots.push({x:r.x,z:r.z,tx:c.x,tz:c.z,ref:r.tgt,dmg:p,k:r.type==="necro"||r.type==="caster"?"esoul":"efire",team:"e",spd:9,id:n.nextId++}):a.slam?(n.ev.push({t:"slam",x:c.x,z:c.z,r:a.slam,chill:!!a.chill}),Hv(n,c.x,c.z,a.slam,p,a.chill)):ua(n,r.tgt,p),n.ev.push({t:"eattack",id:r.id})}}let s=n.en.length;for(let r=0;r<s;r++){let a=n.en[r];if(!$e[a.type].fly)for(let o=r+1;o<s;o++){let l=n.en[o];if($e[l.type].fly)continue;let c=l.x-a.x,h=l.z-a.z,u=a.r+l.r,d=c*c+h*h;if(d>u*u||d<1e-6)continue;let p=Math.sqrt(d),g=(u-p)*.5,b=$e[a.type].boss?.05:.5,m=$e[l.type].boss?.05:.5;a.x-=c/p*g*b*2,a.z-=h/p*g*b*2,l.x+=c/p*g*m*2,l.z+=h/p*g*m*2}}}function Bv(n,e,t,i,s){e.life-=i,e.moving=!0;let r=t.speed*(s>0?Su:1)*(e.slow>0?.6:1)*(e.hex?.55:1),a,o;if(e.life<=0){let c=Math.hypot(e.x,e.z)||1;if(a=e.x/c*25,o=e.z/c*25,c>23){e.hp=0,n.ev.push({t:"escape",id:e.id,x:e.x,z:e.z});return}}else{let c=Math.max(5.5,Ts(n)-.6+Math.sin(n.t*.8+e.id)*1.4);e.ang+=e.dir*r*i/Math.max(4,c),a=Math.cos(e.ang)*c,o=Math.sin(e.ang)*c}let l=Mt(e.x,e.z,a,o);if(l>.01){let c=Math.min(r*i,l)/l;e.x+=(a-e.x)*c,e.z+=(o-e.z)*c,e.face=Math.atan2(o-e.z,a-e.x)}}function Hv(n,e,t,i,s,r){n.sh.dead<=0&&Mt(e,t,n.sh.x,n.sh.z)<i&&ua(n,{k:"s"},s,r),n.heroes.forEach((a,o)=>{a.dead<=0&&Mt(e,t,a.x,a.z)<i&&ua(n,{k:"h",i:o},s,r)});for(let a of n.allies)Mt(e,t,a.x,a.z)<i&&(a.hp-=s);for(let a of n.vill.slice())a.st!=="home"&&Mt(e,t,a.x,a.z)<i&&ua(n,{k:"v",id:a.id},s);n.plots.forEach((a,o)=>{a.b&&Mt(e,t,ke[o].x,ke[o].z)<i+.6&&ua(n,{k:"b",p:o},s)})}function Gv(n,e){let t=[];for(let i of n.shots){if(i.team==="p"){let o=n.en.find(l=>l.id===i.tid&&l.hp>0);o&&(i.tx=o.x,i.tz=o.z)}else{let o=Pu(n,i.ref);o&&(i.tx=o.x,i.tz=o.z)}let s=Mt(i.x,i.z,i.tx,i.tz),r=i.spd*e;if(s>r+.05){i.x+=(i.tx-i.x)/s*r,i.z+=(i.tz-i.z)/s*r,t.push(i);continue}if(i.x=i.tx,i.z=i.tz,i.team==="e"){ua(n,i.ref,i.dmg),n.ev.push({t:"ehit",x:i.x,z:i.z,k:i.k});continue}let a=n.en.find(o=>o.id===i.tid&&o.hp>0);if(i.splash)for(let o of n.en)o.hp>0&&Mt(i.x,i.z,o.x,o.z)<i.splash+o.r&&(un(n,o,o===a?i.dmg:i.dmg*.6,i.k),i.burn&&(o.burn=3,o.burnDps=i.burn));else if(a&&(un(n,a,i.dmg,i.k,i.by),i.pierce)){let o=0;for(let l of n.en)l===a||l.hp<=0||o>=2||Mt(a.x,a.z,l.x,l.z)<1.8&&(un(n,l,i.dmg*.7,i.k),o++)}if(i.bounce>0&&a){let o=vr(n,i.x,i.z,3.5,l=>l!==a);o&&t.push(Object.assign({},i,{tid:o.id,tx:o.x,tz:o.z,bounce:i.bounce-1,dmg:i.dmg*.8,splash:0,id:n.nextId++}))}n.ev.push({t:"hit",x:i.x,z:i.z,k:i.k})}n.shots=t}function Vv(n,e){for(let t of n.zones)if(t.t-=e,(t.k==="meteor"||t.k==="strike")&&t.t<=0&&!t.done){t.done=!0;for(let i of n.en)i.hp>0&&Mt(t.x,t.z,i.x,i.z)<t.r+i.r&&(un(n,i,t.dmg,t.k),t.k==="meteor"&&(i.burn=3,i.burnDps=8));n.ev.push({t:"boom",x:t.x,z:t.z,r:t.r,small:t.k==="strike"})}n.zones=n.zones.filter(t=>t.t>0)}function Wv(n,e,t,i,s){return uc(n,e,t,i,s)}function Fu(n){let e=Object.assign({},n);return e.ev=[],JSON.stringify(e)}function zu(n){let e=JSON.parse(n);if(e.ev=[],e.v!==2)return null;let t=da({stage:e.stage,seed:1});e.mode=e.mode||"stage",e.mods=Object.assign({},t.mods,e.mods);for(let i of["bless","goldK","loot","elites","goblins","bossKills","fireDealt","extraK"])e[i]===void 0&&(e[i]=t[i]);return e.choice===void 0&&(e.choice=null),e}var nm={};Ql(nm,{HERO_LOOK:()=>ir,_debug:()=>rT,charsFor:()=>Vh,events:()=>Qp,getZoom:()=>Xh,heroChar:()=>GE,heroRig:()=>bx,info:()=>sT,init:()=>Zp,pick:()=>qh,prepare:()=>ro,render:()=>em,select:()=>Wh,setQuality:()=>tm,setState:()=>yl,setZoom:()=>$h,shamanRig:()=>xx,toScreen:()=>ao});var $v=0,qg=1,Xv=2;var ub=1,Df=2,Zi=3,Oi=0,Rn=1,ui=2,Ni=0,Us=1,kr=2,jg=3,Yg=4,qv=5,Pr=100,jv=101,Yv=102,Kv=103,Jv=104,Zv=200,Qv=201,ey=202,ty=203,vd=204,yd=205,ny=206,iy=207,sy=208,ry=209,ay=210,oy=211,ly=212,cy=213,hy=214,_d=0,Md=1,wd=2,Fa=3,Sd=4,Ed=5,Td=6,Ad=7,Uf=0,uy=1,dy=2,Ns=0,Nf=1,Of=2,Ff=3,ll=4,fy=5,zf=6,Bf=7,Kg="attached",py="detached",db=300,za=301,Ba=302,Rd=303,Cd=304,Mh=306,ns=1e3,Qi=1001,qo=1002,Qt=1003,Hf=1004;var Ia=1005;var mn=1006,Vo=1007;var Ui=1008;var is=1009,fb=1010,pb=1011,jo=1012,Gf=1013,Dr=1014,fi=1015,Hn=1016,Vf=1017,Wf=1018,Ha=1020,mb=35902,gb=1021,bb=1022,Kn=1023,xb=1024,vb=1025,Ua=1026,Ga=1027,$f=1028,Xf=1029,yb=1030,qf=1031;var jf=1033,Bc=33776,Hc=33777,Gc=33778,Vc=33779,Pd=35840,Id=35841,Ld=35842,kd=35843,Dd=36196,Ud=37492,Nd=37496,Od=37808,Fd=37809,zd=37810,Bd=37811,Hd=37812,Gd=37813,Vd=37814,Wd=37815,$d=37816,Xd=37817,qd=37818,jd=37819,Yd=37820,Kd=37821,Wc=36492,Jd=36494,Zd=36495,_b=36283,Qd=36284,ef=36285,tf=36286,wh=2200,my=2201,gy=2202,Va=2300,Wa=2301,Hu=2302,La=2400,ka=2401,$c=2402,Yf=2500,by=2501,Mb=0,Sh=1,cl=2,xy=3200,vy=3201;var Kf=0,yy=1,ks="",It="srgb",bn="srgb-linear",Eh="linear",ct="srgb";var ga=7680;var Jg=519,_y=512,My=513,wy=514,wb=515,Sy=516,Ey=517,Ty=518,Ay=519,nf=35044,Sb=35048;var Zg="300 es",es=2e3,Xc=2001,ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qg=1234567,Wo=Math.PI/180,$a=180/Math.PI;function pi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function pn(n,e,t){return Math.max(e,Math.min(t,n))}function Jf(n,e){return(n%e+e)%e}function Ry(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Cy(n,e,t){return n!==e?(t-n)/(e-n):0}function $o(n,e,t){return(1-t)*n+t*e}function Py(n,e,t,i){return $o(n,e,1-Math.exp(-t*i))}function Iy(n,e=1){return e-Math.abs(Jf(n,e*2)-e)}function Ly(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ky(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Dy(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Uy(n,e){return n+Math.random()*(e-n)}function Ny(n){return n*(.5-Math.random())}function Oy(n){n!==void 0&&(Qg=n);let e=Qg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fy(n){return n*Wo}function zy(n){return n*$a}function By(n){return(n&n-1)===0&&n!==0}function Hy(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Gy(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vy(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function di(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ut(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Eb={DEG2RAD:Wo,RAD2DEG:$a,generateUUID:pi,clamp:pn,euclideanModulo:Jf,mapLinear:Ry,inverseLerp:Cy,lerp:$o,damp:Py,pingpong:Iy,smoothstep:Ly,smootherstep:ky,randInt:Dy,randFloat:Uy,randFloatSpread:Ny,seededRandom:Oy,degToRad:Fy,radToDeg:zy,isPowerOfTwo:By,ceilPowerOfTwo:Hy,floorPowerOfTwo:Gy,setQuaternionFromProperEuler:Vy,normalize:ut,denormalize:di},Se=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],b=s[0],m=s[3],f=s[6],y=s[1],x=s[4],v=s[7],T=s[2],M=s[5],R=s[8];return r[0]=a*b+o*y+l*T,r[3]=a*m+o*x+l*M,r[6]=a*f+o*v+l*R,r[1]=c*b+h*y+u*T,r[4]=c*m+h*x+u*M,r[7]=c*f+h*v+u*R,r[2]=d*b+p*y+g*T,r[5]=d*m+p*x+g*M,r[8]=d*f+p*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(s*c-h*i)*b,e[2]=(o*i-s*a)*b,e[3]=d*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(i*l-c*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Gu.makeScale(e,t)),this}rotate(e){return this.premultiply(Gu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gu=new Be;function Tb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Yo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wy(){let n=Yo("canvas");return n.style.display="block",n}var e0={};function Ho(n){n in e0||(e0[n]=!0,console.warn(n))}function $y(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Xy(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function qy(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Xe={enabled:!0,workingColorSpace:bn,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ct&&(n.r=ts(n.r),n.g=ts(n.g),n.b=ts(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ct&&(n.r=Na(n.r),n.g=Na(n.g),n.b=Na(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ks?Eh:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Na(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var t0=[.64,.33,.3,.6,.15,.06],n0=[.2126,.7152,.0722],i0=[.3127,.329],s0=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),r0=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Xe.define({[bn]:{primaries:t0,whitePoint:i0,transfer:Eh,toXYZ:s0,fromXYZ:r0,luminanceCoefficients:n0,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:t0,whitePoint:i0,transfer:ct,toXYZ:s0,fromXYZ:r0,luminanceCoefficients:n0,outputColorSpaceConfig:{drawingBufferColorSpace:It}}});var ba,sf=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ba===void 0&&(ba=Yo("canvas")),ba.width=e.width,ba.height=e.height;let i=ba.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ba}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ts(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ts(t[i]/255)*255):t[i]=ts(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jy=0,qc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vu(s[a].image)):r.push(Vu(s[a]))}else r=Vu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Vu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yy=0,en=class n extends ss{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Qi,s=Qi,r=mn,a=Ui,o=Kn,l=is,c=n.DEFAULT_ANISOTROPY,h=ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yy++}),this.uuid=pi(),this.name="",this.source=new qc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==db)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ns:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ns:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=db;en.DEFAULT_ANISOTROPY=1;var rt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],b=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,v=(p+1)/2,T=(f+1)/2,M=(h+d)/4,R=(u+b)/4,P=(g+m)/4;return x>v&&x>T?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=M/i,r=R/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=P/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=R/r,s=P/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-b)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rf=class extends ss{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new en(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new qc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends rf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},jc=class extends en{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var af=class extends en{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=b;return}if(u!==b||l!==d||c!==p||h!==g){let m=1-o,f=l*d+c*p+h*g+u*b,y=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let T=Math.sqrt(x),M=Math.atan2(T,f*y);m=Math.sin(m*M)/T,o=Math.sin(o*M)/T}let v=o*y;if(l=l*m+d*v,c=c*m+p*v,h=h*m+g*v,u=u*m+b*v,m===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(a0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(a0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wu.copy(this).projectOnVector(e),this.sub(Wu)}reflect(e){return this.sub(Wu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wu=new L,a0=new gn,kt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fc.copy(i.boundingBox)),fc.applyMatrix4(e.matrixWorld),this.union(fc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),pc.subVectors(this.max,ko),xa.subVectors(e.a,ko),va.subVectors(e.b,ko),ya.subVectors(e.c,ko),As.subVectors(va,xa),Rs.subVectors(ya,va),wr.subVectors(xa,ya);let t=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-wr.z,wr.y,As.z,0,-As.x,Rs.z,0,-Rs.x,wr.z,0,-wr.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-wr.y,wr.x,0];return!$u(t,xa,va,ya,pc)||(t=[1,0,0,0,1,0,0,0,1],!$u(t,xa,va,ya,pc))?!1:(mc.crossVectors(As,Rs),t=[mc.x,mc.y,mc.z],$u(t,xa,va,ya,pc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Xi=[new L,new L,new L,new L,new L,new L,new L,new L],oi=new L,fc=new kt,xa=new L,va=new L,ya=new L,As=new L,Rs=new L,wr=new L,ko=new L,pc=new L,mc=new L,Sr=new L;function $u(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Sr.fromArray(n,r);let o=s.x*Math.abs(Sr.x)+s.y*Math.abs(Sr.y)+s.z*Math.abs(Sr.z),l=e.dot(Sr),c=t.dot(Sr),h=i.dot(Sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ky=new kt,Do=new L,Xu=new L,Fn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ky.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Do.subVectors(e,this.center);let t=Do.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Do,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Do.copy(e.center).add(Xu)),this.expandByPoint(Do.copy(e.center).sub(Xu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},qi=new L,qu=new L,gc=new L,Cs=new L,ju=new L,bc=new L,Yu=new L,Ur=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){qu.copy(e).add(t).multiplyScalar(.5),gc.copy(t).sub(e).normalize(),Cs.copy(this.origin).sub(qu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(gc),o=Cs.dot(this.direction),l=-Cs.dot(gc),c=Cs.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let b=1/h;u*=b,d*=b,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qu).addScaledVector(gc,d),p}intersectSphere(e,t){qi.subVectors(e.center,this.origin);let i=qi.dot(this.direction),s=qi.dot(qi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,i,s,r){ju.subVectors(t,e),bc.subVectors(i,e),Yu.crossVectors(ju,bc);let a=this.direction.dot(Yu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Cs.subVectors(this.origin,e);let l=o*this.direction.dot(bc.crossVectors(Cs,bc));if(l<0)return null;let c=o*this.direction.dot(ju.cross(Cs));if(c<0||l+c>a)return null;let h=-o*Cs.dot(Yu);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class n{constructor(e,t,i,s,r,a,o,l,c,h,u,d,p,g,b,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,p,g,b,m)}set(e,t,i,s,r,a,o,l,c,h,u,d,p,g,b,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=b,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/_a.setFromMatrixColumn(e,0).length(),r=1/_a.setFromMatrixColumn(e,1).length(),a=1/_a.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,b=c*u;t[0]=d+b*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,b=c*u;t[0]=d-b*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,b=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,b=o*c;t[0]=l*h,t[4]=b-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jy,e,Zy)}lookAt(e,t,i){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Ps.crossVectors(i,Nn),Ps.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Ps.crossVectors(i,Nn)),Ps.normalize(),xc.crossVectors(Nn,Ps),s[0]=Ps.x,s[4]=xc.x,s[8]=Nn.x,s[1]=Ps.y,s[5]=xc.y,s[9]=Nn.y,s[2]=Ps.z,s[6]=xc.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],b=i[6],m=i[10],f=i[14],y=i[3],x=i[7],v=i[11],T=i[15],M=s[0],R=s[4],P=s[8],E=s[12],w=s[1],I=s[5],H=s[9],B=s[13],$=s[2],Z=s[6],X=s[10],ne=s[14],W=s[3],oe=s[7],pe=s[11],Ee=s[15];return r[0]=a*M+o*w+l*$+c*W,r[4]=a*R+o*I+l*Z+c*oe,r[8]=a*P+o*H+l*X+c*pe,r[12]=a*E+o*B+l*ne+c*Ee,r[1]=h*M+u*w+d*$+p*W,r[5]=h*R+u*I+d*Z+p*oe,r[9]=h*P+u*H+d*X+p*pe,r[13]=h*E+u*B+d*ne+p*Ee,r[2]=g*M+b*w+m*$+f*W,r[6]=g*R+b*I+m*Z+f*oe,r[10]=g*P+b*H+m*X+f*pe,r[14]=g*E+b*B+m*ne+f*Ee,r[3]=y*M+x*w+v*$+T*W,r[7]=y*R+x*I+v*Z+T*oe,r[11]=y*P+x*H+v*X+T*pe,r[15]=y*E+x*B+v*ne+T*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],b=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+b*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+f*(-s*o*h-t*l*u+t*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],b=e[13],m=e[14],f=e[15],y=u*m*c-b*d*c+b*l*p-o*m*p-u*l*f+o*d*f,x=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,v=h*b*c-g*u*c+g*o*p-a*b*p-h*o*f+a*u*f,T=g*u*l-h*b*l-g*o*d+a*b*d+h*o*m-a*u*m,M=t*y+i*x+s*v+r*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/M;return e[0]=y*R,e[1]=(b*d*r-u*m*r-b*s*p+i*m*p+u*s*f-i*d*f)*R,e[2]=(o*m*r-b*l*r+b*s*c-i*m*c-o*s*f+i*l*f)*R,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*R,e[4]=x*R,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*R,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*R,e[8]=v*R,e[9]=(g*u*r-h*b*r-g*i*p+t*b*p+h*i*f-t*u*f)*R,e[10]=(a*b*r-g*o*r+g*i*c-t*b*c-a*i*f+t*o*f)*R,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*p-t*o*p)*R,e[12]=T*R,e[13]=(h*b*s-g*u*s+g*i*d-t*b*d-h*i*m+t*u*m)*R,e[14]=(g*o*s-a*b*s-g*i*l+t*b*l+a*i*m-t*o*m)*R,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*d+t*o*d)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,b=a*h,m=a*u,f=o*u,y=l*c,x=l*h,v=l*u,T=i.x,M=i.y,R=i.z;return s[0]=(1-(b+f))*T,s[1]=(p+v)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(p-v)*M,s[5]=(1-(d+f))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(g+x)*R,s[9]=(m-y)*R,s[10]=(1-(d+b))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=_a.set(s[0],s[1],s[2]).length(),a=_a.set(s[4],s[5],s[6]).length(),o=_a.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],li.copy(this);let c=1/r,h=1/a,u=1/o;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,t.setFromRotationMatrix(li),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=es){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),p,g;if(o===es)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Xc)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=es){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(a-r),d=(t+e)*c,p=(i+s)*h,g,b;if(o===es)g=(a+r)*u,b=-2*u;else if(o===Xc)g=r*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=b,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},_a=new L,li=new Pe,Jy=new L(0,0,0),Zy=new L(1,1,1),Ps=new L,xc=new L,Nn=new L,o0=new Pe,l0=new gn,zn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(pn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return o0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(o0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return l0.setFromEuler(this),this.setFromQuaternion(l0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Ko=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qy=0,c0=new L,Ma=new gn,ji=new Pe,vc=new L,Uo=new L,e_=new L,t_=new gn,h0=new L(1,0,0),u0=new L(0,1,0),d0=new L(0,0,1),f0={type:"added"},n_={type:"removed"},wa={type:"childadded",child:null},Ku={type:"childremoved",child:null},Dt=class n extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new zn,i=new gn,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Be}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.multiply(Ma),this}rotateOnWorldAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.premultiply(Ma),this}rotateX(e){return this.rotateOnAxis(h0,e)}rotateY(e){return this.rotateOnAxis(u0,e)}rotateZ(e){return this.rotateOnAxis(d0,e)}translateOnAxis(e,t){return c0.copy(e).applyQuaternion(this.quaternion),this.position.add(c0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(h0,e)}translateY(e){return this.translateOnAxis(u0,e)}translateZ(e){return this.translateOnAxis(d0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vc.copy(e):vc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Uo,vc,this.up):ji.lookAt(vc,Uo,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Ma.setFromRotationMatrix(ji),this.quaternion.premultiply(Ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(f0),wa.child=e,this.dispatchEvent(wa),wa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(n_),Ku.child=e,this.dispatchEvent(Ku),Ku.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(f0),wa.child=e,this.dispatchEvent(wa),wa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,e,e_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,t_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Dt.DEFAULT_UP=new L(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new L,Yi=new L,Ju=new L,Ki=new L,Sa=new L,Ea=new L,p0=new L,Zu=new L,Qu=new L,ed=new L,td=new rt,nd=new rt,id=new rt,Ir=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ci.subVectors(e,t),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ci.subVectors(s,t),Yi.subVectors(i,t),Ju.subVectors(e,t);let a=ci.dot(ci),o=ci.dot(Yi),l=ci.dot(Ju),c=Yi.dot(Yi),h=Yi.dot(Ju),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ki.x),l.addScaledVector(a,Ki.y),l.addScaledVector(o,Ki.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return td.setScalar(0),nd.setScalar(0),id.setScalar(0),td.fromBufferAttribute(e,t),nd.fromBufferAttribute(e,i),id.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(td,r.x),a.addScaledVector(nd,r.y),a.addScaledVector(id,r.z),a}static isFrontFacing(e,t,i,s){return ci.subVectors(i,t),Yi.subVectors(e,t),ci.cross(Yi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),ci.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Sa.subVectors(s,i),Ea.subVectors(r,i),Zu.subVectors(e,i);let l=Sa.dot(Zu),c=Ea.dot(Zu);if(l<=0&&c<=0)return t.copy(i);Qu.subVectors(e,s);let h=Sa.dot(Qu),u=Ea.dot(Qu);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Sa,a);ed.subVectors(e,r);let p=Sa.dot(ed),g=Ea.dot(ed);if(g>=0&&p<=g)return t.copy(r);let b=p*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ea,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return p0.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(p0,o);let f=1/(m+b+d);return a=b*f,o=d*f,t.copy(i).addScaledVector(Sa,a).addScaledVector(Ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ab={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},yc={h:0,s:0,l:0};function sd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var se=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Xe.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Xe.workingColorSpace){if(e=Jf(e,1),t=pn(t,0,1),i=pn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=sd(a,r,e+1/3),this.g=sd(a,r,e),this.b=sd(a,r,e-1/3)}return Xe.toWorkingColorSpace(this,s),this}setStyle(e,t=It){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let i=Ab[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Na(e.r),this.g=Na(e.g),this.b=Na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return Xe.fromWorkingColorSpace(fn.copy(this),e),Math.round(pn(fn.r*255,0,255))*65536+Math.round(pn(fn.g*255,0,255))*256+Math.round(pn(fn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.fromWorkingColorSpace(fn.copy(this),t);let i=fn.r,s=fn.g,r=fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Xe.workingColorSpace){return Xe.fromWorkingColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=It){Xe.fromWorkingColorSpace(fn.copy(this),e);let t=fn.r,i=fn.g,s=fn.b;return e!==It?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Is),this.setHSL(Is.h+e,Is.s+t,Is.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Is),e.getHSL(yc);let i=$o(Is.h,yc.h,t),s=$o(Is.s,yc.s,t),r=$o(Is.l,yc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new se;se.NAMES=Ab;var i_=0,Cn=class extends ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=pi(),this.name="",this.blending=Us,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vd,this.blendDst=yd,this.blendEquation=Pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==Oi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vd&&(i.blendSrc=this.blendSrc),this.blendDst!==yd&&(i.blendDst=this.blendDst),this.blendEquation!==Pr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jg&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ga&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ga&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ga&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},on=class extends Cn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new L,_c=new Se,Lt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=nf,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_c.fromBufferAttribute(this,t),_c.applyMatrix3(e),this.setXY(t,_c.x,_c.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=di(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=di(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=di(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nf&&(e.usage=this.usage),e}};var Yc=class extends Lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Kc=class extends Lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var vt=class extends Lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},s_=0,Yn=new Pe,rd=new Dt,Ta=new L,On=new kt,No=new kt,Zt=new L,Ut=class n extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s_++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tb(e)?Kc:Yc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Be().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,i){return Yn.makeTranslation(e,t,i),this.applyMatrix4(Yn),this}scale(e,t,i){return Yn.makeScale(e,t,i),this.applyMatrix4(Yn),this}lookAt(e){return rd.lookAt(e),rd.updateMatrix(),this.applyMatrix4(rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ta).negate(),this.translate(Ta.x,Ta.y,Ta.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];On.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];No.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(On.min,No.min),On.expandByPoint(Zt),Zt.addVectors(On.max,No.max),On.expandByPoint(Zt)):(On.expandByPoint(No.min),On.expandByPoint(No.max))}On.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Zt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Zt.fromBufferAttribute(o,c),l&&(Ta.fromBufferAttribute(e,c),Zt.add(Ta)),s=Math.max(s,i.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new L,l[P]=new L;let c=new L,h=new L,u=new L,d=new Se,p=new Se,g=new Se,b=new L,m=new L;function f(P,E,w){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,w),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,w),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),o[P].add(b),o[E].add(b),o[w].add(b),l[P].add(m),l[E].add(m),l[w].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,E=y.length;P<E;++P){let w=y[P],I=w.start,H=w.count;for(let B=I,$=I+H;B<$;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let x=new L,v=new L,T=new L,M=new L;function R(P){T.fromBufferAttribute(s,P),M.copy(T);let E=o[P];x.copy(E),x.sub(T.multiplyScalar(T.dot(E))).normalize(),v.crossVectors(M,E);let I=v.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,I)}for(let P=0,E=y.length;P<E;++P){let w=y[P],I=w.start,H=w.count;for(let B=I,$=I+H;B<$;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?p=l[b]*o.data.stride+o.offset:p=l[b]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Lt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},m0=new Pe,Er=new Ur,Mc=new Fn,g0=new L,wc=new L,Sc=new L,Ec=new L,ad=new L,Tc=new L,b0=new L,Ac=new L,Ke=class extends Dt{constructor(e=new Ut,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Tc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ad.fromBufferAttribute(u,e),a?Tc.addScaledVector(ad,h):Tc.addScaledVector(ad.sub(t),h))}t.add(Tc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Mc.copy(i.boundingSphere),Mc.applyMatrix4(r),Er.copy(e.ray).recast(e.near),!(Mc.containsPoint(Er.origin)===!1&&(Er.intersectSphere(Mc,g0)===null||Er.origin.distanceToSquared(g0)>(e.far-e.near)**2))&&(m0.copy(r).invert(),Er.copy(e.ray).applyMatrix4(m0),!(i.boundingBox!==null&&Er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Er)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,T=x;v<T;v+=3){let M=o.getX(v),R=o.getX(v+1),P=o.getX(v+2);s=Rc(this,f,e,i,c,h,u,M,R,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=g,f=b;m<f;m+=3){let y=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);s=Rc(this,a,e,i,c,h,u,y,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=d.length;g<b;g++){let m=d[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,T=x;v<T;v+=3){let M=v,R=v+1,P=v+2;s=Rc(this,f,e,i,c,h,u,M,R,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let m=g,f=b;m<f;m+=3){let y=m,x=m+1,v=m+2;s=Rc(this,a,e,i,c,h,u,y,x,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function r_(n,e,t,i,s,r,a,o){let l;if(e.side===Rn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Oi,o),l===null)return null;Ac.copy(o),Ac.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ac);return c<t.near||c>t.far?null:{distance:c,point:Ac.clone(),object:n}}function Rc(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,wc),n.getVertexPosition(l,Sc),n.getVertexPosition(c,Ec);let h=r_(n,e,t,i,wc,Sc,Ec,b0);if(h){let u=new L;Ir.getBarycoord(b0,wc,Sc,Ec,u),s&&(h.uv=Ir.getInterpolatedAttribute(s,o,l,c,u,new Se)),r&&(h.uv1=Ir.getInterpolatedAttribute(r,o,l,c,u,new Se)),a&&(h.normal=Ir.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Ir.getNormal(wc,Sc,Ec,d.normal),h.face=d,h.barycoord=u}return h}var Nr=class n extends Ut{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(u,2));function g(b,m,f,y,x,v,T,M,R,P,E){let w=v/R,I=T/P,H=v/2,B=T/2,$=M/2,Z=R+1,X=P+1,ne=0,W=0,oe=new L;for(let pe=0;pe<X;pe++){let Ee=pe*I-B;for(let qe=0;qe<Z;qe++){let mt=qe*w-H;oe[b]=mt*y,oe[m]=Ee*x,oe[f]=$,c.push(oe.x,oe.y,oe.z),oe[b]=0,oe[m]=0,oe[f]=M>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(qe/R),u.push(1-pe/P),ne+=1}}for(let pe=0;pe<P;pe++)for(let Ee=0;Ee<R;Ee++){let qe=d+Ee+Z*pe,mt=d+Ee+Z*(pe+1),j=d+(Ee+1)+Z*(pe+1),ie=d+(Ee+1)+Z*pe;l.push(qe,mt,ie),l.push(mt,j,ie),W+=6}o.addGroup(p,W,E),p+=W,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function wn(n){let e={};for(let t=0;t<n.length;t++){let i=Xa(n[t]);for(let s in i)e[s]=i[s]}return e}function a_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Rb(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var Ws={clone:Xa,merge:wn},o_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zt=class extends Cn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o_,this.fragmentShader=l_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xa(e.uniforms),this.uniformsGroups=a_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Jc=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=es}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ls=new L,x0=new Se,v0=new Se,qt=class extends Jc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $a*2*Math.atan(Math.tan(Wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,t){return this.getViewBounds(e,x0,v0),t.subVectors(v0,x0)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Aa=-90,Ra=1,of=class extends Dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(Aa,Ra,e,t);s.layers=this.layers,this.add(s);let r=new qt(Aa,Ra,e,t);r.layers=this.layers,this.add(r);let a=new qt(Aa,Ra,e,t);a.layers=this.layers,this.add(a);let o=new qt(Aa,Ra,e,t);o.layers=this.layers,this.add(o);let l=new qt(Aa,Ra,e,t);l.layers=this.layers,this.add(l);let c=new qt(Aa,Ra,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===es)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Zc=class extends en{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:za,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lf=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Zc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nr(5,5,5),r=new zt({name:"CubemapFromEquirect",uniforms:Xa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:Ni});r.uniforms.tEquirect.value=t;let a=new Ke(s,r),o=t.minFilter;return t.minFilter===Ui&&(t.minFilter=mn),new of(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},od=new L,c_=new L,h_=new Be,hi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=od.subVectors(i,t).cross(c_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(od),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||h_.getNormalMatrix(e),s=this.coplanarPoint(od).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Tr=new Fn,Cc=new L,Jo=class{constructor(e=new hi,t=new hi,i=new hi,s=new hi,r=new hi,a=new hi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=es){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],b=s[10],m=s[11],f=s[12],y=s[13],x=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,m-p,v-f).normalize(),i[1].setComponents(l+r,d+c,m+p,v+f).normalize(),i[2].setComponents(l+a,d+h,m+g,v+y).normalize(),i[3].setComponents(l-a,d-h,m-g,v-y).normalize(),i[4].setComponents(l-o,d-u,m-b,v-x).normalize(),t===es)i[5].setComponents(l+o,d+u,m+b,v+x).normalize();else if(t===Xc)i[5].setComponents(o,u,b,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(e){return Tr.center.set(0,0,0),Tr.radius=.7071067811865476,Tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Cc.x=s.normal.x>0?e.max.x:e.min.x,Cc.y=s.normal.y>0?e.max.y:e.min.y,Cc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cb(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function u_(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],b=u[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,u[d]=b)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let b=u[p];n.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var rs=class n extends Ut{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],b=[],m=[];for(let f=0;f<h;f++){let y=f*d-a;for(let x=0;x<c;x++){let v=x*u-r;g.push(v,-y,0),b.push(0,0,1),m.push(x/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let x=y+c*f,v=y+c*(f+1),T=y+1+c*(f+1),M=y+1+c*f;p.push(x,v,M),p.push(v,T,M)}this.setIndex(p),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(b,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},d_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f_=`#ifdef USE_ALPHAHASH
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
#endif`,p_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x_=`#ifdef USE_AOMAP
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
#endif`,v_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y_=`#ifdef USE_BATCHING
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
#endif`,__=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E_=`#ifdef USE_IRIDESCENCE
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
#endif`,T_=`#ifdef USE_BUMPMAP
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
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,U_=`#define PI 3.141592653589793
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
} // validated`,N_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,O_=`vec3 transformedNormal = objectNormal;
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
#endif`,F_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G_="gl_FragColor = linearToOutputTexel( gl_FragColor );",V_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W_=`#ifdef USE_ENVMAP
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
#endif`,$_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X_=`#ifdef USE_ENVMAP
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
#endif`,q_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q_=`#ifdef USE_GRADIENTMAP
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
}`,eM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iM=`uniform bool receiveShadow;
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
#endif`,sM=`#ifdef USE_ENVMAP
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
#endif`,rM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,oM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cM=`PhysicalMaterial material;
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
#endif`,hM=`struct PhysicalMaterial {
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
}`,uM=`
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
#endif`,dM=`#if defined( RE_IndirectDiffuse )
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
#endif`,fM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_M=`#if defined( USE_POINTS_UV )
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
#endif`,MM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,EM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,TM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AM=`#ifdef USE_MORPHTARGETS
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
#endif`,RM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,PM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,IM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,DM=`#ifdef USE_NORMALMAP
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
#endif`,UM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,NM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,OM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,BM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,HM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,GM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,VM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,WM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$M=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,XM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,YM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,KM=`float getShadowMask() {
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
}`,JM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ZM=`#ifdef USE_SKINNING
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
#endif`,QM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e1=`#ifdef USE_SKINNING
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
#endif`,t1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r1=`#ifdef USE_TRANSMISSION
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
#endif`,a1=`#ifdef USE_TRANSMISSION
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d1=`uniform sampler2D t2D;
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`#include <common>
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
}`,x1=`#if DEPTH_PACKING == 3200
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
}`,v1=`#define DISTANCE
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
}`,y1=`#define DISTANCE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`uniform float scale;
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
}`,S1=`uniform vec3 diffuse;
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
}`,E1=`#include <common>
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
}`,T1=`uniform vec3 diffuse;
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
}`,A1=`#define LAMBERT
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
}`,R1=`#define LAMBERT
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
}`,C1=`#define MATCAP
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
}`,P1=`#define MATCAP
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
}`,I1=`#define NORMAL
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
}`,L1=`#define NORMAL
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
}`,k1=`#define PHONG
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
}`,D1=`#define PHONG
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
}`,U1=`#define STANDARD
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
}`,N1=`#define STANDARD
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
}`,O1=`#define TOON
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
}`,F1=`#define TOON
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
}`,z1=`uniform float size;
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
}`,B1=`uniform vec3 diffuse;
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
}`,H1=`#include <common>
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
}`,G1=`uniform vec3 color;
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
}`,V1=`uniform float rotation;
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
}`,W1=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:d_,alphahash_pars_fragment:f_,alphamap_fragment:p_,alphamap_pars_fragment:m_,alphatest_fragment:g_,alphatest_pars_fragment:b_,aomap_fragment:x_,aomap_pars_fragment:v_,batching_pars_vertex:y_,batching_vertex:__,begin_vertex:M_,beginnormal_vertex:w_,bsdfs:S_,iridescence_fragment:E_,bumpmap_pars_fragment:T_,clipping_planes_fragment:A_,clipping_planes_pars_fragment:R_,clipping_planes_pars_vertex:C_,clipping_planes_vertex:P_,color_fragment:I_,color_pars_fragment:L_,color_pars_vertex:k_,color_vertex:D_,common:U_,cube_uv_reflection_fragment:N_,defaultnormal_vertex:O_,displacementmap_pars_vertex:F_,displacementmap_vertex:z_,emissivemap_fragment:B_,emissivemap_pars_fragment:H_,colorspace_fragment:G_,colorspace_pars_fragment:V_,envmap_fragment:W_,envmap_common_pars_fragment:$_,envmap_pars_fragment:X_,envmap_pars_vertex:q_,envmap_physical_pars_fragment:sM,envmap_vertex:j_,fog_vertex:Y_,fog_pars_vertex:K_,fog_fragment:J_,fog_pars_fragment:Z_,gradientmap_pars_fragment:Q_,lightmap_pars_fragment:eM,lights_lambert_fragment:tM,lights_lambert_pars_fragment:nM,lights_pars_begin:iM,lights_toon_fragment:rM,lights_toon_pars_fragment:aM,lights_phong_fragment:oM,lights_phong_pars_fragment:lM,lights_physical_fragment:cM,lights_physical_pars_fragment:hM,lights_fragment_begin:uM,lights_fragment_maps:dM,lights_fragment_end:fM,logdepthbuf_fragment:pM,logdepthbuf_pars_fragment:mM,logdepthbuf_pars_vertex:gM,logdepthbuf_vertex:bM,map_fragment:xM,map_pars_fragment:vM,map_particle_fragment:yM,map_particle_pars_fragment:_M,metalnessmap_fragment:MM,metalnessmap_pars_fragment:wM,morphinstance_vertex:SM,morphcolor_vertex:EM,morphnormal_vertex:TM,morphtarget_pars_vertex:AM,morphtarget_vertex:RM,normal_fragment_begin:CM,normal_fragment_maps:PM,normal_pars_fragment:IM,normal_pars_vertex:LM,normal_vertex:kM,normalmap_pars_fragment:DM,clearcoat_normal_fragment_begin:UM,clearcoat_normal_fragment_maps:NM,clearcoat_pars_fragment:OM,iridescence_pars_fragment:FM,opaque_fragment:zM,packing:BM,premultiplied_alpha_fragment:HM,project_vertex:GM,dithering_fragment:VM,dithering_pars_fragment:WM,roughnessmap_fragment:$M,roughnessmap_pars_fragment:XM,shadowmap_pars_fragment:qM,shadowmap_pars_vertex:jM,shadowmap_vertex:YM,shadowmask_pars_fragment:KM,skinbase_vertex:JM,skinning_pars_vertex:ZM,skinning_vertex:QM,skinnormal_vertex:e1,specularmap_fragment:t1,specularmap_pars_fragment:n1,tonemapping_fragment:i1,tonemapping_pars_fragment:s1,transmission_fragment:r1,transmission_pars_fragment:a1,uv_pars_fragment:o1,uv_pars_vertex:l1,uv_vertex:c1,worldpos_vertex:h1,background_vert:u1,background_frag:d1,backgroundCube_vert:f1,backgroundCube_frag:p1,cube_vert:m1,cube_frag:g1,depth_vert:b1,depth_frag:x1,distanceRGBA_vert:v1,distanceRGBA_frag:y1,equirect_vert:_1,equirect_frag:M1,linedashed_vert:w1,linedashed_frag:S1,meshbasic_vert:E1,meshbasic_frag:T1,meshlambert_vert:A1,meshlambert_frag:R1,meshmatcap_vert:C1,meshmatcap_frag:P1,meshnormal_vert:I1,meshnormal_frag:L1,meshphong_vert:k1,meshphong_frag:D1,meshphysical_vert:U1,meshphysical_frag:N1,meshtoon_vert:O1,meshtoon_frag:F1,points_vert:z1,points_frag:B1,shadow_vert:H1,shadow_frag:G1,sprite_vert:V1,sprite_frag:W1},re={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Di={basic:{uniforms:wn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:wn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new se(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:wn([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:wn([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:wn([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new se(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:wn([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:wn([re.points,re.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:wn([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:wn([re.common,re.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:wn([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:wn([re.sprite,re.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:wn([re.common,re.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:wn([re.lights,re.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Di.physical={uniforms:wn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Pc={r:0,b:0,g:0},Ar=new zn,$1=new Pe;function X1(n,e,t,i,s,r,a){let o=new se(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function b(y){let x=!1,v=g(y);v===null?f(o,l):v&&v.isColor&&(f(v,1),x=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,x){let v=g(x);v&&(v.isCubeTexture||v.mapping===Mh)?(h===void 0&&(h=new Ke(new Nr(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:Xa(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,M,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ar.copy(x.backgroundRotation),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($1.makeRotationFromEuler(Ar)),h.material.toneMapped=Xe.getTransfer(v.colorSpace)!==ct,(u!==v||d!==v.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ke(new rs(2,2),new zt({name:"BackgroundMaterial",uniforms:Xa(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Xe.getTransfer(v.colorSpace)!==ct,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,p=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,x){y.getRGB(Pc,Rb(n)),i.buffers.color.setClear(Pc.r,Pc.g,Pc.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(o,l)},render:b,addToRenderList:m}}function q1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(w,I,H,B,$){let Z=!1,X=u(B,H,I);r!==X&&(r=X,c(r.object)),Z=p(w,B,H,$),Z&&g(w,B,H,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,v(w,I,H,B),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function u(w,I,H){let B=H.wireframe===!0,$=i[w.id];$===void 0&&($={},i[w.id]=$);let Z=$[I.id];Z===void 0&&(Z={},$[I.id]=Z);let X=Z[B];return X===void 0&&(X=d(l()),Z[B]=X),X}function d(w){let I=[],H=[],B=[];for(let $=0;$<t;$++)I[$]=0,H[$]=0,B[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:B,object:w,attributes:{},index:null}}function p(w,I,H,B){let $=r.attributes,Z=I.attributes,X=0,ne=H.getAttributes();for(let W in ne)if(ne[W].location>=0){let pe=$[W],Ee=Z[W];if(Ee===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(Ee=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(Ee=w.instanceColor)),pe===void 0||pe.attribute!==Ee||Ee&&pe.data!==Ee.data)return!0;X++}return r.attributesNum!==X||r.index!==B}function g(w,I,H,B){let $={},Z=I.attributes,X=0,ne=H.getAttributes();for(let W in ne)if(ne[W].location>=0){let pe=Z[W];pe===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(pe=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(pe=w.instanceColor));let Ee={};Ee.attribute=pe,pe&&pe.data&&(Ee.data=pe.data),$[W]=Ee,X++}r.attributes=$,r.attributesNum=X,r.index=B}function b(){let w=r.newAttributes;for(let I=0,H=w.length;I<H;I++)w[I]=0}function m(w){f(w,0)}function f(w,I){let H=r.newAttributes,B=r.enabledAttributes,$=r.attributeDivisors;H[w]=1,B[w]===0&&(n.enableVertexAttribArray(w),B[w]=1),$[w]!==I&&(n.vertexAttribDivisor(w,I),$[w]=I)}function y(){let w=r.newAttributes,I=r.enabledAttributes;for(let H=0,B=I.length;H<B;H++)I[H]!==w[H]&&(n.disableVertexAttribArray(H),I[H]=0)}function x(w,I,H,B,$,Z,X){X===!0?n.vertexAttribIPointer(w,I,H,$,Z):n.vertexAttribPointer(w,I,H,B,$,Z)}function v(w,I,H,B){b();let $=B.attributes,Z=H.getAttributes(),X=I.defaultAttributeValues;for(let ne in Z){let W=Z[ne];if(W.location>=0){let oe=$[ne];if(oe===void 0&&(ne==="instanceMatrix"&&w.instanceMatrix&&(oe=w.instanceMatrix),ne==="instanceColor"&&w.instanceColor&&(oe=w.instanceColor)),oe!==void 0){let pe=oe.normalized,Ee=oe.itemSize,qe=e.get(oe);if(qe===void 0)continue;let mt=qe.buffer,j=qe.type,ie=qe.bytesPerElement,_e=j===n.INT||j===n.UNSIGNED_INT||oe.gpuType===Gf;if(oe.isInterleavedBufferAttribute){let le=oe.data,Ce=le.stride,Ne=oe.offset;if(le.isInstancedInterleavedBuffer){for(let je=0;je<W.locationSize;je++)f(W.location+je,le.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let je=0;je<W.locationSize;je++)m(W.location+je);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let je=0;je<W.locationSize;je++)x(W.location+je,Ee/W.locationSize,j,pe,Ce*ie,(Ne+Ee/W.locationSize*je)*ie,_e)}else{if(oe.isInstancedBufferAttribute){for(let le=0;le<W.locationSize;le++)f(W.location+le,oe.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let le=0;le<W.locationSize;le++)m(W.location+le);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let le=0;le<W.locationSize;le++)x(W.location+le,Ee/W.locationSize,j,pe,Ee*ie,Ee/W.locationSize*le*ie,_e)}}else if(X!==void 0){let pe=X[ne];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(W.location,pe);break;case 3:n.vertexAttrib3fv(W.location,pe);break;case 4:n.vertexAttrib4fv(W.location,pe);break;default:n.vertexAttrib1fv(W.location,pe)}}}}y()}function T(){P();for(let w in i){let I=i[w];for(let H in I){let B=I[H];for(let $ in B)h(B[$].object),delete B[$];delete I[H]}delete i[w]}}function M(w){if(i[w.id]===void 0)return;let I=i[w.id];for(let H in I){let B=I[H];for(let $ in B)h(B[$].object),delete B[$];delete I[H]}delete i[w.id]}function R(w){for(let I in i){let H=i[I];if(H[w.id]===void 0)continue;let B=H[w.id];for(let $ in B)h(B[$].object),delete B[$];delete H[w.id]}}function P(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:b,enableAttribute:m,disableUnusedAttributes:y}}function j1(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,i,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let b=0;b<u;b++)g+=h[b]*d[b];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Y1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Kn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let P=R===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==is&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==fi&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:T,maxSamples:M}}function K1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new hi,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,x=y*4,v=f.clippingState||null;l.value=v,v=h(g,d,x,p);for(let T=0;T!==x;++T)v[T]=t[T];f.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=l.value,g!==!0||m===null){let f=p+b*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,v=p;x!==b;++x,v+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function J1(n){let e=new WeakMap;function t(a,o){return o===Rd?a.mapping=za:o===Cd&&(a.mapping=Ba),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Rd||o===Cd)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new lf(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Os=class extends Jc{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Da=4,y0=[.125,.215,.35,.446,.526,.582],Lr=20,ld=new Os,_0=new se,cd=null,hd=0,ud=0,dd=!1,Cr=(1+Math.sqrt(5))/2,Ca=1/Cr,M0=[new L(-Cr,Ca,0),new L(Cr,Ca,0),new L(-Ca,0,Cr),new L(Ca,0,Cr),new L(0,Cr,-Ca),new L(0,Cr,Ca),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Qc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){cd=this._renderer.getRenderTarget(),hd=this._renderer.getActiveCubeFace(),ud=this._renderer.getActiveMipmapLevel(),dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=E0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=S0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cd,hd,ud),this._renderer.xr.enabled=dd,e.scissorTest=!1,Ic(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===za||e.mapping===Ba?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cd=this._renderer.getRenderTarget(),hd=this._renderer.getActiveCubeFace(),ud=this._renderer.getActiveMipmapLevel(),dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Hn,format:Kn,colorSpace:bn,depthBuffer:!1},s=w0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=w0(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Z1(r)),this._blurMaterial=Q1(r,e,t)}return s}_compileMaterial(e){let t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,ld)}_sceneToCubeUV(e,t,i,s){let o=new qt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(_0),h.toneMapping=Ns,h.autoClear=!1;let p=new on({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),g=new Ke(new Nr,p),b=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,b=!0):(p.color.copy(_0),b=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):y===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let x=this._cubeSize;Ic(s,y*x,f>2?x:0,x,x),h.setRenderTarget(s),b&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===za||e.mapping===Ba;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=E0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=S0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ke(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ic(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ld)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=M0[(s-r-1)%M0.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ke(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Lr-1),b=r/g,m=isFinite(r)?1+Math.floor(h*b):Lr;m>Lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Lr}`);let f=[],y=0;for(let R=0;R<Lr;++R){let P=R/b,E=Math.exp(-P*P/2);f.push(E),R===0?y+=E:R<m&&(y+=2*E)}for(let R=0;R<f.length;R++)f[R]=f[R]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;let v=this._sizeLods[s],T=3*v*(s>x-Da?s-x+Da:0),M=4*(this._cubeSize-v);Ic(t,T,M,3*v,2*v),l.setRenderTarget(t),l.render(u,ld)}};function Z1(n){let e=[],t=[],i=[],s=n,r=n-Da+1+y0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Da?l=y0[a-n+Da-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,b=3,m=2,f=1,y=new Float32Array(b*g*p),x=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let M=0;M<p;M++){let R=M%3*2/3-1,P=M>2?0:-1,E=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];y.set(E,b*g*M),x.set(d,m*g*M);let w=[M,M,M,M,M,M];v.set(w,f*g*M)}let T=new Ut;T.setAttribute("position",new Lt(y,b)),T.setAttribute("uv",new Lt(x,m)),T.setAttribute("faceIndex",new Lt(v,f)),e.push(T),s>Da&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function w0(n,e,t){let i=new an(n,e,t);return i.texture.mapping=Mh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ic(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Q1(n,e,t){let i=new Float32Array(Lr),s=new L(0,1,0);return new zt({name:"SphericalGaussianBlur",defines:{n:Lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zf(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function S0(){return new zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zf(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function E0(){return new zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Zf(){return`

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
	`}function ew(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Rd||l===Cd,h=l===za||l===Ba;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Qc(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Qc(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function tw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ho("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function nw(n,e,t,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let b=d.morphAttributes[g];for(let m=0,f=b.length;m<f;m++)e.remove(b[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let b=p[g];for(let m=0,f=b.length;m<f;m++)e.update(b[m],n.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,b=0;if(p!==null){let y=p.array;b=p.version;for(let x=0,v=y.length;x<v;x+=3){let T=y[x+0],M=y[x+1],R=y[x+2];d.push(T,M,M,R,R,T)}}else if(g!==void 0){let y=g.array;b=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){let T=x+0,M=x+1,R=x+2;d.push(T,M,M,R,R,T)}}else return;let m=new(Tb(d)?Kc:Yc)(d,1);m.version=b;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function iw(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),t.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*a,g),t.update(p,i,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function u(d,p,g,b){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],b[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,b,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*b[y];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function sw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function rw(n,e,t){let i=new WeakMap,s=new rt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let E=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),b===!0&&(x=3);let v=o.attributes.position.count*x,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*T*4*u),R=new jc(M,v,T,u);R.type=fi,R.needsUpdate=!0;let P=x*4;for(let w=0;w<u;w++){let I=m[w],H=f[w],B=y[w],$=v*T*4*w;for(let Z=0;Z<I.count;Z++){let X=Z*P;p===!0&&(s.fromBufferAttribute(I,Z),M[$+X+0]=s.x,M[$+X+1]=s.y,M[$+X+2]=s.z,M[$+X+3]=0),g===!0&&(s.fromBufferAttribute(H,Z),M[$+X+4]=s.x,M[$+X+5]=s.y,M[$+X+6]=s.z,M[$+X+7]=0),b===!0&&(s.fromBufferAttribute(B,Z),M[$+X+8]=s.x,M[$+X+9]=s.y,M[$+X+10]=s.z,M[$+X+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Se(v,T)},i.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function aw(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var eh=class extends en{constructor(e,t,i,s,r,a,o,l,c,h=Ua){if(h!==Ua&&h!==Ga)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ua&&(i=Dr),i===void 0&&h===Ga&&(i=Ha),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Qt,this.minFilter=l!==void 0?l:Qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Pb=new en,T0=new eh(1,1),Ib=new jc,Lb=new af,kb=new Zc,A0=[],R0=[],C0=new Float32Array(16),P0=new Float32Array(9),I0=new Float32Array(4);function Qa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=A0[s];if(r===void 0&&(r=new Float32Array(s),A0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Th(n,e){let t=R0[e];t===void 0&&(t=new Int32Array(e),R0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ow(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function lw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function cw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function hw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function uw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,i))return;I0.set(i),n.uniformMatrix2fv(this.addr,!1,I0),Yt(t,i)}}function dw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,i))return;P0.set(i),n.uniformMatrix3fv(this.addr,!1,P0),Yt(t,i)}}function fw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,i))return;C0.set(i),n.uniformMatrix4fv(this.addr,!1,C0),Yt(t,i)}}function pw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function mw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function gw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function bw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function xw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function yw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function _w(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function Mw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(T0.compareFunction=wb,r=T0):r=Pb,t.setTexture2D(e||r,s)}function ww(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Lb,s)}function Sw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||kb,s)}function Ew(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ib,s)}function Tw(n){switch(n){case 5126:return ow;case 35664:return lw;case 35665:return cw;case 35666:return hw;case 35674:return uw;case 35675:return dw;case 35676:return fw;case 5124:case 35670:return pw;case 35667:case 35671:return mw;case 35668:case 35672:return gw;case 35669:case 35673:return bw;case 5125:return xw;case 36294:return vw;case 36295:return yw;case 36296:return _w;case 35678:case 36198:case 36298:case 36306:case 35682:return Mw;case 35679:case 36299:case 36307:return ww;case 35680:case 36300:case 36308:case 36293:return Sw;case 36289:case 36303:case 36311:case 36292:return Ew}}function Aw(n,e){n.uniform1fv(this.addr,e)}function Rw(n,e){let t=Qa(e,this.size,2);n.uniform2fv(this.addr,t)}function Cw(n,e){let t=Qa(e,this.size,3);n.uniform3fv(this.addr,t)}function Pw(n,e){let t=Qa(e,this.size,4);n.uniform4fv(this.addr,t)}function Iw(n,e){let t=Qa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Lw(n,e){let t=Qa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function kw(n,e){let t=Qa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Dw(n,e){n.uniform1iv(this.addr,e)}function Uw(n,e){n.uniform2iv(this.addr,e)}function Nw(n,e){n.uniform3iv(this.addr,e)}function Ow(n,e){n.uniform4iv(this.addr,e)}function Fw(n,e){n.uniform1uiv(this.addr,e)}function zw(n,e){n.uniform2uiv(this.addr,e)}function Bw(n,e){n.uniform3uiv(this.addr,e)}function Hw(n,e){n.uniform4uiv(this.addr,e)}function Gw(n,e,t){let i=this.cache,s=e.length,r=Th(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Pb,r[a])}function Vw(n,e,t){let i=this.cache,s=e.length,r=Th(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lb,r[a])}function Ww(n,e,t){let i=this.cache,s=e.length,r=Th(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||kb,r[a])}function $w(n,e,t){let i=this.cache,s=e.length,r=Th(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ib,r[a])}function Xw(n){switch(n){case 5126:return Aw;case 35664:return Rw;case 35665:return Cw;case 35666:return Pw;case 35674:return Iw;case 35675:return Lw;case 35676:return kw;case 5124:case 35670:return Dw;case 35667:case 35671:return Uw;case 35668:case 35672:return Nw;case 35669:case 35673:return Ow;case 5125:return Fw;case 36294:return zw;case 36295:return Bw;case 36296:return Hw;case 35678:case 36198:case 36298:case 36306:case 35682:return Gw;case 35679:case 36299:case 36307:return Vw;case 35680:case 36300:case 36308:case 36293:return Ww;case 36289:case 36303:case 36311:case 36292:return $w}}var cf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Tw(t.type)}},hf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xw(t.type)}},uf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},fd=/(\w+)(\])?(\[|\.)?/g;function L0(n,e){n.seq.push(e),n.map[e.id]=e}function qw(n,e,t){let i=n.name,s=i.length;for(fd.lastIndex=0;;){let r=fd.exec(i),a=fd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){L0(t,c===void 0?new cf(o,n,e):new hf(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new uf(o),L0(t,u)),t=u}}}var Oa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);qw(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function k0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var jw=37297,Yw=0;function Kw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var D0=new Be;function Jw(n){Xe._getMatrix(D0,Xe.workingColorSpace,n);let e=`mat3( ${D0.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(n)){case Eh:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function U0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Kw(n.getShaderSource(e),a)}else return s}function Zw(n,e){let t=Jw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qw(n,e){let t;switch(e){case Nf:t="Linear";break;case Of:t="Reinhard";break;case Ff:t="Cineon";break;case ll:t="ACESFilmic";break;case zf:t="AgX";break;case Bf:t="Neutral";break;case fy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lc=new L;function eS(){Xe.getLuminanceCoefficients(Lc);let n=Lc.x.toFixed(4),e=Lc.y.toFixed(4),t=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function nS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function iS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Go(n){return n!==""}function N0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function O0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sS=/^[ \t]*#include +<([\w\d./]+)>/gm;function df(n){return n.replace(sS,aS)}var rS=new Map;function aS(n,e){let t=Ve[e];if(t===void 0){let i=rS.get(e);if(i!==void 0)t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return df(t)}var oS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function F0(n){return n.replace(oS,lS)}function lS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function z0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function cS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ub?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Df?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function hS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case za:case Ba:e="ENVMAP_TYPE_CUBE";break;case Mh:e="ENVMAP_TYPE_CUBE_UV";break}return e}function uS(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ba&&(e="ENVMAP_MODE_REFRACTION"),e}function dS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Uf:e="ENVMAP_BLENDING_MULTIPLY";break;case uy:e="ENVMAP_BLENDING_MIX";break;case dy:e="ENVMAP_BLENDING_ADD";break}return e}function fS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function pS(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=cS(t),c=hS(t),h=uS(t),u=dS(t),d=fS(t),p=tS(t),g=nS(r),b=s.createProgram(),m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Go).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Go).join(`
`),f.length>0&&(f+=`
`)):(m=[z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),f=[z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ns?"#define TONE_MAPPING":"",t.toneMapping!==Ns?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Ns?Qw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Zw("linearToOutputTexel",t.outputColorSpace),eS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Go).join(`
`)),a=df(a),a=N0(a,t),a=O0(a,t),o=df(o),o=N0(o,t),o=O0(o,t),a=F0(a),o=F0(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Zg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=y+m+a,v=y+f+o,T=k0(s,s.VERTEX_SHADER,x),M=k0(s,s.FRAGMENT_SHADER,v);s.attachShader(b,T),s.attachShader(b,M),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function R(I){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(b).trim(),B=s.getShaderInfoLog(T).trim(),$=s.getShaderInfoLog(M).trim(),Z=!0,X=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,T,M);else{let ne=U0(s,T,"vertex"),W=U0(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+ne+`
`+W)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||$==="")&&(X=!1);X&&(I.diagnostics={runnable:Z,programLog:H,vertexShader:{log:B,prefix:m},fragmentShader:{log:$,prefix:f}})}s.deleteShader(T),s.deleteShader(M),P=new Oa(s,b),E=iS(s,b)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(b,jw)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yw++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=T,this.fragmentShader=M,this}var mS=0,ff=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new pf(e),t.set(e,i)),i}},pf=class{constructor(e){this.id=mS++,this.code=e,this.usedTimes=0}};function gS(n,e,t,i,s,r,a){let o=new Ko,l=new ff,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,w,I,H,B){let $=H.fog,Z=B.geometry,X=E.isMeshStandardMaterial?H.environment:null,ne=(E.isMeshStandardMaterial?t:e).get(E.envMap||X),W=ne&&ne.mapping===Mh?ne.image.height:null,oe=g[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ee=pe!==void 0?pe.length:0,qe=0;Z.morphAttributes.position!==void 0&&(qe=1),Z.morphAttributes.normal!==void 0&&(qe=2),Z.morphAttributes.color!==void 0&&(qe=3);let mt,j,ie,_e;if(oe){let ht=Di[oe];mt=ht.vertexShader,j=ht.fragmentShader}else mt=E.vertexShader,j=E.fragmentShader,l.update(E),ie=l.getVertexShaderID(E),_e=l.getFragmentShaderID(E);let le=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),Ne=B.isInstancedMesh===!0,je=B.isBatchedMesh===!0,Pt=!!E.map,it=!!E.matcap,Gt=!!ne,N=!!E.aoMap,qn=!!E.lightMap,et=!!E.bumpMap,tt=!!E.normalMap,Ae=!!E.displacementMap,wt=!!E.emissiveMap,Te=!!E.metalnessMap,A=!!E.roughnessMap,_=E.anisotropy>0,O=E.clearcoat>0,Y=E.dispersion>0,Q=E.iridescence>0,q=E.sheen>0,Me=E.transmission>0,ce=_&&!!E.anisotropyMap,me=O&&!!E.clearcoatMap,st=O&&!!E.clearcoatNormalMap,ee=O&&!!E.clearcoatRoughnessMap,ge=Q&&!!E.iridescenceMap,Re=Q&&!!E.iridescenceThicknessMap,Le=q&&!!E.sheenColorMap,be=q&&!!E.sheenRoughnessMap,nt=!!E.specularMap,Ge=!!E.specularColorMap,yt=!!E.specularIntensityMap,k=Me&&!!E.transmissionMap,ae=Me&&!!E.thicknessMap,V=!!E.gradientMap,K=!!E.alphaMap,fe=E.alphaTest>0,he=!!E.alphaHash,Fe=!!E.extensions,Ft=Ns;E.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Ft=n.toneMapping);let hn={shaderID:oe,shaderType:E.type,shaderName:E.name,vertexShader:mt,fragmentShader:j,defines:E.defines,customVertexShaderID:ie,customFragmentShaderID:_e,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:je,batchingColor:je&&B._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&B.instanceColor!==null,instancingMorph:Ne&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:bn,alphaToCoverage:!!E.alphaToCoverage,map:Pt,matcap:it,envMap:Gt,envMapMode:Gt&&ne.mapping,envMapCubeUVHeight:W,aoMap:N,lightMap:qn,bumpMap:et,normalMap:tt,displacementMap:d&&Ae,emissiveMap:wt,normalMapObjectSpace:tt&&E.normalMapType===yy,normalMapTangentSpace:tt&&E.normalMapType===Kf,metalnessMap:Te,roughnessMap:A,anisotropy:_,anisotropyMap:ce,clearcoat:O,clearcoatMap:me,clearcoatNormalMap:st,clearcoatRoughnessMap:ee,dispersion:Y,iridescence:Q,iridescenceMap:ge,iridescenceThicknessMap:Re,sheen:q,sheenColorMap:Le,sheenRoughnessMap:be,specularMap:nt,specularColorMap:Ge,specularIntensityMap:yt,transmission:Me,transmissionMap:k,thicknessMap:ae,gradientMap:V,opaque:E.transparent===!1&&E.blending===Us&&E.alphaToCoverage===!1,alphaMap:K,alphaTest:fe,alphaHash:he,combine:E.combine,mapUv:Pt&&b(E.map.channel),aoMapUv:N&&b(E.aoMap.channel),lightMapUv:qn&&b(E.lightMap.channel),bumpMapUv:et&&b(E.bumpMap.channel),normalMapUv:tt&&b(E.normalMap.channel),displacementMapUv:Ae&&b(E.displacementMap.channel),emissiveMapUv:wt&&b(E.emissiveMap.channel),metalnessMapUv:Te&&b(E.metalnessMap.channel),roughnessMapUv:A&&b(E.roughnessMap.channel),anisotropyMapUv:ce&&b(E.anisotropyMap.channel),clearcoatMapUv:me&&b(E.clearcoatMap.channel),clearcoatNormalMapUv:st&&b(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&b(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&b(E.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&b(E.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&b(E.sheenColorMap.channel),sheenRoughnessMapUv:be&&b(E.sheenRoughnessMap.channel),specularMapUv:nt&&b(E.specularMap.channel),specularColorMapUv:Ge&&b(E.specularColorMap.channel),specularIntensityMapUv:yt&&b(E.specularIntensityMap.channel),transmissionMapUv:k&&b(E.transmissionMap.channel),thicknessMapUv:ae&&b(E.thicknessMap.channel),alphaMapUv:K&&b(E.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(tt||_),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Z.attributes.uv&&(Pt||K),fog:!!$,useFog:E.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ce,skinning:B.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:qe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Pt&&E.map.isVideoTexture===!0&&Xe.getTransfer(E.map.colorSpace)===ct,decodeVideoTextureEmissive:wt&&E.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(E.emissiveMap.colorSpace)===ct,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ui,flipSided:E.side===Rn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Fe&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&E.extensions.multiDraw===!0||je)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return hn.vertexUv1s=c.has(1),hn.vertexUv2s=c.has(2),hn.vertexUv3s=c.has(3),c.clear(),hn}function f(E){let w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(let I in E.defines)w.push(I),w.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(y(w,E),x(w,E),w.push(n.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function y(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function x(E,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),E.push(o.mask)}function v(E){let w=g[E.type],I;if(w){let H=Di[w];I=Ws.clone(H.uniforms)}else I=E.uniforms;return I}function T(E,w){let I;for(let H=0,B=h.length;H<B;H++){let $=h[H];if($.cacheKey===w){I=$,++I.usedTimes;break}}return I===void 0&&(I=new pS(n,w,E,r),h.push(I)),I}function M(E){if(--E.usedTimes===0){let w=h.indexOf(E);h[w]=h[h.length-1],h.pop(),E.destroy()}}function R(E){l.remove(E)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:T,releaseProgram:M,releaseShaderCache:R,programs:h,dispose:P}}function bS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function xS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function B0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function H0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,p,g,b,m){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:b,group:m},n[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=b,f.group=m),e++,f}function o(u,d,p,g,b,m){let f=a(u,d,p,g,b,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,b,m){let f=a(u,d,p,g,b,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||xS),i.length>1&&i.sort(d||B0),s.length>1&&s.sort(d||B0)}function h(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function vS(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new H0,n.set(i,[a])):s>=r.length?(a=new H0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function yS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new se};break;case"SpotLight":t={position:new L,direction:new L,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new se,groundColor:new se};break;case"RectAreaLight":t={color:new se,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function _S(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var MS=0;function wS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function SS(n){let e=new yS,t=_S(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new Pe,a=new Pe;function o(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let p=0,g=0,b=0,m=0,f=0,y=0,x=0,v=0,T=0,M=0,R=0;c.sort(wS);for(let E=0,w=c.length;E<w;E++){let I=c[E],H=I.color,B=I.intensity,$=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=H.r*B,u+=H.g*B,d+=H.b*B;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],B);R++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ne=I.shadow,W=t.get(I);W.shadowIntensity=ne.intensity,W.shadowBias=ne.bias,W.shadowNormalBias=ne.normalBias,W.shadowRadius=ne.radius,W.shadowMapSize=ne.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=Z,i.directionalShadowMatrix[p]=I.shadow.matrix,y++}i.directional[p]=X,p++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(H).multiplyScalar(B),X.distance=$,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[b]=X;let ne=I.shadow;if(I.map&&(i.spotLightMap[T]=I.map,T++,ne.updateMatrices(I),I.castShadow&&M++),i.spotLightMatrix[b]=ne.matrix,I.castShadow){let W=t.get(I);W.shadowIntensity=ne.intensity,W.shadowBias=ne.bias,W.shadowNormalBias=ne.normalBias,W.shadowRadius=ne.radius,W.shadowMapSize=ne.mapSize,i.spotShadow[b]=W,i.spotShadowMap[b]=Z,v++}b++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(H).multiplyScalar(B),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=X,m++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let ne=I.shadow,W=t.get(I);W.shadowIntensity=ne.intensity,W.shadowBias=ne.bias,W.shadowNormalBias=ne.normalBias,W.shadowRadius=ne.radius,W.shadowMapSize=ne.mapSize,W.shadowCameraNear=ne.camera.near,W.shadowCameraFar=ne.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=I.shadow.matrix,x++}i.point[g]=X,g++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(B),X.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[f]=X,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=re.LTC_FLOAT_1,i.rectAreaLTC2=re.LTC_FLOAT_2):(i.rectAreaLTC1=re.LTC_HALF_1,i.rectAreaLTC2=re.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==b||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==y||P.numPointShadows!==x||P.numSpotShadows!==v||P.numSpotMaps!==T||P.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=b,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+T-M,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=b,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=y,P.numPointShadows=x,P.numSpotShadows=v,P.numSpotMaps=T,P.numLightProbes=R,i.version=MS++)}function l(c,h){let u=0,d=0,p=0,g=0,b=0,m=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let x=c[f];if(x.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let v=i.hemi[b];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),b++}}}return{setup:o,setupView:l,state:i}}function G0(n){let e=new SS(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function ES(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new G0(n),e.set(s,[o])):r>=a.length?(o=new G0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var mf=class extends Cn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=xy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gf=class extends Cn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},TS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AS=`uniform sampler2D shadow_pass;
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
}`;function RS(n,e,t){let i=new Jo,s=new Se,r=new Se,a=new rt,o=new mf({depthPacking:vy}),l=new gf,c={},h=t.maxTextureSize,u={[Oi]:Rn,[Rn]:Oi,[ui]:ui},d=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:TS,fragmentShader:AS}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ut;g.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ke(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ub;let f=this.type;this.render=function(M,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let E=n.getRenderTarget(),w=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Ni),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let B=f!==Zi&&this.type===Zi,$=f===Zi&&this.type!==Zi;for(let Z=0,X=M.length;Z<X;Z++){let ne=M[Z],W=ne.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let oe=W.getFrameExtents();if(s.multiply(oe),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,W.mapSize.y=r.y)),W.map===null||B===!0||$===!0){let Ee=this.type!==Zi?{minFilter:Qt,magFilter:Qt}:{};W.map!==null&&W.map.dispose(),W.map=new an(s.x,s.y,Ee),W.map.texture.name=ne.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let pe=W.getViewportCount();for(let Ee=0;Ee<pe;Ee++){let qe=W.getViewport(Ee);a.set(r.x*qe.x,r.y*qe.y,r.x*qe.z,r.y*qe.w),H.viewport(a),W.updateMatrices(ne,Ee),i=W.getFrustum(),v(R,P,W.camera,ne,this.type)}W.isPointLightShadow!==!0&&this.type===Zi&&y(W,P),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(E,w,I)};function y(M,R){let P=e.update(b);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new an(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(R,null,P,d,b,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(R,null,P,p,b,null)}function x(M,R,P,E){let w=null,I=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)w=I;else if(w=P.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=w.uuid,B=R.uuid,$=c[H];$===void 0&&($={},c[H]=$);let Z=$[B];Z===void 0&&(Z=w.clone(),$[B]=Z,R.addEventListener("dispose",T)),w=Z}if(w.visible=R.visible,w.wireframe=R.wireframe,E===Zi?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:u[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,P.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let H=n.properties.get(w);H.light=P}return w}function v(M,R,P,E,w){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===Zi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);let B=e.update(M),$=M.material;if(Array.isArray($)){let Z=B.groups;for(let X=0,ne=Z.length;X<ne;X++){let W=Z[X],oe=$[W.materialIndex];if(oe&&oe.visible){let pe=x(M,oe,E,w);M.onBeforeShadow(n,M,R,P,B,pe,W),n.renderBufferDirect(P,null,B,pe,M,W),M.onAfterShadow(n,M,R,P,B,pe,W)}}}else if($.visible){let Z=x(M,$,E,w);M.onBeforeShadow(n,M,R,P,B,Z,null),n.renderBufferDirect(P,null,B,Z,M,null),M.onAfterShadow(n,M,R,P,B,Z,null)}}let H=M.children;for(let B=0,$=H.length;B<$;B++)v(H[B],R,P,E,w)}function T(M){M.target.removeEventListener("dispose",T);for(let P in c){let E=c[P],w=M.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}var CS={[_d]:Md,[wd]:Td,[Sd]:Ad,[Fa]:Ed,[Md]:_d,[Td]:wd,[Ad]:Sd,[Ed]:Fa};function PS(n,e){function t(){let k=!1,ae=new rt,V=null,K=new rt(0,0,0,0);return{setMask:function(fe){V!==fe&&!k&&(n.colorMask(fe,fe,fe,fe),V=fe)},setLocked:function(fe){k=fe},setClear:function(fe,he,Fe,Ft,hn){hn===!0&&(fe*=Ft,he*=Ft,Fe*=Ft),ae.set(fe,he,Fe,Ft),K.equals(ae)===!1&&(n.clearColor(fe,he,Fe,Ft),K.copy(ae))},reset:function(){k=!1,V=null,K.set(-1,0,0,0)}}}function i(){let k=!1,ae=!1,V=null,K=null,fe=null;return{setReversed:function(he){if(ae!==he){let Fe=e.get("EXT_clip_control");ae?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT);let Ft=fe;fe=null,this.setClear(Ft)}ae=he},getReversed:function(){return ae},setTest:function(he){he?le(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(he){V!==he&&!k&&(n.depthMask(he),V=he)},setFunc:function(he){if(ae&&(he=CS[he]),K!==he){switch(he){case _d:n.depthFunc(n.NEVER);break;case Md:n.depthFunc(n.ALWAYS);break;case wd:n.depthFunc(n.LESS);break;case Fa:n.depthFunc(n.LEQUAL);break;case Sd:n.depthFunc(n.EQUAL);break;case Ed:n.depthFunc(n.GEQUAL);break;case Td:n.depthFunc(n.GREATER);break;case Ad:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=he}},setLocked:function(he){k=he},setClear:function(he){fe!==he&&(ae&&(he=1-he),n.clearDepth(he),fe=he)},reset:function(){k=!1,V=null,K=null,fe=null,ae=!1}}}function s(){let k=!1,ae=null,V=null,K=null,fe=null,he=null,Fe=null,Ft=null,hn=null;return{setTest:function(ht){k||(ht?le(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(ht){ae!==ht&&!k&&(n.stencilMask(ht),ae=ht)},setFunc:function(ht,ri,Vi){(V!==ht||K!==ri||fe!==Vi)&&(n.stencilFunc(ht,ri,Vi),V=ht,K=ri,fe=Vi)},setOp:function(ht,ri,Vi){(he!==ht||Fe!==ri||Ft!==Vi)&&(n.stencilOp(ht,ri,Vi),he=ht,Fe=ri,Ft=Vi)},setLocked:function(ht){k=ht},setClear:function(ht){hn!==ht&&(n.clearStencil(ht),hn=ht)},reset:function(){k=!1,ae=null,V=null,K=null,fe=null,he=null,Fe=null,Ft=null,hn=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,b=!1,m=null,f=null,y=null,x=null,v=null,T=null,M=null,R=new se(0,0,0),P=0,E=!1,w=null,I=null,H=null,B=null,$=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ne=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=ne>=1):W.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=ne>=2);let oe=null,pe={},Ee=n.getParameter(n.SCISSOR_BOX),qe=n.getParameter(n.VIEWPORT),mt=new rt().fromArray(Ee),j=new rt().fromArray(qe);function ie(k,ae,V,K){let fe=new Uint8Array(4),he=n.createTexture();n.bindTexture(k,he),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<V;Fe++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(ae+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return he}let _e={};_e[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),_e[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_e[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(n.DEPTH_TEST),a.setFunc(Fa),et(!1),tt(qg),le(n.CULL_FACE),N(Ni);function le(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function Ce(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Ne(k,ae){return u[k]!==ae?(n.bindFramebuffer(k,ae),u[k]=ae,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ae),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function je(k,ae){let V=p,K=!1;if(k){V=d.get(ae),V===void 0&&(V=[],d.set(ae,V));let fe=k.textures;if(V.length!==fe.length||V[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Fe=fe.length;he<Fe;he++)V[he]=n.COLOR_ATTACHMENT0+he;V.length=fe.length,K=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,K=!0);K&&n.drawBuffers(V)}function Pt(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let it={[Pr]:n.FUNC_ADD,[jv]:n.FUNC_SUBTRACT,[Yv]:n.FUNC_REVERSE_SUBTRACT};it[Kv]=n.MIN,it[Jv]=n.MAX;let Gt={[Zv]:n.ZERO,[Qv]:n.ONE,[ey]:n.SRC_COLOR,[vd]:n.SRC_ALPHA,[ay]:n.SRC_ALPHA_SATURATE,[sy]:n.DST_COLOR,[ny]:n.DST_ALPHA,[ty]:n.ONE_MINUS_SRC_COLOR,[yd]:n.ONE_MINUS_SRC_ALPHA,[ry]:n.ONE_MINUS_DST_COLOR,[iy]:n.ONE_MINUS_DST_ALPHA,[oy]:n.CONSTANT_COLOR,[ly]:n.ONE_MINUS_CONSTANT_COLOR,[cy]:n.CONSTANT_ALPHA,[hy]:n.ONE_MINUS_CONSTANT_ALPHA};function N(k,ae,V,K,fe,he,Fe,Ft,hn,ht){if(k===Ni){b===!0&&(Ce(n.BLEND),b=!1);return}if(b===!1&&(le(n.BLEND),b=!0),k!==qv){if(k!==m||ht!==E){if((f!==Pr||v!==Pr)&&(n.blendEquation(n.FUNC_ADD),f=Pr,v=Pr),ht)switch(k){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kr:n.blendFunc(n.ONE,n.ONE);break;case jg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yg:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case jg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yg:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,x=null,T=null,M=null,R.set(0,0,0),P=0,m=k,E=ht}return}fe=fe||ae,he=he||V,Fe=Fe||K,(ae!==f||fe!==v)&&(n.blendEquationSeparate(it[ae],it[fe]),f=ae,v=fe),(V!==y||K!==x||he!==T||Fe!==M)&&(n.blendFuncSeparate(Gt[V],Gt[K],Gt[he],Gt[Fe]),y=V,x=K,T=he,M=Fe),(Ft.equals(R)===!1||hn!==P)&&(n.blendColor(Ft.r,Ft.g,Ft.b,hn),R.copy(Ft),P=hn),m=k,E=!1}function qn(k,ae){k.side===ui?Ce(n.CULL_FACE):le(n.CULL_FACE);let V=k.side===Rn;ae&&(V=!V),et(V),k.blending===Us&&k.transparent===!1?N(Ni):N(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let K=k.stencilWrite;o.setTest(K),K&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),wt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(k){w!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),w=k)}function tt(k){k!==$v?(le(n.CULL_FACE),k!==I&&(k===qg?n.cullFace(n.BACK):k===Xv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),I=k}function Ae(k){k!==H&&(X&&n.lineWidth(k),H=k)}function wt(k,ae,V){k?(le(n.POLYGON_OFFSET_FILL),(B!==ae||$!==V)&&(n.polygonOffset(ae,V),B=ae,$=V)):Ce(n.POLYGON_OFFSET_FILL)}function Te(k){k?le(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function A(k){k===void 0&&(k=n.TEXTURE0+Z-1),oe!==k&&(n.activeTexture(k),oe=k)}function _(k,ae,V){V===void 0&&(oe===null?V=n.TEXTURE0+Z-1:V=oe);let K=pe[V];K===void 0&&(K={type:void 0,texture:void 0},pe[V]=K),(K.type!==k||K.texture!==ae)&&(oe!==V&&(n.activeTexture(V),oe=V),n.bindTexture(k,ae||_e[k]),K.type=k,K.texture=ae)}function O(){let k=pe[oe];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ee(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ge(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Le(k){mt.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),mt.copy(k))}function be(k){j.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),j.copy(k))}function nt(k,ae){let V=c.get(ae);V===void 0&&(V=new WeakMap,c.set(ae,V));let K=V.get(k);K===void 0&&(K=n.getUniformBlockIndex(ae,k.name),V.set(k,K))}function Ge(k,ae){let K=c.get(ae).get(k);l.get(ae)!==K&&(n.uniformBlockBinding(ae,K,k.__bindingPointIndex),l.set(ae,K))}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},oe=null,pe={},u={},d=new WeakMap,p=[],g=null,b=!1,m=null,f=null,y=null,x=null,v=null,T=null,M=null,R=new se(0,0,0),P=0,E=!1,w=null,I=null,H=null,B=null,$=null,mt.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Ce,bindFramebuffer:Ne,drawBuffers:je,useProgram:Pt,setBlending:N,setMaterial:qn,setFlipSided:et,setCullFace:tt,setLineWidth:Ae,setPolygonOffset:wt,setScissorTest:Te,activeTexture:A,bindTexture:_,unbindTexture:O,compressedTexImage2D:Y,compressedTexImage3D:Q,texImage2D:ge,texImage3D:Re,updateUBOMapping:nt,uniformBlockBinding:Ge,texStorage2D:st,texStorage3D:ee,texSubImage2D:q,texSubImage3D:Me,compressedTexSubImage2D:ce,compressedTexSubImage3D:me,scissor:Le,viewport:be,reset:yt}}function V0(n,e,t,i){let s=IS(i);switch(t){case gb:return n*e;case xb:return n*e;case vb:return n*e*2;case $f:return n*e/s.components*s.byteLength;case Xf:return n*e/s.components*s.byteLength;case yb:return n*e*2/s.components*s.byteLength;case qf:return n*e*2/s.components*s.byteLength;case bb:return n*e*3/s.components*s.byteLength;case Kn:return n*e*4/s.components*s.byteLength;case jf:return n*e*4/s.components*s.byteLength;case Bc:case Hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gc:case Vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Id:case kd:return Math.max(n,16)*Math.max(e,8)/4;case Pd:case Ld:return Math.max(n,8)*Math.max(e,8)/2;case Dd:case Ud:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Od:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Bd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Gd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Vd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Wd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $d:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case qd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Kd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Wc:case Jd:case Zd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _b:case Qd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ef:case tf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function IS(n){switch(n){case is:case fb:return{byteLength:1,components:1};case jo:case pb:case Hn:return{byteLength:2,components:1};case Vf:case Wf:return{byteLength:2,components:4};case Dr:case Gf:case fi:return{byteLength:4,components:1};case mb:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function LS(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,_){return p?new OffscreenCanvas(A,_):Yo("canvas")}function b(A,_,O){let Y=1,Q=Te(A);if((Q.width>O||Q.height>O)&&(Y=O/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let q=Math.floor(Y*Q.width),Me=Math.floor(Y*Q.height);u===void 0&&(u=g(q,Me));let ce=_?g(q,Me):u;return ce.width=q,ce.height=Me,ce.getContext("2d").drawImage(A,0,0,q,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+Me+")."),ce}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){n.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(A,_,O,Y,Q=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=_;if(_===n.RED&&(O===n.FLOAT&&(q=n.R32F),O===n.HALF_FLOAT&&(q=n.R16F),O===n.UNSIGNED_BYTE&&(q=n.R8)),_===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.R8UI),O===n.UNSIGNED_SHORT&&(q=n.R16UI),O===n.UNSIGNED_INT&&(q=n.R32UI),O===n.BYTE&&(q=n.R8I),O===n.SHORT&&(q=n.R16I),O===n.INT&&(q=n.R32I)),_===n.RG&&(O===n.FLOAT&&(q=n.RG32F),O===n.HALF_FLOAT&&(q=n.RG16F),O===n.UNSIGNED_BYTE&&(q=n.RG8)),_===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RG8UI),O===n.UNSIGNED_SHORT&&(q=n.RG16UI),O===n.UNSIGNED_INT&&(q=n.RG32UI),O===n.BYTE&&(q=n.RG8I),O===n.SHORT&&(q=n.RG16I),O===n.INT&&(q=n.RG32I)),_===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGB8UI),O===n.UNSIGNED_SHORT&&(q=n.RGB16UI),O===n.UNSIGNED_INT&&(q=n.RGB32UI),O===n.BYTE&&(q=n.RGB8I),O===n.SHORT&&(q=n.RGB16I),O===n.INT&&(q=n.RGB32I)),_===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),O===n.UNSIGNED_INT&&(q=n.RGBA32UI),O===n.BYTE&&(q=n.RGBA8I),O===n.SHORT&&(q=n.RGBA16I),O===n.INT&&(q=n.RGBA32I)),_===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),_===n.RGBA){let Me=Q?Eh:Xe.getTransfer(Y);O===n.FLOAT&&(q=n.RGBA32F),O===n.HALF_FLOAT&&(q=n.RGBA16F),O===n.UNSIGNED_BYTE&&(q=Me===ct?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(A,_){let O;return A?_===null||_===Dr||_===Ha?O=n.DEPTH24_STENCIL8:_===fi?O=n.DEPTH32F_STENCIL8:_===jo&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Dr||_===Ha?O=n.DEPTH_COMPONENT24:_===fi?O=n.DEPTH_COMPONENT32F:_===jo&&(O=n.DEPTH_COMPONENT16),O}function T(A,_){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Qt&&A.minFilter!==mn?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function M(A){let _=A.target;_.removeEventListener("dispose",M),P(_),_.isVideoTexture&&h.delete(_)}function R(A){let _=A.target;_.removeEventListener("dispose",R),w(_)}function P(A){let _=i.get(A);if(_.__webglInit===void 0)return;let O=A.source,Y=d.get(O);if(Y){let Q=Y[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(A),Object.keys(Y).length===0&&d.delete(O)}i.remove(A)}function E(A){let _=i.get(A);n.deleteTexture(_.__webglTexture);let O=A.source,Y=d.get(O);delete Y[_.__cacheKey],a.memory.textures--}function w(A){let _=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(_.__webglFramebuffer[Y]))for(let Q=0;Q<_.__webglFramebuffer[Y].length;Q++)n.deleteFramebuffer(_.__webglFramebuffer[Y][Q]);else n.deleteFramebuffer(_.__webglFramebuffer[Y]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[Y])}else{if(Array.isArray(_.__webglFramebuffer))for(let Y=0;Y<_.__webglFramebuffer.length;Y++)n.deleteFramebuffer(_.__webglFramebuffer[Y]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Y=0;Y<_.__webglColorRenderbuffer.length;Y++)_.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[Y]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let O=A.textures;for(let Y=0,Q=O.length;Y<Q;Y++){let q=i.get(O[Y]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(O[Y])}i.remove(A)}let I=0;function H(){I=0}function B(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function $(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function Z(A,_){let O=i.get(A);if(A.isVideoTexture&&Ae(A),A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){let Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(O,A,_);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+_)}function X(A,_){let O=i.get(A);if(A.version>0&&O.__version!==A.version){j(O,A,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+_)}function ne(A,_){let O=i.get(A);if(A.version>0&&O.__version!==A.version){j(O,A,_);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+_)}function W(A,_){let O=i.get(A);if(A.version>0&&O.__version!==A.version){ie(O,A,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+_)}let oe={[ns]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[qo]:n.MIRRORED_REPEAT},pe={[Qt]:n.NEAREST,[Hf]:n.NEAREST_MIPMAP_NEAREST,[Ia]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[Vo]:n.LINEAR_MIPMAP_NEAREST,[Ui]:n.LINEAR_MIPMAP_LINEAR},Ee={[_y]:n.NEVER,[Ay]:n.ALWAYS,[My]:n.LESS,[wb]:n.LEQUAL,[wy]:n.EQUAL,[Ty]:n.GEQUAL,[Sy]:n.GREATER,[Ey]:n.NOTEQUAL};function qe(A,_){if(_.type===fi&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===mn||_.magFilter===Vo||_.magFilter===Ia||_.magFilter===Ui||_.minFilter===mn||_.minFilter===Vo||_.minFilter===Ia||_.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,oe[_.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,oe[_.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,oe[_.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,pe[_.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,pe[_.minFilter]),_.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ee[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Qt||_.minFilter!==Ia&&_.minFilter!==Ui||_.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function mt(A,_){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",M));let Y=_.source,Q=d.get(Y);Q===void 0&&(Q={},d.set(Y,Q));let q=$(_);if(q!==A.__cacheKey){Q[q]===void 0&&(Q[q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[q].usedTimes++;let Me=Q[A.__cacheKey];Me!==void 0&&(Q[A.__cacheKey].usedTimes--,Me.usedTimes===0&&E(_)),A.__cacheKey=q,A.__webglTexture=Q[q].texture}return O}function j(A,_,O){let Y=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Y=n.TEXTURE_3D);let Q=mt(A,_),q=_.source;t.bindTexture(Y,A.__webglTexture,n.TEXTURE0+O);let Me=i.get(q);if(q.version!==Me.__version||Q===!0){t.activeTexture(n.TEXTURE0+O);let ce=Xe.getPrimaries(Xe.workingColorSpace),me=_.colorSpace===ks?null:Xe.getPrimaries(_.colorSpace),st=_.colorSpace===ks||ce===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let ee=b(_.image,!1,s.maxTextureSize);ee=wt(_,ee);let ge=r.convert(_.format,_.colorSpace),Re=r.convert(_.type),Le=x(_.internalFormat,ge,Re,_.colorSpace,_.isVideoTexture);qe(Y,_);let be,nt=_.mipmaps,Ge=_.isVideoTexture!==!0,yt=Me.__version===void 0||Q===!0,k=q.dataReady,ae=T(_,ee);if(_.isDepthTexture)Le=v(_.format===Ga,_.type),yt&&(Ge?t.texStorage2D(n.TEXTURE_2D,1,Le,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,Le,ee.width,ee.height,0,ge,Re,null));else if(_.isDataTexture)if(nt.length>0){Ge&&yt&&t.texStorage2D(n.TEXTURE_2D,ae,Le,nt[0].width,nt[0].height);for(let V=0,K=nt.length;V<K;V++)be=nt[V],Ge?k&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,be.width,be.height,ge,Re,be.data):t.texImage2D(n.TEXTURE_2D,V,Le,be.width,be.height,0,ge,Re,be.data);_.generateMipmaps=!1}else Ge?(yt&&t.texStorage2D(n.TEXTURE_2D,ae,Le,ee.width,ee.height),k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee.width,ee.height,ge,Re,ee.data)):t.texImage2D(n.TEXTURE_2D,0,Le,ee.width,ee.height,0,ge,Re,ee.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ge&&yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,Le,nt[0].width,nt[0].height,ee.depth);for(let V=0,K=nt.length;V<K;V++)if(be=nt[V],_.format!==Kn)if(ge!==null)if(Ge){if(k)if(_.layerUpdates.size>0){let fe=V0(be.width,be.height,_.format,_.type);for(let he of _.layerUpdates){let Fe=be.data.subarray(he*fe/be.data.BYTES_PER_ELEMENT,(he+1)*fe/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,he,be.width,be.height,1,ge,Fe)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,be.width,be.height,ee.depth,ge,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,V,Le,be.width,be.height,ee.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?k&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,be.width,be.height,ee.depth,ge,Re,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,V,Le,be.width,be.height,ee.depth,0,ge,Re,be.data)}else{Ge&&yt&&t.texStorage2D(n.TEXTURE_2D,ae,Le,nt[0].width,nt[0].height);for(let V=0,K=nt.length;V<K;V++)be=nt[V],_.format!==Kn?ge!==null?Ge?k&&t.compressedTexSubImage2D(n.TEXTURE_2D,V,0,0,be.width,be.height,ge,be.data):t.compressedTexImage2D(n.TEXTURE_2D,V,Le,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?k&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,be.width,be.height,ge,Re,be.data):t.texImage2D(n.TEXTURE_2D,V,Le,be.width,be.height,0,ge,Re,be.data)}else if(_.isDataArrayTexture)if(Ge){if(yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,Le,ee.width,ee.height,ee.depth),k)if(_.layerUpdates.size>0){let V=V0(ee.width,ee.height,_.format,_.type);for(let K of _.layerUpdates){let fe=ee.data.subarray(K*V/ee.data.BYTES_PER_ELEMENT,(K+1)*V/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,ee.width,ee.height,1,ge,Re,fe)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ge,Re,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,ee.width,ee.height,ee.depth,0,ge,Re,ee.data);else if(_.isData3DTexture)Ge?(yt&&t.texStorage3D(n.TEXTURE_3D,ae,Le,ee.width,ee.height,ee.depth),k&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ge,Re,ee.data)):t.texImage3D(n.TEXTURE_3D,0,Le,ee.width,ee.height,ee.depth,0,ge,Re,ee.data);else if(_.isFramebufferTexture){if(yt)if(Ge)t.texStorage2D(n.TEXTURE_2D,ae,Le,ee.width,ee.height);else{let V=ee.width,K=ee.height;for(let fe=0;fe<ae;fe++)t.texImage2D(n.TEXTURE_2D,fe,Le,V,K,0,ge,Re,null),V>>=1,K>>=1}}else if(nt.length>0){if(Ge&&yt){let V=Te(nt[0]);t.texStorage2D(n.TEXTURE_2D,ae,Le,V.width,V.height)}for(let V=0,K=nt.length;V<K;V++)be=nt[V],Ge?k&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,ge,Re,be):t.texImage2D(n.TEXTURE_2D,V,Le,ge,Re,be);_.generateMipmaps=!1}else if(Ge){if(yt){let V=Te(ee);t.texStorage2D(n.TEXTURE_2D,ae,Le,V.width,V.height)}k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Re,ee)}else t.texImage2D(n.TEXTURE_2D,0,Le,ge,Re,ee);m(_)&&f(Y),Me.__version=q.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function ie(A,_,O){if(_.image.length!==6)return;let Y=mt(A,_),Q=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+O);let q=i.get(Q);if(Q.version!==q.__version||Y===!0){t.activeTexture(n.TEXTURE0+O);let Me=Xe.getPrimaries(Xe.workingColorSpace),ce=_.colorSpace===ks?null:Xe.getPrimaries(_.colorSpace),me=_.colorSpace===ks||Me===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let st=_.isCompressedTexture||_.image[0].isCompressedTexture,ee=_.image[0]&&_.image[0].isDataTexture,ge=[];for(let K=0;K<6;K++)!st&&!ee?ge[K]=b(_.image[K],!0,s.maxCubemapSize):ge[K]=ee?_.image[K].image:_.image[K],ge[K]=wt(_,ge[K]);let Re=ge[0],Le=r.convert(_.format,_.colorSpace),be=r.convert(_.type),nt=x(_.internalFormat,Le,be,_.colorSpace),Ge=_.isVideoTexture!==!0,yt=q.__version===void 0||Y===!0,k=Q.dataReady,ae=T(_,Re);qe(n.TEXTURE_CUBE_MAP,_);let V;if(st){Ge&&yt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ae,nt,Re.width,Re.height);for(let K=0;K<6;K++){V=ge[K].mipmaps;for(let fe=0;fe<V.length;fe++){let he=V[fe];_.format!==Kn?Le!==null?Ge?k&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,0,0,he.width,he.height,Le,he.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,nt,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,0,0,he.width,he.height,Le,be,he.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe,nt,he.width,he.height,0,Le,be,he.data)}}}else{if(V=_.mipmaps,Ge&&yt){V.length>0&&ae++;let K=Te(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ae,nt,K.width,K.height)}for(let K=0;K<6;K++)if(ee){Ge?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ge[K].width,ge[K].height,Le,be,ge[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,nt,ge[K].width,ge[K].height,0,Le,be,ge[K].data);for(let fe=0;fe<V.length;fe++){let Fe=V[fe].image[K].image;Ge?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,0,0,Fe.width,Fe.height,Le,be,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,nt,Fe.width,Fe.height,0,Le,be,Fe.data)}}else{Ge?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Le,be,ge[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,nt,Le,be,ge[K]);for(let fe=0;fe<V.length;fe++){let he=V[fe];Ge?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,0,0,Le,be,he.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,fe+1,nt,Le,be,he.image[K])}}}m(_)&&f(n.TEXTURE_CUBE_MAP),q.__version=Q.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function _e(A,_,O,Y,Q,q){let Me=r.convert(O.format,O.colorSpace),ce=r.convert(O.type),me=x(O.internalFormat,Me,ce,O.colorSpace),st=i.get(_),ee=i.get(O);if(ee.__renderTarget=_,!st.__hasExternalTextures){let ge=Math.max(1,_.width>>q),Re=Math.max(1,_.height>>q);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,q,me,ge,Re,_.depth,0,Me,ce,null):t.texImage2D(Q,q,me,ge,Re,0,Me,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),tt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Q,ee.__webglTexture,0,et(_)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,Q,ee.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(A,_,O){if(n.bindRenderbuffer(n.RENDERBUFFER,A),_.depthBuffer){let Y=_.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,q=v(_.stencilBuffer,Q),Me=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=et(_);tt(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,q,_.width,_.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,q,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,q,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,A)}else{let Y=_.textures;for(let Q=0;Q<Y.length;Q++){let q=Y[Q],Me=r.convert(q.format,q.colorSpace),ce=r.convert(q.type),me=x(q.internalFormat,Me,ce,q.colorSpace),st=et(_);O&&tt(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,me,_.width,_.height):tt(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,me,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,me,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(A,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(_.depthTexture);Y.__renderTarget=_,(!Y.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Z(_.depthTexture,0);let Q=Y.__webglTexture,q=et(_);if(_.depthTexture.format===Ua)tt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(_.depthTexture.format===Ga)tt(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ne(A){let _=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let Y=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Y){let Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=Y}if(A.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ce(_.__webglFramebuffer,A)}else if(O){_.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[Y]),_.__webglDepthbuffer[Y]===void 0)_.__webglDepthbuffer[Y]=n.createRenderbuffer(),le(_.__webglDepthbuffer[Y],A,!1);else{let Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),le(_.__webglDepthbuffer,A,!1);else{let Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function je(A,_,O){let Y=i.get(A);_!==void 0&&_e(Y.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ne(A)}function Pt(A){let _=A.texture,O=i.get(A),Y=i.get(_);A.addEventListener("dispose",R);let Q=A.textures,q=A.isWebGLCubeRenderTarget===!0,Me=Q.length>1;if(Me||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=_.version,a.memory.textures++),q){O.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[ce]=[];for(let me=0;me<_.mipmaps.length;me++)O.__webglFramebuffer[ce][me]=n.createFramebuffer()}else O.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let ce=0;ce<_.mipmaps.length;ce++)O.__webglFramebuffer[ce]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Me)for(let ce=0,me=Q.length;ce<me;ce++){let st=i.get(Q[ce]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&tt(A)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ce=0;ce<Q.length;ce++){let me=Q[ce];O.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ce]);let st=r.convert(me.format,me.colorSpace),ee=r.convert(me.type),ge=x(me.internalFormat,st,ee,me.colorSpace,A.isXRRenderTarget===!0),Re=et(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,ge,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,O.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),le(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),qe(n.TEXTURE_CUBE_MAP,_);for(let ce=0;ce<6;ce++)if(_.mipmaps&&_.mipmaps.length>0)for(let me=0;me<_.mipmaps.length;me++)_e(O.__webglFramebuffer[ce][me],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,me);else _e(O.__webglFramebuffer[ce],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(_)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let ce=0,me=Q.length;ce<me;ce++){let st=Q[ce],ee=i.get(st);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture),qe(n.TEXTURE_2D,st),_e(O.__webglFramebuffer,A,st,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,0),m(st)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ce=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,Y.__webglTexture),qe(ce,_),_.mipmaps&&_.mipmaps.length>0)for(let me=0;me<_.mipmaps.length;me++)_e(O.__webglFramebuffer[me],A,_,n.COLOR_ATTACHMENT0,ce,me);else _e(O.__webglFramebuffer,A,_,n.COLOR_ATTACHMENT0,ce,0);m(_)&&f(ce),t.unbindTexture()}A.depthBuffer&&Ne(A)}function it(A){let _=A.textures;for(let O=0,Y=_.length;O<Y;O++){let Q=_[O];if(m(Q)){let q=y(A),Me=i.get(Q).__webglTexture;t.bindTexture(q,Me),f(q),t.unbindTexture()}}}let Gt=[],N=[];function qn(A){if(A.samples>0){if(tt(A)===!1){let _=A.textures,O=A.width,Y=A.height,Q=n.COLOR_BUFFER_BIT,q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(A),ce=_.length>1;if(ce)for(let me=0;me<_.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let me=0;me<_.length;me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[me]);let st=i.get(_[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,O,Y,0,0,O,Y,Q,n.NEAREST),l===!0&&(Gt.length=0,N.length=0,Gt.push(n.COLOR_ATTACHMENT0+me),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Gt.push(q),N.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let me=0;me<_.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,Me.__webglColorRenderbuffer[me]);let st=i.get(_[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,st,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let _=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function et(A){return Math.min(s.maxSamples,A.samples)}function tt(A){let _=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ae(A){let _=a.render.frame;h.get(A)!==_&&(h.set(A,_),A.update())}function wt(A,_){let O=A.colorSpace,Y=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==bn&&O!==ks&&(Xe.getTransfer(O)===ct?(Y!==Kn||Q!==is)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),_}function Te(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=ne,this.setTextureCube=W,this.rebindTextures=je,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=qn,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=tt}function kS(n,e){function t(i,s=ks){let r,a=Xe.getTransfer(s);if(i===is)return n.UNSIGNED_BYTE;if(i===Vf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mb)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fb)return n.BYTE;if(i===pb)return n.SHORT;if(i===jo)return n.UNSIGNED_SHORT;if(i===Gf)return n.INT;if(i===Dr)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===Hn)return n.HALF_FLOAT;if(i===gb)return n.ALPHA;if(i===bb)return n.RGB;if(i===Kn)return n.RGBA;if(i===xb)return n.LUMINANCE;if(i===vb)return n.LUMINANCE_ALPHA;if(i===Ua)return n.DEPTH_COMPONENT;if(i===Ga)return n.DEPTH_STENCIL;if(i===$f)return n.RED;if(i===Xf)return n.RED_INTEGER;if(i===yb)return n.RG;if(i===qf)return n.RG_INTEGER;if(i===jf)return n.RGBA_INTEGER;if(i===Bc||i===Hc||i===Gc||i===Vc)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pd||i===Id||i===Ld||i===kd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Id)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ld)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dd||i===Ud||i===Nd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Dd||i===Ud)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Nd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Od||i===Fd||i===zd||i===Bd||i===Hd||i===Gd||i===Vd||i===Wd||i===$d||i===Xd||i===qd||i===jd||i===Yd||i===Kd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Od)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$d)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kd)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wc||i===Jd||i===Zd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Wc)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_b||i===Qd||i===ef||i===tf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ef)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ha?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var bf=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Rt=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},DS={type:"move"},Xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,i),f=this._getHandJoint(c,b);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(DS)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},US=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NS=`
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

}`,xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new en,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new zt({vertexShader:US,fragmentShader:NS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new rs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vf=class extends ss{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,b=new xf,m=t.getContextAttributes(),f=null,y=null,x=[],v=[],T=new Se,M=null,R=new qt;R.viewport=new rt;let P=new qt;P.viewport=new rt;let E=[R,P],w=new bf,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ie=x[j];return ie===void 0&&(ie=new Xo,x[j]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(j){let ie=x[j];return ie===void 0&&(ie=new Xo,x[j]=ie),ie.getGripSpace()},this.getHand=function(j){let ie=x[j];return ie===void 0&&(ie=new Xo,x[j]=ie),ie.getHandSpace()};function B(j){let ie=v.indexOf(j.inputSource);if(ie===-1)return;let _e=x[ie];_e!==void 0&&(_e.update(j.inputSource,j.frame,c||a),_e.dispatchEvent({type:j.type,data:j.inputSource}))}function $(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",Z);for(let j=0;j<x.length;j++){let ie=v[j];ie!==null&&(v[j]=null,x[j].disconnect(ie))}I=null,H=null,b.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,y=null,mt.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",$),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0){let ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new an(p.framebufferWidth,p.framebufferHeight,{format:Kn,type:is,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,_e=null,le=null;m.depth&&(le=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?Ga:Ua,_e=m.stencil?Ha:Dr);let Ce={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new an(d.textureWidth,d.textureHeight,{format:Kn,type:is,depthTexture:new eh(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),mt.setContext(s),mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function Z(j){for(let ie=0;ie<j.removed.length;ie++){let _e=j.removed[ie],le=v.indexOf(_e);le>=0&&(v[le]=null,x[le].disconnect(_e))}for(let ie=0;ie<j.added.length;ie++){let _e=j.added[ie],le=v.indexOf(_e);if(le===-1){for(let Ne=0;Ne<x.length;Ne++)if(Ne>=v.length){v.push(_e),le=Ne;break}else if(v[Ne]===null){v[Ne]=_e,le=Ne;break}if(le===-1)break}let Ce=x[le];Ce&&Ce.connect(_e)}}let X=new L,ne=new L;function W(j,ie,_e){X.setFromMatrixPosition(ie.matrixWorld),ne.setFromMatrixPosition(_e.matrixWorld);let le=X.distanceTo(ne),Ce=ie.projectionMatrix.elements,Ne=_e.projectionMatrix.elements,je=Ce[14]/(Ce[10]-1),Pt=Ce[14]/(Ce[10]+1),it=(Ce[9]+1)/Ce[5],Gt=(Ce[9]-1)/Ce[5],N=(Ce[8]-1)/Ce[0],qn=(Ne[8]+1)/Ne[0],et=je*N,tt=je*qn,Ae=le/(-N+qn),wt=Ae*-N;if(ie.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(wt),j.translateZ(Ae),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ce[10]===-1)j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Te=je+Ae,A=Pt+Ae,_=et-wt,O=tt+(le-wt),Y=it*Pt/A*Te,Q=Gt*Pt/A*Te;j.projectionMatrix.makePerspective(_,O,Y,Q,Te,A),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function oe(j,ie){ie===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ie.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ie=j.near,_e=j.far;b.texture!==null&&(b.depthNear>0&&(ie=b.depthNear),b.depthFar>0&&(_e=b.depthFar)),w.near=P.near=R.near=ie,w.far=P.far=R.far=_e,(I!==w.near||H!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),I=w.near,H=w.far),R.layers.mask=j.layers.mask|2,P.layers.mask=j.layers.mask|4,w.layers.mask=R.layers.mask|P.layers.mask;let le=j.parent,Ce=w.cameras;oe(w,le);for(let Ne=0;Ne<Ce.length;Ne++)oe(Ce[Ne],le);Ce.length===2?W(w,R,P):w.projectionMatrix.copy(R.projectionMatrix),pe(j,w,le)};function pe(j,ie,_e){_e===null?j.matrix.copy(ie.matrixWorld):(j.matrix.copy(_e.matrixWorld),j.matrix.invert(),j.matrix.multiply(ie.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=$a*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(w)};let Ee=null;function qe(j,ie){if(h=ie.getViewerPose(c||a),g=ie,h!==null){let _e=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let le=!1;_e.length!==w.cameras.length&&(w.cameras.length=0,le=!0);for(let Ne=0;Ne<_e.length;Ne++){let je=_e[Ne],Pt=null;if(p!==null)Pt=p.getViewport(je);else{let Gt=u.getViewSubImage(d,je);Pt=Gt.viewport,Ne===0&&(e.setRenderTargetTextures(y,Gt.colorTexture,d.ignoreDepthValues?void 0:Gt.depthStencilTexture),e.setRenderTarget(y))}let it=E[Ne];it===void 0&&(it=new qt,it.layers.enable(Ne),it.viewport=new rt,E[Ne]=it),it.matrix.fromArray(je.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(je.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),Ne===0&&(w.matrix.copy(it.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),le===!0&&w.cameras.push(it)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){let Ne=u.getDepthInformation(_e[0]);Ne&&Ne.isValid&&Ne.texture&&b.init(e,Ne,s.renderState)}}for(let _e=0;_e<x.length;_e++){let le=v[_e],Ce=x[_e];le!==null&&Ce!==void 0&&Ce.update(le,ie,c||a)}Ee&&Ee(j,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}let mt=new Cb;mt.setAnimationLoop(qe),this.setAnimationLoop=function(j){Ee=j},this.dispose=function(){}}},Rr=new zn,OS=new Pe;function FS(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Rb(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,x,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),b(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,x):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Rn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Rn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=e.get(f),x=y.envMap,v=y.envMapRotation;x&&(m.envMap.value=x,Rr.copy(v),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),m.envMapRotation.value.setFromMatrix4(OS.makeRotationFromEuler(Rr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=x*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Rn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function b(m,f){let y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function zS(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){let v=x.program;i.uniformBlockBinding(y,v)}function c(y,x){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let T=x.program;i.updateUBOMapping(y,T);let M=e.render.frame;r[y.id]!==M&&(d(y),r[y.id]=M)}function h(y){let x=u();y.__bindingPointIndex=x;let v=n.createBuffer(),T=y.__size,M=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=s[y.id],v=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let M=0,R=v.length;M<R;M++){let P=Array.isArray(v[M])?v[M]:[v[M]];for(let E=0,w=P.length;E<w;E++){let I=P[E];if(p(I,M,E,T)===!0){let H=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],$=0;for(let Z=0;Z<B.length;Z++){let X=B[Z],ne=b(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,H+$,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,$),$+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,x,v,T){let M=y.value,R=x+"_"+v;if(T[R]===void 0)return typeof M=="number"||typeof M=="boolean"?T[R]=M:T[R]=M.clone(),!0;{let P=T[R];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return T[R]=M,!0}else if(P.equals(M)===!1)return P.copy(M),!0}return!1}function g(y){let x=y.uniforms,v=0,T=16;for(let R=0,P=x.length;R<P;R++){let E=Array.isArray(x[R])?x[R]:[x[R]];for(let w=0,I=E.length;w<I;w++){let H=E[w],B=Array.isArray(H.value)?H.value:[H.value];for(let $=0,Z=B.length;$<Z;$++){let X=B[$],ne=b(X),W=v%T,oe=W%ne.boundary,pe=W+oe;v+=oe,pe!==0&&T-pe<ne.storage&&(v+=T-pe),H.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=ne.storage}}}let M=v%T;return M>0&&(v+=T-M),y.__size=v,y.__cache={},this}function b(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var th=class{constructor(e={}){let{canvas:t=Wy(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,f=null,y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=It,this.toneMapping=Ns,this.toneMappingExposure=1;let v=this,T=!1,M=0,R=0,P=null,E=-1,w=null,I=new rt,H=new rt,B=null,$=new se(0),Z=0,X=t.width,ne=t.height,W=1,oe=null,pe=null,Ee=new rt(0,0,X,ne),qe=new rt(0,0,X,ne),mt=!1,j=new Jo,ie=!1,_e=!1,le=new Pe,Ce=new Pe,Ne=new L,je=new rt,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function Gt(){return P===null?W:1}let N=i;function qn(S,D){return t.getContext(S,D)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",he,!1),N===null){let D="webgl2";if(N=qn(D,S),N===null)throw qn(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let et,tt,Ae,wt,Te,A,_,O,Y,Q,q,Me,ce,me,st,ee,ge,Re,Le,be,nt,Ge,yt,k;function ae(){et=new tw(N),et.init(),Ge=new kS(N,et),tt=new Y1(N,et,e,Ge),Ae=new PS(N,et),tt.reverseDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),wt=new sw(N),Te=new bS,A=new LS(N,et,Ae,Te,tt,Ge,wt),_=new J1(v),O=new ew(v),Y=new u_(N),yt=new q1(N,Y),Q=new nw(N,Y,wt,yt),q=new aw(N,Q,Y,wt),Le=new rw(N,tt,A),ee=new K1(Te),Me=new gS(v,_,O,et,tt,yt,ee),ce=new FS(v,Te),me=new vS,st=new ES(et),Re=new X1(v,_,O,Ae,q,p,l),ge=new RS(v,q,tt),k=new zS(N,wt,tt,Ae),be=new j1(N,et,wt),nt=new iw(N,et,wt),wt.programs=Me.programs,v.capabilities=tt,v.extensions=et,v.properties=Te,v.renderLists=me,v.shadowMap=ge,v.state=Ae,v.info=wt}ae();let V=new vf(v,N);this.xr=V,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=et.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=et.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(X,ne,!1))},this.getSize=function(S){return S.set(X,ne)},this.setSize=function(S,D,F=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=S,ne=D,t.width=Math.floor(S*W),t.height=Math.floor(D*W),F===!0&&(t.style.width=S+"px",t.style.height=D+"px"),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(X*W,ne*W).floor()},this.setDrawingBufferSize=function(S,D,F){X=S,ne=D,W=F,t.width=Math.floor(S*F),t.height=Math.floor(D*F),this.setViewport(0,0,S,D)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(Ee)},this.setViewport=function(S,D,F,z){S.isVector4?Ee.set(S.x,S.y,S.z,S.w):Ee.set(S,D,F,z),Ae.viewport(I.copy(Ee).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(qe)},this.setScissor=function(S,D,F,z){S.isVector4?qe.set(S.x,S.y,S.z,S.w):qe.set(S,D,F,z),Ae.scissor(H.copy(qe).multiplyScalar(W).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(S){Ae.setScissorTest(mt=S)},this.setOpaqueSort=function(S){oe=S},this.setTransparentSort=function(S){pe=S},this.getClearColor=function(S){return S.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(S=!0,D=!0,F=!0){let z=0;if(S){let U=!1;if(P!==null){let te=P.texture.format;U=te===jf||te===qf||te===Xf}if(U){let te=P.texture.type,ue=te===is||te===Dr||te===jo||te===Ha||te===Vf||te===Wf,xe=Re.getClearColor(),ve=Re.getClearAlpha(),De=xe.r,ze=xe.g,ye=xe.b;ue?(g[0]=De,g[1]=ze,g[2]=ye,g[3]=ve,N.clearBufferuiv(N.COLOR,0,g)):(b[0]=De,b[1]=ze,b[2]=ye,b[3]=ve,N.clearBufferiv(N.COLOR,0,b))}else z|=N.COLOR_BUFFER_BIT}D&&(z|=N.DEPTH_BUFFER_BIT),F&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),me.dispose(),st.dispose(),Te.dispose(),_.dispose(),O.dispose(),q.dispose(),yt.dispose(),k.dispose(),Me.dispose(),V.dispose(),V.removeEventListener("sessionstart",xg),V.removeEventListener("sessionend",vg),gr.stop()};function K(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=wt.autoReset,D=ge.enabled,F=ge.autoUpdate,z=ge.needsUpdate,U=ge.type;ae(),wt.autoReset=S,ge.enabled=D,ge.autoUpdate=F,ge.needsUpdate=z,ge.type=U}function he(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Fe(S){let D=S.target;D.removeEventListener("dispose",Fe),Ft(D)}function Ft(S){hn(S),Te.remove(S)}function hn(S){let D=Te.get(S).programs;D!==void 0&&(D.forEach(function(F){Me.releaseProgram(F)}),S.isShaderMaterial&&Me.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,F,z,U,te){D===null&&(D=Pt);let ue=U.isMesh&&U.matrixWorld.determinant()<0,xe=pv(S,D,F,z,U);Ae.setMaterial(z,ue);let ve=F.index,De=1;if(z.wireframe===!0){if(ve=Q.getWireframeAttribute(F),ve===void 0)return;De=2}let ze=F.drawRange,ye=F.attributes.position,at=ze.start*De,_t=(ze.start+ze.count)*De;te!==null&&(at=Math.max(at,te.start*De),_t=Math.min(_t,(te.start+te.count)*De)),ve!==null?(at=Math.max(at,0),_t=Math.min(_t,ve.count)):ye!=null&&(at=Math.max(at,0),_t=Math.min(_t,ye.count));let St=_t-at;if(St<0||St===1/0)return;yt.setup(U,z,xe,F,ve);let An,ot=be;if(ve!==null&&(An=Y.get(ve),ot=nt,ot.setIndex(An)),U.isMesh)z.wireframe===!0?(Ae.setLineWidth(z.wireframeLinewidth*Gt()),ot.setMode(N.LINES)):ot.setMode(N.TRIANGLES);else if(U.isLine){let we=z.linewidth;we===void 0&&(we=1),Ae.setLineWidth(we*Gt()),U.isLineSegments?ot.setMode(N.LINES):U.isLineLoop?ot.setMode(N.LINE_LOOP):ot.setMode(N.LINE_STRIP)}else U.isPoints?ot.setMode(N.POINTS):U.isSprite&&ot.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ot.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ot.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let we=U._multiDrawStarts,Wi=U._multiDrawCounts,lt=U._multiDrawCount,ai=ve?Y.get(ve).bytesPerElement:1,sa=Te.get(z).currentProgram.getUniforms();for(let kn=0;kn<lt;kn++)sa.setValue(N,"_gl_DrawID",kn),ot.render(we[kn]/ai,Wi[kn])}else if(U.isInstancedMesh)ot.renderInstances(at,St,U.count);else if(F.isInstancedBufferGeometry){let we=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Wi=Math.min(F.instanceCount,we);ot.renderInstances(at,St,Wi)}else ot.render(at,St)};function ht(S,D,F){S.transparent===!0&&S.side===ui&&S.forceSinglePass===!1?(S.side=Rn,S.needsUpdate=!0,Zl(S,D,F),S.side=Oi,S.needsUpdate=!0,Zl(S,D,F),S.side=ui):Zl(S,D,F)}this.compile=function(S,D,F=null){F===null&&(F=S),f=st.get(F),f.init(D),x.push(f),F.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),S!==F&&S.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();let z=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let te=U.material;if(te)if(Array.isArray(te))for(let ue=0;ue<te.length;ue++){let xe=te[ue];ht(xe,F,U),z.add(xe)}else ht(te,F,U),z.add(te)}),x.pop(),f=null,z},this.compileAsync=function(S,D,F=null){let z=this.compile(S,D,F);return new Promise(U=>{function te(){if(z.forEach(function(ue){Te.get(ue).currentProgram.isReady()&&z.delete(ue)}),z.size===0){U(S);return}setTimeout(te,10)}et.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let ri=null;function Vi(S){ri&&ri(S)}function xg(){gr.stop()}function vg(){gr.start()}let gr=new Cb;gr.setAnimationLoop(Vi),typeof self<"u"&&gr.setContext(self),this.setAnimationLoop=function(S){ri=S,V.setAnimationLoop(S),S===null?gr.stop():gr.start()},V.addEventListener("sessionstart",xg),V.addEventListener("sessionend",vg),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(D),D=V.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,D,P),f=st.get(S,x.length),f.init(D),x.push(f),Ce.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),j.setFromProjectionMatrix(Ce),_e=this.localClippingEnabled,ie=ee.init(this.clippingPlanes,_e),m=me.get(S,y.length),m.init(),y.push(m),V.enabled===!0&&V.isPresenting===!0){let te=v.xr.getDepthSensingMesh();te!==null&&_u(te,D,-1/0,v.sortObjects)}_u(S,D,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(oe,pe),it=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,it&&Re.addToRenderList(m,S),this.info.render.frame++,ie===!0&&ee.beginShadows();let F=f.state.shadowsArray;ge.render(F,S,D),ie===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,U=m.transmissive;if(f.setupLights(),D.isArrayCamera){let te=D.cameras;if(U.length>0)for(let ue=0,xe=te.length;ue<xe;ue++){let ve=te[ue];_g(z,U,S,ve)}it&&Re.render(S);for(let ue=0,xe=te.length;ue<xe;ue++){let ve=te[ue];yg(m,S,ve,ve.viewport)}}else U.length>0&&_g(z,U,S,D),it&&Re.render(S),yg(m,S,D);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(v,S,D),yt.resetDefaultState(),E=-1,w=null,x.pop(),x.length>0?(f=x[x.length-1],ie===!0&&ee.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function _u(S,D,F,z){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)F=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||j.intersectsSprite(S)){z&&je.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ce);let ue=q.update(S),xe=S.material;xe.visible&&m.push(S,ue,xe,F,je.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||j.intersectsObject(S))){let ue=q.update(S),xe=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),je.copy(S.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),je.copy(ue.boundingSphere.center)),je.applyMatrix4(S.matrixWorld).applyMatrix4(Ce)),Array.isArray(xe)){let ve=ue.groups;for(let De=0,ze=ve.length;De<ze;De++){let ye=ve[De],at=xe[ye.materialIndex];at&&at.visible&&m.push(S,ue,at,F,je.z,ye)}}else xe.visible&&m.push(S,ue,xe,F,je.z,null)}}let te=S.children;for(let ue=0,xe=te.length;ue<xe;ue++)_u(te[ue],D,F,z)}function yg(S,D,F,z){let U=S.opaque,te=S.transmissive,ue=S.transparent;f.setupLightsView(F),ie===!0&&ee.setGlobalState(v.clippingPlanes,F),z&&Ae.viewport(I.copy(z)),U.length>0&&Jl(U,D,F),te.length>0&&Jl(te,D,F),ue.length>0&&Jl(ue,D,F),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function _g(S,D,F,z){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[z.id]===void 0&&(f.state.transmissionRenderTarget[z.id]=new an(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Hn:is,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let te=f.state.transmissionRenderTarget[z.id],ue=z.viewport||I;te.setSize(ue.z,ue.w);let xe=v.getRenderTarget();v.setRenderTarget(te),v.getClearColor($),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),it&&Re.render(F);let ve=v.toneMapping;v.toneMapping=Ns;let De=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),f.setupLightsView(z),ie===!0&&ee.setGlobalState(v.clippingPlanes,z),Jl(S,F,z),A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te),et.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let ye=0,at=D.length;ye<at;ye++){let _t=D[ye],St=_t.object,An=_t.geometry,ot=_t.material,we=_t.group;if(ot.side===ui&&St.layers.test(z.layers)){let Wi=ot.side;ot.side=Rn,ot.needsUpdate=!0,Mg(St,F,z,An,ot,we),ot.side=Wi,ot.needsUpdate=!0,ze=!0}}ze===!0&&(A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te))}v.setRenderTarget(xe),v.setClearColor($,Z),De!==void 0&&(z.viewport=De),v.toneMapping=ve}function Jl(S,D,F){let z=D.isScene===!0?D.overrideMaterial:null;for(let U=0,te=S.length;U<te;U++){let ue=S[U],xe=ue.object,ve=ue.geometry,De=z===null?ue.material:z,ze=ue.group;xe.layers.test(F.layers)&&Mg(xe,D,F,ve,De,ze)}}function Mg(S,D,F,z,U,te){S.onBeforeRender(v,D,F,z,U,te),S.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(v,D,F,z,S,te),U.transparent===!0&&U.side===ui&&U.forceSinglePass===!1?(U.side=Rn,U.needsUpdate=!0,v.renderBufferDirect(F,D,z,U,S,te),U.side=Oi,U.needsUpdate=!0,v.renderBufferDirect(F,D,z,U,S,te),U.side=ui):v.renderBufferDirect(F,D,z,U,S,te),S.onAfterRender(v,D,F,z,U,te)}function Zl(S,D,F){D.isScene!==!0&&(D=Pt);let z=Te.get(S),U=f.state.lights,te=f.state.shadowsArray,ue=U.state.version,xe=Me.getParameters(S,U.state,te,D,F),ve=Me.getProgramCacheKey(xe),De=z.programs;z.environment=S.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(S.isMeshStandardMaterial?O:_).get(S.envMap||z.environment),z.envMapRotation=z.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,De===void 0&&(S.addEventListener("dispose",Fe),De=new Map,z.programs=De);let ze=De.get(ve);if(ze!==void 0){if(z.currentProgram===ze&&z.lightsStateVersion===ue)return Sg(S,xe),ze}else xe.uniforms=Me.getUniforms(S),S.onBeforeCompile(xe,v),ze=Me.acquireProgram(xe,ve),De.set(ve,ze),z.uniforms=xe.uniforms;let ye=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ye.clippingPlanes=ee.uniform),Sg(S,xe),z.needsLights=gv(S),z.lightsStateVersion=ue,z.needsLights&&(ye.ambientLightColor.value=U.state.ambient,ye.lightProbe.value=U.state.probe,ye.directionalLights.value=U.state.directional,ye.directionalLightShadows.value=U.state.directionalShadow,ye.spotLights.value=U.state.spot,ye.spotLightShadows.value=U.state.spotShadow,ye.rectAreaLights.value=U.state.rectArea,ye.ltc_1.value=U.state.rectAreaLTC1,ye.ltc_2.value=U.state.rectAreaLTC2,ye.pointLights.value=U.state.point,ye.pointLightShadows.value=U.state.pointShadow,ye.hemisphereLights.value=U.state.hemi,ye.directionalShadowMap.value=U.state.directionalShadowMap,ye.directionalShadowMatrix.value=U.state.directionalShadowMatrix,ye.spotShadowMap.value=U.state.spotShadowMap,ye.spotLightMatrix.value=U.state.spotLightMatrix,ye.spotLightMap.value=U.state.spotLightMap,ye.pointShadowMap.value=U.state.pointShadowMap,ye.pointShadowMatrix.value=U.state.pointShadowMatrix),z.currentProgram=ze,z.uniformsList=null,ze}function wg(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=Oa.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function Sg(S,D){let F=Te.get(S);F.outputColorSpace=D.outputColorSpace,F.batching=D.batching,F.batchingColor=D.batchingColor,F.instancing=D.instancing,F.instancingColor=D.instancingColor,F.instancingMorph=D.instancingMorph,F.skinning=D.skinning,F.morphTargets=D.morphTargets,F.morphNormals=D.morphNormals,F.morphColors=D.morphColors,F.morphTargetsCount=D.morphTargetsCount,F.numClippingPlanes=D.numClippingPlanes,F.numIntersection=D.numClipIntersection,F.vertexAlphas=D.vertexAlphas,F.vertexTangents=D.vertexTangents,F.toneMapping=D.toneMapping}function pv(S,D,F,z,U){D.isScene!==!0&&(D=Pt),A.resetTextureUnits();let te=D.fog,ue=z.isMeshStandardMaterial?D.environment:null,xe=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:bn,ve=(z.isMeshStandardMaterial?O:_).get(z.envMap||ue),De=z.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,ze=!!F.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),ye=!!F.morphAttributes.position,at=!!F.morphAttributes.normal,_t=!!F.morphAttributes.color,St=Ns;z.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(St=v.toneMapping);let An=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ot=An!==void 0?An.length:0,we=Te.get(z),Wi=f.state.lights;if(ie===!0&&(_e===!0||S!==w)){let jn=S===w&&z.id===E;ee.setState(z,S,jn)}let lt=!1;z.version===we.__version?(we.needsLights&&we.lightsStateVersion!==Wi.state.version||we.outputColorSpace!==xe||U.isBatchedMesh&&we.batching===!1||!U.isBatchedMesh&&we.batching===!0||U.isBatchedMesh&&we.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&we.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&we.instancing===!1||!U.isInstancedMesh&&we.instancing===!0||U.isSkinnedMesh&&we.skinning===!1||!U.isSkinnedMesh&&we.skinning===!0||U.isInstancedMesh&&we.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&we.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&we.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&we.instancingMorph===!1&&U.morphTexture!==null||we.envMap!==ve||z.fog===!0&&we.fog!==te||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ee.numPlanes||we.numIntersection!==ee.numIntersection)||we.vertexAlphas!==De||we.vertexTangents!==ze||we.morphTargets!==ye||we.morphNormals!==at||we.morphColors!==_t||we.toneMapping!==St||we.morphTargetsCount!==ot)&&(lt=!0):(lt=!0,we.__version=z.version);let ai=we.currentProgram;lt===!0&&(ai=Zl(z,D,U));let sa=!1,kn=!1,vo=!1,Et=ai.getUniforms(),Ai=we.uniforms;if(Ae.useProgram(ai.program)&&(sa=!0,kn=!0,vo=!0),z.id!==E&&(E=z.id,kn=!0),sa||w!==S){Ae.buffers.depth.getReversed()?(le.copy(S.projectionMatrix),Xy(le),qy(le),Et.setValue(N,"projectionMatrix",le)):Et.setValue(N,"projectionMatrix",S.projectionMatrix),Et.setValue(N,"viewMatrix",S.matrixWorldInverse);let vs=Et.map.cameraPosition;vs!==void 0&&vs.setValue(N,Ne.setFromMatrixPosition(S.matrixWorld)),tt.logarithmicDepthBuffer&&Et.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Et.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),w!==S&&(w=S,kn=!0,vo=!0)}if(U.isSkinnedMesh){Et.setOptional(N,U,"bindMatrix"),Et.setOptional(N,U,"bindMatrixInverse");let jn=U.skeleton;jn&&(jn.boneTexture===null&&jn.computeBoneTexture(),Et.setValue(N,"boneTexture",jn.boneTexture,A))}U.isBatchedMesh&&(Et.setOptional(N,U,"batchingTexture"),Et.setValue(N,"batchingTexture",U._matricesTexture,A),Et.setOptional(N,U,"batchingIdTexture"),Et.setValue(N,"batchingIdTexture",U._indirectTexture,A),Et.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&Et.setValue(N,"batchingColorTexture",U._colorsTexture,A));let yo=F.morphAttributes;if((yo.position!==void 0||yo.normal!==void 0||yo.color!==void 0)&&Le.update(U,F,ai),(kn||we.receiveShadow!==U.receiveShadow)&&(we.receiveShadow=U.receiveShadow,Et.setValue(N,"receiveShadow",U.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Ai.envMap.value=ve,Ai.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&D.environment!==null&&(Ai.envMapIntensity.value=D.environmentIntensity),kn&&(Et.setValue(N,"toneMappingExposure",v.toneMappingExposure),we.needsLights&&mv(Ai,vo),te&&z.fog===!0&&ce.refreshFogUniforms(Ai,te),ce.refreshMaterialUniforms(Ai,z,W,ne,f.state.transmissionRenderTarget[S.id]),Oa.upload(N,wg(we),Ai,A)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Oa.upload(N,wg(we),Ai,A),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Et.setValue(N,"center",U.center),Et.setValue(N,"modelViewMatrix",U.modelViewMatrix),Et.setValue(N,"normalMatrix",U.normalMatrix),Et.setValue(N,"modelMatrix",U.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let jn=z.uniformsGroups;for(let vs=0,ys=jn.length;vs<ys;vs++){let Eg=jn[vs];k.update(Eg,ai),k.bind(Eg,ai)}}return ai}function mv(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function gv(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,D,F){Te.get(S.texture).__webglTexture=D,Te.get(S.depthTexture).__webglTexture=F;let z=Te.get(S);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=F===void 0,z.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,D){let F=Te.get(S);F.__webglFramebuffer=D,F.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,F=0){P=S,M=D,R=F;let z=!0,U=null,te=!1,ue=!1;if(S){let ve=Te.get(S);if(ve.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(N.FRAMEBUFFER,null),z=!1;else if(ve.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(ve.__hasExternalTextures)A.rebindTextures(S,Te.get(S.texture).__webglTexture,Te.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ye=S.depthTexture;if(ve.__boundDepthTexture!==ye){if(ye!==null&&Te.has(ye)&&(S.width!==ye.image.width||S.height!==ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}let De=S.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(ue=!0);let ze=Te.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ze[D])?U=ze[D][F]:U=ze[D],te=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?U=Te.get(S).__webglMultisampledFramebuffer:Array.isArray(ze)?U=ze[F]:U=ze,I.copy(S.viewport),H.copy(S.scissor),B=S.scissorTest}else I.copy(Ee).multiplyScalar(W).floor(),H.copy(qe).multiplyScalar(W).floor(),B=mt;if(Ae.bindFramebuffer(N.FRAMEBUFFER,U)&&z&&Ae.drawBuffers(S,U),Ae.viewport(I),Ae.scissor(H),Ae.setScissorTest(B),te){let ve=Te.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,ve.__webglTexture,F)}else if(ue){let ve=Te.get(S.texture),De=D||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,ve.__webglTexture,F||0,De)}E=-1},this.readRenderTargetPixels=function(S,D,F,z,U,te,ue){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ue!==void 0&&(xe=xe[ue]),xe){Ae.bindFramebuffer(N.FRAMEBUFFER,xe);try{let ve=S.texture,De=ve.format,ze=ve.type;if(!tt.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-z&&F>=0&&F<=S.height-U&&N.readPixels(D,F,z,U,Ge.convert(De),Ge.convert(ze),te)}finally{let ve=P!==null?Te.get(P).__webglFramebuffer:null;Ae.bindFramebuffer(N.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(S,D,F,z,U,te,ue){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ue!==void 0&&(xe=xe[ue]),xe){let ve=S.texture,De=ve.format,ze=ve.type;if(!tt.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=S.width-z&&F>=0&&F<=S.height-U){Ae.bindFramebuffer(N.FRAMEBUFFER,xe);let ye=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ye),N.bufferData(N.PIXEL_PACK_BUFFER,te.byteLength,N.STREAM_READ),N.readPixels(D,F,z,U,Ge.convert(De),Ge.convert(ze),0);let at=P!==null?Te.get(P).__webglFramebuffer:null;Ae.bindFramebuffer(N.FRAMEBUFFER,at);let _t=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await $y(N,_t,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ye),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,te),N.deleteBuffer(ye),N.deleteSync(_t),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,D=null,F=0){S.isTexture!==!0&&(Ho("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,S=arguments[1]);let z=Math.pow(2,-F),U=Math.floor(S.image.width*z),te=Math.floor(S.image.height*z),ue=D!==null?D.x:0,xe=D!==null?D.y:0;A.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,F,0,0,ue,xe,U,te),Ae.unbindTexture()},this.copyTextureToTexture=function(S,D,F=null,z=null,U=0){S.isTexture!==!0&&(Ho("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,S=arguments[1],D=arguments[2],U=arguments[3]||0,F=null);let te,ue,xe,ve,De,ze,ye,at,_t,St=S.isCompressedTexture?S.mipmaps[U]:S.image;F!==null?(te=F.max.x-F.min.x,ue=F.max.y-F.min.y,xe=F.isBox3?F.max.z-F.min.z:1,ve=F.min.x,De=F.min.y,ze=F.isBox3?F.min.z:0):(te=St.width,ue=St.height,xe=St.depth||1,ve=0,De=0,ze=0),z!==null?(ye=z.x,at=z.y,_t=z.z):(ye=0,at=0,_t=0);let An=Ge.convert(D.format),ot=Ge.convert(D.type),we;D.isData3DTexture?(A.setTexture3D(D,0),we=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(A.setTexture2DArray(D,0),we=N.TEXTURE_2D_ARRAY):(A.setTexture2D(D,0),we=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let Wi=N.getParameter(N.UNPACK_ROW_LENGTH),lt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ai=N.getParameter(N.UNPACK_SKIP_PIXELS),sa=N.getParameter(N.UNPACK_SKIP_ROWS),kn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,St.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,St.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ve),N.pixelStorei(N.UNPACK_SKIP_ROWS,De),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ze);let vo=S.isDataArrayTexture||S.isData3DTexture,Et=D.isDataArrayTexture||D.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Ai=Te.get(S),yo=Te.get(D),jn=Te.get(Ai.__renderTarget),vs=Te.get(yo.__renderTarget);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,jn.__webglFramebuffer),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,vs.__webglFramebuffer);for(let ys=0;ys<xe;ys++)vo&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Te.get(S).__webglTexture,U,ze+ys),S.isDepthTexture?(Et&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Te.get(D).__webglTexture,U,_t+ys),N.blitFramebuffer(ve,De,te,ue,ye,at,te,ue,N.DEPTH_BUFFER_BIT,N.NEAREST)):Et?N.copyTexSubImage3D(we,U,ye,at,_t+ys,ve,De,te,ue):N.copyTexSubImage2D(we,U,ye,at,_t+ys,ve,De,te,ue);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Et?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(we,U,ye,at,_t,te,ue,xe,An,ot,St.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(we,U,ye,at,_t,te,ue,xe,An,St.data):N.texSubImage3D(we,U,ye,at,_t,te,ue,xe,An,ot,St):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,ye,at,te,ue,An,ot,St.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,ye,at,St.width,St.height,An,St.data):N.texSubImage2D(N.TEXTURE_2D,U,ye,at,te,ue,An,ot,St);N.pixelStorei(N.UNPACK_ROW_LENGTH,Wi),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,lt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ai),N.pixelStorei(N.UNPACK_SKIP_ROWS,sa),N.pixelStorei(N.UNPACK_SKIP_IMAGES,kn),U===0&&D.generateMipmaps&&N.generateMipmap(we),Ae.unbindTexture()},this.copyTextureToTexture3D=function(S,D,F=null,z=null,U=0){return S.isTexture!==!0&&(Ho("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,z=arguments[1]||null,S=arguments[2],D=arguments[3],U=arguments[4]||0),Ho('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,D,F,z,U)},this.initRenderTarget=function(S){Te.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Ae.unbindTexture()},this.resetState=function(){M=0,R=0,P=null,Ae.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};var nh=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new se(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ih=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nf,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mn=new L,Qo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ut(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=di(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),s=ut(s,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var W0=new L,$0=new rt,X0=new rt,BS=new L,q0=new Pe,kc=new L,pd=new Fn,j0=new Pe,md=new Ur,sh=class extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kg,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new kt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,kc),this.boundingBox.expandByPoint(kc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,kc),this.boundingSphere.expandByPoint(kc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pd.copy(this.boundingSphere),pd.applyMatrix4(s),e.ray.intersectsSphere(pd)!==!1&&(j0.copy(s).invert(),md.copy(e.ray).applyMatrix4(j0),!(this.boundingBox!==null&&md.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,md)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kg?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===py?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;$0.fromBufferAttribute(s.attributes.skinIndex,e),X0.fromBufferAttribute(s.attributes.skinWeight,e),W0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=X0.getComponent(r);if(a!==0){let o=$0.getComponent(r);q0.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(BS.copy(W0).applyMatrix4(q0),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},el=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},rh=class extends en{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Qt,h=Qt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Y0=new Pe,HS=new Pe,ah=class n{constructor(e=[],t=[]){this.uuid=pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Pe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:HS;Y0.multiplyMatrices(o,t[r]),Y0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new rh(t,e,e,Kn,fi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new el),this.bones.push(a),this.boneInverses.push(new Pe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Fi=class extends Lt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Pa=new Pe,K0=new Pe,Dc=[],J0=new kt,GS=new Pe,Oo=new Ke,Fo=new Fn,Sn=class extends Ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,GS)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Pa),J0.copy(e.boundingBox).applyMatrix4(Pa),this.boundingBox.union(J0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Pa),Fo.copy(e.boundingSphere).applyMatrix4(Pa),this.boundingSphere.union(Fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(i),e.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pa),K0.multiplyMatrices(i,Pa),Oo.matrixWorld=K0,Oo.raycast(e,Dc);for(let a=0,o=Dc.length;a<o;a++){let l=Dc[a];l.instanceId=r,l.object=this,t.push(l)}Dc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new rh(new Float32Array(s*this.count),s,this.count,$f,fi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Or=class extends Cn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},oh=new L,lh=new L,Z0=new Pe,zo=new Ur,Uc=new Fn,gd=new L,Q0=new L,Fs=class extends Dt{constructor(e=new Ut,t=new Or){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)oh.fromBufferAttribute(t,s-1),lh.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=oh.distanceTo(lh);e.setAttribute("lineDistance",new vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Uc.copy(i.boundingSphere),Uc.applyMatrix4(s),Uc.radius+=r,e.ray.intersectsSphere(Uc)===!1)return;Z0.copy(s).invert(),zo.copy(e.ray).applyMatrix4(Z0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=c){let f=h.getX(b),y=h.getX(b+1),x=Nc(this,e,zo,l,f,y);x&&t.push(x)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(p),f=Nc(this,e,zo,l,b,m);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=c){let f=Nc(this,e,zo,l,b,b+1);f&&t.push(f)}if(this.isLineLoop){let b=Nc(this,e,zo,l,g-1,p);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nc(n,e,t,i,s,r){let a=n.geometry.attributes.position;if(oh.fromBufferAttribute(a,s),lh.fromBufferAttribute(a,r),t.distanceSqToSegment(oh,lh,gd,Q0)>i)return;gd.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(gd);if(!(l<e.near||l>e.far))return{distance:l,point:Q0.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var eb=new L,tb=new L,ch=class extends Fs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)eb.fromBufferAttribute(t,s),tb.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+eb.distanceTo(tb);e.setAttribute("lineDistance",new vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},hh=class extends Fs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},tl=class extends Cn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nb=new Pe,yf=new Ur,Oc=new Fn,Fc=new L,uh=class extends Dt{constructor(e=new Ut,t=new tl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oc.copy(i.boundingSphere),Oc.applyMatrix4(s),Oc.radius+=r,e.ray.intersectsSphere(Oc)===!1)return;nb.copy(s).invert(),yf.copy(e.ray).applyMatrix4(nb);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,b=p;g<b;g++){let m=c.getX(g);Fc.fromBufferAttribute(u,m),ib(Fc,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,b=p;g<b;g++)Fc.fromBufferAttribute(u,g),ib(Fc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ib(n,e,t,i,s,r,a){let o=yf.distanceSqToPoint(n);if(o<t){let l=new L;yf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var nl=class extends en{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qa=class n extends Ut{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new L,h=new Se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},il=class n extends Ut{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,b=[],m=i/2,f=0;y(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(p,2));function y(){let v=new L,T=new L,M=0,R=(t-e)/i;for(let P=0;P<=r;P++){let E=[],w=P/r,I=w*(t-e)+e;for(let H=0;H<=s;H++){let B=H/s,$=B*l+o,Z=Math.sin($),X=Math.cos($);T.x=I*Z,T.y=-w*i+m,T.z=I*X,u.push(T.x,T.y,T.z),v.set(Z,R,X).normalize(),d.push(v.x,v.y,v.z),p.push(B,1-w),E.push(g++)}b.push(E)}for(let P=0;P<s;P++)for(let E=0;E<r;E++){let w=b[E][P],I=b[E+1][P],H=b[E+1][P+1],B=b[E][P+1];(e>0||E!==0)&&(h.push(w,I,B),M+=3),(t>0||E!==r-1)&&(h.push(I,H,B),M+=3)}c.addGroup(f,M,0),f+=M}function x(v){let T=g,M=new Se,R=new L,P=0,E=v===!0?e:t,w=v===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*w,0),d.push(0,w,0),p.push(.5,.5),g++;let I=g;for(let H=0;H<=s;H++){let $=H/s*l+o,Z=Math.cos($),X=Math.sin($);R.x=E*X,R.y=m*w,R.z=E*Z,u.push(R.x,R.y,R.z),d.push(0,w,0),M.x=Z*.5+.5,M.y=X*.5*w+.5,p.push(M.x,M.y),g++}for(let H=0;H<s;H++){let B=T+H,$=I+H;v===!0?h.push($,$+1,B):h.push($+1,$,B),P+=3}c.addGroup(f,P,v===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},dh=class n extends il{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var sl=class n extends Ut{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new L,g=new Se;for(let b=0;b<=s;b++){for(let m=0;m<=i;m++){let f=r+m/i*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let b=0;b<s;b++){let m=b*(i+1);for(let f=0;f<i;f++){let y=f+m,x=y,v=y+i+1,T=y+i+2,M=y+1;o.push(x,v,M),o.push(v,T,M)}}this.setIndex(o),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Fr=class n extends Ut{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,p=[],g=[],b=[],m=[];for(let f=0;f<=i;f++){let y=[],x=f/i,v=0;f===0&&a===0?v=.5/t:f===i&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let M=T/t;u.x=-e*Math.cos(s+M*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(s+M*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(M+v,1-x),y.push(c++)}h.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){let x=h[f][y+1],v=h[f][y],T=h[f+1][y],M=h[f+1][y+1];(f!==0||a>0)&&p.push(x,v,M),(f!==i-1||l<Math.PI)&&p.push(v,T,M)}this.setIndex(p),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(b,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fh=class extends zt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},ja=class extends Cn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kf,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bn=class extends ja{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ya=class extends Cn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kf,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function zc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function VS(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function WS(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function sb(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=n[o+l]}return s}function Db(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var zs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_f=class extends zs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:La,endingEnd:La}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ka:r=e,o=2*t-i;break;case $c:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ka:a=e,l=2*i-t;break;case $c:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),b=g*g,m=b*g,f=-d*m+2*d*b-d*g,y=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*g+1,x=(-1-p)*m+(1.5+p)*b+.5*g,v=p*m-p*b;for(let T=0;T!==o;++T)r[T]=f*a[h+T]+y*a[c+T]+x*a[l+T]+v*a[u+T];return r}},ph=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Mf=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zc(t,this.TimeBufferType),this.values=zc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:zc(e.times,Array),values:zc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Mf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _f(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Va:t=this.InterpolantFactoryMethodDiscrete;break;case Wa:t=this.InterpolantFactoryMethodLinear;break;case Hu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Hu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&VS(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Hu,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let b=t[u+g];if(b!==t[d+g]||b!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Wa;var Bs=class extends Jn{constructor(e,t,i){super(e,t,i)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Va;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends Jn{};mh.prototype.ValueTypeName="color";var as=class extends Jn{};as.prototype.ValueTypeName="number";var wf=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},os=class extends Jn{InterpolantFactoryMethodLinear(e){return new wf(this.times,this.values,this.getValueSize(),e)}};os.prototype.ValueTypeName="quaternion";os.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends Jn{constructor(e,t,i){super(e,t,i)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Va;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Jn{};ls.prototype.ValueTypeName="vector";var Ka=class{constructor(e="",t=-1,i=[],s=Yf){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=pi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(XS(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=i.length;r!==a;++r)t.push(Jn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=WS(l);l=sb(l,1,h),c=sb(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new as(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,d,p,g,b){if(p.length!==0){let m=[],f=[];Db(p,m,f,g),m.length!==0&&b.push(new u(d,m,f))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let b=0;b<d[g].morphTargets.length;b++)p[d[g].morphTargets[b]]=-1;for(let b in p){let m=[],f=[];for(let y=0;y!==d[g].morphTargets.length;++y){let x=d[g];m.push(x.time),f.push(x.morphTarget===b?1:0)}s.push(new as(".morphTargetInfluence["+b+"]",m,f))}l=p.length*a}else{let p=".bones["+t[u].name+"]";i(ls,p+".position",d,"pos",s),i(os,p+".quaternion",d,"rot",s),i(ls,p+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function $S(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return as;case"vector":case"vector2":case"vector3":case"vector4":return ls;case"color":return mh;case"quaternion":return os;case"bool":case"boolean":return Bs;case"string":return Hs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function XS(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=$S(n.type);if(n.times===void 0){let t=[],i=[];Db(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Ds={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Sf=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},qS=new Sf,cs=class{constructor(e){this.manager=e!==void 0?e:qS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};cs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji={},Ef=class extends Error{constructor(e,t){super(e),this.response=t}},rl=class extends cs{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ds.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ji[e]!==void 0){Ji[e].push({onLoad:t,onProgress:i,onError:s});return}Ji[e]=[],Ji[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ji[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,b=0,m=new ReadableStream({start(f){y();function y(){u.read().then(({done:x,value:v})=>{if(x)f.close();else{b+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:p});for(let M=0,R=h.length;M<R;M++){let P=h[M];P.onProgress&&P.onProgress(T)}f.enqueue(v),y()}},x=>{f.error(x)})}}});return new Response(m)}else throw new Ef(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Ds.add(e,c);let h=Ji[e];delete Ji[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Ji[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ji[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Tf=class extends cs{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ds.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Yo("img");function l(){h(),Ds.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Gs=class extends cs{constructor(e){super(e)}load(e,t,i,s){let r=new en,a=new Tf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ja=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},gh=class extends Ja{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},bd=new Pe,rb=new L,ab=new L,al=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jo,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;rb.setFromMatrixPosition(e.matrixWorld),t.position.copy(rb),ab.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ab),t.updateMatrixWorld(),bd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bd),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Af=class extends al{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=$a*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},bh=class extends Ja{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Af}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ob=new Pe,Bo=new L,xd=new L,Rf=class extends al{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Bo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Bo),xd.copy(i.position),xd.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(xd),i.updateMatrixWorld(),s.makeTranslation(-Bo.x,-Bo.y,-Bo.z),ob.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ob)}},zr=class extends Ja{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Rf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Cf=class extends al{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Za=class extends Ja{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new Cf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},xh=class extends Ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var vh=class extends cs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ds.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ds.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ds.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ds.add(e,l),r.manager.itemStart(e)}};var yh=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lb(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=lb();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function lb(){return performance.now()}var Pf=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){gn.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let a=this._workIndex*r;gn.multiplyQuaternionsFlat(e,a,e,t,e,i),gn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[i+o]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[i+a]*s}}},Qf="\\[\\]\\.:\\/",jS=new RegExp("["+Qf+"]","g"),ep="[^"+Qf+"]",YS="[^"+Qf.replace("\\.","")+"]",KS=/((?:WC+[\/:])*)/.source.replace("WC",ep),JS=/(WCOD+)?/.source.replace("WCOD",YS),ZS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ep),QS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ep),eE=new RegExp("^"+KS+JS+ZS+QS+"$"),tE=["material","materials","bones","map"],If=class{constructor(e,t,i){let s=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jS,"")}static parseTrackName(e){let t=eE.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);tE.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=If;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lf=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:La,endingEnd:La};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=my,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case by:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Yf:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,a=i===gy;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===wh){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=ka,s.endingEnd=ka):(e?s.endingStart=this.zeroSlopeAtStart?ka:La:s.endingStart=$c,t?s.endingEnd=this.zeroSlopeAtEnd?ka:La:s.endingEnd=$c)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=i,this}},nE=new Float32Array(1),ol=class extends ss{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=s[u],p=d.name,g=h[p];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,p));continue}let b=t&&t._propertyBindings[u].binding.parsedPath;g=new Pf(xt.create(i,p,b),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,p),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new ph(new Float32Array(2),new Float32Array(2),1,nE),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Ka.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=Yf),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Lf(this,a,t,i);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Ka.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a in i){let o=i[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var cb=new Pe,_h=class{constructor(e,t,i=0,s=1/0){this.ray=new Ur(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ko,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cb.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cb),this}intersectObject(e,t=!0,i=[]){return kf(e,this,i,t),i.sort(hb),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)kf(e[s],this,i,t);return i.sort(hb),i}};function hb(n,e){return n.distance-e.distance}function kf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)kf(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ah={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Gn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iE=new Os(-1,1,1,-1,0,1),tp=class extends Ut{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}},sE=new tp,$s=class{constructor(e){this._mesh=new Ke(sE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var eo=class extends Gn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof zt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ws.clone(e.uniforms),this.material=new zt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new $s(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var hl=class extends Gn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Rh=class extends Gn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ch=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Se);this._width=i.width,this._height=i.height,t=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new eo(Ah),this.copyPass.material.blending=Ni,this.clock=new yh}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}hl!==void 0&&(a instanceof hl?i=!0:a instanceof Rh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ph=class extends Gn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new se}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Nb={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new se(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var to=class n extends Gn{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Se(e.x,e.y):new Se(256,256),this.clearColor=new se(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new an(r,a,{type:Hn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new an(r,a,{type:Hn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new an(r,a,{type:Hn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=Nb;this.highPassUniforms=Ws.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new zt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Se(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ah;this.copyUniforms=Ws.clone(h.uniforms),this.blendMaterial=new zt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:kr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new se,this.oldClearAlpha=1,this.basic=new on,this.fsQuad=new $s(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Se(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new zt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Se(.5,.5)},direction:{value:new Se(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new zt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};to.BlurDirectionX=new Se(1,0);to.BlurDirectionY=new Se(0,1);var Ob={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ih=class extends Gn{constructor(){super();let e=Ob;this.uniforms=Ws.clone(e.uniforms),this.material=new fh({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new $s(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Xe.getTransfer(this._outputColorSpace)===ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Nf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Of?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ff?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ll?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Bf&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Fb={holy:{x:0,y:0,w:256,h:144,c:8,n:9,f:18},boom:{x:0,y:288,w:128,h:128,c:13,n:13,f:18},raise:{x:0,y:416,w:64,h:128,c:24,n:24,f:18},imp_y:{x:0,y:544,w:96,h:96,c:7,n:7,f:24},imp_b:{x:672,y:544,w:96,h:96,c:10,n:10,f:24},imp_o:{x:0,y:640,w:96,h:96,c:7,n:7,f:24},goo:{x:672,y:640,w:96,h:96,c:8,n:8,f:20},skull:{x:0,y:736,w:64,h:64,c:12,n:12,f:18},dust:{x:768,y:736,w:64,h:64,c:10,n:10,f:20},boom_s:{x:1408,y:736,w:64,h:64,c:8,n:8,f:20},zap:{x:0,y:800,w:64,h:64,c:9,n:9,f:20},heal:{x:576,y:800,w:64,h:64,c:18,n:18,f:20},spark_b:{x:0,y:864,w:64,h:64,c:14,n:14,f:20}};function np(n,e){if(e===Mb)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===cl||e===Sh){let t=n.getIndex();if(t===null){let a=[],o=n.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===cl)for(let a=1;a<=i;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Lh=class extends cs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new cp(t)}),this.register(function(t){return new hp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new wp(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Vs.extractUrlBase(e);a=Vs.resolveURL(c,this.path)}else a=Vs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new rl(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Vb){try{a[Ye.KHR_BINARY_GLTF]=new Sp(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ip(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ye.KHR_MATERIALS_UNLIT:a[u]=new op;break;case Ye.KHR_DRACO_MESH_COMPRESSION:a[u]=new Ep(r,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:a[u]=new Tp;break;case Ye.KHR_MESH_QUANTIZATION:a[u]=new Ap;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function rE(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ap=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new se(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],bn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Za(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zr(h),c.distance=u;break;case"spot":c=new bh(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,hs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},op=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return on}extendParams(e,t,i){let s=[];e.color=new se(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],bn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(s)}},lp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},cp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Se(o,o)}return Promise.all(r)}},hp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},up=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},dp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new se(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],bn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,It)),a.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},fp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},pp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new se().setRGB(o[0],o[1],o[2],bn),Promise.all(r)}},mp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},gp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new se().setRGB(o[0],o[1],o[2],bn),a.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,It)),Promise.all(r)}},bp=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},xp=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},vp=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},yp=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},_p=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Mp=class{constructor(e){this.name=Ye.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,s.mode,s.filter),p})})}else return null}},wp=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==Zn.TRIANGLES&&c.mode!==Zn.TRIANGLE_STRIP&&c.mode!==Zn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let g of u){let b=new Pe,m=new L,f=new gn,y=new L(1,1,1),x=new Sn(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),x.setMatrixAt(v,b.compose(m,f,y));for(let v in l)if(v==="_COLOR_0"){let T=l[v];x.instanceColor=new Fi(T.array,T.itemSize,T.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);Dt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),p.push(x)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Vb="glTF",ul=12,zb={JSON:1313821514,BIN:5130562},Sp=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ul),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vb)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ul,r=new DataView(e,ul),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===zb.JSON){let c=new Uint8Array(e,ul+a,o);this.content=i.decode(c)}else if(l===zb.BIN){let c=ul+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ep=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Cp[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Cp[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[e.attributes[h]],p=no[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(p){for(let g in p.attributes){let b=p.attributes[g],m=l[g];m!==void 0&&(b.normalized=m)}u(p)},o,c,bn,d)})})}},Tp=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ap=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},kh=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(i-t)/h,d=u*u,p=d*u,g=e*c,b=g-c,m=-2*p+3*d,f=p-d,y=1-m,x=f-d+u;for(let v=0;v!==o;v++){let T=a[b+v+o],M=a[b+v+l]*h,R=a[g+v+o],P=a[g+v]*h;r[v]=y*T+x*M+m*R+f*P}return r}},aE=new gn,Rp=class extends kh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return aE.fromArray(r).normalize().toArray(r),r}},Zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},no={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bb={9728:Qt,9729:mn,9984:Hf,9985:Vo,9986:Ia,9987:Ui},Hb={33071:Qi,33648:qo,10497:ns},ip={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Cp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},oE={CUBICSPLINE:void 0,LINEAR:Wa,STEP:Va},sp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lE(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ja({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Oi})),n.DefaultMaterial}function Br(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function hs(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function cE(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function hE(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function uE(n){let e,t=n.extensions&&n.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+rp(t.attributes):e=n.indices+":"+rp(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+rp(n.targets[i]);return e}function rp(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Pp(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function dE(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var fE=new Pe,Ip=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new rE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?this.textureLoader=new Gs(this.options.manager):this.textureLoader=new vh(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new rl(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Br(r,o,s),hs(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(Vs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=ip[s.type],o=no[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Lt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=ip[s.type],c=no[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,p=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,m;if(p&&p!==u){let f=Math.floor(d/p),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count,x=t.cache.get(y);x||(b=new c(o,f*p,s.count*p/h),x=new Zo(b,p/h),t.cache.add(y,x)),m=new Qo(x,l,d%p/h,g)}else o===null?b=new c(s.count*l):b=new c(o,d,s.count*l),m=new Lt(b,l,g);if(s.sparse!==void 0){let f=ip.SCALAR,y=no[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,T=new y(a[1],x,s.sparse.count*f),M=new c(a[2],v,s.sparse.count*l);o!==null&&(m=new Lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,P=T.length;R<P;R++){let E=T[R];if(m.setX(E,M[R*l]),l>=2&&m.setY(E,M[R*l+1]),l>=3&&m.setZ(E,M[R*l+2]),l>=4&&m.setW(E,M[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Bb[d.magFilter]||mn,h.minFilter=Bb[d.minFilter]||Ui,h.wrapS=Hb[d.wrapS]||ns,h.wrapT=Hb[d.wrapT]||ns,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qt&&h.minFilter!==mn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(b){let m=new en(b);m.needsUpdate=!0,d(m)}),t.load(Vs.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),hs(u,a),u.userData.mimeType=a.mimeType||dE(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new tl,Cn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Or,Cn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return ja}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Ye.KHR_MATERIALS_UNLIT]){let u=s[Ye.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new se(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],bn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,It)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ui);let h=r.alphaMode||sp.OPAQUE;if(h===sp.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===sp.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==on&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Se(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==on&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==on){let u=r.emissiveFactor;o.emissive=new se().setRGB(u[0],u[1],u[2],bn)}return r.emissiveTexture!==void 0&&a!==on&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,It)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),hs(u,r),t.associations.set(u,{materials:e}),r.extensions&&Br(s,u,r),u})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Gb(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=uE(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Gb(new Ut,c,t),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?lE(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let b=h[p],m=a[p],f,y=c[p];if(m.mode===Zn.TRIANGLES||m.mode===Zn.TRIANGLE_STRIP||m.mode===Zn.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new sh(b,y):new Ke(b,y),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===Zn.TRIANGLE_STRIP?f.geometry=np(f.geometry,Sh):m.mode===Zn.TRIANGLE_FAN&&(f.geometry=np(f.geometry,cl));else if(m.mode===Zn.LINES)f=new ch(b,y);else if(m.mode===Zn.LINE_STRIP)f=new Fs(b,y);else if(m.mode===Zn.LINE_LOOP)f=new hh(b,y);else if(m.mode===Zn.POINTS)f=new uh(b,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&hE(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),hs(f,r),m.extensions&&Br(s,f,m),t.assignFinalMaterial(f),u.push(f)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&Br(s,u[0],r),u[0];let d=new Rt;r.extensions&&Br(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new qt(Eb.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Os(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),hs(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Pe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ah(o,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let p=s.channels[u],g=s.samplers[p.sampler],b=p.target,m=b.node,f=s.parameters!==void 0?s.parameters[g.input]:g.input,y=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],g=u[2],b=u[3],m=u[4],f=[];for(let y=0,x=d.length;y<x;y++){let v=d[y],T=p[y],M=g[y],R=b[y],P=m[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let E=i._createAnimationTracks(v,T,M,R,P);if(E)for(let w=0;w<E.length;w++)f.push(E[w])}return new Ka(r,void 0,f)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,fE)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new el:c.length>1?h=new Rt:c.length===1?h=c[0]:h=new Dt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),hs(h,r),r.extensions&&Br(i,h,r),r.matrix!==void 0){let u=new Pe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Rt;i.name&&(r.name=s.createUniqueName(i.name)),hs(r,i),i.extensions&&Br(t,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of s.associations)(d instanceof Cn||d instanceof en)&&u.set(d,p);return h.traverse(d=>{let p=s.associations.get(d);p!=null&&u.set(d,p)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];Xs[r.path]===Xs.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Xs[r.path]){case Xs.weights:c=as;break;case Xs.rotation:c=os;break;case Xs.position:case Xs.scale:c=ls;break;default:i.itemSize===1?c=as:c=ls;break}let h=s.interpolation!==void 0?oE[s.interpolation]:Wa,u=this._getArrayFromAccessor(i);for(let d=0,p=l.length;d<p;d++){let g=new c(l[d]+"."+Xs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Pp(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof os?Rp:kh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function pE(n,e,t){let i=e.attributes,s=new kt;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){let h=Pp(no[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,l=new L;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let b=Pp(no[d.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new Fn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function Gb(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(let a in i){let o=Cp[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return Xe.workingColorSpace!==bn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),hs(n,e),pE(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?cE(n,e.targets,t):n})}var Wb=(function(){"use strict";var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:n,r,a=WebAssembly.instantiate(o(s),{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var y=new Uint8Array(f.length),x=0;x<f.length;++x){var v=f.charCodeAt(x);y[x]=v>96?v-97:v>64?v-39:v+4}for(var T=0,x=0;x<f.length;++x)y[T++]=y[x]<60?i[y[x]]:(y[x]-60)*64+y[++x];return y.buffer.slice(0,T)}function l(f,y,x,v,T,M){var R=r.exports.sbrk,P=x+3&-4,E=R(P*v),w=R(T.length),I=new Uint8Array(r.exports.memory.buffer);I.set(T,w);var H=f(E,x,v,w,T.length);if(H==0&&M&&M(E,P,v),y.set(I.subarray(E,E+x*v)),R(E-R(0)),H!=0)throw new Error("Malformed buffer data: "+H)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(f){var y={object:new Worker(f),pending:0,requests:{}};return y.object.onmessage=function(x){var v=x.data;y.pending-=v.count,y.requests[v.id][v.action](v.value),delete y.requests[v.id]},y}function g(f){for(var y="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+l.toString()+m.toString(),x=new Blob([y],{type:"text/javascript"}),v=URL.createObjectURL(x),T=0;T<f;++T)u[T]=p(v);URL.revokeObjectURL(v)}function b(f,y,x,v,T){for(var M=u[0],R=1;R<u.length;++R)u[R].pending<M.pending&&(M=u[R]);return new Promise(function(P,E){var w=new Uint8Array(x),I=d++;M.pending+=f,M.requests[I]={resolve:P,reject:E},M.object.postMessage({id:I,count:f,size:y,source:w,mode:v,filter:T},[w.buffer])})}function m(f){a.then(function(){var y=f.data;try{var x=new Uint8Array(y.count*y.size);l(r.exports[y.mode],x,y.count,y.size,y.source,r.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:x},[x.buffer])}catch(v){self.postMessage({id:y.id,count:y.count,action:"reject",value:v})}})}return{ready:a,supported:!0,useWorkers:function(f){g(f)},decodeVertexBuffer:function(f,y,x,v,T){l(r.exports.meshopt_decodeVertexBuffer,f,y,x,v,r.exports[c[T]])},decodeIndexBuffer:function(f,y,x,v){l(r.exports.meshopt_decodeIndexBuffer,f,y,x,v)},decodeIndexSequence:function(f,y,x,v){l(r.exports.meshopt_decodeIndexSequence,f,y,x,v)},decodeGltfBuffer:function(f,y,x,v,T,M){l(r.exports[h[T]],f,y,x,v,r.exports[c[M]])},decodeGltfBufferAsync:function(f,y,x,v,T){return u.length>0?b(f,y,x,h[v],c[T]):a.then(function(){var M=new Uint8Array(f*y);return l(r.exports[h[v]],M,f,y,x,r.exports[c[T]]),M})}}})();function Lp(n){let e=new Map,t=new Map,i=n.clone();return $b(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function $b(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)$b(n.children[i],e.children[i],t)}var gE="assets/models/",Np=new Lh;Np.setMeshoptDecoder(Wb);var tn={},Xb=!0,bE=["anim_medium","anim_large","anim_ual","weapons","env","nature","mon_ghost"],qb=new Set(["imp","puglin"]),xE=new Set(["blackknight","frostgolem","monstrosity","skeleton_golem"]),vE=n=>new Promise(e=>{let t=window.__HF_MODELS&&window.__HF_MODELS[n];if(!t){e(!1);return}let i=atob(t),s=new Uint8Array(i.length);for(let r=0;r<i.length;r++)s[r]=i.charCodeAt(r);Np.parse(s.buffer,"",r=>{tn[n]=r,delete window.__HF_MODELS[n],e(!0)},()=>e(!1))}),yE=n=>new Promise(e=>{let t=document.createElement("script");t.src=n,t.onload=e,t.onerror=e,document.head.appendChild(t)}),kp={};function Yb(n,e){if(tn[n])return Promise.resolve(!0);if(kp[n])return kp[n];let t=async()=>(window.__HF_MODELS=window.__HF_MODELS||{},window.__HF_MODELS[n]||await yE(e),vE(n));return kp[n]=Xb?new Promise(i=>Np.load(gE+n+".glb",s=>{tn[n]=s,i(!0)},void 0,()=>{Xb=!1,t().then(i)})):t()}var Dp=null;function dl(){return Dp||(Dp=Promise.all(bE.map(n=>Yb(n,"assets/models.js"))).then(n=>{for(let e of["anim_medium","anim_large"])if(tn[e])for(let t of tn[e].animations)for(let i of t.tracks)i.name=i.name.replace(/_\d+(?=\.)/,"");return n.every(Boolean)})),Dp}var Kb=n=>Yb("c_"+n,`assets/m/c_${n}.js`),Hr=n=>!!tn["c_"+n];var Op=n=>n;function Jb(n){Op=n}var Nh=n=>(n.map&&(n.map.anisotropy=4),n.alphaTest===0&&n.transparent&&n.map&&(n.alphaTest=.45,n.transparent=!1),n.metalness=0,Op(n)),Zb=n=>tn.env&&tn.env.scene.getObjectByName(n)||tn.nature&&tn.nature.scene.getObjectByName(n)||null;function us(n){let e=Zb(n);if(!e)return null;let t=e.clone(!0);return t.position.set(0,0,0),t.rotation.set(0,0,0),t.scale.set(1,1,1),t.traverse(i=>{i.isMesh&&(Nh(i.material),i.castShadow=!0,i.receiveShadow=!0)}),t}var Dh={};function Qb(n){if(Dh[n]!==void 0)return Dh[n];let e=Zb(n);if(!e)return Dh[n]=null;e.updateMatrixWorld(!0);let t=new Pe().copy(e.matrixWorld).invert(),i=[],s=new kt,r=a=>{let o=new Ut;for(let[l,c]of Object.entries(a.attributes))if(l==="position"||l==="normal"){let h=new Float32Array(c.count*3);for(let u=0;u<c.count;u++)h[u*3]=c.getX(u),h[u*3+1]=c.getY(u),h[u*3+2]=c.getZ(u);o.setAttribute(l,new Lt(h,3))}else o.setAttribute(l,c);return a.index&&o.setIndex(a.index),o};return e.traverse(a=>{if(a.isMesh){let o=new Pe().multiplyMatrices(t,a.matrixWorld),l=r(a.geometry).applyMatrix4(o);l.computeBoundingBox(),s.union(l.boundingBox),i.push({geometry:l,material:Nh(a.material)})}}),i.h=s.max.y-s.min.y,i.w=Math.max(s.max.x-s.min.x,s.max.z-s.min.z),i.minY=s.min.y,Dh[n]=i}var _E={idle:["Idle_A","Idle_Loop"],idle2:["Idle_B"],walk:["Walking_A","Walk_Loop"],run:["Running_A","Jog_Fwd_Loop"],hit:["Hit_A","Hit_Chest"],die:["Death_A","Death01"],spawn:["Spawn_Ground","Skeletons_Awaken_Floor"],cheer:["Cheering","Idle_B"],chop:["Chopping","Melee_1H_Attack_Chop"],slash:["Melee_1H_Attack_Slice_Diagonal","Melee_1H_Attack_Chop","Sword_Attack"],chop1:["Melee_1H_Attack_Chop"],heavy:["Melee_2H_Attack_Chop","Melee_1H_Attack_Chop","Sword_Attack"],spin:["Melee_2H_Attack_Spin","Melee_1H_Attack_Chop"],dual:["Melee_Dualwield_Attack_Slice","Melee_1H_Attack_Chop"],punch:["Melee_Unarmed_Attack_Punch_A","Melee_1H_Attack_Chop","Punch_Cross"],block:["Melee_Block_Attack","Melee_1H_Attack_Chop"],bow:["Ranged_Bow_Release","Ranged_1H_Shoot","Throw"],shoot:["Ranged_1H_Shoot","Throw"],shoot2:["Ranged_2H_Shoot","Ranged_1H_Shoot"],cast:["Ranged_Magic_Shoot","Throw","Spell_Simple_Shoot"],spell:["Ranged_Magic_Spellcasting","Ranged_Magic_Shoot"],summon:["Ranged_Magic_Summon","Ranged_Magic_Raise","Ranged_Magic_Shoot"],throw:["Throw","Spell_Simple_Shoot"],wave:["Waving","Idle_B"],sit:["Sit_Floor_Idle","Idle_A"],taunt:["Skeletons_Taunt","Idle_B"]},ME=new Set(["hit","die","spawn","cheer","slash","chop1","heavy","spin","dual","punch","block","bow","shoot","shoot2","cast","spell","summon","throw","taunt","wave"]),Up=(n,e=1)=>new on({color:n,transparent:e<1,opacity:e,toneMapped:!1,depthWrite:e>=1});function jb(n,e){let t=tn.weapons&&tn.weapons.scene.getObjectByName(n);if(!t)return null;let i=t.clone(!0);return i.position.set(0,0,0),i.traverse(s=>{s.isMesh&&(s.material=s.material.clone(),e&&s.material.color.multiply(new se(e)),Nh(s.material),s.castShadow=!0)}),i}var Uh={},wE=new Gs;function ex(n){if(Uh[n])return Uh[n].p;let e=Uh[n]={t:null};return e.p=new Promise(t=>wE.load(`assets/ui/tx_${n}.webp`,i=>{e.t=i,t(!0)},void 0,()=>t(!1))),e.p}function SE(n,e){let t=Uh[n];if(!t||!t.t)return null;if(!t.ready){let i=t.t;i.colorSpace=e.colorSpace,i.flipY=e.flipY,i.wrapS=e.wrapS,i.wrapT=e.wrapT,i.anisotropy=4,i.needsUpdate=!0,t.ready=!0}return t.t}function io(n,e={}){let t=tn["c_"+n],i=tn[qb.has(n)?"anim_ual":xE.has(n)?"anim_large":"anim_medium"];if(!t||!i)return null;let s=Lp(t.scene),r=new Rt,a=new Rt;r.add(a),a.add(s);let o=new kt().setFromObject(s),l=o.max.y-o.min.y||1,c=(e.height||1.6)/l;s.scale.setScalar(c),s.position.y=-o.min.y*c,a.rotation.y=Math.PI/2;let h=[];s.traverse(M=>{if(M.isMesh||M.isSkinnedMesh){if(M.material=M.material.clone(),M.frustumCulled=!1,M.castShadow=e.shadows!==!1,M.receiveShadow=!1,e.hide&&e.hide.test(M.name)&&(M.visible=!1),/Eyes/i.test(M.name)&&e.eyes){M.material=Up(e.eyes);return}if(e.tint&&M.material.color.multiply(new se(e.tint)),e.skin&&M.material.map){let R=SE(e.skin,M.material.map);R&&(M.material.map=R)}e.lit&&(M.material.userData.hfLit=!0),qb.has(n)&&M.material.emissiveMap&&(M.material.userData.hfGlow=!0,M.material.emissive=new se(1.6,1.3,1),M.material.emissiveIntensity=1),e.emissive&&(M.material.emissive=new se(e.emissive),M.material.emissiveIntensity=e.emissiveI||.4),Nh(M.material),h.push(M.material)}});let u=(M,R,P=1)=>{let E=s.getObjectByName(M);if(!E||!R)return null;let w=new Rt;return w.add(R),w.scale.setScalar(P),E.add(w),w};if(e.right&&u("handslotr",jb(e.right,e.rightTint)),e.left&&u("handslotl",jb(e.left,e.leftTint)),e.orb){let M=new Ke(new Fr(.1,12,10),Up(new se(e.orb).multiplyScalar(2.2))),R=new Ke(new Fr(.19,12,10),Up(e.orb,.28)),P=new Rt;P.add(M,R),P.position.y=e.orbY??1.05,u("handslotr",P)}let d=null;e.carry&&(d=us("lumber"),d&&(d.scale.setScalar(.75),d.rotation.set(0,Math.PI/2,.2),d.position.set(0,.35,-.25),u("chest",d),d.visible=!1));let p=new ol(s),g={},b=i.animations;for(let[M,R]of Object.entries(_E)){let P=R.map(E=>b.find(w=>w.name===E)).find(Boolean);if(P){let E=p.clipAction(P);ME.has(M)&&(E.setLoop(wh,1),E.clampWhenFinished=M==="die"),g[M]=E}}let m=null,f=0,y=-1,x=(M,R=.18)=>{let P=g[M];!P||m===P||(P.reset().play(),m&&m.crossFadeTo(P,R,!1),m=P)},v=h.map(M=>({c:M.emissive?M.emissive.clone():new se(0),i:M.emissiveIntensity||0,col:M.color?M.color.clone():null})),T={root:r,rig:s,mixer:p,name:n,state(M){f>0&&M!=="die"||x(M)},once(M,R,P=1){let E=g[M];E&&(E.timeScale=P,m===E&&E.reset(),x(M,.08),f=R??E.getClip().duration/P*.85)},update(M){f>0&&(f-=M),p.update(M)},reset(){f=0,m=null,p.stopAllAction(),x("idle",0),T.flash(0),r.visible=!0},speed(M,R){g[M]&&(g[M].timeScale=R)},carry(M){d&&(d.visible=M)},flash(M){M!==y&&(y=M,h.forEach((R,P)=>{if(R.emissive){if(R.emissiveMap){M===1?R.color.setRGB(2.6,2.4,2.3):M===2?R.color.setRGB(.8,1.3,2.2):R.color.copy(v[P].col);return}M===1?(R.emissive.set("#ffffff"),R.emissiveIntensity=.8):M===2?(R.emissive.set("#5ab8ff"),R.emissiveIntensity=.5):(R.emissive.copy(v[P].c),R.emissiveIntensity=v[P].i)}}))},has:M=>!!g[M]};return x("idle",0),p.update(Math.random()*1.5),T}function Fp(n,e={}){let t,i;if(n==="spider"){if(!tn.env)return null;t=tn.env.scene.getObjectByName("spider"),i=tn.env.animations.filter(x=>/Spider/.test(x.name))}else{let x=tn[n];if(!x)return null;t=x.scene,i=x.animations}if(!t)return null;let s=Lp(t);s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.set(1,1,1);let r=new Rt,a=new Rt;r.add(a),a.add(s),s.updateMatrixWorld(!0);let o=new kt().setFromObject(s),l=(e.byWidth?Math.max(o.max.x-o.min.x,o.max.z-o.min.z):o.max.y-o.min.y)||1,c=(e.size||1)/l;s.scale.setScalar(c),s.position.y=-o.min.y*c,a.rotation.y=e.yaw??Math.PI/2;let h=[];s.traverse(x=>{(x.isMesh||x.isSkinnedMesh)&&(x.material=x.material.clone(),x.frustumCulled=!1,x.castShadow=!0,e.color&&x.material.color.set(e.color),e.mul&&x.material.color.multiply(new se(e.mul)),x.material.metalness=0,x.material.roughness=.8,e.glow&&(x.material.emissive=new se(e.glow),x.material.emissiveIntensity=e.glowI||.5),e.opacity&&(x.material.transparent=!0,x.material.opacity=e.opacity,x.material.depthWrite=!1),Op(x.material),h.push(x.material))});let u=new ol(s),d={};for(let[x,v]of Object.entries(e.map||{})){let T=i.find(M=>M.name.replace(/^.*\|/,"")===v);if(T){let M=u.clipAction(T);["attack","hit","die","spawn"].includes(x)&&(M.setLoop(wh,1),M.clampWhenFinished=x==="die"),d[x]=M}}let p=null,g=0,b=-1,m=(x,v=.15)=>{let T=d[x]||(x==="run"?d.walk:null);!T||p===T||(T.reset().play(),p&&p.crossFadeTo(T,v,!1),p=T)},f=h.map(x=>({c:x.emissive?x.emissive.clone():new se(0),i:x.emissiveIntensity||0})),y={root:r,rig:s,mixer:u,state(x){g>0&&x!=="die"||m(x)},once(x,v,T=1){let M=d[x];M&&(M.timeScale=T,p===M&&M.reset(),m(x,.06),g=v??M.getClip().duration*.85)},update(x){g>0&&(g-=x),u.update(x)},reset(){g=0,p=null,u.stopAllAction(),m("idle",0),y.flash(0),r.visible=!0},speed(x,v){let T=d[x];T&&(T.timeScale=v)},carry(){},has:x=>!!d[x],flash(x){x!==b&&(b=x,h.forEach((v,T)=>{x===1?(v.emissive.set("#ffffff"),v.emissiveIntensity=.8):(v.emissive.copy(f[T].c),v.emissiveIntensity=f[T].i)}))}};return m("idle",0),u.update(Math.random()*2),y}var ln=Math.PI*2,sn,En,Pn,mi,tx,ux=1,dx=1,gl="high",Wn,ml,fx=[],Jt=new L,zp=new L(0,13.2,9.4),bl=20,Wr={hfL:{value:Array.from({length:bl},()=>new rt(0,0,-10,0))},hfN:{value:1},hfT:{value:0},hfDay:{value:0},hfCam:{value:new Se}},EE=`uniform vec4 hfL[${bl}]; uniform int hfN; uniform float hfT; uniform float hfDay; uniform vec2 hfCam; varying vec3 hfW;
float hfLight(vec2 p, out float torch){ float lf=0., lt=0.; for(int i=0;i<${bl};i++){ if(i>=hfN) break; vec4 c=hfL[i]; float d=length(p-c.xy); float l=1.0-smoothstep(c.z-1.8, c.z+0.4, d); if(c.w>1.5) lt=max(lt,l); else lf=max(lf,l);} torch = lt/(lf+lt+1e-3); return max(max(lf,lt), hfDay); }`;function xl(n,e){if(!n||n.userData.hf)return n;n.userData.hf=!0;let t=!!n.userData.fade;return n.onBeforeCompile=i=>{Object.assign(i.uniforms,Wr),i.vertexShader=`varying vec3 hfW;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      vec4 hfWp = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        hfWp = instanceMatrix * hfWp;
      #endif
      hfW = (modelMatrix * hfWp).xyz;`),i.fragmentShader=EE+`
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
      gl_FragColor.rgb += vec3(0.10,0.42,1.0) * ((1.0-smoothstep(0.0, 1.2, abs(hfD - hfR))) * 0.32 + (1.0-smoothstep(0.0, hfR, hfD)) * 0.05) * (1.0 - hfDay*0.7);`:""}`)},n.customProgramCacheKey=()=>(e?"hfg":"hf")+(t?"f":"")+(n.alphaTest>0?"a":"")+(n.userData.hfGlow?"e":"")+(n.userData.hfLit?"l":""),n}Jb(n=>xl(n));var TE=n=>xl(new Ya({color:n})),cn=(n,e=1,t)=>new on({color:n,transparent:e<1||!!t,opacity:e,depthWrite:!t&&e>=1,blending:t?kr:Us,toneMapped:!1}),AE=(n=1)=>new zt({uniforms:{uT:Wr.hfT,uB:{value:n}},transparent:!0,depthWrite:!1,blending:kr,toneMapped:!1,vertexShader:`varying vec2 vUv; varying float vSeed; varying vec3 vCol;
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
      gl_FragColor = vec4(col, f); }`}),$p;function zh(n,e){let t=new Sn($p,AE(e),n);return t.instanceMatrix.setUsage(Sb),t.count=0,t.frustumCulled=!1,t.setColorAt(0,new se(1,1,1)),t.renderOrder=5,t}var Zs=new Pe,so=new gn,Qs=new L,_i=new L,nx=new zn,$n=new se;function Tn(n,e,t,i,s,r,a,o,l=0,c=0,h=0){nx.set(c,l,h),so.setFromEuler(nx),_i.set(t,i,s),Qs.set(r,a??r,o??r),Zs.compose(_i,so,Qs),n.setMatrixAt(e,Zs)}var At={};function Bp(n,e,t={}){let i=Qb(n);if(!i||!i.length||e<=0)return null;let s=i.map(a=>{let o=a.material;(t.tint||t.fade)&&(o=o.clone(),o.userData={fade:!!t.fade},t.tint&&o.color.multiply(new se(t.tint)),xl(o));let l=new Sn(a.geometry,o,e);return l.frustumCulled=!1,l.castShadow=t.shadow!==!1,l.receiveShadow=!!t.receive,l.count=e,He.add(l),l}),r=t.height?t.height/i.h:1;return{meshes:s,h:i.h,base:r,set(a,o,l,c,h=1,u=0,d=0){for(let p of s)Tn(p,a,o,l-i.minY*r*h,c,r*h,r*h,r*h,u,d)},hide(a){for(let o of s)Tn(o,a,0,-50,0,1e-4)},done(){for(let a of s)a.instanceMatrix.needsUpdate=!0},dispose(){for(let a of s)He.remove(a)}}}var de={ready:!1,S:null,mode:"home",meteors:[],corpses:[],sel:-1,zoom:1,shake:0},ds,gi,Ks,He,pl,Vn,qs,js,Ys,er,tr=[],fs,Js,Hp=[],Ct=null,fl=null,Vt=null,bi=[],zi=new Map,Xp=new Map,Bh=new Map,nr={},vl=[],qp=[],jp=[],xi,vi,yi,nn,Je={n:0,max:500,life:new Float32Array(500),x:new Float32Array(500),y:new Float32Array(500),z:new Float32Array(500),vx:new Float32Array(500),vy:new Float32Array(500),vz:new Float32Array(500),s:new Float32Array(500),g:new Float32Array(500),col:[]};function Zp(n,e="high"){gl=e,sn=new th({canvas:n,antialias:!1,powerPreference:"high-performance"}),sn.setPixelRatio(px()),sn.outputColorSpace=It,sn.toneMapping=ll,sn.toneMappingExposure=1.05,sn.shadowMap.enabled=e==="high",sn.shadowMap.type=Df,En=new ih,En.background=new se("#05070d"),En.fog=new nh("#05070d",26,46),Pn=new qt(36,2,.5,120),de.hemi=new gh("#9fc0ff","#1a1c2a",1.2),En.add(de.hemi),Wn=new Za("#cfe0ff",1.6),Wn.position.set(-8,16,6),Wn.castShadow=e==="high",Wn.shadow.mapSize.set(2048,2048),Object.assign(Wn.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:50}),Wn.shadow.bias=-6e-4,Wn.shadow.normalBias=.03,En.add(Wn,Wn.target),ml=new zr("#5ab8ff",40,16,1.5),ml.position.set(0,1.6,0),En.add(ml);for(let t=0;t<4;t++){let i=new zr("#ffa040",0,7,1.6);En.add(i),fx.push(i)}return $p=new rs(1,1),$p.translate(0,.5,0),At.box=new Nr(1,1,1),At.cyl=new il(.5,.5,1,10),At.sph=new Fr(.5,12,10),At.ring=new sl(.82,1,56),At.ring.rotateX(-Math.PI/2),At.thin=new sl(.965,1,120),At.thin.rotateX(-Math.PI/2),At.disc=new qa(1,40),At.disc.rotateX(-Math.PI/2),He=new Rt,En.add(He),IE(),qE(),js=zh(700,.8),Ys=zh(500,.85),He.add(js,Ys),mx(),de.ready=!0,dl().then(()=>{de.core=!0}),de}var px=()=>Math.min(window.devicePixelRatio||1,gl==="high"?2:1.25),RE={uniforms:{tDiffuse:{value:null},uV:{value:.95}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uV; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; d.x *= 1.25; float v = 1.0 - smoothstep(0.25, 0.85, length(d) * uV);
      c.rgb *= mix(0.45, 1.0, v); c.rgb = mix(c.rgb, c.rgb * vec3(0.93, 0.98, 1.07), 0.5); gl_FragColor = c; }`};function mx(){if(gl!=="high"){mi=null;return}let n=new an(1,1,{type:Hn,samples:4});mi=new Ch(sn,n),mi.addPass(new Ph(En,Pn)),tx=new to(new Se(256,256),.42,.35,1.05),mi.addPass(tx),mi.addPass(new eo(RE)),mi.addPass(new Ih)}function CE(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.fillStyle="#3e522d",e.fillRect(0,0,512,512);for(let i=0;i<9e3;i++){let s=Math.random();e.strokeStyle=s<.35?"#4f6a36":s<.6?"#33462a":s<.8?"#5c7a3e":"#2c3b22",e.globalAlpha=.55,e.lineWidth=1+Math.random()*1.5;let r=Math.random()*512,a=Math.random()*512,o=3+Math.random()*7;e.beginPath(),e.moveTo(r,a),e.lineTo(r+(Math.random()-.5)*3,a-o),e.stroke()}for(let i=0;i<140;i++)e.globalAlpha=.18,e.fillStyle=Math.random()<.5?"#6b5a3a":"#2a3a20",e.beginPath(),e.ellipse(Math.random()*512,Math.random()*512,6+Math.random()*30,4+Math.random()*16,Math.random()*3,0,ln),e.fill();e.globalAlpha=1;let t=new nl(n);return t.wrapS=t.wrapT=ns,t.repeat.set(9,9),t.colorSpace=It,t.anisotropy=8,t}function PE(){let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d"),t=e.createRadialGradient(128,128,20,128,128,128);t.addColorStop(0,"rgba(110,88,58,1)"),t.addColorStop(.62,"rgba(98,78,52,0.95)"),t.addColorStop(1,"rgba(90,72,48,0)"),e.fillStyle=t,e.fillRect(0,0,256,256);for(let s=0;s<1500;s++){let r=Math.random()*ln,a=Math.random()*100;e.globalAlpha=.25,e.fillStyle=Math.random()<.5?"#7d6a4a":"#4e3e28",e.fillRect(128+Math.cos(r)*a,128+Math.sin(r)*a,2+Math.random()*3,2+Math.random()*2)}let i=new nl(n);return i.colorSpace=It,i}var ix={wood:{ground:"#ffffff",trees:["Pine_1","Pine_3","GiantPine_1","Pine_5","TallThick_1","DeadTree_1"],tint:null,grass:null},marsh:{ground:"#9aa088",trees:["DeadTree_1","DeadTree_3","TwistedTree_1","TallThick_3","Pine_3","DeadTree_5"],tint:null,grass:"#a8b088"},frost:{ground:"#d8e4f0",trees:["Pine_1","Pine_3","GiantPine_4","Pine_5","DeadTree_5","Pine_1"],tint:"#d8e8ff",grass:"#c8d8e8"}};function IE(){let n=xl(new Ya({map:CE()}),!0);pl=new Ke(new qa(60,72),n),pl.rotation.x=-Math.PI/2,pl.receiveShadow=!0,He.add(pl);let e=new Ke(new qa(5.6,48),xl(new Ya({map:PE(),transparent:!0,depthWrite:!1})));e.rotation.x=-Math.PI/2,e.position.y=.012,e.receiveShadow=!0,He.add(e),ds=new Sn(At.ring,cn("#ffb020",.85,!0),24),ds.frustumCulled=!1,ds.count=0,ds.material.depthTest=!1,ds.renderOrder=4,He.add(ds),Ks=new Ke(new dh(.32,.6,4).rotateX(Math.PI),cn("#ffd24a")),Ks.material.depthTest=!1,Ks.renderOrder=30,Ks.visible=!1,He.add(Ks),gi=new Ke(At.thin,cn("#ffffff",.55,!0)),gi.visible=!1,gi.renderOrder=4,gi.material.depthTest=!1,He.add(gi),er=new Sn(At.ring,cn("#7fd0ff",.5,!0),ke.length),er.frustumCulled=!1,ke.forEach((i,s)=>Tn(er,s,i.x,.03,i.z,.95)),He.add(er);let t=new rs(.12,.08);fs=new Sn(t,cn(new se("#ff3a1a").multiplyScalar(3),1,!0),80),fs.frustumCulled=!1,fs.userData.list=[];for(let i=0;i<40;i++){let s=Math.random()*ln,r=14+Math.random()*14;fs.userData.list.push({x:Math.cos(s)*r,z:Math.sin(s)*r,y:.5+Math.random()*.9,ph:Math.random()*10})}He.add(fs),Js=new Sn(At.sph,cn(new se("#9fe8ff").multiplyScalar(2.5),1,!0),70),Js.frustumCulled=!1,Js.userData.list=[];for(let i=0;i<70;i++){let s=Math.random()*ln,r=6+Math.random()*18;Js.userData.list.push({a:s,r,y:.4+Math.random()*2,ph:Math.random()*10,sp:.1+Math.random()*.2})}He.add(Js)}var Hh=null;function LE(n){return()=>{let e=n=n+1831565813|0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function kE(n){if(!de.core||Hh===n)return;Hh=n,Ct&&(Ct.groups.forEach(h=>h&&h.dispose()),Ct.stump&&Ct.stump.dispose()),Hp.forEach(h=>h.dispose()),Hp=[],fl&&He.remove(fl);let e=ix[n.theme]||ix.wood;pl.material.color.set(e.ground);let t=LE((n.stage||1)*7919+13),i=[[],[],[],[],[],[]];n.trees.forEach((h,u)=>i[h.v%6].push(u));let s=[];for(let h=0;h<190;h++){let u=t()*ln,d=23+t()*17;s.push({x:Math.cos(u)*d,z:Math.sin(u)*d,s:1+t()*.6,v:Math.floor(t()*6),ry:t()*ln})}let r=e.trees.map((h,u)=>{let d=i[u],p=s.filter(b=>b.v===u),g=Bp(h,d.length+p.length,{height:h.startsWith("Giant")?5.6:h.startsWith("Dead")?4.2:4,tint:e.tint,fade:!0});return g?(d.forEach((b,m)=>{let f=n.trees[b];g.set(m,f.x,0,f.z,f.s,b*2.39)}),p.forEach((b,m)=>g.set(d.length+m,b.x,0,b.z,b.s,b.ry)),g.done(),g.idx=d,g):null}),a=Bp("tree_A_cut",n.trees.length,{height:.5,tint:"#c8a888"});a&&(n.trees.forEach((h,u)=>a.hide(u)),a.done()),Ct={groups:r,stump:a,state:new Int8Array(n.trees.length).fill(1),sway:new Float32Array(n.trees.length)},fl=new Rt,He.add(fl);let o=(h,u,d,p=1,g=0,b)=>{let m=us(h);if(!m)return null;if(b){let f=new kt().setFromObject(m);p*=b/Math.max(.01,f.max.y-f.min.y)}return m.scale.setScalar(p),m.position.set(u,0,d),m.rotation.y=g,fl.add(m),m},l=(h,u,d,p,g,b=!0)=>{for(let m=0;m<u;m++){let f=t()*ln,y=d+t()*(p-d),x=Math.cos(f)*y,v=Math.sin(f)*y;b&&ke.some(T=>(T.x-x)**2+(T.z-v)**2<2.6)||n.trees.some(T=>(T.x-x)**2+(T.z-v)**2<.9)||o(h[Math.floor(t()*h.length)],x,v,.8+t()*.5,t()*ln,g)}};o("logstack",2.1,-1.3,1,.6,.55),o("barrel",-1.9,-1.6,1,0,.6),o("crate",-2.3,1.4,1,.4,.55),o("sack",1.6,2,1,.2,.35),o("wheelbarrow",2.7,.8,1,1.2,.5),o("weaponrack",-2.7,-.2,1,Math.PI/2,.8),o("bucket_arrows",-2.2,.5,1,0,.45),l(["grave_A","grave_B","gravestone","gravemarker"],22,12,20,.9),l(["Rock_Medium_1","Rock_Medium_2","Rock_Medium_3"],26,5.5,21,.8),l(["Rock_Big_1","Rock_Big_2"],10,16,26,2.2,!1),l(["Bush_Common","Bush_Large","Fern_1","Bush_Common_Flowers"],50,6,24,.9),l(["Mushroom_Common","Mushroom_RedCap","Mushroom_Oyster"],26,6,20,.35),l(["dead_S","ribcage","skull_candle","pumpkin","post_skull","fence_broken","haybale"],16,9,21,.8),o("crypt",-17,-12,1,.8,3.2),o("arch",15,-14,1,-.6,2.6),o("wagon",13,11,1,2.2,1.2),o("scarecrow",-14,12,1,.7,1.9),o("shrine_candles",18,3,1,-1.6,1.3);let c=(h,u,d,p,g,b)=>{let m=Bp(h,u,{height:d,shadow:!1,tint:b});if(m){for(let f=0;f<u;f++){let y=t()*ln,x=p+Math.pow(t(),.7)*(g-p);m.set(f,Math.cos(y)*x,0,Math.sin(y)*x,.7+t()*.6,t()*ln)}m.done(),Hp.push(m)}};c("Grass_Common_Short",420,.45,5,26,e.grass),c("Grass_Wide_Short",260,.4,5.5,26,e.grass),c("Grass_Wispy_Tall",150,.7,7,26,e.grass),c("Flower_2_Group",50,.4,6,22),c("Flower_3_Group",40,.4,6,22),c("Clover_1",80,.25,5,22),c("Plant_2",30,.7,8,22),UE()}function DE(n,e){if(!Ct||Ct.state.length!==n.trees.length)return;let t=new Set;for(let i=0;i<n.trees.length;i++){let s=n.trees[i],r=s.wood>0?1:0,a=Ct.groups[s.v%6];if(Ct.sway[i]>0&&(Ct.sway[i]=Math.max(0,Ct.sway[i]-e*3),a&&r)){let l=a.idx.indexOf(i);a.set(l,s.x,0,s.z,s.s,i*2.39,Math.sin(Ct.sway[i]*18)*.05*Ct.sway[i]),t.add(a)}if(Ct.state[i]===r)continue;Ct.state[i]=r;let o=a?a.idx.indexOf(i):-1;r?(a&&a.set(o,s.x,0,s.z,s.s,i*2.39),Ct.stump&&Ct.stump.hide(i)):(a&&a.hide(o),Ct.stump&&Ct.stump.set(i,s.x,0,s.z,s.s,i*1.7)),a&&t.add(a),Ct.stump&&t.add(Ct.stump)}for(let i of t)i.done()}function UE(){Vn&&He.remove(Vn),Vn=new Rt,He.add(Vn);let n=us("bonfire");if(n){let t=new kt().setFromObject(n);n.scale.setScalar(1.8/Math.max(.01,t.max.x-t.min.x)),Vn.add(n)}for(let t=0;t<10;t++){let i=t/10*ln,s=us(["Rock_Medium_1","Rock_Medium_2","Rock_Medium_3"][t%3]);if(!s)continue;let r=new kt().setFromObject(s);s.scale.setScalar(.38/Math.max(.01,r.max.y-r.min.y)),s.position.set(Math.cos(i)*1.2,0,Math.sin(i)*1.2),s.rotation.y=i*3,Vn.add(s)}for(let t of[.9,2.5,4.1,5.6]){let i=us("skull_candle");if(!i)continue;let s=new kt().setFromObject(i);i.scale.setScalar(.42/Math.max(.01,s.max.y-s.min.y)),i.position.set(Math.cos(t)*1.75,0,Math.sin(t)*1.75),i.rotation.y=-t+Math.PI/2,Vn.add(i);let r=new Ke(At.sph,cn(new se("#ffd27a").multiplyScalar(3)));r.scale.setScalar(.05),r.position.set(Math.cos(t)*1.75,.5,Math.sin(t)*1.75),Vn.add(r)}qs=zh(14,1.05),Vn.add(qs);let e=new Ke(At.disc,cn("#3aa8ff",.22,!0));e.position.y=.04,e.scale.setScalar(2.4),Vn.add(e),Vn.userData.glow=e}function NE(n,e){let t=Math.max(.35,Math.min(1.2,n.fuel/70));if(ml.intensity=(9+13*t)*(.9+.1*Math.sin(e*11)*Math.sin(e*7.3)),ml.distance=Ts(n)*1.7+3,!Vn)return;let i=[[0,0,1.7,2.6],[.25,.1,1.1,1.8],[-.22,.12,1.1,1.7],[.05,-.25,1,1.5],[-.1,.3,1,1.4],[.3,-.2,.8,1.2],[-.3,-.15,.8,1.2]];i.forEach(([s,r,a,o],l)=>{Tn(qs,l,s,.2,r,a*t,o*t*(.92+.08*Math.sin(e*7+l)),1),qs.setColorAt(l,$n.set(l<2?"#62c4ff":"#2f86ff"))}),qs.count=i.length,qs.instanceMatrix.needsUpdate=!0,qs.instanceColor&&(qs.instanceColor.needsUpdate=!0),Vn.userData.glow.scale.setScalar(2+t*1.2+Math.sin(e*5)*.08),Math.random()<.6*t&&Bt((Math.random()-.5)*.6,.9,(Math.random()-.5)*.6,"#8fd8ff",1.2,1,-.3)}function OE(n,e,t){let i=dc(n),s=0,r=0,a=i[0],o=.42,l=Math.min(650,Math.floor(ln*a.r/o)),c=t?.35:1;for(let u=0;u<l;u++){let d=u/l*ln+e*.05,p=u*7.31%1;Tn(js,s,Math.cos(d)*a.r,0,Math.sin(d)*a.r,(.5+p*.3)*(t?.7:1),(.6+p*.6)*c,1),js.setColorAt(s,$n.setRGB(.22+p*.1,.55+p*.2,1)),s++}for(let u=1;u<i.length;u++){let d=i[u],p=Math.min(80,Math.floor(ln*d.r/.5));for(let g=0;g<p&&r<500;g++){let b=g/p*ln-e*.08,m=(g*5.17+u)%1;Tn(Ys,r,d.x+Math.cos(b)*d.r,0,d.z+Math.sin(b)*d.r,.36+m*.2,(.4+m*.35)*c,1),Ys.setColorAt(r,$n.setRGB(1,.5+m*.2,.15)),r++}}js.count=s,Ys.count=r,js.instanceMatrix.needsUpdate=!0,Ys.instanceMatrix.needsUpdate=!0,js.instanceColor&&(js.instanceColor.needsUpdate=!0),Ys.instanceColor&&(Ys.instanceColor.needsUpdate=!0),Wr.hfN.value=Math.min(bl,i.length),i.forEach((u,d)=>{d<bl&&Wr.hfL.value[d].set(u.x,u.z,u.r,u.k>1?2:1)});let h=i.slice(1).sort((u,d)=>(u.x-Jt.x)**2+(u.z-Jt.z)**2-((d.x-Jt.x)**2+(d.z-Jt.z)**2));fx.forEach((u,d)=>{let p=h[d];if(!p){u.intensity=0;return}u.position.set(p.x,1.6,p.z),u.intensity=9*(.9+.1*Math.sin(e*9+d)),u.distance=p.r*1.8})}var FE={hut:[["tent",1.25],["home_A",1.9],["home_B",2.5]],torch:[["lantern",1.1],["post_lantern",2.2],["post_lantern",2.6]],tower:[["tower_base",2.3],["tower_A",3.4],["tower_B",3.9]],totem:[["shrine",1.3],["shrine_candles",1.6],["church",3.2]],lodge:[["lumbermill",2],["lumbermill",2.3],["lumbermill",2.6]],well:[["well",1.6],["well",1.9],["well",2.2]]},zE={keep:["castle",3.4],lumber:["lumbermill",2.1],quarry:["mine",1.9],farm:["windmill",3],store:["home_A",2],market:["market",1.7],forge:["blacksmith",2.1],altar:["shrine",1.6],tavern:["tavern",2.3],hearth:["shrine_candles",1.5],workshop:["watermill",2.1],longhouse:["home_B",2.4],shrine:["church",2.9],warhall:["barracks",2.3]};function BE(n,e,t){n.plots.forEach((o,l)=>{let c=o.b,h=tr[l],u=c?c.type+c.lv+(c.up?"u":""):"";if((h&&h.key)!==u&&(h&&He.remove(h.g),tr[l]=null,c&&de.core)){let p=zE[c.type],[g,b]=p?[p[0],p[1]*(1+.035*(c.lv-1))]:FE[c.type][c.lv-1],m=new Rt;m.position.set(ke[l].x,0,ke[l].z),m.rotation.y=-Math.atan2(ke[l].z,ke[l].x)+Math.PI/2;let f=new Rt;m.add(f);let y=us(g);if(y){let T=new kt().setFromObject(y);y.scale.setScalar(b/Math.max(.01,T.max.y-T.min.y)),y.position.y=-T.min.y*y.scale.y,f.add(y)}let x={g:m,body:f,key:u,type:c.type,pop:p&&h?0:.7,h:b,up:!!c.up};if(c.type==="lodge")for(let T=0;T<c.lv;T++){let M=us("lumber");M&&(M.scale.setScalar(.9),M.position.set(-1+T*.3,T*.2,1),f.add(M))}if(c.type==="torch"){let T=zh(2,1.6);f.add(T),x.f=T,x.fh=[1,1.85,2.2][c.lv-1]}if(c.type==="totem"){let T=new Ke(At.sph,cn(new se("#7fe3ff").multiplyScalar(2.5)));T.scale.setScalar(.22),T.position.y=b+.35,f.add(T),x.orb=T}if(c.type==="well"){let T=new Ke(At.disc,cn(new se("#4fc0ff").multiplyScalar(2),.85,!0));T.scale.setScalar(.42*b/1.6),T.position.y=.38*b/1.6,f.add(T),x.w=T}let v=us("scaffolding");if(v){let T=new kt().setFromObject(v);v.scale.setScalar(Math.min(1.6,b)/Math.max(.01,T.max.y-T.min.y)),m.add(v),x.scaff=v}He.add(m),tr[l]=x,Bt(ke[l].x,.5,ke[l].z,"#ffd27a",1.5,16)}let d=tr[l];if(d){if(d.pop>0){d.pop-=t;let p=Math.max(0,d.pop);d.body.scale.y=Math.max(.05,1-p*1.3),d.scaff&&(d.scaff.visible=p>.1),p>.1&&Math.random()<.3&&Bt(ke[l].x+(Math.random()-.5),.3,ke[l].z+(Math.random()-.5),"#c8a070",.8)}else d.body.scale.y=1,d.scaff&&(d.scaff.visible=d.up,d.up&&(d.scaff.position.set(1,0,.6),Math.random()<t*3&&Bt(ke[l].x,.8+Math.random(),ke[l].z,"#ffd27a",.6,1)));d.g.position.x=ke[l].x+(c.hitT>0?Math.sin(e*80)*.05:0),d.f&&(Tn(d.f,0,0,d.fh,0,.42,.7+Math.sin(e*9)*.05,1),Tn(d.f,1,.04,d.fh,.03,.26,.45,1),d.f.count=2,d.f.setColorAt(0,$n.set("#ff9a3a").multiplyScalar(1.5)),d.f.setColorAt(1,$n.set("#ffd27a").multiplyScalar(1.5)),d.f.instanceMatrix.needsUpdate=!0,d.f.instanceColor&&(d.f.instanceColor.needsUpdate=!0)),d.orb&&(d.orb.position.y=d.h+.35+Math.sin(e*2)*.08),d.w&&(d.w.material.opacity=.6+Math.sin(e*3)*.25)}}),ke.forEach((o,l)=>Tn(er,l,o.x,.03,o.z,n.plots[l].b||de.mode==="home"?1e-4:.85+Math.sin(e*2+l)*.03)),de.sel>=0&&Tn(er,de.sel,ke[de.sel].x,.04,ke[de.sel].z,1.2);let i=de.sel>=0&&n.plots[de.sel]&&n.plots[de.sel].b,s={tower:"#ffd27a",totem:"#c8a0ff",torch:"#ffe9a0"};if(i&&s[i.type]){let o=Xt[i.type],l=i.lv-1,c=i.type==="tower"?o.range[l]+n.mods.trange:i.type==="totem"?o.range[l]:o.light[l]*n.mods.lightR;gi.visible=!0,gi.material.color.set(s[i.type]),gi.material.opacity=.45+Math.sin(e*4)*.15,gi.position.set(ke[de.sel].x,.06,ke[de.sel].z),gi.scale.set(c,1,c)}else gi.visible=!1;let r=n.en.find(o=>o.hp>0&&$e[o.type].thief);Ks.visible=!!r,r&&(Ks.position.set(r.x,2.3+Math.sin(e*6)*.15,r.z),Ks.rotation.y=e*3);let a=0;for(let o of n.en)o.elite&&o.hp>0&&a<24&&Tn(ds,a++,o.x,.05,o.z,o.r*1.5+Math.sin(e*5+o.id)*.06);ds.count=a,ds.instanceMatrix.needsUpdate=!0,er.instanceMatrix.needsUpdate=!0,er.material.opacity=n.phase==="day"?.45:.12}var ir={bran:{c:"barbarian",right:"axe",atk:"heavy",skill:"spin"},wren:{c:"ranger",left:"bow",atk:"bow",skill:"bow"},sly:{c:"rogue",right:"dagger",left:"dagger",atk:"dual",skill:"dual"},garrick:{c:"knight",right:"sword",left:"shield",atk:"slash",skill:"block"},mira:{c:"cleric",right:"wand",left:"book",atk:"cast",skill:"spell",orb:"#fff2a8"},sable:{c:"witch",right:"staffD",atk:"cast",skill:"spell",orb:"#c08cff"},corvin:{c:"marksman",right:"crossbow",atk:"shoot",skill:"shoot"},thorne:{c:"plantwarrior",right:"swordF",atk:"slash",skill:"heavy"},elder:{c:"lorekeeper",right:"staffB",left:"book",atk:"cast",skill:"summon",orb:"#9ad8ff"},kael:{c:"blackknight",right:"sword2",atk:"heavy",skill:"spin",h:2.1},ember:{c:"mage",right:"staff",atk:"cast",skill:"spell",orb:"#ff8a3a"},seraph:{c:"paladin_with_helmet",right:"hammer",left:"pshield",atk:"heavy",skill:"block"},fenrir:{c:"werewolf_wolf",atk:"punch",skill:"heavy",h:1.75},mordra:{c:"necromancer",right:"skstaff",atk:"cast",skill:"summon",orb:"#7dff9a"},vex:{c:"tiefling",right:"wand",atk:"cast",skill:"spell",orb:"#ff4a3a"}},$r={husk:{c:"puglin",h:1.3,skins:{marsh:"puglin_2",frost:"puglin_3"}},rogue:{c:"skeleton_rogue",h:1.45,eyes:"#ff4a2a",right:"skblade"},caster:{c:"skeleton_mage",h:1.5,eyes:"#7dff9a",right:"skstaff",atk:"cast"},wolf:{c:"werewolf_wolf",h:1.4,tint:"#7a7488",eyes:"#ff3a2a",atk:"punch"},brute:{c:"skeleton_warrior",h:1.95,eyes:"#ff3a2a",right:"skaxe",left:"skshield",atk:"heavy"},goblin:{c:"puglin",h:1.05,tint:"#ffd24a",lit:!0},fiend:{c:"imp",h:2.05,atk:"throw",skins:{marsh:"imp_2",frost:"imp_3"}},colossus:{c:"skeleton_golem",h:3.4,eyes:"#ff3a1a",right:"golemaxe",atk:"heavy"},necro:{c:"necromancer",h:2.3,tint:"#d8c8ff",eyes:"#7dff9a",right:"skstaff",orb:"#7dff9a",atk:"cast"},frost:{c:"frostgolem",h:3.5,atk:"heavy"}},gx=["farmer_a","farmer_b","caveman"];function Vh(n){let e=new Set(["druid",...gx,"skeleton_minion"]);for(let t of n.heroes)e.add(ir[t.id].c);for(let t of Object.keys($r))e.add($r[t].c);return[...e]}var HE=n=>Object.values($r).map(e=>e.skins&&e.skins[n.theme]).filter(Boolean);function ro(n){return dl().then(()=>Promise.all([...Vh(n).map(Kb),...HE(n).map(ex)]))}var GE=n=>ir[n].c;function bx(n,e){let t=ir[n];return io(t.c,{height:e||t.h||1.6,right:t.right,left:t.left,orb:t.orb})}function xx(n=1.75){return io("druid",{height:n,right:"druidstaff",orb:"#7fe3ff",orbY:1.15})}function VE(n){if(n==="spider"||n==="brood")return Fp("spider",{size:n==="brood"?4.2:1.15,byWidth:!0,mul:n==="brood"?"#5a3048":"#4a4058",glow:n==="brood"?"#3a0010":null,map:{idle:"Spider_Idle",walk:"Spider_Walk",attack:"Spider_Attack",die:"Spider_Death"}});if(n==="shade")return Fp("mon_ghost",{size:1.2,color:"#3a3f6a",glow:"#2a3a8a",glowI:.7,opacity:.85,map:{idle:"Flying_Idle",walk:"Fast_Flying",run:"Fast_Flying",attack:"Headbutt",die:"Death"}});let e=$r[n];return e?io(e.c,{height:e.h,tint:e.tint,eyes:e.eyes,right:e.right,left:e.left,orb:e.orb,lit:e.lit,skin:e.skins&&de.S&&e.skins[de.S.theme]}):null}function Yp(n,e=1){let t=new Rt,i=new Ke(At.cyl,TE(n));return i.scale.set(.5*e,.8*e,.5*e),i.position.y=.4*e,t.add(i),{root:t,state(){},once(){},update(){},flash(){},reset(){},carry(){},has:()=>!1}}function WE(){if(!de.core||!de.S)return;Vt&&He.remove(Vt.root),bi.forEach(e=>e&&He.remove(e.root)),bi=[];for(let[,e]of zi)He.remove(e.root);zi.clear();for(let[,e]of Xp)He.remove(e.root);Xp.clear();for(let[,e]of Bh)He.remove(e.root);Bh.clear();for(let e in nr)nr[e].forEach(t=>He.remove(t.root)),nr[e]=[];for(let e of de.corpses)He.remove(e.r.root);de.corpses=[],Vt=Hr("druid")&&xx()||Yp("#3f5a3a",1.6),He.add(Vt.root);let n=new Ke(At.ring,cn(new se("#7fe3ff").multiplyScalar(1.6),.8,!0));n.scale.setScalar(.6),n.position.y=.03,Vt.root.add(n),de.S.heroes.forEach((e,t)=>{let i=Hr(ir[e.id].c)&&bx(e.id)||Yp("#8a6a4a",1.5);He.add(i.root),bi[t]=i}),de.actorsFor=de.S,de.actorsChars=Vh(de.S).filter(Hr).length}function $E(n){let t=(nr[n]||(nr[n]=[])).pop();return t?(t.reset(),t.dying=0,t):(t=VE(n)||Yp("#3a3040",$e[n].r*2),t._type=n,He.add(t.root),t)}function sx(n){var e;n.root.visible=!1,n.root.position.y=0,(nr[e=n._type]||(nr[e]=[])).push(n)}function XE(){let n=new rs(1,1),e=t=>{let i=new Sn(n,new on({transparent:!0,depthTest:!1,toneMapped:!1}),t);return i.frustumCulled=!1,i.count=0,i.renderOrder=30,i.setColorAt(0,$n.set("#fff")),He.add(i),i};nn={back:e(260),fill:e(260),n:0},nn.back.renderOrder=29,nn.back.material.opacity=.85}var Oh=new L;function Fh(n,e,t,i,s,r){let a=nn.n++;if(a>=260)return;so.copy(Pn.quaternion);let o=.11;_i.set(n,e,t),Qs.set(i+.06,o+.06,1),Zs.compose(_i,so,Qs),nn.back.setMatrixAt(a,Zs),nn.back.setColorAt(a,$n.set("#0a0a0a"));let l=Math.max(.001,i*s);Oh.set(-(i-l)/2,0,0).applyQuaternion(so),_i.set(n+Oh.x,e+Oh.y,t+Oh.z),Qs.set(l,o,1),Zs.compose(_i,so,Qs),nn.fill.setMatrixAt(a,Zs),nn.fill.setColorAt(a,$n.set(r))}function qE(){xi=new Sn(At.sph,cn("#ffffff",1,!0),220),xi.frustumCulled=!1,xi.count=0,xi.setColorAt(0,$n.set("#fff")),He.add(xi),vi=new Sn(At.box,cn("#fff2c8"),140),vi.frustumCulled=!1,vi.count=0,vi.setColorAt(0,$n.set("#fff")),He.add(vi),yi=new Sn(At.sph,cn("#ffffff",1,!0),Je.max),yi.frustumCulled=!1,yi.count=0,yi.setColorAt(0,$n.set("#fff")),He.add(yi);for(let n=0;n<Je.max;n++)Je.col.push(new se);XE(),jE()}var Kp=120,Gr=null,Vr=[];function jE(){let n=new Gs().load("assets/ui/fx.png");n.colorSpace=It,n.magFilter=Qt,n.generateMipmaps=!1,n.minFilter=mn;let e=new xh().copy(new rs(1,1));e.instanceCount=0,e.setAttribute("aRect",new Fi(new Float32Array(Kp*4),4)),e.setAttribute("aA",new Fi(new Float32Array(Kp*4),4));let t=new zt({uniforms:{map:{value:n},uAt:{value:new Se(2048,1024)}},transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aRect; attribute vec4 aA; uniform vec2 uAt; varying vec2 vUv;
      void main() { vec4 c = modelViewMatrix * vec4(aA.xyz, 1.0); float asp = abs(aRect.z) * uAt.x / (aRect.w * uAt.y);
        c.xy += position.xy * vec2(asp, 1.0) * aA.w; c.z += 0.45 * aA.w; gl_Position = projectionMatrix * c;
        vUv = vec2(aRect.x + uv.x * aRect.z, aRect.y + uv.y * aRect.w); }`,fragmentShader:"uniform sampler2D map; varying vec2 vUv; void main() { vec4 t = texture2D(map, vUv); if (t.a < 0.05) discard; gl_FragColor = vec4(t.rgb * 1.15, t.a); }"});Gr=new Ke(e,t),Gr.frustumCulled=!1,Gr.renderOrder=25,He.add(Gr)}function Kt(n,e,t,i,s=1,r={}){let a=Fb[n];!a||!Gr||(Vr.length>=Kp&&Vr.shift(),Vr.push({F:a,x:e,y:t,z:i,s,t:-(r.delay||0),flip:r.flip??Math.random()<.5,rot:r.rot||0,speed:r.speed||1}))}function YE(n){if(!Gr)return;let e=Gr.geometry,t=e.attributes.aRect.array,i=e.attributes.aA.array,s=0;for(let r=Vr.length-1;r>=0;r--){let a=Vr[r];a.t+=n*a.speed;let o=a.F;if(Math.floor(a.t*o.f)>=o.n){Vr.splice(r,1);continue}}for(let r of Vr){if(r.t<0)continue;let a=r.F,o=Math.min(a.n-1,Math.floor(r.t*a.f)),l=o%a.c,c=Math.floor(o/a.c),h=(a.x+l*a.w)/2048,u=a.w/2048,d=a.h/1024,p=1-(a.y+(c+1)*a.h)/1024;t[s*4]=r.flip?h+u:h,t[s*4+1]=p,t[s*4+2]=r.flip?-u:u,t[s*4+3]=d,i[s*4]=r.x,i[s*4+1]=r.y,i[s*4+2]=r.z,i[s*4+3]=r.s,s++}e.instanceCount=s,e.attributes.aRect.needsUpdate=!0,e.attributes.aA.needsUpdate=!0}function Bt(n,e,t,i,s=1,r=1,a=.6){for(let o=0;o<r;o++){let l=-1;for(let u=0;u<Je.max;u++){let d=(Je.n+u)%Je.max;if(Je.life[d]<=0){l=d;break}}if(l<0)return;Je.n=l+1,Je.life[l]=.5+Math.random()*.6,Je.x[l]=n,Je.y[l]=e,Je.z[l]=t,Je.g[l]=a;let c=Math.random()*ln,h=(.5+Math.random())*s;Je.vx[l]=Math.cos(c)*h*.6,Je.vz[l]=Math.sin(c)*h*.6,Je.vy[l]=(.6+Math.random())*s,Je.s[l]=.06+Math.random()*.06,Je.col[l].set(i).multiplyScalar(2)}}function KE(n){let e=0;for(let t=0;t<Je.max;t++){if(Je.life[t]<=0)continue;Je.life[t]-=n,Je.x[t]+=Je.vx[t]*n,Je.y[t]+=Je.vy[t]*n,Je.z[t]+=Je.vz[t]*n,Je.vy[t]-=Je.g[t]*n;let i=Je.s[t]*Math.min(1,Je.life[t]*2.5);Tn(yi,e,Je.x[t],Je.y[t],Je.z[t],i),yi.setColorAt(e,Je.col[t]),e++}yi.count=e,yi.instanceMatrix.needsUpdate=!0,yi.instanceColor&&(yi.instanceColor.needsUpdate=!0)}function xn(n,e,t,i,s=.5,r=.06,a=!0){let o=vl.find(l=>l.t<=0&&!l.disc);o||(o={m:new Ke(At.ring,cn(i,1,!0)),t:0},He.add(o.m),vl.push(o)),o.m.material.color.set(i).multiplyScalar(1.8),o.m.position.set(n,r,e),o.t=s,o.dur=s,o.r=t,o.grow=a,o.m.visible=!0,o.m.scale.setScalar(a?t*.2:t)}function Gp(n,e,t,i,s){let r=vl.find(a=>a.t<=0&&a.disc);r||(r={m:new Ke(At.disc,cn(i,.3,!0)),t:0,disc:!0},He.add(r.m),vl.push(r)),r.m.material.color.set(i),r.m.position.set(n,.05,e),r.t=s,r.dur=s,r.r=t,r.grow=!1,r.m.visible=!0,r.m.scale.setScalar(t)}function JE(n){for(let e of vl){if(e.t<=0)continue;e.t-=n;let t=1-e.t/e.dur;e.grow&&e.m.scale.setScalar(e.r*(.2+.8*Math.sqrt(t))),e.m.material.opacity=(e.disc?.35:1)*Math.min(1,(1-t)*2),e.t<=0&&(e.m.visible=!1)}}function ZE(n,e="#9fe8ff"){let t=qp.find(r=>r.t<=0);if(!t){let r=new Ut;r.setAttribute("position",new Lt(new Float32Array(192),3)),t={l:new Fs(r,new Or({color:e,transparent:!0,toneMapped:!1})),t:0},He.add(t.l),qp.push(t)}let i=t.l.geometry.attributes.position.array,s=0;for(let r=0;r<n.length-1&&s<60;r++){let a=n[r],o=n[r+1];for(let l=0;l<=5&&s<63;l++){let c=l/5,h=l===0||l===5?0:.25;i[s*3]=a.x+(o.x-a.x)*c+(Math.random()-.5)*h,i[s*3+1]=(r===0?2.8-1.9*c:.9)+(Math.random()-.5)*h,i[s*3+2]=a.z+(o.z-a.z)*c+(Math.random()-.5)*h,s++}}t.l.geometry.setDrawRange(0,s),t.l.geometry.attributes.position.needsUpdate=!0,t.l.material.color.set(e).multiplyScalar(3),t.t=.22,t.l.visible=!0}function QE(n){for(let e of qp)e.t<=0||(e.t-=n,e.l.material.opacity=Math.max(0,e.t/.22),e.t<=0&&(e.l.visible=!1))}function rx(n,e,t,i=0,s=9,r=.5){let a=jp.find(o=>o.t<=0);if(!a){let o=new Ke(At.cyl,cn(t,.7,!0));a={m:o,t:0},He.add(o),jp.push(a)}a.m.material.color.set(t).multiplyScalar(1.5),a.m.position.set(n,s/2,e),a.m.scale.set(r,s,r),a.t=.45+i,a.m.visible=!1,a.x=n,a.z=e,a.col=t}function eT(n){for(let e of jp)e.t<=0||(e.t-=n,!(e.t>.45)&&(e.m.visible||(e.m.visible=!0,xn(e.x,e.z,1.1,e.col,.4),Bt(e.x,.3,e.z,e.col,2,6)),e.m.material.opacity=Math.max(0,e.t/.45)*.8,e.m.scale.x=e.m.scale.z=.5*(e.t/.45+.2),e.t<=0&&(e.m.visible=!1)))}var Gh={skull:"#7fe3ff",fire:"#ff8a3a",hex:"#c08cff",holy:"#fff2a8",arcane:"#9ad8ff",soul:"#7dff9a",deadeye:"#ffe08a",efire:"#ff5a2a",esoul:"#7dff6a"};function Qp(n,e){for(let t of e)switch(t.t){case"nova":Kt("spark_b",t.x,.9,t.z,2.6),xn(t.x,t.z,t.r,"#6fd4ff",.55),xn(t.x,t.z,t.r*.7,"#bff0ff",.4);for(let i=0;i<28;i++){let s=i/28*ln;Bt(t.x+Math.cos(s)*t.r*.8,.3,t.z+Math.sin(s)*t.r*.8,"#7fe3ff",1.2)}de.shake=.25,Vt&&Vt.once("spell",.6,1.4);break;case"die":{let i=t.boss?40:t.type==="spider"?5:9;Bt(t.x,.5,t.z,"#9fe8ff",1.2,i),t.boss?(Kt("boom",t.x,1.6,t.z,4),Kt("skull",t.x,2,t.z,3,{delay:.25})):t.type==="spider"?Kt("goo",t.x,.5,t.z,1.1):Kt("skull",t.x,.9,t.z,t.type==="brute"||t.type==="fiend"?1.7:1.15),ax(t),t.boss&&(de.shake=.6);break}case"burnup":Bt(t.x,.5,t.z,"#ffd27a",1.2,6),Kt("skull",t.x,.9,t.z,1.1),ax(t);break;case"chain":ZE(t.pts),t.pts.forEach((i,s)=>s>0&&Kt("zap",i[0]??i.x,.9,i[1]??i.z,1.3,{delay:s*.03}));break;case"whirl":xn(t.x,t.z,t.r,"#ffd27a",.4),Qn(n,t.i);break;case"grove":Kt("heal",t.x,1,t.z,3),xn(t.x,t.z,t.r,"#fff2a8",.6),Bt(t.x,.3,t.z,"#fff2a8",1,16),Qn(n,t.i);break;case"oath":xn(t.x,t.z,t.r,"#5ad8ff",.6),xn(t.x,t.z,1.2,"#ffffff",.4),Qn(n,t.i);break;case"hexzone":Gp(t.x,t.z,t.r,"#9a5aff",t.dur),Qn(n,t.i);break;case"bramble":Gp(t.x,t.z,t.r,"#5ad04a",t.dur),Qn(n,t.i);break;case"lore":xn(t.x,t.z,6,"#9ad8ff",.8),Qn(n,t.i);break;case"holy":Kt("holy",t.x,1.2,t.z,t.r*1.1),xn(t.x,t.z,t.r,"#fff2a8",.6),rx(t.x,t.z,"#fff2a8",0,7,1.2),Qn(n,t.i);break;case"leap":Kt("dust",t.x,.6,t.z,t.r*1.2),xn(t.x,t.z,t.r,"#c8d4ff",.45),Bt(t.x,.3,t.z,"#c8d4ff",1.8,14),de.shake=.2,Qn(n,t.i);break;case"blink":Bt(t.x,.8,t.z,"#9a7aff",1.2,10),Qn(n,t.i);break;case"raise":Kt("raise",t.x,1.3,t.z,2.4),xn(t.x,t.z,2.2,"#7dff9a",.6),Qn(n,t.i);break;case"raiseE":Kt("raise",t.x,1.3,t.z,2.4),xn(t.x,t.z,2,"#7dff6a",.6);{let i=zi.get(t.id);i&&i.once("summon",.8)}break;case"hellfire":case"charge":Qn(n,t.i);break;case"meteor":de.meteors.push({x:t.x,z:t.z,t:.7,r:t.r}),Gp(t.x,t.z,t.r,"#ff6a2a",.7),Qn(n,t.i);break;case"boom":Kt(t.small?"boom_s":"boom",t.x,t.small?.8:1.4,t.z,t.small?1.5:Math.max(2.6,t.r*1.5)),xn(t.x,t.z,t.r,"#ffb03a",t.small?.3:.5),Bt(t.x,.4,t.z,"#ff8a3a",t.small?1.5:2.5,t.small?8:30),t.small||(de.shake=.35),t.small&&rx(t.x,t.z,"#ff6a2a",0,6,.4);break;case"slam":Kt(t.chill?"spark_b":"dust",t.x,.7,t.z,t.r*1.3),xn(t.x,t.z,t.r,t.chill?"#9fe8ff":"#ff6a4a",.45),Bt(t.x,.2,t.z,t.chill?"#dff4ff":"#b0a090",1.5,14),de.shake=.3;break;case"heal":Bt(t.x,.8,t.z,"#7dff9a",.8,5),Math.random()<.5&&Kt("heal",t.x,1,t.z,1.2);break;case"hit":t.k!=="tarrow"&&t.k!=="arrow"&&Bt(t.x,.8,t.z,Gh[t.k]||"#ffffff",.8,3),Kt(t.k==="skull"||t.k==="arcane"?"imp_b":"imp_y",t.x,.9,t.z,t.k==="tarrow"||t.k==="arrow"?.7:.95);break;case"ehit":Bt(t.x,.8,t.z,Gh[t.k]||"#ff5a2a",1,4),Kt("imp_o",t.x,.9,t.z,.9);break;case"ruin":Kt("dust",ke[t.i].x,1,ke[t.i].z,3),Bt(ke[t.i].x,.6,ke[t.i].z,"#8a6440",2,26),de.shake=.2;break;case"feed":for(let i=0;i<14;i++)Bt((Math.random()-.5)*.6,.6,(Math.random()-.5)*.6,"#7fd0ff",2.4);break;case"brood":xn(t.x,t.z,1.8,"#a07ad0",.4);break;case"chop":Ct&&Ct.sway[t.j]!==void 0&&(Ct.sway[t.j]=1),n.trees[t.j]&&Bt(n.trees[t.j].x,.8,n.trees[t.j].z,"#c8a070",.8,2);break;case"cast":Vt&&Vt.once("cast",.35,1.6);break;case"hattack":{let i=bi[t.i],s=n.heroes[t.i];i&&s&&i.once(ir[s.id].atk,.45,1.4);break}case"aattack":{let i=Bh.get(t.id);i&&i.once("chop1",.5,1.4);break}case"eattack":{let i=zi.get(t.id);if(i){let s=n.en.find(a=>a.id===t.id),r=s&&$r[s.type]&&$r[s.type].atk;i.once(r&&i.has(r)?r:i.has("attack")?"attack":"slash",.5,1.3)}break}case"down":t.k==="s"&&Vt?Vt.once("die",99):t.k==="h"&&bi[t.i]&&bi[t.i].once("die",99);break;case"respawn":t.k==="s"&&Vt?(Vt.reset(),xn(0,0,2,"#7fe3ff",.6),Kt("spark_b",0,1,0,2.2)):t.k==="h"&&bi[t.i]&&bi[t.i].reset();break;case"win":Vt&&Vt.once("cheer",99),bi.forEach(i=>i&&i.once("cheer",99));break}}function Qn(n,e){let t=bi[e],i=n.heroes[e];t&&i&&t.once(ir[i.id].skill,.7,1.2)}function ax(n){let e=zi.get(n.id);e&&(e.once("die",9),e.dying=1.6,zi.delete(n.id),de.corpses.push({r:e,type:n.type}))}var tT=0;function yl(n,e){let t=de.S!==n;de.S=n,de.mode=e||"run",t&&(tr.forEach(i=>i&&He.remove(i.g)),tr=[],Hh=null,de.actorsFor=null,de.camInit=!1)}function Wh(n){de.sel=n}function $h(n){de.zoom=Math.max(.65,Math.min(1.35,n))}var Xh=()=>de.zoom;function ox(n,e,t,i){let s=new Set;for(let r of e){let a=n.get(r.id);if(!a){if(a=t(r),!a)continue;n.set(r.id,a),He.add(a.root)}s.add(r.id),i(a,r)}for(let[r,a]of n)s.has(r)||(He.remove(a.root),n.delete(r))}function em(n){if(!de.ready||!de.S)return;let e=de.S,t=Math.min(.05,n),i=tT+=t;Wr.hfT.value=i;let s=e.phase==="day"?Math.max(0,Math.min(1,e.pt/2.5,(e.plen-e.pt)/6)):0;Wr.hfDay.value=s*(de.mode==="home"?.8:.55),de.hemi.intensity=.8+s*.9,Wn.intensity=1.3+s*.9,En.background.setRGB(.02+s*.05,.027+s*.06,.05+s*.09),En.fog.color.copy(En.background),nT(),de.core&&Hh!==e&&kE(e),de.core&&(de.actorsFor!==e||de.actorsChars!==Vh(e).filter(Hr).length)&&WE(),OE(e,i,s>.5),NE(e,i),DE(e,t),BE(e,i,t),de.core&&ox(Xp,e.vill.filter(m=>m.st!=="home"),m=>{let f=gx[m.look%3];return Hr(f)?io(f,{height:1.35,right:"axe",carry:!0}):null},(m,f)=>{m.root.position.set(f.x,0,f.z),m.root.rotation.y=-f.face,m.carry(f.carry>0),m.state(f.st==="chop"?"chop":f.moving?f.st==="flee"?"run":"walk":"idle"),m.update(t)}),de.core&&ox(Bh,e.allies,()=>Hr("skeleton_minion")?io("skeleton_minion",{height:1.2,tint:"#9ad0ff",eyes:"#5ad8ff"}):null,(m,f)=>{m.root.position.set(f.x,0,f.z),m.root.rotation.y=-f.face,m.state(f.moving?"run":"idle"),m.update(t)});let r=e.sh;Vt&&(Vt.root.position.set(r.x,0,r.z),Vt.root.rotation.y=-r.face,r.dead<=0&&Vt.state(r.moving?"run":"idle"),Vt.update(t),Vt.root.visible=!(r.dead>0&&r.dead<4.5)),e.heroes.forEach((m,f)=>{let y=bi[f];y&&(y.root.position.set(m.x,0,m.z),y.root.rotation.y=-m.face,m.dead<=0&&y.state(m.st==="run"?"run":"idle"),y.update(t),y.root.visible=!(m.dead>0&&m.dead<8.5))});let a=new Set;if(de.core)for(let m of e.en){if(m.hp<=0)continue;let f=zi.get(m.id);f||(f=$E(m.type),zi.set(m.id,f),/husk|rogue|brute|caster/.test(m.type)&&f.once("spawn",.9)),a.add(m.id);let y=$e[m.type];f.root.visible=!0,f.root.position.set(m.x,y.fly?.35+Math.sin(i*3+m.id)*.12:0,m.z),f.root.rotation.y=-m.face,f.state(m.moving?y.speed>2.4?"run":"walk":"idle"),f.update(t),f.flash(m.flash>0?1:0),f.root.scale.setScalar(m.elite?1.3:1),(m.elite||y.thief)&&Math.random()<t*14&&Bt(m.x+(Math.random()-.5)*m.r*2,.2+Math.random()*1.4,m.z+(Math.random()-.5)*m.r*2,y.thief?"#ffe27a":"#ffb020",.35,1,-.8)}for(let[m,f]of zi)a.has(m)||(sx(f),zi.delete(m));de.corpses=de.corpses.filter(m=>(m.r.dying-=t,m.r.update(t),m.r.dying<.5&&(m.r.root.position.y-=t*1.2),m.r.dying<=0?(sx(m.r),!1):!0));let o=0,l=0;for(let m of e.shots)if(m.k==="arrow"||m.k==="tarrow"||m.k==="bolt"){if(l>=140)continue;let f=Math.atan2(m.tz-m.z,m.tx-m.x);Tn(vi,l,m.x,m.y?1.4:1,m.z,.55,.045,.045,-f),vi.setColorAt(l,$n.set(m.k==="bolt"?"#ffe08a":"#fff2c8")),l++}else{if(o>=220)continue;let f=m.k==="fire"||m.k==="efire"||m.k==="deadeye"?.3:m.k==="skull"?.28:.22;Tn(xi,o,m.x,1,m.z,f),xi.setColorAt(o,$n.set(Gh[m.k]||"#fff").multiplyScalar(2.2)),o++,Math.random()<.5&&Bt(m.x,1,m.z,Gh[m.k]||"#fff",.2,1,0)}xi.count=o,vi.count=l,xi.instanceMatrix.needsUpdate=vi.instanceMatrix.needsUpdate=!0,xi.instanceColor&&(xi.instanceColor.needsUpdate=!0),vi.instanceColor&&(vi.instanceColor.needsUpdate=!0),de.meteors=de.meteors.filter(m=>{m.t-=t;let f=Math.max(0,m.t/.7);return Bt(m.x+f*3,.3+f*9,m.z-f*2,"#ff8a3a",.3,3,0),m.t>0});let c=Ts(e),h=0;for(let m of fs.userData.list){let f=Math.hypot(m.x,m.z);if(!(!(Math.sin(i*.7+m.ph)>-.2&&(i+m.ph)%4>.15&&f>c+1.5)||e.phase==="day"))for(let x of[-1,1]){let v=Math.atan2(m.z,m.x)+Math.PI/2;_i.set(m.x+Math.cos(v)*x*.09,m.y,m.z+Math.sin(v)*x*.09),Qs.set(1,1,1),Zs.compose(_i,Pn.quaternion,Qs),fs.setMatrixAt(h++,Zs)}}fs.count=h,fs.instanceMatrix.needsUpdate=!0,Js.userData.list.forEach((m,f)=>{let y=m.a+i*m.sp,x=m.r+Math.sin(i*.5+m.ph)*.8,v=.5+.5*Math.sin(i*2.3+m.ph*3);Tn(Js,f,Math.cos(y)*x,m.y+Math.sin(i*1.3+m.ph)*.3,Math.sin(y)*x,.05*v+.01)}),Js.instanceMatrix.needsUpdate=!0,nn.n=0;for(let m of e.en){if(m.hp<=0||m.hp>=m.max)continue;let f=$e[m.type],y=$r[m.type],x=f.boss?2.4:f.r*1.6+.35,v=f.fly?1.8:m.type==="spider"?.9:m.type==="brood"?2.6:y?y.h+.35:1.6;Fh(m.x,v,m.z,x,m.hp/m.max,"#ffd60a")}r.dead<=0&&r.hp<r.max&&Fh(r.x,2.15,r.z,.9,r.hp/r.max,"#4cd964"),e.heroes.forEach(m=>{m.dead<=0&&m.hp<m.max&&Fh(m.x,(ir[m.id].h||1.6)+.4,m.z,.8,m.hp/m.max,"#4cd964")}),e.plots.forEach((m,f)=>{let y=m.b;y&&y.hp<y.max&&Fh(ke[f].x,(tr[f]?tr[f].h:2)+.5,ke[f].z,1,y.hp/y.max,"#4cd964")}),nn.back.count=nn.fill.count=Math.min(260,nn.n),nn.back.instanceMatrix.needsUpdate=nn.fill.instanceMatrix.needsUpdate=!0,nn.back.instanceColor&&(nn.back.instanceColor.needsUpdate=!0),nn.fill.instanceColor&&(nn.fill.instanceColor.needsUpdate=!0),KE(t),YE(t),JE(t),QE(t),eT(t);let u=de.mode==="home",d=u?Math.sin(i*.06)*.5:r.x*.6,p=u?-2.2:r.z*.6;de.camInit||(Jt.set(d,0,p),de.camInit=!0),Jt.x+=(d-Jt.x)*Math.min(1,t*3),Jt.z+=(p-Jt.z)*Math.min(1,t*3);let g=de.shake>0?(de.shake-=t,de.shake*.3):0,b=u?1.5:de.zoom;Pn.position.set(Jt.x+zp.x*b+(Math.random()-.5)*g,zp.y*b*(u?1.05:1),Jt.z+zp.z*b+(Math.random()-.5)*g),Pn.lookAt(Jt.x,u?.6:0,Jt.z),Wn.position.set(Jt.x-8,16,Jt.z+6),Wn.target.position.set(Jt.x,0,Jt.z),Wr.hfCam.value.set(Jt.x,Jt.z),mi?mi.render():sn.render(En,Pn),de.calls=sn.info.render.calls}var Jp=0,lx=0,cx=0;function nT(){let n=sn.domElement,e=n.clientWidth,t=n.clientHeight,i=sn.getPixelRatio();e===Jp&&t===lx&&i===cx||(Jp=e,lx=t,cx=i,sn.setSize(e,t,!1),Pn.aspect=e/Math.max(1,t),Pn.fov=Pn.aspect>1.6?36:46,Pn.updateProjectionMatrix(),ux=e,dx=t,mi&&(mi.setPixelRatio(i),mi.setSize(e,t)))}function tm(n){n!==gl&&(gl=n,sn&&(sn.setPixelRatio(px()),sn.shadowMap.enabled=n==="high",Wn.castShadow=n==="high",En.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>{i.needsUpdate=!0})}),mx(),Jp=0))}var hx=new _h,iT=new hi(new L(0,1,0),0);function qh(n,e){let t=sn.domElement.getBoundingClientRect(),i=new Se((n-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1);hx.setFromCamera(i,Pn);let s=new L;return hx.ray.intersectPlane(iT,s)?{x:s.x,z:s.z}:null}function ao(n,e,t){return _i.set(n,e,t).project(Pn),{x:(_i.x*.5+.5)*ux,y:(-_i.y*.5+.5)*dx}}var sT=()=>({calls:de.calls,core:!!de.core}),rT=()=>({scene:En,camera:Pn,renderer:sn});var ag={};Ql(ag,{arrows:()=>eg,banner:()=>Xl,blessings:()=>Km,closeSheet:()=>Ei,dmgNum:()=>rg,endMode:()=>sg,endScreen:()=>ig,hideHint:()=>Zm,hud:()=>Qm,hudStart:()=>Jm,init:()=>$m,joy:()=>go,openLogin:()=>pu,openPause:()=>Wl,openSheet:()=>tg,openVB:()=>Bi,press:()=>hr,refreshHome:()=>Xm,rewards:()=>vn,screen:()=>fu,setLoad:()=>Vl,sheetOpen:()=>ql,sheetRefresh:()=>mu,show:()=>Ht,showHow:()=>$l,toast:()=>Oe,vLabels:()=>qm});var au={};Ql(au,{ACH:()=>Ex,CHESTS:()=>jr,LOGIN:()=>tu,META_KEY:()=>sm,OFFERS:()=>im,PASS:()=>ei,RUN_KEY:()=>ar,STAR_CHEST:()=>Yr,achList:()=>Rl,addGear:()=>oo,afkPending:()=>Ax,afkRates:()=>Tx,badges:()=>km,bestStars:()=>lo,buyBuilder:()=>Om,buyChest:()=>xm,buyDeal:()=>Im,buyOffer:()=>Lm,buyPremium:()=>Rm,buyUp:()=>lT,canClaimTier:()=>rr,canGearUp:()=>Jh,canLevel:()=>Kh,canLogin:()=>Kr,canStar:()=>co,canStarChest:()=>Al,canUp:()=>ym,claimAch:()=>Sm,claimAfk:()=>uT,claimAllPass:()=>Cm,claimLogin:()=>Em,claimQuest:()=>Tm,claimQuestBonus:()=>Am,claimStarChest:()=>wm,claimTier:()=>nu,daily:()=>ho,deals:()=>Il,equip:()=>fm,finishMode:()=>Mm,finishStage:()=>_m,freeChestIn:()=>Tl,fresh:()=>_l,freshVillage:()=>jh,gearMods:()=>wl,gearName:()=>dm,gearUp:()=>mm,heroGear:()=>yx,heroLvCost:()=>lm,levelUp:()=>cm,load:()=>am,merge:()=>_x,mergeAll:()=>gm,mergeGroups:()=>El,modeOpen:()=>Qh,offers:()=>iu,openChest:()=>Xr,passLevel:()=>uo,passReward:()=>Pl,power:()=>ps,questList:()=>Cl,rollOne:()=>Mx,save:()=>om,stageReady:()=>cT,starChestReward:()=>Sx,starUp:()=>hm,summon:()=>vm,syncUps:()=>Dm,teamOpts:()=>Sl,teamPower:()=>ms,teamSize:()=>qr,today:()=>Ml,totalStars:()=>eu,unequip:()=>pm,unlocked:()=>Zh,vAnyUp:()=>kl,vCanUp:()=>Zr,vCap:()=>Jr,vCollect:()=>lr,vFull:()=>fo,vFullAny:()=>ru,vJob:()=>Mi,vLv:()=>Yh,vPending:()=>or,vSpeed:()=>Nm,vSpeedCost:()=>Ll,vTick:()=>su,vUpgrade:()=>Um});var sm="hollowfire.meta.v1",ar="hollowfire.run.v1",Ml=(n=Date.now())=>{let e=new Date(n);return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},vx=n=>{let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0},rm=n=>()=>{let e=n=n+1831565813|0;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296};function _l(n=Date.now()){return{v:2,gold:1500,gems:600,scrolls:3,stones:20,heroes:{bran:{lv:1,stars:1,shards:0},wren:{lv:1,stars:1,shards:0}},gear:[],gid:1,pity:0,pulls:0,ups:{},team:["bran","wren"],diff:"normal",stage:1,stars:{},runs:0,wins:0,settings:{sound:!0,music:!0,gfx:"high"},seenHow:!1,newHeroes:[],stats:{wins:0,kills:0,summons:0,levels:0,chests:0,afk:0,buys:0,gearUps:0,stars:0,nights:0,bosses:0,elites:0,goblins:0},records:{endless:0,rush:0},starChests:0,ach:{},village:jh(n),daily:null,login:{day:0,last:""},pass:{xp:0,prem:!1,free:[],paid:[]},shop:{day:"",bought:[],freeChest:0},offers:{bought:[]},afk:{since:n},firstGear:!1}}function jh(n=Date.now()){let e={keep:1,lumber:1,quarry:1,farm:1,store:1,market:1,forge:1,altar:1,tavern:1},t={};for(let i of Object.keys(Tt))t[i]=n;return{b:e,res:{wood:500,stone:400,food:300},jobs:[],builders:1,col:t,frac:{}}}function aT(n,e){let t=jh(e),i=n.ups||{},s=t.b;s.hearth=Math.max(i.roots||0,i.kindle||0),s.workshop=Math.max(i.axes||0,i.wards||0),s.longhouse=i.kin||0,s.shrine=i.mastery||0,s.warhall=i.slot3?1:0;let r=1;for(let a of["hearth","workshop","longhouse","shrine","warhall"])s[a]>0&&(r=Math.max(r,Tt[a].unlock,s[a]));s.keep=Math.min(10,r),n.runs>0&&(s.market=Math.min(s.keep,3),s.forge=Math.min(s.keep,3));for(let a of["hearth","workshop","longhouse","shrine","warhall"])s[a]||delete s[a];n.afk&&n.afk.since&&(t.col.market=t.col.forge=n.afk.since),n.village=t,Dm(n)}function am(n=globalThis.localStorage,e=Date.now()){let t=null;try{t=JSON.parse(n.getItem(sm))}catch{t=null}if(!t||typeof t!="object")return _l(e);(!t.v||t.v<2)&&(t=oT(t,e));let i=_l(e),s=!!t.village;for(let r of Object.keys(i))t[r]===void 0&&r!=="village"&&(t[r]=i[r]);if(!s)aT(t,e);else{let r=t.village,a=jh(e);r.b=Object.assign({},r.b),r.res=Object.assign({},a.res,r.res),r.col=Object.assign({},a.col,r.col),r.jobs=r.jobs||[],r.frac=r.frac||{},r.builders=r.builders||1}t.settings=Object.assign({},i.settings,t.settings||{}),t.stats=Object.assign({},i.stats,t.stats||{});for(let r of["login","pass","shop","offers","afk","records","ach"])t[r]=Object.assign({},i[r],t[r]||{});for(let r of Object.keys(t.heroes)){if(!gt[r]){delete t.heroes[r];continue}let a=t.heroes[r];a.lv=Math.max(1,Math.min(Ci,a.lv|0||1)),a.stars=Math.max(1,Math.min(ws,a.stars|0||1)),a.shards=a.shards|0}return t.team=(t.team||[]).filter(r=>t.heroes[r]),t.team.length||(t.team=Object.keys(t.heroes).slice(0,2)),t.gear=(t.gear||[]).filter(r=>Pi[r.slot]&&wo.includes(r.rar)).map(r=>r.eq&&!t.heroes[r.eq]?Object.assign(r,{eq:null}):r),t.stage=Math.max(1,Math.min(xr,t.stage|0||1)),t}function oT(n,e){let t=_l(e),i={moss:"mira",lyra:"corvin"};t.gold+=Math.round((n.embers||0)*8),t.gems+=Math.round((n.shards||0)*3),t.heroes={};for(let[s,r]of Object.entries(n.heroes||{})){let a=i[s]||s;gt[a]&&(t.heroes[a]={lv:Math.max(1,r.lv|0),stars:Math.max(1,Math.min(ws,r.stars|0||1)),shards:(r.dupes|0)*10})}return Object.keys(t.heroes).length||(t.heroes=_l(e).heroes),t.team=(n.team||[]).map(s=>i[s]||s).filter(s=>t.heroes[s]),t.ups=n.ups||{},t.pity=n.pity|0,t.pulls=n.pulls|0,t.runs=n.runs|0,t.wins=n.wins|0,t.diff=n.diff||"normal",t.settings=Object.assign(t.settings,n.settings||{}),t.seenHow=!!n.seenHow,n.best&&Object.values(n.best).some(s=>s>=8)&&(t.stage=3,t.gems+=200),t}function om(n,e=globalThis.localStorage){try{e.setItem(sm,JSON.stringify(n))}catch{}}var qr=n=>2+(n.ups.slot3?1:0);function yx(n,e){return n.gear.filter(t=>t.eq===e)}function wl(n,e){let t={dmg:0,hp:0,rate:0,cd:0};for(let s of yx(n,e)){let r=ac(s);for(let a in t)t[a]+=r[a]}let i=2*(Yh(n,"keep")-1);return t.dmg+=i,t.hp+=i,t}var Yh=(n,e)=>n.village&&n.village.b[e]||0,lm=(n,e)=>Math.round(rc(e)*(1-.03*Yh(n,"tavern")));function ps(n,e){let t=n.heroes[e];return t?Og(e,t.lv,t.stars,wl(n,e)):0}function ms(n){return n.team.slice(0,qr(n)).reduce((e,t)=>e+ps(n,t),0)}function Sl(n){return n.team.slice(0,qr(n)).filter(e=>n.heroes[e]).map(e=>({id:e,lv:n.heroes[e].lv,stars:n.heroes[e].stars,gm:wl(n,e)}))}function Kh(n,e){let t=n.heroes[e];return!!t&&t.lv<Ci&&n.gold>=lm(n,t.lv)}function cm(n,e){if(!Kh(n,e))return!1;let t=n.heroes[e];return n.gold-=lm(n,t.lv),t.lv++,n.stats.levels++,!0}function co(n,e){let t=n.heroes[e];return!!t&&t.stars<ws&&t.shards>=Mo[t.stars]}function hm(n,e){if(!co(n,e))return!1;let t=n.heroes[e];return t.shards-=Mo[t.stars],t.stars++,!0}function um(n,e,t){n.heroes[e]?n.heroes[e].shards+=t:(n.heroes[e]={lv:1,stars:1,shards:Math.max(0,t-sc[gt[e].rar]*2)},n.newHeroes.includes(e)||n.newHeroes.push(e))}function oo(n,e,t){let i={uid:n.gid++,slot:e,rar:t,lv:1,eq:null};return n.gear.push(i),i}var dm=n=>Pi[n.slot].names[wo.indexOf(n.rar)];function fm(n,e,t){let i=n.gear.find(s=>s.uid===e);if(!i||!n.heroes[t])return!1;for(let s of n.gear)s.eq===t&&s.slot===i.slot&&(s.eq=null);return i.eq=t,!0}function pm(n,e){let t=n.gear.find(i=>i.uid===e);t&&(t.eq=null)}function Jh(n,e){let t=Eo(e.lv);return e.lv<la[e.rar]&&n.gold>=t.gold&&n.stones>=t.stones}function mm(n,e){let t=n.gear.find(s=>s.uid===e);if(!t||!Jh(n,t))return!1;let i=Eo(t.lv);return n.gold-=i.gold,n.stones-=i.stones,t.lv++,n.stats.gearUps++,!0}function El(n){let e={};for(let t of n.gear){if(t.rar==="M")continue;let i=t.slot+t.rar;(e[i]||(e[i]=[])).push(t)}return Object.values(e).filter(t=>t.length>=3)}function _x(n,e,t){let i=n.gear.filter(o=>o.slot===e&&o.rar===t).sort((o,l)=>(l.eq?1:0)-(o.eq?1:0)||l.lv-o.lv);if(i.length<3||t==="M")return null;let[s,...r]=i.slice(0,3),a=wo[wo.indexOf(t)+1];for(let o of r)n.gear.splice(n.gear.indexOf(o),1);return s.rar=a,s.lv=Math.max(1,Math.round(s.lv*.7)),s}function gm(n){let e=[],t,i=0;for(;i++<200;){let s=El(n)[0];if(!s)break;t=_x(n,s[0].slot,s[0].rar),t&&e.push(t)}return e}var sr=Object.keys(Pi);function bm(n,e){let t=0;for(let[i,s]of e)if(t+=s,n<t)return i;return e[e.length-1][0]}var jr={wood:{name:"Wooden Chest",gems:60,free:4*36e5,gear:[1,[["C",.7],["R",.28],["E",.02]]],gold:[300,700],stones:6,shards:0},silver:{name:"Silver Chest",gems:180,gear:[2,[["C",.25],["R",.55],["E",.18],["L",.02]]],gold:[800,1500],stones:15,shards:10},gold:{name:"Golden Chest",gems:480,gear:[3,[["R",.35],["E",.5],["L",.14],["M",.01]]],gold:[2e3,3500],stones:35,shards:30,scroll:1}};function Xr(n,e,t=Math.random){let i=jr[e],s=[];for(let a=0;a<i.gear[0];a++){let o=oo(n,sr[Math.floor(t()*sr.length)],bm(t(),i.gear[1]));s.push({k:"gear",g:o})}let r=Math.round(i.gold[0]+t()*(i.gold[1]-i.gold[0]));if(n.gold+=r,s.push({k:"gold",n:r}),n.stones+=i.stones,s.push({k:"stones",n:i.stones}),i.shards){let a=Ri.filter(l=>gt[l].rar!=="R"||t()<.5),o=a[Math.floor(t()*a.length)];um(n,o,i.shards),s.push({k:"shards",id:o,n:i.shards})}return i.scroll&&(n.scrolls+=i.scroll,s.push({k:"scrolls",n:i.scroll})),n.stats.chests++,s}function xm(n,e,t=Date.now(),i){let s=jr[e];return e==="wood"&&t-(n.shop.freeChest||0)>=s.free?(n.shop.freeChest=t,Xr(n,e,i)):n.gems<s.gems?null:(n.gems-=s.gems,n.stats.buys++,Xr(n,e,i))}var Tl=(n,e=Date.now())=>Math.max(0,jr.wood.free-(e-(n.shop.freeChest||0)));function Mx(n,e=Math.random){n.pity++,n.pulls++,n.stats.summons++;let t;if(n.pity>=yn.pity)t="SSR";else{let a=e();t=a<yn.rates.SSR?"SSR":a<yn.rates.SSR+yn.rates.SR?"SR":"R"}t==="SSR"&&(n.pity=0);let i=Ri.filter(a=>gt[a].rar===t),s=i[Math.floor(e()*i.length)],r=!n.heroes[s];return r?(n.heroes[s]={lv:1,stars:1,shards:0},n.newHeroes.includes(s)||n.newHeroes.push(s)):n.heroes[s].shards+=sc[t],{id:s,rar:t,isNew:r,shards:r?0:sc[t]}}function vm(n,e,t){if(n.scrolls>=e)n.scrolls-=e;else{let s=e>=10?yn.gems10:yn.gems*e;if(n.gems<s)return null;n.gems-=s}let i=[];for(let s=0;s<e;s++)i.push(Mx(n,t));return i}function ym(n,e){let t=n.ups[e]||0;return t<_o[e].max&&n.gold>=Tu(e,t)}function lT(n,e){if(!ym(n,e))return!1;let t=n.ups[e]||0;return n.gold-=Tu(e,t),n.ups[e]=t+1,!0}var lo=(n,e)=>{let t=n.stars[e]||{};return Math.max(t.easy||0,t.normal||0,t.hard||0)},Zh=(n,e)=>e<=n.stage;function _m(n,e,t,i,s,r,a,o,l=Math.random,c={}){let h=n.stars[e]||(n.stars[e]={}),u=i&&!(h[t]>0),d=Fg(e,t,i,s,r,u,a);wx(n,d,c),n.gold+=d.gold,n.stones+=d.stones,n.gems+=d.gems,n.scrolls+=d.scrolls,n.pass.xp+=d.passXp;let p=[];for(let b=0;b<d.gear;b++){let m=l(),f=pt(e),y=bm(m,f.c===1?[["C",.65],["R",.3],["E",.05]]:f.c===2?[["C",.35],["R",.45],["E",.17],["L",.03]]:[["R",.45],["E",.42],["L",.12],["M",.01]]);p.push(oo(n,sr[Math.floor(l()*sr.length)],y))}!n.firstGear&&i&&(n.firstGear=!0,p.push(oo(n,"weapon","R"))),n.runs++,n.stats.kills+=o,n.stats.nights+=s;let g=!1;if(i){n.wins++,n.stats.wins++;let b=h[t]||0;a>b&&(n.stats.stars+=a-b,h[t]=a),e===n.stage&&e<xr&&(n.stage=e+1,g=!0)}return{rw:d,items:p,firstClear:u,newStage:g}}var cT=(n,e)=>({power:ms(n),rec:ca(e)});function hT(n,e){let t=n.village.res;for(let i of Ss)e[i]&&(t[i]+=e[i])}function wx(n,e,t){hT(n,e),e.gold=Math.round(e.gold*(t.goldK||1))+(t.loot?t.loot.gold:0),e.gems+=t.loot?t.loot.gems:0,e.loot=t.loot?t.loot.gems:0,n.stats.bosses+=t.bossKills||0,n.stats.elites+=t.elites||0,n.stats.goblins+=t.goblins||0}var Qh=(n,e)=>n.stage>=nc[e];function Mm(n,e,t,i,s=Math.random,r={}){let a=n.records[e]||0,o=(e==="endless"?oc:lc)(t,a);wx(n,o,r),n.gold+=o.gold,n.stones+=o.stones,n.gems+=o.gems,n.scrolls+=o.scrolls,n.pass.xp+=o.passXp;let l=[];for(let h=0;h<o.gear;h++)l.push(oo(n,sr[Math.floor(s()*sr.length)],bm(s(),[["R",.5],["E",.38],["L",.11],["M",.01]])));n.runs++,n.stats.kills+=i,e==="endless"&&(n.stats.nights+=t);let c=t>a;return c&&(n.records[e]=t),{rw:o,items:l,record:c,best:Math.max(a,t),prev:a}}var Yr=15,eu=n=>Object.values(n.stars).reduce((e,t)=>e+(t.easy||0)+(t.normal||0)+(t.hard||0),0),Sx=n=>(n+1)%3===0?{gems:200,scrolls:1,chests:{gold:1}}:{gems:150,scrolls:1},Al=n=>eu(n)>=(n.starChests+1)*Yr;function wm(n,e=Math.random){if(!Al(n))return null;let t=Sx(n.starChests);return n.starChests++,Pm(n,t,{},e)}var Ex=[{id:"stage",name:"Pathfinder",text:"Clear campaign stages",tiers:[5,10,20,30],gems:[50,100,150,300],val:n=>n.stage-1+(n.stars[xr]&&lo(n,xr)?1:0)},{id:"kills",name:"Monster Bane",text:"Defeat monsters",tiers:[500,2e3,8e3,25e3],gems:[50,100,200,300],val:n=>n.stats.kills},{id:"heroes",name:"Gathering",text:"Own different heroes",tiers:[4,8,12,15],gems:[50,100,200,400],val:n=>Object.keys(n.heroes).length},{id:"bosses",name:"Giant Slayer",text:"Defeat bosses",tiers:[3,10,30,80],gems:[50,100,200,300],val:n=>n.stats.bosses},{id:"elites",name:"Glow Hunter",text:"Defeat elite monsters",tiers:[10,50,200,600],gems:[50,100,200,300],val:n=>n.stats.elites},{id:"goblins",name:"Thief Catcher",text:"Catch treasure goblins",tiers:[3,15,50,120],gems:[50,100,200,300],val:n=>n.stats.goblins},{id:"stars3",name:"Perfectionist",text:"Stages with 3 stars",tiers:[5,15,30],gems:[80,150,300],val:n=>Object.keys(n.stars).filter(e=>lo(n,+e)>=3).length},{id:"endless",name:"Night Watch",text:"Endless: best night",tiers:[5,10,15,20,25],gems:[50,100,150,250,400],val:n=>n.records.endless||0},{id:"rush",name:"Boss Breaker",text:"Boss rush: best round",tiers:[2,4,6,8],gems:[60,120,200,400],val:n=>n.records.rush||0},{id:"summons",name:"Spirit Caller",text:"Summon heroes",tiers:[10,50,150],gems:[50,120,250],val:n=>n.stats.summons},{id:"power",name:"Rising Power",text:"Reach team power",tiers:[2e3,5e3,1e4,2e4],gems:[50,100,200,300],val:n=>ms(n)}];function Rl(n){return Ex.map(e=>{let t=n.ach[e.id]||0,i=e.val(n),s=t>=e.tiers.length,r=e.tiers[Math.min(t,e.tiers.length-1)];return{id:e.id,name:e.name,text:e.text,tier:t,tiers:e.tiers.length,val:i,goal:r,gems:s?0:e.gems[t],done:s,ready:!s&&i>=r}})}function Sm(n,e){let t=Rl(n).find(i=>i.id===e);return!t||!t.ready?null:(n.ach[e]=t.tier+1,n.gems+=t.gems,[{k:"gems",n:t.gems}])}function Tx(n){return{gold:240+45*n.stage,stones:1+Math.floor(n.stage/6)}}function Ax(n,e=Date.now()){let t=Math.min(12,(e-n.afk.since)/36e5),i=Tx(n);return{hours:t,gold:Math.floor(i.gold*t),stones:Math.floor(i.stones*t)}}function uT(n,e=Date.now()){let t=Ax(n,e);return t.gold<1?null:(n.gold+=t.gold,n.stones+=t.stones,n.afk.since=e,n.stats.afk++,t)}var tu=[{gems:100},{gold:5e3},{scrolls:1},{chest:"silver"},{gems:200},{stones:40},{chest:"gold",scrolls:2}],Kr=(n,e=Date.now())=>n.login.last!==Ml(e);function Em(n,e=Date.now(),t){if(!Kr(n,e))return null;let i=tu[n.login.day%7],s=[];return i.gems&&(n.gems+=i.gems,s.push({k:"gems",n:i.gems})),i.gold&&(n.gold+=i.gold,s.push({k:"gold",n:i.gold})),i.scrolls&&(n.scrolls+=i.scrolls,s.push({k:"scrolls",n:i.scrolls})),i.stones&&(n.stones+=i.stones,s.push({k:"stones",n:i.stones})),i.chest&&s.push(...Xr(n,i.chest,t)),n.login.day=(n.login.day+1)%7,n.login.last=Ml(e),s}var Rx=[{id:"win",text:"Win {n} stages",stat:"wins",n:2,gems:30,xp:30},{id:"kill",text:"Defeat {n} monsters",stat:"kills",n:250,gems:20,xp:20},{id:"nights",text:"Survive {n} nights",stat:"nights",n:6,gems:20,xp:20},{id:"summon",text:"Summon {n} hero",stat:"summons",n:1,gems:30,xp:20},{id:"level",text:"Level up heroes {n} times",stat:"levels",n:3,gems:20,xp:20},{id:"chest",text:"Open {n} chest",stat:"chests",n:1,gems:20,xp:20},{id:"afk",text:"Collect from your village",stat:"afk",n:1,gems:20,xp:20},{id:"gear",text:"Upgrade gear {n} times",stat:"gearUps",n:2,gems:20,xp:20},{id:"stars",text:"Earn {n} new stars",stat:"stars",n:2,gems:40,xp:30}];function ho(n,e=Date.now()){let t=Ml(e);if(!n.daily||n.daily.day!==t){let i=rm(vx(t)),s=Rx.slice(),r=[];for(;r.length<5;)r.push(s.splice(Math.floor(i()*s.length),1)[0]);n.daily={day:t,quests:r.map(a=>({id:a.id,base:n.stats[a.stat],done:!1})),bonus:!1}}return n.daily}function Cl(n,e){return ho(n,e).quests.map(i=>{let s=Rx.find(a=>a.id===i.id),r=Math.min(s.n,n.stats[s.stat]-i.base);return{...s,text:s.text.replace("{n}",s.n),prog:r,ready:r>=s.n&&!i.done,done:i.done}})}function Tm(n,e,t){let i=ho(n,t),s=i.quests.find(a=>a.id===e),r=Cl(n,t).find(a=>a.id===e);return!s||!r||!r.ready?null:(s.done=!0,n.gems+=r.gems,n.pass.xp+=r.xp,[{k:"gems",n:r.gems},{k:"xp",n:r.xp}])}function Am(n,e,t){let i=ho(n,e);return i.bonus||!i.quests.every(s=>s.done)?null:(i.bonus=!0,Xr(n,"silver",t))}var ei={tiers:30,xp:100,premGems:1200};function Pl(n,e){return n==="free"?e%10===0?{chest:"gold"}:e%5===0?{scrolls:1}:e%2?{gold:1e3+e*100}:{gems:40}:e===30?{ssr:1}:e%5===0?{scrolls:2,gems:150}:e%3===0?{chest:"silver"}:e%2?{stones:25}:{gems:80}}var uo=n=>Math.min(ei.tiers,Math.floor(n.pass.xp/ei.xp));function rr(n,e,t){return t<=uo(n)&&!n.pass[e==="free"?"free":"paid"].includes(t)&&(e==="free"||n.pass.prem)}function nu(n,e,t,i=Math.random){if(!rr(n,e,t))return null;n.pass[e==="free"?"free":"paid"].push(t);let s=Pl(e,t),r=[];if(s.gems&&(n.gems+=s.gems,r.push({k:"gems",n:s.gems})),s.gold&&(n.gold+=s.gold,r.push({k:"gold",n:s.gold})),s.scrolls&&(n.scrolls+=s.scrolls,r.push({k:"scrolls",n:s.scrolls})),s.stones&&(n.stones+=s.stones,r.push({k:"stones",n:s.stones})),s.chest&&r.push(...Xr(n,s.chest,i)),s.ssr){let a=Ri.filter(l=>gt[l].rar==="SSR"),o=a.find(l=>!n.heroes[l])||a[Math.floor(i()*a.length)];um(n,o,60),r.push({k:"hero",id:o})}return r}function Rm(n){return n.pass.prem||n.gems<ei.premGems?!1:(n.gems-=ei.premGems,n.pass.prem=!0,n.stats.buys++,!0)}function Cm(n,e){let t=[];for(let i=1;i<=uo(n);i++)for(let s of["free","prem"]){let r=rr(n,s,i)&&nu(n,s,i,e);r&&t.push(...r)}return t}var dT=[{id:"gold5",name:"Pile of Gold",give:{gold:5e3},gems:80},{id:"gold20",name:"Chest of Gold",give:{gold:22e3},gems:300,tag:"-25%"},{id:"scroll1",name:"Spirit Scroll",give:{scrolls:1},gems:240,tag:"-20%"},{id:"scroll5",name:"Bundle of Scrolls",give:{scrolls:5},gems:1150,tag:"-23%"},{id:"stones",name:"Forge Stones",give:{stones:60},gold:6e3},{id:"stones2",name:"Forge Stones",give:{stones:120},gems:150},{id:"epic",name:"Epic Gear",give:{gear:"E"},gems:520},{id:"rare",name:"Rare Gear",give:{gear:"R"},gold:9e3},{id:"shardsSR",name:"SR Hero Shards",give:{shards:"SR",n:15},gems:260},{id:"shardsSSR",name:"SSR Hero Shards",give:{shards:"SSR",n:15},gems:520,tag:"HOT"}];function Il(n,e=Date.now()){let t=Ml(e);n.shop.day!==t&&(n.shop.day=t,n.shop.bought=[]);let i=rm(vx("deals"+t)),s=dT.slice(),r=[{id:"gift",name:"Daily Gift",give:{gems:50},free:!0}];for(;r.length<6;)r.push(s.splice(Math.floor(i()*s.length),1)[0]);return r.map(a=>a.give.shards?{...a,hero:Ri.filter(o=>gt[o].rar===a.give.shards)[Math.floor(i()*5)%Ri.filter(o=>gt[o].rar===a.give.shards).length]}:a)}function Pm(n,e,t,i){let s=[];if(e.gold&&(n.gold+=e.gold,s.push({k:"gold",n:e.gold})),e.gems&&(n.gems+=e.gems,s.push({k:"gems",n:e.gems})),e.scrolls&&(n.scrolls+=e.scrolls,s.push({k:"scrolls",n:e.scrolls})),e.stones&&(n.stones+=e.stones,s.push({k:"stones",n:e.stones})),e.gear){let r=oo(n,sr[Math.floor(i()*sr.length)],e.gear);s.push({k:"gear",g:r})}if(e.shards&&t.hero&&(um(n,t.hero,e.n),s.push({k:"shards",id:t.hero,n:e.n})),e.chests)for(let[r,a]of Object.entries(e.chests))for(let o=0;o<a;o++)s.push(...Xr(n,r,i));return s}function Im(n,e,t=Date.now(),i=Math.random){let s=Il(n,t).find(r=>r.id===e);return!s||n.shop.bought.includes(e)||s.gems&&n.gems<s.gems||s.gold&&n.gold<s.gold?null:(s.gems&&(n.gems-=s.gems),s.gold&&(n.gold-=s.gold),n.shop.bought.push(e),s.free||n.stats.buys++,Pm(n,s.give,s,i))}var im=[{id:"starter",name:"Starter Pack",give:{scrolls:5,gold:2e4,chests:{gold:1}},gems:980,value:"x5 VALUE",once:!0},{id:"hero",name:"Hero Bundle",give:{scrolls:10,chests:{silver:2}},gems:2200,value:"x3 VALUE"},{id:"forge",name:"Forge Bundle",give:{stones:300,gold:4e4,gear:"L"},gems:1500,value:"x4 VALUE"},{id:"chests",name:"Treasure Hoard",give:{chests:{gold:3,silver:3}},gems:1800,value:"x2 VALUE"}];function iu(n,e=Date.now()){let t=Math.floor(e/2592e5),i=rm(t*7+3),s=im.filter(l=>l.id!=="starter"),r=[im[0],s[Math.floor(i()*s.length)]],a=s.filter(l=>l!==r[1]);r.push(a[Math.floor(i()*a.length)]);let o=(t+1)*3*864e5;return r.filter(l=>!(l.once&&n.offers.bought.includes(l.id))).map(l=>({...l,key:l.once?l.id:l.id+t,ends:o}))}function Lm(n,e,t=Date.now(),i=Math.random){let s=iu(n,t).find(r=>r.key===e);return!s||n.offers.bought.includes(e)||n.gems<s.gems?null:(n.gems-=s.gems,n.offers.bought.push(e),n.stats.buys++,Pm(n,s.give,s,i))}function km(n,e=Date.now()){let t=Cl(n,e);return{heroes:Object.keys(n.heroes).some(i=>co(n,i))||n.newHeroes.length>0,summon:n.scrolls>0||n.gems>=yn.gems,quests:t.some(i=>i.ready)||!n.daily.bonus&&t.every(i=>i.done)||Rl(n).some(i=>i.ready),battle:Al(n),village:kl(n,e)||Object.values(or(n,e).by).some(i=>i>=1),login:Kr(n,e),pass:Array.from({length:uo(n)},(i,s)=>s+1).some(i=>rr(n,"free",i)||rr(n,"prem",i)),shop:Tl(n,e)===0||!Il(n,e).length||!n.shop.bought.includes("gift"),tribe:Object.keys(_o).some(i=>ym(n,i)),gear:El(n).length>0}}function Dm(n){let e=n.village.b;n.ups=n.ups||{},n.ups.roots=n.ups.kindle=e.hearth||0,n.ups.axes=n.ups.wards=e.workshop||0,n.ups.kin=e.longhouse||0,n.ups.mastery=e.shrine||0,n.ups.slot3=e.warhall?1:0}var Mi=(n,e)=>n.village.jobs.find(t=>t.id===e),Jr=n=>hc(Yh(n,"store"));function su(n,e=Date.now()){let t=[];return n.village.jobs=n.village.jobs.filter(i=>i.until>e?!0:(fT(n,i,e),t.push(i.id),!1)),t}function fT(n,e,t){let i=n.village;Tt[e.id].prod&&lr(n,t,e.id),i.b[e.id]=e.to,i.col[e.id]=i.col[e.id]||t,Dm(n),n.stats.vups=(n.stats.vups||0)+1}function or(n,e=Date.now()){let t=n.village,i={wood:0,stone:0,food:0,gold:0,stones:0,scrolls:0,by:{}};for(let s of Ii){let r=Tt[s];if(!r.prod||!t.b[s]||Mi(n,s))continue;let a=Math.min(Ru,Math.max(0,(e-(t.col[s]||e))/36e5)),o=ha(s,t.b[s],n.stage)*a;i[r.prod]+=o,i.by[s]=o}return i}var fo=(n,e,t=Date.now())=>{let i=n.village,s=Tt[e];return!s.prod||!i.b[e]?!1:(t-(i.col[e]||t))/36e5>=Ru||Ss.includes(s.prod)&&i.res[s.prod]>=Jr(n)};function lr(n,e=Date.now(),t){let i=n.village,s=or(n,e),r=Jr(n),a={};for(let[o,l]of Object.entries(s.by)){if(t&&o!==t)continue;let c=Tt[o].prod;if(i.col[o]=e,Ss.includes(c)){let h=Math.max(0,Math.min(Math.floor(l),r-i.res[c]));i.res[c]+=h,h&&(a[c]=(a[c]||0)+h)}else if(c==="scrolls"){i.frac.scrolls=(i.frac.scrolls||0)+l;let h=Math.floor(i.frac.scrolls);h&&(i.frac.scrolls-=h,n.scrolls+=h,a.scrolls=h)}else{let h=Math.floor(l);c==="gold"?n.gold+=h:n.stones+=h,h&&(a[c]=(a[c]||0)+h)}}return Object.keys(a).length&&!t&&n.stats.afk++,a}function Zr(n,e,t=Date.now()){let i=n.village,s=Tt[e],r=i.b[e]||0,a=i.b.keep,o=zg(e,r),l=Bg(e,r),c={ok:!1,why:"",cost:o,time:l,lv:r};if(r>=s.max)return c.why="Max level",c;if(Mi(n,e))return c.why="Upgrading",c;if(a<s.unlock)return c.why=`Needs Keep level ${s.unlock}`,c;if(e==="keep"&&n.stage<To[r+1])return c.why=`Reach stage ${pt(To[r+1]).name} first`,c;if(e!=="keep"&&r>=Ao(e,a))return c.why="Raise the Keep first",c;if(i.jobs.length>=i.builders)return c.why="Your builder is busy",c;for(let[h,u]of Object.entries(o))if((h==="gold"?n.gold:i.res[h])<u)return c.why=`Not enough ${h}`,c;return c.ok=!0,c}function Um(n,e,t=Date.now()){let i=Zr(n,e,t);if(!i.ok)return!1;let s=n.village;for(let[r,a]of Object.entries(i.cost))r==="gold"?n.gold-=a:s.res[r]-=a;return Tt[e].prod&&s.b[e]&&lr(n,t,e),s.jobs.push({id:e,to:i.lv+1,until:t+i.time*1e3,total:i.time}),!0}var Ll=(n,e,t=Date.now())=>{let i=Mi(n,e);return i?Hg(Math.max(0,(i.until-t)/1e3)):0};function Nm(n,e,t=Date.now()){let i=Mi(n,e);if(!i)return!1;let s=Ll(n,e,t);return n.gems<s?!1:(n.gems-=s,i.until=t,su(n,t),!0)}function Om(n){return n.village.builders>=2||n.gems<Ro?!1:(n.gems-=Ro,n.village.builders=2,n.stats.buys++,!0)}var ru=(n,e=Date.now())=>Ii.some(t=>Tt[t].prod&&Ss.includes(Tt[t].prod)&&n.village.res[Tt[t].prod]>=Jr(n)),kl=(n,e=Date.now())=>Ii.some(t=>Zr(n,t,e).ok);var G=(n,e=document)=>e.querySelector(n),Ze=(n,e=document)=>[...e.querySelectorAll(n)],na=n=>{let e=document.createElement("template");return e.innerHTML=n.trim(),e.content.firstChild},Ue=n=>`assets/ui/i_${n}.png`,ti=n=>`assets/ui/p_${n}.png`,Gx=n=>`assets/ui/b_${n}.png`,Nt=(n,e="ic")=>`<img class="${e}" src="${Ue(n)}" alt="">`,Ie=n=>n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,"")+"M":n>=1e4?Math.floor(n/1e3)+"K":Math.floor(n).toLocaleString("en-US"),ni={back:'<svg width="22" height="22" viewBox="0 0 20 20"><path d="M13 3l-7 7 7 7" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',x:'<svg width="16" height="16" viewBox="0 0 14 14"><path d="M2 2l10 10M12 2L2 12" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',pause:'<svg width="18" height="18" viewBox="0 0 18 18"><rect x="3" y="2" width="4.5" height="14" rx="1.5" fill="#fff"/><rect x="10.5" y="2" width="4.5" height="14" rx="1.5" fill="#fff"/></svg>',gear:'<svg width="22" height="22" viewBox="0 0 20 20"><circle cx="10" cy="10" r="3" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M10 1.5v3M10 15.5v3M1.5 10h3M15.5 10h3M4 4l2 2M14 14l2 2M4 16l2-2M14 6l2-2" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>',sun:'<svg width="18" height="18" viewBox="0 0 20 20"><circle cx="10" cy="10" r="4.5" fill="#fff8d0"/></svg>',moon:'<svg width="16" height="16" viewBox="0 0 20 20"><path d="M13 2a8 8 0 1 0 5 13A7 7 0 0 1 13 2z" fill="#fff"/></svg>',soul:'<svg viewBox="0 0 20 20"><path d="M10 2c3 4 6 6 6 10a6 6 0 0 1-12 0c0-3 2-4 3-6 0 2 1 3 2 3 0-3 0-5 1-7z" fill="#6fd4ff"/><circle cx="8" cy="12" r="1.2" fill="#0a2a4a"/><circle cx="12" cy="12" r="1.2" fill="#0a2a4a"/></svg>',vill:'<svg viewBox="0 0 20 20"><circle cx="10" cy="6" r="3.5" fill="#f0c098"/><path d="M4 18c0-5 3-7 6-7s6 2 6 7z" fill="#c8843a"/></svg>',lock:'<svg width="22" height="22" viewBox="0 0 20 20"><rect x="4" y="9" width="12" height="9" rx="2" fill="#ddd"/><path d="M6.5 9V6.5a3.5 3.5 0 0 1 7 0V9" fill="none" stroke="#ddd" stroke-width="2.4"/></svg>'},Vx=n=>`data:image/svg+xml,${encodeURIComponent(n.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '))}`,Wm=Vx(ni.soul),pT=Vx(ni.vill);var Wx={weapon:"w",armor:"a",helm:"h",charm:"c"},Hl=n=>Ue(`${Wx[n.slot]}_${n.rar}`),$x={gold:"gold",gems:"gems",scrolls:"scrolls",stones:"stones",xp:"xp",wood:"wood",stone:"stone",food:"food"},Fl=n=>`assets/ui/v_${n}.png`,C=null;function $m(n){C=n;let e=G("#hf-ui");e.innerHTML=`
  <div class="hf-scr" id="hf-home">
    <div id="hf-vlab"></div><div class="top"><div class="me"><div class="av"><img src="${ti("shaman")}"></div><div><div class="nm T">Hollow Shaman</div><div class="pw"><img src="${Ue("power")}"><span id="hf-pw"></span></div></div></div>
      <div class="vres" id="hf-vres"></div><div class="curs" id="hf-curs"></div><button class="sq" id="hf-set" style="margin-top:2px">${ni.gear}</button></div>
    <div class="side l">
      <button class="ib" data-go="login"><div class="bb"><img src="${Ue("chest_gold")}"></div><div class="lb">Login</div></button>
      <button class="ib" data-go="quests"><div class="bb"><img src="${Ue("book")}"></div><div class="lb">Quests</div></button>
      <button class="ib" data-go="pass"><div class="bb"><img src="${Ue("xp")}"></div><div class="lb">Pass</div></button>
      <button class="ib" data-go="shop"><div class="bb"><img src="${Ue("gems")}"></div><div class="lb">Shop</div></button>
    </div>
    <div class="side r">
      <button class="ib" data-go="heroes"><div class="bb"><img src="${ti("kael")}" style="border-radius:12px;width:48px;height:48px"></div><div class="lb">Heroes</div></button>
      <button class="ib" data-go="summon"><div class="bb"><img src="${Ue("scrolls")}"></div><div class="lb">Summon</div></button>
      <button class="ib" data-go="armory"><div class="bb"><img src="${Ue("w_L")}"></div><div class="lb">Armory</div></button>
      <button class="ib" data-go="tribe"><div class="bb"><img src="${Fl("keep")}"></div><div class="lb">Village</div></button>
    </div>
    <button class="afk" id="hf-afk"><img src="${Ue("chest_open")}"><span class="T" id="hf-afkt" style="font-size:15px"></span></button><button class="bchip" id="hf-bchip"></button>
    <div class="battle"><button class="B o" id="hf-battle">Battle</button><div class="st" id="hf-stage"></div></div>
    <button class="B x sm" id="hf-cont" style="position:absolute;right:calc(var(--sr) + 84px);bottom:calc(var(--sb) + 18px);display:none">Continue run</button>
    <div class="ver">v${ec}</div>
  </div>
  ${cr("map","Campaign",'<div class="chap" id="hf-chaps"></div><div class="map" id="hf-mapv"></div>')}
  ${cr("heroes","Heroes",'<div class="grid scroll" id="hf-hgrid" style="flex:1"></div><div class="P hdet" id="hf-hdet"></div>')}
  ${cr("armory","Armory",'<div style="flex:1;display:flex;flex-direction:column;gap:8px;min-width:0"><div class="tabs" id="hf-atabs"></div><div class="P2 gtgrid scroll" id="hf-agrid" style="flex:1"></div></div><div class="P" style="width:230px;padding:12px;display:flex;flex-direction:column;gap:8px" id="hf-aside"></div>')}
  ${cr("summon","Spirit Altar",'<div class="P" style="flex:1;position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px" id="hf-sum"></div>')}
  ${cr("shop","Shop",'<div style="flex:1;display:flex;flex-direction:column;gap:8px;min-width:0"><div class="tabs" id="hf-stabs"></div><div class="P2 hscroll" id="hf-shopv" style="flex:1;display:flex;gap:12px;padding:14px;align-items:center"></div></div>')}
  ${cr("quests","Daily Quests",'<div class="P scroll" style="flex:1;padding:10px;display:flex;flex-direction:column;gap:6px" id="hf-questsv"></div>')}
  ${cr("pass","Spirit Pass",'<div class="P" style="flex:1;padding:10px;display:flex;flex-direction:column;gap:8px;min-width:0" id="hf-passv"></div>')}
  ${cr("tribe","Village",'<div class="scroll" style="flex:1;display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px;align-content:start" id="hf-tribev"></div>')}
  <div class="hf-scr" id="hf-hud">
    <div class="tl"><div class="phase" id="hf-ph"><span class="pi" id="hf-phi"></span><span id="hf-pht"></span><span class="pb"><i id="hf-pb"></i></span></div>
      <div class="res"><span class="pill nop" id="hf-wood"></span><span class="pill nop" id="hf-soul"></span><span class="pill nop" id="hf-vill"></span></div></div>
    <div class="fuel" id="hf-fuel"><div class="lab">HOLLOWFIRE</div><div class="fb"><i id="hf-fb"></i></div></div>
    <div class="boss" id="hf-boss"><div class="lab" id="hf-bn"></div><div class="bb"><i id="hf-bb"></i></div></div>
    <div class="tr"><button class="sq" id="hf-spd">1x</button><button class="sq" id="hf-pause">${ni.pause}</button></div>
    <div class="heroes" id="hf-hudh"></div>
    <button class="B g skip" id="hf-skip">Start night</button>
    <div class="br"><button class="feed" id="hf-feed"><img src="${Ue("wood")}"><span>FEED</span><span>${10}</span></button><button class="nova" id="hf-nova"><div class="cd" id="hf-ncd"></div><span>SPIRIT<br>RING</span></button></div>
    <div class="joy" id="hf-joy"><i></i></div><div class="down" id="hf-down"></div>
    <div class="hint" id="hf-hint">Drag to<br>move</div>
    <div class="ban" id="hf-ban"><h2 class="T" id="hf-bt"></h2><p id="hf-bs"></p></div>
    <div class="toast" id="hf-toast" style="opacity:0"></div><div id="hf-arrows"></div>
    <div class="P hf-sheet" id="hf-sheet"></div>
  </div>
  ${wi("vb","")}${wi("bless","Choose a blessing")}${wi("stage","")}${wi("reward","Rewards")}${wi("end","")}${wi("login","Daily Login")}${wi("set","Settings")}${wi("pause","Paused")}${wi("how","How to play")}${wi("pick","Equip")}${wi("item","")}`,G("#hf-map .hd .ribbon").outerHTML='<div class="tabs" id="hf-mtabs"></div>',G("#hf-quests .hd .ribbon").outerHTML='<div class="tabs" id="hf-qtabs"></div>',G("#hf-hud .res").insertAdjacentHTML("beforeend",'<span class="pill nop" id="hf-loot" style="display:none"></span>'),e.insertAdjacentHTML("beforeend",'<div id="hf-dn"></div>'),Ze("[data-home]").forEach(t=>t.onclick=()=>{C.sfx.tap(),Ht("home")}),Ze("[data-go]").forEach(t=>t.onclick=()=>{C.sfx.tap();let i=t.dataset.go;i==="login"?pu():Ht(i)}),Ze(".M .xb").forEach(t=>t.onclick=()=>{C.sfx.tap(),Gl(t.closest(".M").id.slice(4))}),G("#hf-battle").onclick=()=>{C.sfx.tap(),Ht("map")},G("#hf-cont").onclick=()=>{C.sfx.tap(),C.continueRun()},G("#hf-set").onclick=()=>{C.sfx.tap(),Jx()},G("#hf-afk").onclick=()=>{let t=lr(C.meta),i=Object.entries(t).map(([s,r])=>({k:s,n:r}));if(!i.length){C.sfx.deny(),Oe(ru(C.meta)?"The Storehouse is full: raise it to hold more":"Nothing to collect yet");return}C.sfx.buy(),C.saveMeta(),vn(i,"Collected"),ur()},G("#hf-bchip").onclick=()=>{C.sfx.tap();let t=C.meta.village.jobs[0];t?Bi(t.id):Ht("tribe")},hr(G("#hf-nova"),()=>C.act("nova")),hr(G("#hf-feed"),()=>C.act("feed")),hr(G("#hf-skip"),()=>C.act("skip")),hr(G("#hf-spd"),()=>{C.sfx.tap(),C.cycleSpeed()}),hr(G("#hf-pause"),()=>{C.sfx.tap(),Wl()}),setInterval(()=>{In==="home"&&qx(),In==="shop"&&Yx()},1e3)}var cr=(n,e,t)=>`<div class="hf-scr pg" id="hf-${n}"><div class="hd"><button class="back" data-home>${ni.back}</button><span class="ribbon">${e}</span><div class="curs" data-curs></div></div><div class="bd">${t}</div></div>`,wi=(n,e)=>`<div class="M" id="hf-m${n}"><div class="P"><span class="ribbon" ${e?"":'style="display:none"'}>${e}</span><button class="xb">${ni.x}</button><div class="mb"></div></div></div>`;function ii(n,e,t){let i=G(`#hf-m${n}`);if(i.querySelector(".mb").innerHTML=e,t!==void 0){let s=i.querySelector(".ribbon");s.textContent=t,s.style.display=t?"":"none"}return i.classList.add("on"),i}function Gl(n){G(`#hf-m${n}`).classList.remove("on"),n==="how"&&C.onHowClose&&(C.onHowClose(),C.onHowClose=null),n==="pause"&&C.pause(!1),n==="reward"&&Qx(),n==="vb"&&(Bl=null),In&&In!=="hud"&&Ht(In)}function hr(n,e){n&&(n.style.touchAction="none",n.addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation(),e(t)}),n.addEventListener("touchstart",t=>t.stopPropagation(),{passive:!0}))}var Cx=n=>`<span class="pill"><img src="${Ue("gold")}">${Ie(n.gold)}<b class="plus" data-shop="gold">+</b></span><span class="pill"><img src="${Ue("gems")}">${Ie(n.gems)}<b class="plus" data-shop="deals">+</b></span>`;function Px(n){Ze("[data-shop]",n).forEach(e=>e.onclick=t=>{t.stopPropagation(),C.sfx.tap(),ea=e.dataset.shop==="gold"?"gold":"deals",Ht("shop")})}function $t(){Ze("[data-curs]").forEach(e=>{e.innerHTML=Cx(C.meta),Px(e)});let n=G("#hf-curs");n.innerHTML=Cx(C.meta),Px(n)}var In="";function Ht(n){In=n,Ze(".hf-scr").forEach(e=>e.classList.toggle("on",e.id==="hf-"+n)),n!=="hud"&&$t(),({home:ur,map:cu,heroes:mo,armory:Nl,summon:jx,shop:ta,quests:Ol,pass:hu,tribe:du}[n]||(()=>{}))(),C.onScreen&&C.onScreen(n)}var fu=()=>In;function ur(){let n=C.meta,e=km(n);G("#hf-pw").textContent=Ie(ms(n)),G("#hf-stage").textContent=`Stage ${pt(n.stage).name} \xB7 ${pt(n.stage).chapter.name}`,G("#hf-cont").style.display=C.hasRunSave()?"":"none";{let t=G("#hf-battle"),i=t.querySelector(".badge");e.battle&&!i&&t.appendChild(na('<span class="badge">!</span>')),!e.battle&&i&&i.remove()}for(let[t,i]of Object.entries({login:e.login,quests:e.quests,pass:e.pass,shop:e.shop,heroes:e.heroes,summon:e.summon,armory:e.gear,tribe:e.village})){let s=G(`.ib[data-go="${t}"]`);if(!s)continue;let r=s.querySelector(".badge");i&&!r&&s.appendChild(na('<span class="badge">!</span>')),!i&&r&&r.remove()}qx()}var Xx=n=>Ue(n==="stones"?"stones":n==="scrolls"?"scrolls":n);function qx(){let n=C.meta,e=or(n),t=Jr(n),i=["wood","stone","food","gold"].filter(r=>e[r]>=1);G("#hf-afk").style.display="none",G("#hf-vres").innerHTML=Ss.map(r=>`<span class="pill nop ${n.village.res[r]>=t?"full":""}"><img src="${Ue(r)}">${Ie(n.village.res[r])}<small>/${Ie(t)}</small></span>`).join("");let s=n.village.jobs[0];G("#hf-bchip").innerHTML=s?`<img src="${Fl(s.id)}"><span><b>${Tt[s.id].name} \u2192 ${s.to}</b><i class="pb"><i style="width:${Math.min(100,100-(s.until-Date.now())/10/s.total)}%"></i></i><small>${po((s.until-Date.now())/1e3)}</small></span>`:`<img src="${Fl("keep")}"><span><b>Builder free</b><small>${kl(n)?"Tap to build":"Collect resources"}</small></span>`,G("#hf-bchip").classList.toggle("idle",!s&&kl(n))}function mT(n,e){let t=lr(C.meta,Date.now(),n),i=Object.entries(t);if(!i.length){C.sfx.deny(),Oe(fo(C.meta,n)?"The Storehouse is full: raise it to hold more":"Nothing yet");return}C.sfx.buy(),C.saveMeta();let s=e.getBoundingClientRect();i.forEach(([r,a],o)=>{let l=na(`<div class="vfly"><img src="${Xx(r)}">+${Ie(a)}</div>`);l.style.left=s.left+s.width/2+"px",l.style.top=s.top-30-o*24+"px",document.body.appendChild(l),setTimeout(()=>l.remove(),1100)}),e.dataset.sig="",ur()}function Xm(){In==="home"&&ur(),In==="tribe"&&du(),G("#hf-mvb").classList.contains("on")&&Bl&&Bi(Bl)}var po=n=>{n=Math.max(0,Math.ceil(n));let e=Math.floor(n/3600),t=Math.floor(n%3600/60),i=n%60;return e?`${e}h ${String(t).padStart(2,"0")}m`:t?`${t}m ${String(i).padStart(2,"0")}s`:`${i}s`},Ix={};function qm(n){let e=C.meta,t=G("#hf-vlab");if(!t)return;let i=Date.now(),s=or(e,i);for(let r of Ii){let a=e.village.b[r],o=Ix[r];if(!a){o&&(o.style.display="none");continue}o||(o=Ix[r]=na('<button class="vl"></button>'),t.appendChild(o),o.onclick=g=>{if(g.target.closest(".bub")){mT(r,o);return}C.sfx.tap(),Bi(r)});let l=n(r),c=Mi(e,r),h=!c&&Zr(e,r,i).ok,u=s.by[r]||0,d=fo(e,r,i);o.style.display="",o.style.left=l.x+"px",o.style.top=l.y+6+"px";let p=`${a}|${c?po((c.until-i)/1e3):""}|${h}|${u>=1?Math.floor(Math.log10(u+1)*3):0}|${d}`;o.dataset.sig!==p&&(o.dataset.sig=p,o.innerHTML=`<span class="lvb">${a}</span>${c?`<span class="tm">${po((c.until-i)/1e3)}</span>`:""}${h?'<span class="up">\u25B2</span>':""}${!c&&u>=1&&Tt[r].prod?`<span class="bub ${d?"full":""}"><img src="${Xx(Tt[r].prod)}"></span>`:""}`)}}function Vl(n){let e=G("#hf-lbar");e&&(e.style.width=Math.round(n*100)+"%")}var Qr=0,Dl="stage";function cu(){let n=C.meta;if(Qr===0&&(Qr=pt(n.stage).c),G("#hf-mtabs").innerHTML=[["stage","Campaign"],["endless","Endless"],["rush","Boss Rush"]].map(([r,a])=>`<button class="${Dl===r?"on":""}" data-mm="${r}">${a}${r!=="stage"&&!Qh(n,r)?" "+ni.lock.replace('width="22" height="22"','width="14" height="14"'):""}</button>`).join(""),Ze("#hf-mtabs [data-mm]").forEach(r=>r.onclick=()=>{let a=r.dataset.mm;if(a!=="stage"&&!Qh(n,a)){C.sfx.deny(),Oe(`Reach stage ${pt(nc[a]).name} to unlock`);return}C.sfx.tap(),Dl=a,cu()}),Dl!=="stage")return bT(Dl);G("#hf-chaps").innerHTML=Ms.map((r,a)=>{let o=a*10+1,l=n.stage>=o,c=Array.from({length:10},(h,u)=>lo(n,o+u)).reduce((h,u)=>h+u,0);return`<button class="P2" data-c="${a+1}" style="padding:8px;text-align:left;${Qr===a+1?"border-color:#ffd257;box-shadow:0 0 12px rgba(255,210,90,.5)":""};${l?"":"opacity:.5"}"><div class="T" style="font-size:16px">Chapter ${a+1}</div><div style="font-size:13px">${r.name}</div><div class="sub">${l?`${c}/30 stars`:"Locked"}</div></button>`}).join("")+gT(n);let e=G("#hf-schest");e&&(e.onclick=()=>{let r=wm(n);if(!r){C.sfx.deny(),Oe(`Collect ${Yr} stars for each chest: win stages on any difficulty`);return}C.sfx.ssr(),C.saveMeta(),vn(r,"Star chest"),cu(),$t()}),Ze("#hf-chaps [data-c]").forEach(r=>r.onclick=()=>{let a=+r.dataset.c;if(n.stage<(a-1)*10+1){C.sfx.deny(),Oe("Clear the previous chapter first");return}C.sfx.tap(),Qr=a,cu()});let t=Ms[Qr-1],i=G("#hf-mapv");i.className="map "+t.theme,G("#hf-chaps").style.display="";let s=Array.from({length:10},(r,a)=>({x:7+a*9.6,y:a%2?30+(a%4===1?0:6):70-(a%4===0?0:6)}));i.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M${s.map(r=>`${r.x} ${r.y}`).join(" L")}" fill="none" stroke="rgba(255,230,160,.55)" stroke-width="1.4" stroke-dasharray="2 2" vector-effect="non-scaling-stroke" style="stroke-width:5px"/></svg>`+s.map((r,a)=>{let o=(Qr-1)*10+a+1,l=pt(o),c=Zh(n,o),h=lo(n,o);return`<button class="node ${l.boss?"boss":""} ${c?"":"lock"} ${o===n.stage?"cur":""}" data-n="${o}" style="left:${r.x}%;top:${r.y}%">${c?l.boss?`<img src="${Ue("skull")}">`:l.name:ni.lock}${c?`<span class="stars">${[1,2,3].map(u=>`<i class="star ${u<=h?"on":""}"></i>`).join("")}</span>`:""}</button>`}).join(""),Ze("#hf-mapv .node").forEach(r=>r.onclick=()=>{let a=+r.dataset.n;if(!Zh(n,a)){C.sfx.deny(),Oe("Clear the stage before it first");return}C.sfx.tap(),zl(a)})}function gT(n){let e=eu(n),t=(n.starChests+1)*Yr,i=Al(n),s=e-n.starChests*Yr;return`<button class="P2" id="hf-schest" style="padding:6px 8px;margin-top:auto;display:flex;align-items:center;gap:6px;text-align:left;${i?"border-color:#ffd257;box-shadow:0 0 14px rgba(255,210,90,.6)":""}"><img src="${Ue(i?"chest_gold":"chest_silver")}" style="width:38px;height:38px;${i?"animation:hfbob 1s infinite":""}"><div style="flex:1"><div class="T" style="font-size:13px">${i?"Open chest!":"Star chest"}</div><div class="sbar" style="height:12px;margin-top:3px"><i style="width:${Math.min(100,s/Yr*100)}%"></i><span style="font-size:9px">${Math.min(e,t)}/${t}</span></div></div></button>`}function bT(n){let e=C.meta,t=e.records[n]||0,i=ms(e),s=qr(e);G("#hf-chaps").style.display="none";let r=G("#hf-mapv");r.className="map "+(n==="endless"?"marsh":"frost");let a=n==="endless"?oc(Math.max(5,t+3),t):lc(Math.min(8,t+1),t),o=n==="endless"?"Survive night after night. Monsters get stronger every night and a boss comes every 5 nights. Each night survived pays gold and gems, and nights past your record pay 20 extra gems.":`${Dn.length} boss fights in a row, each harder than the last, with a blessing between fights. Every boss beaten pays gold and gems; the first time you reach a round pays 60 extra gems.`;r.innerHTML=`<div class="P" style="position:absolute;inset:6px;padding:12px 14px;display:flex;gap:14px;background:rgba(20,14,40,.88)">
    <div style="flex:1;display:flex;flex-direction:column;gap:7px;min-width:0">
      <div class="T" style="font-size:24px">${n==="endless"?"Endless Nights":"Boss Rush"}</div>
      <div class="sub" style="font-size:12px">${o}</div>
      <div style="display:flex;gap:16px;align-items:center"><div><div class="sub">Best</div><div class="T" style="font-size:22px;color:#ffd257">${n==="endless"?`Night ${t}`:`${t} / ${Dn.length}`}</div></div><div><div class="sub">Team power</div><div class="pow"><img src="${Ue("power")}">${Ie(i)}</div></div></div>
      ${n==="rush"?`<div style="display:flex;gap:4px;flex-wrap:wrap">${Dn.map((l,c)=>`<span class="pill nop" style="height:24px;font-size:11px;padding:0 8px;${c<t?"color:#8cf05a":""}">${c+1}. ${l.bosses.map(h=>$e[h].name.replace(/^The /,"").split(" ").pop()).join(" + ")}</span>`).join("")}</div>`:""}
    </div>
    <div style="width:200px;display:flex;flex-direction:column;gap:7px">
      <div class="sub">Team</div><div style="display:flex;gap:6px">${Array.from({length:3},(l,c)=>{let h=e.team[c];return c>=s?'<div class="card" style="width:58px;height:74px;opacity:.4;display:flex;align-items:center;justify-content:center;font-size:10px;text-align:center">Tribe<br>upgrade</div>':`<button class="card ${h?gt[h].rar:""}" data-slot="${c}" style="width:58px;height:74px">${h?`<img src="${ti(h)}"><div class="nb"><div class="nm" style="font-size:11px">Lv ${e.heroes[h].lv}</div></div>`:'<span class="T" style="font-size:28px;line-height:70px">+</span>'}</button>`}).join("")}</div>
      <div class="sub">${n==="endless"?`Reaching night ${Math.max(5,t+3)} pays`:`Beating round ${Math.min(8,t+1)} pays`}</div><div style="display:flex;gap:6px;flex-wrap:wrap"><span class="pill nop" style="height:28px"><img src="${Ue("gems")}">${Ie(a.gems)}</span><span class="pill nop" style="height:28px"><img src="${Ue("gold")}">${Ie(a.gold)}</span></div>
      <button class="B g" id="hf-mgo" style="margin-top:auto;min-height:54px;font-size:24px">Start</button>
    </div></div>`,Ze("#hf-mapv [data-slot]").forEach(l=>l.onclick=()=>{C.sfx.tap(),jm(0,()=>{Ht("map")})}),G("#hf-mgo").onclick=()=>{if(!e.team.length){C.sfx.deny();return}C.sfx.tap(),C.startMode(n)}}var Xn="normal";function zl(n){let e=C.meta,t=pt(n),i=ms(e),s=e.stars[n]||{};Xn==="hard"&&!(s.normal>0)&&(Xn="normal");let r=Math.round(ca(n)*{easy:.7,normal:1,hard:1.45}[Xn]/10)*10,a=qr(e),o=Object.keys($e).filter(l=>!$e[l].boss&&t.chapter.pool.includes(l));ii("stage",`<div style="display:flex;gap:14px;min-width:min(560px,80vw)">
    <div style="flex:1;display:flex;flex-direction:column;gap:7px">
      <div class="T" style="font-size:26px">Stage ${t.name}${t.boss?' <span style="color:#ff8a7a">\xB7 Boss</span>':""}</div>
      <div class="sub">${t.chapter.name} \xB7 ${t.nights} nights${t.boss?` \xB7 ${t.boss.map(l=>$e[l].name).join(" + ")}`:""}</div>
      <div class="sub" style="font-size:12px">Monsters: ${o.map(l=>$e[l].name).join(", ")}</div>
      <div style="display:flex;gap:16px;align-items:center"><div><div class="sub">Your power</div><div class="pow ${i>=r?"ok":"bad"}"><img src="${Ue("power")}">${Ie(i)}</div></div><div><div class="sub">Recommended</div><div class="pow"><img src="${Ue("power")}">${Ie(r)}</div></div></div>
      ${i<r*.8?'<div style="color:#ff8a7a;font-size:13px">Your heroes look too weak. Level them up, star them up or equip better gear.</div>':""}
      <div class="diff">${Object.entries(br).map(([l,c])=>`<button data-d="${l}" class="${Xn===l?"on":""} ${l==="hard"&&!(s.normal>0)?"lock":""}">${c.name}${s[l]?` ${"\u2605".repeat(0)}`:""}</button>`).join("")}</div>
      <div class="sub" style="font-size:12px">${Xn==="easy"?"Weaker monsters, 70% gold.":Xn==="hard"?"Unlocked by clearing Normal. 1.6x gold, more gems.":"The intended challenge."} Elites and treasure goblins drop extra gems.</div>
    </div>
    <div style="width:210px;display:flex;flex-direction:column;gap:7px">
      <div class="sub">Team</div><div style="display:flex;gap:6px" id="hf-team">${Array.from({length:3},(l,c)=>{let h=e.team[c];return c>=a?'<div class="card" style="width:62px;height:80px;opacity:.4;display:flex;align-items:center;justify-content:center;font-size:10px;text-align:center">Tribe<br>upgrade</div>':`<button class="card ${h?gt[h].rar:""}" data-slot="${c}" style="width:62px;height:80px">${h?`<img src="${ti(h)}"><div class="nb"><div class="nm" style="font-size:11px">Lv ${e.heroes[h].lv}</div></div>`:'<span class="T" style="font-size:28px;line-height:74px">+</span>'}</button>`}).join("")}</div>
      <div class="sub">Win rewards${s[Xn]?"":" (first clear)"}</div><div style="display:flex;gap:6px;flex-wrap:wrap"><span class="pill nop" style="height:28px"><img src="${Ue("gems")}">${Au[Xn]+(s[Xn]?0:(t.boss?120:40)+(Xn==="hard"?60:0))}</span><span class="pill nop" style="height:28px"><img src="${Ue("gold")}">${Ie(Math.round((150+40*n)*br[Xn].reward))}</span></div>
      <button class="B g" id="hf-fight" style="margin-top:auto;min-height:54px;font-size:24px">Fight</button>
    </div></div>`,""),Ze("#hf-mstage [data-d]").forEach(l=>l.onclick=()=>{if(l.classList.contains("lock")){C.sfx.deny(),Oe("Clear this stage on Normal first");return}C.sfx.tap(),Xn=l.dataset.d,zl(n)}),Ze("#hf-mstage [data-slot]").forEach(l=>l.onclick=()=>{C.sfx.tap(),jm(n)}),G("#hf-fight").onclick=()=>{if(!e.team.length){C.sfx.deny();return}C.sfx.tap(),Gl("stage"),C.startStage(n,Xn)}}function jm(n,e){let t=C.meta,i=qr(t),s=Ri.filter(r=>t.heroes[r]).sort((r,a)=>ps(t,a)-ps(t,r));ii("pick",`<div class="sub" style="text-align:center;margin-bottom:6px">Pick up to ${i} heroes</div><div class="grid" style="width:min(560px,80vw);grid-template-columns:repeat(auto-fill,minmax(88px,1fr))">${s.map(r=>Ym(r,{sel:t.team.includes(r),pick:t.team.includes(r)?t.team.indexOf(r)+1:0,power:!0})).join("")}</div><div style="text-align:center;margin-top:8px"><button class="B g" id="hf-pdone">Done</button></div>`,"Team"),Ze("#hf-mpick .card").forEach(r=>r.onclick=()=>{C.sfx.tap();let a=r.dataset.id,o=t.team.indexOf(a);o>=0?t.team.splice(o,1):(t.team.length>=i&&t.team.pop(),t.team.push(a)),C.saveMeta(),jm(n,e)}),G("#hf-pdone").onclick=()=>{C.sfx.tap(),G("#hf-mpick").classList.remove("on"),e?e():zl(n)}}var Ym=(n,e={})=>{let t=gt[n],i=C.meta.heroes[n];return`<button class="card ${t.rar} ${i?"":"lock"} ${e.sel?"sel":""}" data-id="${n}"><img src="${ti(n)}"><span class="rr" style="color:${t.rar==="SSR"?"#ffd257":t.rar==="SR"?"#e0a8ff":"#a8d4ff"}">${t.rar}</span>${i?`<span class="lv">Lv ${i.lv}</span>`:""}${e.pick?`<span class="pick">${e.pick}</span>`:""}${e.badge?'<span class="badge">!</span>':""}
  <div class="nb"><div class="nm">${t.name}</div>${i?`<div class="stars">${Array.from({length:ws},(s,r)=>`<i class="star ${r<i.stars?"on":""}"></i>`).join("")}</div>`:'<div class="sub" style="font-size:10px">Not found</div>'}${e.power&&i?`<div style="font-size:11px;color:#ffd257">${Ie(ps(C.meta,n))}</div>`:""}</div></button>`},Ul="bran";function mo(){let n=C.meta;n.heroes[Ul]||(Ul=Object.keys(n.heroes)[0]);let e=Ri.slice().sort((t,i)=>(n.heroes[i]?1:0)-(n.heroes[t]?1:0)||ps(n,i)-ps(n,t));G("#hf-hgrid").innerHTML=e.map(t=>Ym(t,{sel:t===Ul,badge:n.heroes[t]&&(co(n,t)||n.newHeroes.includes(t))})).join(""),Ze("#hf-hgrid .card").forEach(t=>t.onclick=()=>{C.sfx.tap(),Ul=t.dataset.id,mo()}),xT()}function xT(){let n=C.meta,e=Ul,t=gt[e],i=n.heroes[e],s=wl(n,e);i&&n.newHeroes.includes(e)&&(n.newHeroes=n.newHeroes.filter(u=>u!==e),C.saveMeta());let r=i?aa(i.lv,i.stars):1,a=i?aa(Math.min(Ci,i.lv+1),i.stars):1,o={melee:"Melee",ranged:"Ranged",healer:"Healer",mage:"Mage",tank:"Tank",summoner:"Summoner"}[t.role],l=i&&i.stars<ws?Mo[i.stars]:0;G("#hf-hdet").innerHTML=`<div class="art"><img src="${Gx(e)}" style="${i?"":"filter:brightness(0) opacity(.55)"}"></div><div class="info">
    <h3 class="T">${t.name}</h3><div class="sub">${t.title} \xB7 ${o} \xB7 <span style="color:${t.rar==="SSR"?"#ffd257":t.rar==="SR"?"#e0a8ff":"#a8d4ff"}">${t.rar}</span></div>
    ${i?`<div class="pow" style="font-size:17px"><img src="${Ue("power")}" style="width:24px;height:24px">${Ie(ps(n,e))}</div>
    <div class="stat"><span>Level</span><b>${i.lv} / ${Ci}</b></div>
    <div class="stat"><span>Health</span><b>${Ie(t.hp*r*(1+s.hp/100))}${i.lv<Ci?` <span style="color:#8cf05a">+${Ie(t.hp*(a-r)*(1+s.hp/100))}</span>`:""}</b></div>
    <div class="stat"><span>Damage</span><b>${Ie(t.dmg*r*(1+s.dmg/100))}${i.lv<Ci?` <span style="color:#8cf05a">+${Ie(t.dmg*(a-r)*(1+s.dmg/100))}</span>`:""}</b></div>
    <div class="slots">${Object.keys(Pi).map(u=>{let d=n.gear.find(p=>p.eq===e&&p.slot===u);return`<button class="gslot ${d?"gt "+d.rar:""}" data-slot="${u}" style="${d?"width:50px;height:50px;border-style:solid":""}">${d?`<img src="${Hl(d)}"><span class="gl">${d.lv}</span>`:`<img src="${Ue(Wx[u]+"_C")}" style="opacity:.25">`}</button>`}).join("")}</div>
    <div class="sbar"><i style="width:${l?Math.min(100,i.shards/l*100):100}%"></i><span>${i.stars>=ws?"Max stars":`${i.shards} / ${l} shards`}</span></div>
    <div style="display:flex;gap:6px"><button class="B ${Kh(n,e)?"g":"off"} sm" id="hf-lv" style="flex:1">${i.lv>=Ci?"Max":`Level ${Nt("gold")}${Ie(rc(i.lv))}`}</button><button class="B ${co(n,e)?"p":"off"} sm" id="hf-st">Star up</button></div>
    <div class="skill"><b>${t.skill.name}</b> (${t.skill.cd} s): ${t.skill.desc}</div>`:`<div class="skill"><b>${t.skill.name}</b>: ${t.skill.desc}</div><div class="sub">Summon this hero at the Spirit Altar, or collect shards from chests and deals.</div><button class="B o sm" data-go2="summon">Go to the Altar</button>`}</div>`;let c=G("#hf-lv"),h=G("#hf-st");c&&(c.onclick=()=>{cm(n,e)?(C.sfx.buy(),C.saveMeta(),mo(),$t(),Lx("#hf-hdet .art")):(C.sfx.deny(),Oe(i.lv>=Ci?"Max level":"Not enough gold"))}),h&&(h.onclick=()=>{hm(n,e)?(C.sfx.ssr(),C.saveMeta(),mo(),Lx("#hf-hdet .art")):(C.sfx.deny(),Oe("Not enough shards"))}),Ze("#hf-hdet [data-slot]").forEach(u=>u.onclick=()=>{C.sfx.tap(),vT(e,u.dataset.slot)}),Ze("#hf-hdet [data-go2]").forEach(u=>u.onclick=()=>{C.sfx.tap(),Ht(u.dataset.go2)})}function Lx(n){let e=G(n);e&&e.animate([{filter:"brightness(2.2)",transform:"scale(1.06)"},{filter:"none",transform:"none"}],{duration:450})}function vT(n,e){let t=C.meta,i=t.gear.filter(a=>a.slot===e).sort((a,o)=>"MLERC".indexOf(a.rar)-"MLERC".indexOf(o.rar)||o.lv-a.lv),s=t.gear.find(a=>a.eq===n&&a.slot===e);ii("pick",`<div class="sub" style="text-align:center;margin-bottom:6px">${Pi[e].name} for ${gt[n].name}</div><div class="gtgrid" style="width:min(520px,80vw);max-height:60vh;overflow:auto">${i.map(a=>Bm(a)).join("")||'<div class="sub">No items of this kind yet. Open chests in the Shop or win stages.</div>'}</div>${s?'<div style="text-align:center;margin-top:8px"><button class="B r sm" id="hf-unq">Take off</button></div>':""}`,"Equip"),Ze("#hf-mpick .gt").forEach(a=>a.onclick=()=>{C.sfx.buy(),fm(t,+a.dataset.uid,n),C.saveMeta(),G("#hf-mpick").classList.remove("on"),mo()});let r=G("#hf-unq");r&&(r.onclick=()=>{C.sfx.tap(),pm(t,s.uid),C.saveMeta(),G("#hf-mpick").classList.remove("on"),mo()})}var Bm=n=>`<button class="gt ${n.rar}" data-uid="${n.uid}"><img src="${Hl(n)}"><span class="gl">Lv ${n.lv}</span>${n.eq?`<span class="ge"><img src="${ti(n.eq)}"></span>`:""}</button>`,ou="all",kx=0;function Nl(){let n=C.meta;G("#hf-atabs").innerHTML=[["all","All"],...Object.entries(Pi).map(([r,a])=>[r,a.name])].map(([r,a])=>`<button class="${ou===r?"on":""}" data-t="${r}">${a}</button>`).join(""),Ze("#hf-atabs button").forEach(r=>r.onclick=()=>{C.sfx.tap(),ou=r.dataset.t,Nl()});let e=n.gear.filter(r=>ou==="all"||r.slot===ou).sort((r,a)=>"MLERC".indexOf(r.rar)-"MLERC".indexOf(a.rar)||a.lv-r.lv);G("#hf-agrid").innerHTML=e.map(Bm).join("")||'<div class="sub" style="padding:10px">Your armory is empty. Win stages and open chests to find gear.</div>',Ze("#hf-agrid .gt").forEach(r=>r.onclick=()=>{C.sfx.tap(),kx=+r.dataset.uid,Nl()});let t=n.gear.find(r=>r.uid===kx),i=El(n),s=G("#hf-aside");if(t){let r=ac(t),a=Eo(t.lv),o=Pi[t.slot];s.innerHTML=`<div style="display:flex;gap:8px;align-items:center">${Bm(t)}<div><div class="T" style="font-size:16px;color:${So[t.rar]}">${dm(t)}</div><div class="sub">${oa[t.rar]} ${o.name} \xB7 Lv ${t.lv}/${la[t.rar]}</div></div></div>
      ${Object.entries(r).filter(([,l])=>l>0).map(([l,c])=>`<div class="stat"><span>${{dmg:"Damage",hp:"Health",rate:"Attack speed",cd:"Skill cooldown"}[l]}</span><b>${l==="cd"?"-":"+"}${c.toFixed(1)}%</b></div>`).join("")}
      <button class="B ${Jh(n,t)?"g":"off"} sm" id="hf-gup">${t.lv>=la[t.rar]?"Max level":`Upgrade ${Nt("gold")}${Ie(a.gold)} ${Nt("stones")}${a.stones}`}</button>
      <div class="sub">${t.eq?`Worn by ${gt[t.eq].name}`:"Not equipped"}</div>`,G("#hf-gup").onclick=()=>{mm(n,t.uid)?(C.sfx.buy(),C.saveMeta(),Nl(),$t()):(C.sfx.deny(),Oe(t.lv>=la[t.rar]?"Max level: merge 3 to raise the rarity":"Not enough gold or stones"))}}else s.innerHTML=`<div class="T" style="font-size:17px">Forge</div><div class="sub">Merge 3 items of the same kind and rarity into one of the next rarity: Common, Rare, Epic, Legendary, Mythic.</div><div class="pill nop" style="height:30px"><img src="${Ue("stones")}">${Ie(n.stones)} stones</div>`;s.appendChild(na(`<button class="B ${i.length?"p":"off"} sm" id="hf-merge" style="margin-top:auto">Merge all${i.length?` (${i.length})`:""}</button>`)),G("#hf-merge").onclick=()=>{let r=gm(n);if(!r.length){C.sfx.deny(),Oe("Nothing to merge yet");return}C.sfx.ssr(),C.saveMeta(),vn(r.map(a=>({k:"gear",g:a})),"Merged!"),Nl()}}function jx(n){let e=C.meta,t=yn.rates,i=yn.pity-e.pity,s=Ri.filter(a=>gt[a].rar==="SSR");G("#hf-sum").innerHTML='<div class="rays"></div>'+(n?`<div class="rw" style="max-width:640px">${n.map((a,o)=>`<div style="animation:hfpop .45s ${o*.09}s backwards;position:relative;width:${n.length>5?84:100}px">${Ym(a.id)}<div class="T" style="position:absolute;left:0;right:0;top:44%;text-align:center;font-size:${a.isNew?18:12}px;color:${a.isNew?"#ffd257":"#fff"}">${a.isNew?"NEW!":`+${a.shards} shards`}</div></div>`).join("")}</div>`:`<div style="display:flex;gap:4px;align-items:flex-end">${s.slice(0,5).map((a,o)=>`<img src="${Gx(a)}" style="height:${o===2?170:130}px;filter:drop-shadow(0 0 10px rgba(255,200,80,.5))">`).join("")}</div><div class="T" style="font-size:20px;margin-top:-6px">Summon legendary heroes!</div>`)+`<div style="display:flex;gap:12px"><button class="B ${e.scrolls>=1||e.gems>=yn.gems?"o":"off"}" id="hf-s1">Summon x1 ${e.scrolls>=1?`${Nt("scrolls")}1`:`${Nt("gems")}${yn.gems}`}</button><button class="B ${e.scrolls>=10||e.gems>=yn.gems10?"p":"off"}" id="hf-s10">Summon x10 ${e.scrolls>=10?`${Nt("scrolls")}10`:`${Nt("gems")}${Ie(yn.gems10)}`}</button></div>
    <div class="sub" style="${n?"display:none":""}">You have ${e.scrolls} scroll${e.scrolls===1?"":"s"} \xB7 R ${Math.round(t.R*100)}% \xB7 SR ${Math.round(t.SR*100)}% \xB7 SSR ${Math.round(t.SSR*100)}% \xB7 <span style="color:#ffd257">SSR guaranteed in ${i}</span></div>`;let r=a=>{let o=vm(e,a);if(!o){C.sfx.deny(),Oe("Not enough gems or scrolls");return}o.some(l=>l.rar==="SSR")?C.sfx.ssr():C.sfx.summon(),C.saveMeta(),$t(),jx(o)};G("#hf-s1").onclick=()=>r(1),G("#hf-s10").onclick=()=>r(10)}var ea="deals",Dx=(n,e={})=>Object.entries(n).map(([t,i])=>t==="chests"?Object.entries(i).map(([s,r])=>`<span>${Nt("chest_"+s)}x${r}</span>`).join(""):t==="gear"?`<span>${Nt("w_"+i)}${oa[i]}</span>`:t==="shards"?`<span><img class="ic" src="${ti(e.hero)}" style="border-radius:6px">x${n.n}</span>`:t==="n"?"":`<span>${Nt($x[t]||t)}${Ie(i)}</span>`).join("");function ta(){let n=C.meta;G("#hf-stabs").innerHTML=[["deals","Daily Deals"],["chests","Chests"],["offers","Offers"],["gold","Gold"]].map(([i,s])=>`<button class="${ea===i?"on":""}" data-t="${i}">${s}</button>`).join(""),Ze("#hf-stabs button").forEach(i=>i.onclick=()=>{C.sfx.tap(),ea=i.dataset.t,ta()});let e=G("#hf-shopv"),t=Date.now();if(ea==="deals")e.innerHTML=Il(n,t).map(i=>{let s=n.shop.bought.includes(i.id),r=i.give.gold?"gold":i.give.gems?"gems":i.give.scrolls?"scrolls":i.give.stones?"stones":i.give.gear?"w_"+i.give.gear:null;return`<div class="P2 deal ${s?"sold":""}">${i.tag?`<span class="tag">${i.tag}</span>`:""}${r?`<img class="big" src="${Ue(r)}">`:`<img class="big" src="${ti(i.hero)}" style="border-radius:14px">`}<div class="dn">${i.name}${i.hero?`<br>${gt[i.hero].name}`:""}</div><div style="font-size:12px">${Dx(i.give,i)}</div>
        <button class="B ${s?"x":i.free?"g":i.gold?"o":"p"} sm" data-deal="${i.id}" style="width:100%">${s?"Sold":i.free?"Free":i.gold?`${Nt("gold")}${Ie(i.gold)}`:`${Nt("gems")}${Ie(i.gems)}`}</button></div>`}).join("")+'<div class="timer" style="flex:none;width:90px;text-align:center" id="hf-dtime"></div>',Ze("[data-deal]").forEach(i=>i.onclick=()=>{let s=Im(n,i.dataset.deal,Date.now());if(!s){C.sfx.deny(),Oe("Not enough gems or gold");return}C.sfx.buy(),C.saveMeta(),vn(s),ta(),$t()});else if(ea==="chests"){let i=Tl(n,t);e.innerHTML=Object.entries(jr).map(([s,r])=>`<div class="P2 deal" style="width:170px"><img class="big" src="${Ue("chest_"+s)}" style="width:96px;height:96px"><div class="dn T" style="font-size:17px">${r.name}</div><div class="sub" style="text-align:center;font-size:11px">${r.gear[0]} gear${r.shards?`, ${r.shards} hero shards`:""}${r.scroll?", 1 scroll":""}, gold, stones${s==="gold"?"<br>Legendary chance 14%":""}</div>
      <button class="B ${s==="wood"&&i===0?"g":"p"} sm" data-chest="${s}" style="width:100%" id="hf-ch-${s}">${s==="wood"&&i===0?"Open free":`${Nt("gems")}${r.gems}`}</button>${s==="wood"&&i>0?'<div class="timer" id="hf-ftime"></div>':""}</div>`).join(""),Ze("[data-chest]").forEach(s=>s.onclick=()=>{let r=xm(n,s.dataset.chest,Date.now());if(!r){C.sfx.deny(),Oe("Not enough gems");return}C.sfx.ssr(),C.saveMeta(),vn(r,jr[s.dataset.chest].name),ta(),$t()})}else if(ea==="offers")e.innerHTML=iu(n,t).map(i=>{let s=n.offers.bought.includes(i.key);return`<div class="P offer ${s?"deal sold":""}"><span class="val">${i.value}</span><h4 class="T">${i.name}</h4><div class="items">${Dx(i.give)}</div><div class="timer" data-ends="${i.ends}">${i.once?"One time only":""}</div><button class="B ${s?"x":"o"}" data-offer="${i.key}">${s?"Bought":`${Nt("gems")}${Ie(i.gems)}`}</button></div>`}).join(""),Ze("[data-offer]").forEach(i=>i.onclick=()=>{let s=Lm(n,i.dataset.offer,Date.now());if(!s){C.sfx.deny(),Oe("Not enough gems");return}C.sfx.ssr(),C.saveMeta(),vn(s,"Bundle unlocked!"),ta(),$t()});else{let i=[[100,6e3],[450,3e4],[1200,9e4]];e.innerHTML=i.map(([s,r],a)=>`<div class="P2 deal" style="width:160px"><img class="big" src="${Ue("gold")}" style="width:${70+a*14}px;height:${70+a*14}px"><div class="dn T" style="font-size:20px">${Ie(r)}</div><button class="B p sm" data-gold="${a}" style="width:100%">${Nt("gems")}${Ie(s)}</button></div>`).join(""),Ze("[data-gold]").forEach(s=>s.onclick=()=>{let[r,a]=i[+s.dataset.gold];if(n.gems<r){C.sfx.deny(),Oe("Not enough gems");return}n.gems-=r,n.gold+=a,n.stats.buys++,C.sfx.buy(),C.saveMeta(),vn([{k:"gold",n:a}]),ta(),$t()})}Yx()}var Fm=n=>{let e=Math.max(0,Math.floor(n/1e3));return`${Math.floor(e/3600)}h ${String(Math.floor(e/60)%60).padStart(2,"0")}m ${String(e%60).padStart(2,"0")}s`};function Yx(){let n=Date.now(),e=new Date(n),t=new Date(e.getFullYear(),e.getMonth(),e.getDate()+1).getTime(),i=G("#hf-dtime");i&&(i.innerHTML=`New deals in<br>${Fm(t-n)}`);let s=G("#hf-ftime");if(s){let r=Tl(C.meta,n);s.textContent=r>0?`Free in ${Fm(r)}`:"Free now!",r===0&&ea==="chests"&&ta()}Ze("[data-ends]").forEach(r=>{r.textContent.startsWith("One")||(r.textContent=`Ends in ${Fm(+r.dataset.ends-n)}`)})}var zm="daily";function Ol(){let n=C.meta,e=Rl(n);if(G("#hf-qtabs").innerHTML=[["daily","Daily Quests"],["ach","Achievements"]].map(([r,a])=>`<button class="${zm===r?"on":""}" data-qt="${r}">${a}${r==="ach"&&e.some(o=>o.ready)?'<span class="badge" style="top:-6px;right:-6px">!</span>':""}</button>`).join(""),Ze("#hf-qtabs [data-qt]").forEach(r=>r.onclick=()=>{C.sfx.tap(),zm=r.dataset.qt,Ol()}),zm==="ach")return _T(e);let t=Cl(n),i=ho(n),s=t.every(r=>r.done);G("#hf-questsv").innerHTML=t.map(r=>`<div class="P2 q ${r.done?"done":""}"><div class="qt"><b>${r.text}</b><div class="sbar" style="margin-top:4px"><i style="width:${r.prog/r.n*100}%;background:linear-gradient(#8cf05a,#2f8c1c)"></i><span>${r.prog} / ${r.n}</span></div></div><div class="qr">${Nt("gems","")}${r.gems} ${Nt("xp","")}${r.xp}</div>
    <button class="B ${r.ready?"g":"x"} sm" data-q="${r.id}" style="width:90px">${r.done?"Done":r.ready?"Claim":"Go"}</button></div>`).join("")+`<div class="P2 q"><div class="qt"><b>Finish all 5 quests</b><div class="sub">Silver Chest</div></div><img src="${Ue("chest_silver")}" style="width:46px;height:46px"><button class="B ${s&&!i.bonus?"o":"x"} sm" id="hf-qb" style="width:90px">${i.bonus?"Done":"Claim"}</button></div>`,Ze("[data-q]").forEach(r=>r.onclick=()=>{let a=t.find(l=>l.id===r.dataset.q);if(a.done)return;if(!a.ready){C.sfx.tap(),Ht(a.id==="summon"?"summon":a.id==="level"?"heroes":a.id==="chest"?"shop":a.id==="gear"?"armory":a.id==="afk"?"home":"map");return}let o=Tm(n,a.id);o&&(C.sfx.buy(),C.saveMeta(),vn(o),Ol(),$t())}),G("#hf-qb").onclick=()=>{let r=Am(n);if(!r){C.sfx.deny();return}C.sfx.ssr(),C.saveMeta(),vn(r,"All quests done!"),Ol(),$t()}}var Kx=n=>n.chest?"chest_"+n.chest:n.gems?"gems":n.gold?"gold":n.scrolls?"scrolls":"stones",uu=n=>n.gems||n.gold||n.scrolls||n.stones||"";function pu(){let n=C.meta,e=Kr(n),t=n.login.day%7;ii("login",`<div class="login" style="width:min(620px,84vw)">${tu.map((i,s)=>`<div class="P2 lday ${s<t||s===t-1?"got":""} ${s===t&&e?"today":""}"><span class="d">Day ${s+1}</span><img src="${Ue(Kx(i))}"><span class="n">${uu(i)?Ie(uu(i)):""}</span></div>`).join("")}</div>
    <div style="text-align:center;margin-top:10px"><button class="B ${e?"g":"x"}" id="hf-lg">${e?"Claim":"Come back tomorrow"}</button></div>`,"Daily Login"),G("#hf-lg").onclick=()=>{let i=Em(n);if(!i){C.sfx.deny();return}C.sfx.ssr(),C.saveMeta(),G("#hf-mlogin").classList.remove("on"),vn(i,`Day ${t+1} reward`),In==="home"&&ur()}}var Ux=(n,e)=>{let t=n.ssr?null:Kx(n);return`<div class="prize ${e}">${n.ssr?`<img src="${Ue("shards")}"><b>SSR</b>`:`<img src="${Ue(t)}"><b>${uu(n)?Ie(uu(n)):""}</b>`}</div>`};function hu(){let n=C.meta,e=uo(n),t=n.pass.xp-e*ei.xp,i=Array.from({length:ei.tiers},(a,o)=>o+1);G("#hf-passv").innerHTML=`<div style="display:flex;align-items:center;gap:12px"><div class="T" style="font-size:20px">Level ${e}</div><div class="sbar" style="flex:1;height:16px"><i style="width:${e>=ei.tiers?100:t}%;background:linear-gradient(#ffe08a,#f08a12)"></i><span>${e>=ei.tiers?"Complete":`${t} / ${ei.xp} XP`}</span></div>
    ${n.pass.prem?'<span class="pill nop" style="color:#ffd257">Premium</span>':`<button class="B p sm" id="hf-prem">Unlock Premium ${Nt("gems")}${Ie(ei.premGems)}</button>`}<button class="B g sm" id="hf-pall">Claim all</button></div>
    <div class="sub" style="font-size:12px">Earn pass XP from stages and daily quests. Premium track: scrolls, chests, gems and a free SSR hero at level 30.</div>
    <div class="pass hscroll" id="hf-ptrack">${i.map(a=>`<div class="tier ${a<=e?"reached":""}"><div class="tn">${a}</div>
      <button data-tr="free" data-t="${a}" style="padding:0">${Ux(Pl("free",a),"free "+(n.pass.free.includes(a)?"got":rr(n,"free",a)?"ready":""))}</button>
      <button data-tr="prem" data-t="${a}" style="padding:0">${Ux(Pl("prem",a),"paid "+(n.pass.paid.includes(a)?"got":rr(n,"prem",a)?"ready":n.pass.prem?"":"locked"))}</button></div>`).join("")}</div>`,Ze("#hf-passv [data-tr]").forEach(a=>a.onclick=()=>{let o=nu(n,a.dataset.tr,+a.dataset.t);if(!o){C.sfx.deny(),a.dataset.tr==="prem"&&!n.pass.prem&&Oe("Unlock Premium to claim");return}C.sfx.buy(),C.saveMeta(),vn(o),hu(),$t()});let s=G("#hf-prem");s&&(s.onclick=()=>{if(!Rm(n)){C.sfx.deny(),Oe("Not enough gems");return}C.sfx.ssr(),C.saveMeta(),hu(),$t()}),G("#hf-pall").onclick=()=>{let a=Cm(n);if(!a.length){C.sfx.deny();return}C.sfx.ssr(),C.saveMeta(),vn(a),hu(),$t()};let r=G("#hf-ptrack");r&&(r.scrollLeft=Math.max(0,(e-2)*82))}function du(){let n=C.meta,e=n.village,t=Date.now(),i=or(n,t),r=`<div class="P2" style="padding:8px 10px;display:flex;align-items:center;gap:10px;grid-column:1/-1"><button class="B ${["wood","stone","food","gold"].filter(o=>i[o]>=1).length?"o":"off"} sm" id="hf-vall">Collect all</button><div style="flex:1"><b class="T" style="font-size:16px">Builders: ${e.jobs.length} / ${e.builders} busy</b><div class="sub" style="font-size:12px">Keep level ${e.b.keep}${e.b.keep<10?` \xB7 next Keep needs stage ${pt(To[e.b.keep+1]).name}`:""} \xB7 Storehouse holds ${Ie(Jr(n))} of each</div></div>${e.builders<2?`<button class="B p sm" id="hf-b2">2nd builder ${Nt("gems")}${Ro}</button>`:""}</div>`;G("#hf-tribev").innerHTML=r+Ii.map(o=>{let l=Tt[o],c=e.b[o]||0,h=Mi(n,o),u=Zr(n,o,t),d=e.b.keep<l.unlock;return`<button class="P2 vcard ${d?"lock":""}" data-vb="${o}"><img src="${Fl(o)}" style="${d?"filter:grayscale(1) brightness(.6)":""}"><div class="tx"><b>${l.name}</b><span class="sub">${d?`Keep ${l.unlock} needed`:c?`Level ${c} / ${Ao(o,e.b.keep)}`:"Not built"}</span><span class="sub ef">${Hm(o,Math.max(1,c),n)}</span></div>
      ${h?`<span class="pill nop tmr">${po((h.until-t)/1e3)}</span>`:u.ok?`<span class="pill nop go">${c?"Upgrade":"Build"}</span>`:""}</button>`}).join(""),Ze("#hf-tribev [data-vb]").forEach(o=>o.onclick=()=>{C.sfx.tap(),Bi(o.dataset.vb)}),G("#hf-vall").onclick=()=>{let o=lr(n),l=Object.entries(o).map(([c,h])=>({k:c,n:h}));if(!l.length){C.sfx.deny(),Oe(ru(n)?"The Storehouse is full":"Nothing to collect yet");return}C.sfx.buy(),C.saveMeta(),vn(l,"Collected"),du(),$t()};let a=G("#hf-b2");a&&(a.onclick=()=>{Om(n)?(C.sfx.ssr(),C.saveMeta(),du(),$t(),Oe("A second builder joined the village")):(C.sfx.deny(),Oe("Not enough gems"))})}function Hm(n,e,t){let i=t.stage;switch(n){case"keep":return`Heroes +${2*(e-1)}% health and damage`;case"lumber":case"quarry":case"farm":return`${Ie(ha(n,e,i))} ${Tt[n].prod} per hour`;case"store":return`Holds ${Ie(hc(e))} wood, stone and food`;case"market":return`${Ie(ha(n,e,i))} gold per hour`;case"forge":return`${ha(n,e,i).toFixed(1)} forge stones per hour`;case"altar":return`1 summon scroll every ${Math.round(48/e)} hours`;case"tavern":return`Hero level-ups ${3*e}% cheaper`;case"hearth":return`Battles: +${10*e} max fuel, +${15*e} wood`;case"workshop":return`Battles: +${8*e}% chopping, +${12*e}% building health`;case"longhouse":return`Battles: +${e} villager${e>1?"s":""}`;case"shrine":return`Battles: +${10*e}% shaman damage`;case"warhall":return"Bring a third hero into battle"}return""}var Bl=null,yT=(n,e)=>Object.entries(e).map(([t,i])=>`<span class="pill nop ${(t==="gold"?n.gold:n.village.res[t])<i?"short":""}" style="height:28px"><img src="${Ue(t)}">${Ie(i)}</span>`).join("");function Bi(n){let e=C.meta,t=e.village,i=Tt[n],s=t.b[n]||0,r=Date.now(),a=Mi(e,n),o=Zr(e,n,r),l=or(e,r),c=l.by[n]||0;Bl=n,ii("vb",`<div style="display:flex;gap:14px;min-width:min(560px,82vw);align-items:flex-start">
    <div style="width:110px;text-align:center"><img src="${Fl(n)}" style="width:104px;height:104px"><div class="T" style="font-size:15px">${s?`Level ${s}`:"Not built"}</div><div class="sub" style="font-size:11px">max ${Ao(n,t.b.keep)} now, ${i.max} total</div></div>
    <div style="flex:1;display:flex;flex-direction:column;gap:6px;min-width:0">
      <div class="T" style="font-size:24px">${i.name}</div>
      <div class="sub" style="font-size:12px">${i.desc}</div>
      ${s?`<div class="stat"><span>Now</span><b>${Hm(n,s,e)}</b></div>`:""}
      ${s<i.max?`<div class="stat"><span>${s?"Next":"When built"}</span><b style="color:#8cf05a">${Hm(n,s+1,e)}</b></div>`:""}
      ${i.prod&&s&&!a?`<div style="display:flex;align-items:center;gap:8px"><span class="sub">Ready: ${Ie(c)} ${i.prod}${fo(e,n,r)?" (full)":""}</span><button class="B ${c>=1?"o":"off"} sm" id="hf-vcol">Collect</button></div>`:""}
      ${a?`<div class="sbar" style="height:16px"><i style="width:${Math.min(100,100-(a.until-r)/10/a.total)}%"></i><span>Level ${a.to} in ${po((a.until-r)/1e3)}</span></div>
        <div style="display:flex;gap:8px"><button class="B p" id="hf-vsp">${Ll(e,n,r)?`Finish now ${Nt("gems")}${Ll(e,n,r)}`:"Finish now (free)"}</button>${i.open?'<button class="B sm" id="hf-vop">Open</button>':""}</div>`:s<i.max?`<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">${yT(e,o.cost)}<span class="pill nop" style="height:28px">${po(o.time)}</span></div>
        <div style="display:flex;gap:8px;align-items:center"><button class="B ${o.ok?"g":"off"}" id="hf-vup">${s?"Upgrade":"Build"}</button>${i.open&&s?'<button class="B sm" id="hf-vop">Open</button>':""}${o.ok?"":`<span style="color:#ff8a7a;font-size:13px">${o.why}</span>`}</div>`:`<div class="sub">Max level</div>${i.open?'<button class="B sm" id="hf-vop">Open</button>':""}`}
    </div></div>`,"");let h=G("#hf-vup");h&&(h.onclick=()=>{Um(e,n)?(C.sfx.build(),C.saveMeta(),C.syncVillage(),Bi(n),$t(),In==="home"&&ur()):(C.sfx.deny(),Oe(o.why||"Not possible yet"))});let u=G("#hf-vsp");u&&(u.onclick=()=>{let g=t.b[n];Nm(e,n)?(C.sfx.ssr(),C.saveMeta(),C.syncVillage(),Oe(`${i.name} reached level ${t.b[n]||g+1}!`),Bi(n),$t(),In==="home"&&ur()):(C.sfx.deny(),Oe("Not enough gems"))});let d=G("#hf-vop");d&&(d.onclick=()=>{C.sfx.tap(),G("#hf-mvb").classList.remove("on"),Bl=null,Ht(i.open)});let p=G("#hf-vcol");p&&(p.onclick=()=>{let g=lr(e,Date.now(),n),b=Object.entries(g).map(([m,f])=>({k:m,n:f}));if(!b.length){C.sfx.deny(),Oe(fo(e,n)?"The Storehouse is full":"Nothing yet");return}C.sfx.buy(),C.saveMeta(),vn(b,"Collected"),Bi(n),$t(),In==="home"&&ur()})}function Jx(){let n=C.meta.settings;ii("set",`<div class="toggles">${[["sound","Sound"],["music","Music"],["gfx","Graphics"]].map(([e,t])=>`<button class="B ${e==="gfx"?n.gfx==="high"?"g":"x":n[e]?"g":"x"} sm" data-k="${e}">${t}: ${e==="gfx"?n.gfx==="high"?"High":"Low":n[e]?"On":"Off"}</button>`).join("")}</div><div class="sub" style="text-align:center">High: shadows and glow. Low: smoother on older phones.</div><div style="text-align:center;margin-top:8px"><button class="B sm" id="hf-howb">How to play</button></div><div class="sub" style="text-align:center;margin-top:8px;font-size:10px;opacity:.75">Art: KayKit (Kay Lousberg), Quaternius. Effects: Super Pixel Effects Gigapack - Will Tice / unTied Games.</div>`,"Settings"),Ze("#hf-mset [data-k]").forEach(e=>e.onclick=()=>{let t=e.dataset.k;t==="gfx"?n.gfx=n.gfx==="high"?"low":"high":n[t]=!n[t],C.applySettings(),C.saveMeta(),Jx()}),G("#hf-howb").onclick=()=>{C.sfx.tap(),$l()}}function _T(n){let e=C.meta;n=n.slice().sort((t,i)=>i.ready-t.ready||t.done-i.done),G("#hf-questsv").innerHTML=n.map(t=>`<div class="P2 q ${t.done?"done":""}"><div class="qt"><b>${t.name} <span class="sub" style="font-size:11px">${t.done?"complete":`tier ${t.tier+1}/${t.tiers}`}</span></b><div class="sub" style="font-size:11px">${t.text}</div><div class="sbar" style="margin-top:3px"><i style="width:${t.done?100:Math.min(100,t.val/t.goal*100)}%;background:linear-gradient(#ffe08a,#f08a12)"></i><span>${t.done?"Done":`${Ie(Math.min(t.val,t.goal))} / ${Ie(t.goal)}`}</span></div></div><div class="qr">${t.done?"":`${Nt("gems","")}${t.gems}`}</div>
    <button class="B ${t.ready?"g":"x"} sm" data-ach="${t.id}" style="width:90px">${t.done?"Done":t.ready?"Claim":"..."}</button></div>`).join(""),Ze("[data-ach]").forEach(t=>t.onclick=()=>{let i=Sm(e,t.dataset.ach);if(!i){C.sfx.deny();return}C.sfx.buy(),C.saveMeta(),vn(i,"Achievement"),Ol(),$t()})}var MT=(n,e)=>{let t=_s[e].icon;return t==="wood"||t==="gold"?`<img src="${Ue(t)}">`:t==="soul"?`<img src="${Wm}">`:t==="shaman"?`<img src="${ti("shaman")}" style="border-radius:14px">`:t==="hero"?`<img src="${ti(n.heroes[0]?n.heroes[0].id:"bran")}" style="border-radius:14px">`:t==="fire"?'<svg width="56" height="56" viewBox="0 0 40 40"><path d="M20 3c6 8 12 12 12 21a12 12 0 0 1-24 0c0-6 4-8 6-12 0 4 2 6 4 6 0-6 0-10 2-15z" fill="#4fc6ff"/><path d="M20 16c3 4 6 6 6 10a6 6 0 0 1-12 0c0-3 2-4 3-6 0 2 1 3 2 3 0-3 0-4 1-7z" fill="#e8fbff"/></svg>':Vm[t]?Vm[t].replace('width="44" height="40"','width="60" height="54"'):""};function Km(n){if(!n.choice)return;let e=Object.entries(n.bless).filter(([,t])=>t>0);ii("bless",`<div class="sub" style="text-align:center;margin-bottom:8px">${n.night===1&&n.phase==="day"&&n.pt===0?"A gift for the start of the battle.":"You made it through the night."} Pick one:</div>
    <div style="display:flex;gap:10px;justify-content:center">${n.choice.map((t,i)=>{let s=_s[t],r=n.bless[t]||0;return`<button class="P2 bcard" data-b="${t}" style="animation-delay:${i*.08}s"><div class="bic">${MT(n,t)}</div><div class="T" style="font-size:16px">${s.name}</div><div class="sub" style="font-size:12px;line-height:1.25">${s.desc}</div>${r?`<div class="sub" style="font-size:11px;color:#8cf05a">Taken ${r}x</div>`:""}</button>`}).join("")}</div>
    ${e.length?`<div class="sub" style="text-align:center;margin-top:8px;font-size:11px">Your blessings: ${e.map(([t,i])=>`${_s[t].name}${i>1?" x"+i:""}`).join(", ")}</div>`:""}`,"Choose a blessing"),G("#hf-mbless .xb").style.display="none",Ze("#hf-mbless [data-b]").forEach(t=>hr(t,()=>{G("#hf-mbless").classList.remove("on"),C.choose(t.dataset.b)}))}function Wl(){C.pause(!0);let n=C.meta.settings;ii("pause",`<div class="toggles">${[["sound","Sound"],["music","Music"],["gfx","Graphics"]].map(([e,t])=>`<button class="B ${e==="gfx"?n.gfx==="high"?"g":"x":n[e]?"g":"x"} sm" data-k="${e}">${t}: ${e==="gfx"?n.gfx==="high"?"High":"Low":n[e]?"On":"Off"}</button>`).join("")}</div>
    ${C.runBless&&C.runBless().length?`<div class="sub" style="text-align:center;margin-top:8px;font-size:12px">Blessings: ${C.runBless().map(([e,t])=>`${_s[e].name}${t>1?" x"+t:""}`).join(", ")}</div>`:""}
    <div style="display:flex;gap:10px;justify-content:center;margin-top:8px"><button class="B sm" id="hf-phow">How to play</button><button class="B r sm" id="hf-quit">${C.runMode&&C.runMode()!=="stage"?"End run":"Give up"}</button><button class="B g" id="hf-res">Resume</button></div>`,"Paused"),Ze("#hf-mpause [data-k]").forEach(e=>e.onclick=()=>{let t=e.dataset.k;t==="gfx"?n.gfx=n.gfx==="high"?"low":"high":n[t]=!n[t],C.applySettings(),C.saveMeta(),Wl()}),G("#hf-res").onclick=()=>{C.sfx.tap(),Gl("pause")},G("#hf-quit").onclick=()=>{C.sfx.tap(),G("#hf-mpause").classList.remove("on"),C.giveUp()},G("#hf-phow").onclick=()=>{C.sfx.tap(),$l()}}function $l(){ii("how",`<div class="howto"><p><b>Keep the Hollowfire burning.</b> Its fuel is your light and your life: if it goes out, the night wins.</p>
    <p><b>Day:</b> villagers chop trees inside the light. Tap a glowing rune to build. Tap <b>Feed</b> to turn ${10} wood into fuel; more fuel means more light.</p>
    <p><b>Night:</b> monsters pour out of the dark. Light burns and slows them. Drag anywhere to move the shaman; he attacks on his own. Tap <b>Spirit Ring</b> to blast everything close.</p>
    <p><b>Blessings:</b> at the start and after every night, pick 1 of 3 upgrades for this battle. <b>Glowing elites</b> and the <b>Treasure Goblin</b> (chase it before it escapes) drop gems.</p>
    <p><b>Heroes</b> fight by themselves. Tap a hero's picture to make them follow you or guard the fire.</p>
    <p><b>Between battles:</b> level heroes with gold, collect shards for stars, equip and merge gear, and summon new heroes. Your <b>Power</b> should match the stage.</p></div>
    <div style="text-align:center;margin-top:8px"><button class="B g" id="hf-hok">Got it</button></div>`,"How to play"),G("#hf-hok").onclick=()=>{C.sfx.tap(),Gl("how")}}var Zx=[];function vn(n,e="You got"){!n||!n.length||(Zx.push({list:n,title:e}),G("#hf-mreward").classList.contains("on")||Qx())}function Qx(){let n=Zx.shift();if(!n)return;let e=[];for(let t of n.list){let i=t.k==="shards"||t.k==="hero"?t.k+t.id:t.k,s=e.find(r=>r.key===i&&t.k!=="gear");s?s.n+=t.n||0:e.push({...t,key:i})}ii("reward",`<div class="rays" style="inset:-30%"></div><div class="rw" style="max-width:520px;margin-top:4px">${e.map((t,i)=>{let s=t.k==="gear"?Hl(t.g):t.k==="shards"||t.k==="hero"?ti(t.id):Ue($x[t.k]||t.k),r=t.k==="gear"?`<span style="color:${So[t.g.rar]}">${oa[t.g.rar]}</span>`:t.k==="hero"?gt[t.id].name:t.k==="shards"?`${gt[t.id].name} x${t.n}`:Ie(t.n);return`<div class="rwi ${t.k==="gear"?"gt "+t.g.rar:""}" style="animation-delay:${i*.08}s;${t.k==="gear"?"width:72px;height:76px":""}"><img src="${s}" style="${t.k==="shards"||t.k==="hero"?"border-radius:12px":""}"><b style="font-size:${t.k==="shards"?10:14}px">${r}</b></div>`}).join("")}</div>
    <div style="text-align:center;margin-top:12px"><button class="B g" id="hf-rok">Collect</button></div>`,n.title),G("#hf-rok").onclick=()=>{C.sfx.tap(),Gl("reward")}}var ev=[],Si=-1,Gm={};function Jm(n){let e=G("#hf-hudh");e.innerHTML="",ev=n.heroes.map((t,i)=>{let s=na(`<button class="hp"><img src="${ti(t.id)}"><div class="md">GUARD</div><div class="hb"><i></i></div><div class="rs" style="display:none"></div></button>`);return hr(s,()=>C.act("follow",i)),e.appendChild(s),s}),Ei(),Gm={},G("#hf-arrows").innerHTML="",G("#hf-hint").style.display=C.meta.runs<2?"":"none"}function Zm(){G("#hf-hint").style.display="none"}var gs=(n,e)=>{if(Gm[n]===e)return;Gm[n]=e;let t=document.getElementById(n);t&&(t.innerHTML=e)};function Qm(n,e){let t=n.phase==="night";gs("hf-phi",t?ni.moon:ni.sun),gs("hf-pht",n.mode==="endless"?`${t?"Night":"Day"} ${n.night}`:n.mode==="rush"?`${t?"Boss":"Day"} ${n.night}/${n.nights}`:`${t?"Night":"Day"} ${n.night}/${n.nights}`);let i=G("#hf-loot");n.loot&&n.loot.gems>0?(i.style.display="",gs("hf-loot",`<img src="${Ue("gems")}">${n.loot.gems}`)):i.style.display="none",G("#hf-ph").classList.toggle("night",t),G("#hf-pb").style.width=Math.min(100,n.pt/n.plen*100)+"%",gs("hf-wood",`<img src="${Ue("wood")}">${n.wood}`),gs("hf-soul",`<img src="${Wm}" style="width:28px;height:28px;left:-3px;top:-2px">${n.souls}`),gs("hf-vill",`<img src="${pT}" style="width:28px;height:28px;left:-3px;top:-2px">${n.vill.length}/${Po(n)}`),G("#hf-fb").style.width=Math.max(0,n.fuel/n.fuelMax*100)+"%",G("#hf-fuel").classList.toggle("low",n.fuel<n.fuelMax*.25),gs("hf-spd",e+"x");let s=n.sh;G("#hf-ncd").style.setProperty("--p",(s.nova>0?s.nova/rn.nova.cd*100:0)+"%"),G("#hf-nova").style.opacity=s.dead>0?.4:1;let r=G("#hf-down");r.style.display=s.dead>0?"block":"none",s.dead>0&&gs("hf-down",`The shaman fell<b>Back in ${Math.ceil(s.dead)}</b>`),G("#hf-feed").classList.toggle("off",n.wood<10||n.fuel>=n.fuelMax-.5),G("#hf-skip").style.display=!t&&n.pt>1&&Si<0?"":"none",n.heroes.forEach((o,l)=>{let c=ev[l];if(!c)return;c.classList.toggle("follow",o.follow),c.classList.toggle("dead",o.dead>0),c.querySelector(".md").textContent=o.follow?"FOLLOW":"GUARD",c.querySelector(".hb i").style.width=o.hp/o.max*100+"%";let h=c.querySelector(".rs");h.style.display=o.dead>0?"":"none",o.dead>0&&(h.textContent=Math.ceil(o.dead))});let a=n.en.find(o=>$e[o.type].boss&&o.hp>0);G("#hf-boss").style.display=a?"block":"none",a&&(gs("hf-bn",$e[a.type].name),G("#hf-bb").style.width=a.hp/a.max*100+"%"),Si>=0&&ET(n)}var Nx=0,Ox=0;function Xl(n,e,t=2400){G("#hf-bt").textContent=n,G("#hf-bs").textContent=e||"";let i=G("#hf-ban");i.classList.add("on"),clearTimeout(Nx),Nx=setTimeout(()=>i.classList.remove("on"),t)}function Oe(n,e=1800){let t=G("#hf-toast");t&&(t.textContent=n,t.style.opacity=1,In!=="hud"&&(t.style.position="fixed",t.style.zIndex=40),clearTimeout(Ox),Ox=setTimeout(()=>t.style.opacity=0,e))}function eg(n){let e=G("#hf-arrows");e.innerHTML="";for(let t of n){let i=na('<div class="arrow"></div>');i.style.left=t.x-15+"px",i.style.top=t.y-14+"px",i.style.transform=`rotate(${t.rot}rad)`,e.appendChild(i)}setTimeout(()=>e.innerHTML="",4500)}function go(n,e,t,i,s){let r=G("#hf-joy");r.style.display=n?"block":"none",n&&(r.style.left=e-55+"px",r.style.top=t-55+"px",r.firstChild.style.transform=`translate(${i}px,${s}px)`)}function tg(n,e){Si=e,ng(n),G("#hf-sheet").classList.add("on")}function Ei(){Si=-1,G("#hf-sheet").classList.remove("on"),C&&C.onSheetClose&&C.onSheetClose()}var ql=()=>Si>=0,Fx=n=>`${n[0]?`<span>${Nt("wood")}${n[0]}</span>`:""}${n[1]?`<span><img class="ic" src="${Wm}">${n[1]}</span>`:""}`;function ng(n){let e=G("#hf-sheet"),t=n.plots[Si],i=t&&t.b;if(!i)e.innerHTML=`<div class="sh"><b>Build</b><button class="xs" id="hf-sx">${ni.x}</button></div><div class="bl hscroll">${Rg.map(s=>{let r=Xt[s];return`<button class="bc ${ki(n,r.cost[0])?"":"no"}" data-t="${s}"><div class="bi">${zx(s)}</div><div class="bn">${r.name}</div><div class="bp">${Fx(Mr(n,r.cost[0]))}</div><div class="bd2">${wT[s]}</div></button>`}).join("")}</div>`,Ze(".bc",e).forEach(s=>{s.onclick=()=>C.act("build",Si,s.dataset.t),s.addEventListener("touchstart",r=>r.stopPropagation(),{passive:!0})});else{let s=Xt[i.type],r=i.lv<3?s.cost[i.lv]:null;e.innerHTML=`<div class="sh"><b>${s.name} \xB7 level ${i.lv}</b><button class="xs" id="hf-sx">${ni.x}</button></div><div class="binfo"><div class="bi">${zx(i.type)}</div><div class="tx">${s.desc}<br>${Bx(i.type,i.lv)}${r?`<br><span style="color:#8cf05a">Next: ${Bx(i.type,i.lv+1)}</span>`:""}<br><span style="color:#ffd27a">${ST(n,i)}</span></div>
      <div style="display:flex;flex-direction:column;gap:6px">${r?`<button class="B ${ki(n,r)?"g":"off"} sm" id="hf-sup">Upgrade ${Fx(Mr(n,r))}</button>`:'<span class="sub">Max level</span>'}<button class="B x sm" id="hf-sdel">Tear down +${Nt("wood")}${Math.floor(i.spent*.5)}</button></div></div>`;let a=G("#hf-sup");a&&(a.onclick=()=>C.act("upgrade",Si)),G("#hf-sdel").onclick=()=>C.act("demolish",Si)}Ze("button",e).forEach(s=>s.addEventListener("touchstart",r=>r.stopPropagation(),{passive:!0})),G("#hf-sx").onclick=()=>{C.sfx.tap(),Ei()},e.dataset.sig=tv(n)}var Vm={hut:'<svg width="44" height="40" viewBox="0 0 40 36"><path d="M4 18L20 3l16 15z" fill="#e0a850"/><rect x="8" y="17" width="24" height="16" rx="2" fill="#9a6a40"/><rect x="17" y="23" width="6" height="10" fill="#2a1a10"/></svg>',torch:'<svg width="44" height="40" viewBox="0 0 40 36"><rect x="18" y="14" width="4" height="20" fill="#5a3a22"/><rect x="13" y="8" width="14" height="9" rx="2" fill="#3a3a40"/><rect x="15" y="10" width="10" height="5" fill="#ffd27a"/></svg>',tower:'<svg width="44" height="40" viewBox="0 0 40 36"><path d="M10 12L20 2l10 10z" fill="#4a7ad0"/><rect x="12" y="12" width="16" height="22" fill="#a8acb8"/><rect x="18" y="26" width="5" height="8" fill="#5a3a22"/></svg>',totem:'<svg width="44" height="40" viewBox="0 0 40 36"><rect x="11" y="18" width="18" height="16" fill="#a8acb8"/><rect x="14" y="10" width="12" height="9" fill="#c8ccd8"/><circle cx="20" cy="6" r="4.5" fill="#7fe3ff"/></svg>',lodge:'<svg width="44" height="40" viewBox="0 0 40 36"><path d="M5 17L20 6l15 11z" fill="#4a7ad0"/><rect x="8" y="17" width="24" height="15" fill="#9a6a40"/><circle cx="34" cy="28" r="3" fill="#e0b080"/><circle cx="34" cy="22" r="3" fill="#e0b080"/></svg>',well:'<svg width="44" height="40" viewBox="0 0 40 36"><path d="M6 12L20 4l14 8z" fill="#4a7ad0"/><path d="M10 12v12M30 12v12" stroke="#5a3a22" stroke-width="3"/><ellipse cx="20" cy="26" rx="12" ry="5" fill="#a8acb8"/><ellipse cx="20" cy="25" rx="8" ry="3" fill="#4fc0ff"/></svg>'},zx=n=>Vm[n],wT={hut:"+villagers",torch:"light, burns",tower:"archer",totem:"lightning",lodge:"chop faster",well:"feeds fire"};function ST(n,e){let t=Math.round(e.dealt||0),i=n.plots.findIndex(s=>s.b===e);return e.type==="tower"||e.type==="totem"?`This battle: ${Ie(t)} damage dealt`:e.type==="torch"?`This battle: ${Ie(t)} burn damage \xB7 also lets villagers chop here`:e.type==="well"?`This battle: ${Ie(t)} fuel added`:e.type==="hut"?`Sheltering ${n.vill.filter(s=>s.home===i).length} at night \xB7 camp holds ${Po(n)} villagers`:e.type==="lodge"?"All villagers chop faster while it stands":""}function Bx(n,e){let t=Xt[n],i=e-1;return{hut:()=>`Room for ${t.cap[i]} villagers`,torch:()=>`Light radius ${t.light[i]}`,tower:()=>`Damage ${t.dmg[i]}, range ${t.range[i]}`,totem:()=>`Damage ${t.dmg[i]}, ${t.jumps[i]} jumps every ${t.every[i]} s`,lodge:()=>`Chopping +${Math.round(t.chop[i]*100)}%`,well:()=>`+${t.fuel[i]} fuel per second`}[n]()+` \xB7 health ${t.hp[i]}`}var tv=n=>{let e=n.plots[Si],t=e&&e.b;return(t?t.type+t.lv+"|"+Math.round((t.dealt||0)/10):"-")+"|"+Math.min(n.wood,999)+"|"+Math.min(n.souls,999)};function ET(n){G("#hf-sheet").dataset.sig!==tv(n)&&ng(n)}function mu(n){Si>=0&&ng(n)}function ig(n,e){let t=pt(n.stage),i=e.stars;ii("end",`${n.won?'<div class="rays" style="inset:-30%"></div>':""}<div style="text-align:center;min-width:min(520px,80vw)">
    <div class="T" style="font-size:34px;color:${n.won?"#ffd257":"#b9b2d6"}">${n.won?"Victory!":"The flame went out"}</div>
    ${n.won?`<div class="endst">${[1,2,3].map(a=>`<i class="star ${a<=i?"on":""}" style="animation-delay:${a*.15}s"></i>`).join("")}</div>`:""}
    <div class="sub">Stage ${t.name} \xB7 ${br[n.diff].name} \xB7 ${e.nights}/${n.nights} nights \xB7 ${n.kills} monsters${n.won?` \xB7 ${i<3?(n.minFuelPct<.4?"Keep the fire above 40% for a star. ":"")+(n.ruins?"Lose no building for a star.":""):"Perfect!"}`:""}</div>
    <div class="rw" style="margin:10px 0">${[["gold",e.rw.gold],["gems",e.rw.gems],["wood",e.rw.wood],["stone",e.rw.stone],["food",e.rw.food],["stones",e.rw.stones],["scrolls",e.rw.scrolls],["xp",e.rw.passXp]].filter(([,a])=>a>0).map(([a,o],l)=>`<div class="rwi" style="animation-delay:${l*.08}s"><img src="${Ue(a)}"><b>${Ie(o)}</b></div>`).join("")}${e.items.map((a,o)=>`<div class="rwi gt ${a.rar}" style="animation-delay:${.4+o*.08}s;width:72px;height:76px"><img src="${Hl(a)}"><b style="font-size:11px;color:${So[a.rar]}">${oa[a.rar]}</b></div>`).join("")}</div>
    ${e.rw.loot?`<div class="sub" style="margin-bottom:6px;color:#ffd257">Elites and goblins: +${e.rw.loot} gems</div>`:""}
    ${n.won?"":`<div class="sub" style="margin-bottom:8px">Tip: your power is ${Ie(e.power)} and this stage suggests ${Ie(e.rec)}. Level up heroes, merge gear or summon.</div>`}
    <div style="display:flex;gap:10px;justify-content:center"><button class="B x sm" id="hf-eh">Home</button><button class="B sm" id="hf-eu">Heroes</button><button class="B ${n.won?"x":"o"} sm" id="hf-er">Retry</button>${n.won&&n.stage<xr?'<button class="B g" id="hf-en">Next stage</button>':""}</div></div>`,""),G("#hf-mend .xb").style.display="none";let s=()=>G("#hf-mend").classList.remove("on");G("#hf-eh").onclick=()=>{C.sfx.tap(),s(),C.toHome()},G("#hf-eu").onclick=()=>{C.sfx.tap(),s(),C.toHome(),Ht("heroes")},G("#hf-er").onclick=()=>{C.sfx.tap(),s(),C.toHome(),Ht("map"),zl(n.stage)};let r=G("#hf-en");r&&(r.onclick=()=>{C.sfx.tap(),s(),C.toHome(),Qr=pt(n.stage+1).c,Ht("map"),zl(n.stage+1)})}function sg(n,e){let t=n.mode==="endless";ii("end",`${e.record?'<div class="rays" style="inset:-30%"></div>':""}<div style="text-align:center;min-width:min(520px,80vw)">
    <div class="T" style="font-size:32px;color:${e.record?"#ffd257":"#b9b2d6"}">${e.record?"New record!":t?"The night won":n.won?"All bosses beaten!":"The flame went out"}</div>
    <div class="T" style="font-size:22px">${t?`${e.nights} night${e.nights===1?"":"s"} survived`:`${e.nights} / ${Dn.length} bosses beaten`}</div>
    <div class="sub">Best: ${t?`night ${e.best}`:`${e.best} / ${Dn.length}`} \xB7 ${n.kills} monsters \xB7 ${n.elites} elites${n.goblins?` \xB7 ${n.goblins} goblin${n.goblins>1?"s":""}`:""}</div>
    <div class="rw" style="margin:10px 0">${[["gold",e.rw.gold],["gems",e.rw.gems],["wood",e.rw.wood],["stone",e.rw.stone],["food",e.rw.food],["stones",e.rw.stones],["scrolls",e.rw.scrolls],["xp",e.rw.passXp]].filter(([,s])=>s>0).map(([s,r],a)=>`<div class="rwi" style="animation-delay:${a*.08}s"><img src="${Ue(s)}"><b>${Ie(r)}</b></div>`).join("")}${e.items.map((s,r)=>`<div class="rwi gt ${s.rar}" style="animation-delay:${.4+r*.08}s;width:72px;height:76px"><img src="${Hl(s)}"><b style="font-size:11px;color:${So[s.rar]}">${oa[s.rar]}</b></div>`).join("")}</div>
    <div style="display:flex;gap:10px;justify-content:center"><button class="B x sm" id="hf-eh">Home</button><button class="B sm" id="hf-eu">Heroes</button><button class="B o" id="hf-er">Play again</button></div></div>`,""),G("#hf-mend .xb").style.display="none";let i=()=>G("#hf-mend").classList.remove("on");G("#hf-eh").onclick=()=>{C.sfx.tap(),i(),C.toHome()},G("#hf-eu").onclick=()=>{C.sfx.tap(),i(),C.toHome(),Ht("heroes")},G("#hf-er").onclick=()=>{C.sfx.tap(),i(),C.toHome(),Dl=n.mode,Ht("map")}}var TT={tarrow:"#ffd27a",totem:"#d6b4ff",skull:"#9fe8ff",nova:"#9fe8ff",meteor:"#ffab6a",strike:"#ffab6a",fire:"#ffab6a"},lu=[],AT=0,Hx=0;function rg(n,e,t,i,s){let r=performance.now(),a=i==="tarrow"||i==="totem";if(!a&&!s&&r-Hx<70)return;Hx=r;let o=G("#hf-dn");if(!o)return;if(lu.length<28){let c=document.createElement("div");c.className="dn",o.appendChild(c),lu.push(c)}let l=lu[AT++%lu.length];l.textContent=t,l.style.color=TT[i]||"#ffffff",l.style.fontSize=(s?20:a?15:13)+"px",l.style.left=n+(Math.random()-.5)*24+"px",l.style.top=e+"px",l.classList.remove("go"),l.offsetWidth,l.classList.add("go")}var dt=null,bo=null,cg=!0,hg=!0,fr=null,RT=null;function nv(n){cg=n}function ug(n){hg=n,fr&&dt&&fr.gain.setTargetAtTime(n?lg:0,dt.currentTime,.3)}function gu(){if(dt){dt.state==="suspended"&&dt.resume();return}try{dt=new(window.AudioContext||window.webkitAudioContext),bo=dt.createGain(),bo.gain.value=.32,bo.connect(dt.destination),CT()}catch{dt=null}}function Ot(n,e,t="sine",i=.3,s=0,r=0){if(!cg||!dt)return;let a=dt.currentTime+r,o=dt.createOscillator(),l=dt.createGain();o.type=t,o.frequency.setValueAtTime(n,a),s&&o.frequency.exponentialRampToValueAtTime(Math.max(30,n*s),a+e),l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(i,a+.01),l.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l),l.connect(bo),o.start(a),o.stop(a+e+.05)}function bs(n,e=.2,t=800,i=0){if(!cg||!dt)return;let s=dt.currentTime+i,r=Math.floor(dt.sampleRate*n),a=dt.createBuffer(1,r,dt.sampleRate),o=a.getChannelData(0);for(let u=0;u<r;u++)o[u]=(Math.random()*2-1)*(1-u/r);let l=dt.createBufferSource(),c=dt.createBiquadFilter(),h=dt.createGain();l.buffer=a,c.type="lowpass",c.frequency.value=t,h.gain.value=e,l.connect(c),c.connect(h),h.connect(bo),l.start(s)}var og={},dr=(n,e)=>{let t=performance.now();return og[n]&&t-og[n]<e?!1:(og[n]=t,!0)},Qe={cast:()=>dr("c",90)&&Ot(760,.09,"triangle",.06,1.6),arrow:()=>dr("a",70)&&bs(.06,.06,2400),hit:()=>dr("h",50)&&Ot(220,.05,"square",.04,.6),die:()=>dr("d",60)&&Ot(150+Math.random()*60,.14,"triangle",.09,.4),nova:()=>{Ot(220,.5,"sawtooth",.12,3),bs(.4,.18,1400)},chain:()=>dr("ch",120)&&bs(.15,.14,4e3),boom:()=>{bs(.5,.35,500),Ot(70,.5,"sine",.3,.5)},feed:()=>{bs(.25,.12,900),Ot(330,.2,"sine",.1,1.5)},build:()=>{bs(.08,.15,600),bs(.08,.15,600,.12),Ot(523,.15,"triangle",.12,0,.2)},ruin:()=>{bs(.45,.3,400)},wood:()=>dr("w",200)&&Ot(300,.05,"square",.04,1.2),night:()=>{Ot(110,1.4,"sawtooth",.12,.8),Ot(82,1.8,"sine",.2,.9,.2)},dawn:()=>[392,494,587,784].forEach((n,e)=>Ot(n,.4,"triangle",.14,0,e*.1)),boss:()=>{Ot(60,1.6,"sawtooth",.22,.6),bs(1.2,.2,300,.2)},hurt:()=>dr("hu",250)&&Ot(140,.2,"sawtooth",.12,.5),skill:()=>[523,784].forEach((n,e)=>Ot(n,.18,"triangle",.1,0,e*.06)),tap:()=>Ot(700,.04,"sine",.09),buy:()=>{Ot(880,.08,"square",.07),Ot(1320,.12,"square",.07,0,.06)},deny:()=>Ot(150,.14,"square",.09,.8),win:()=>[523,659,784,1047,1319].forEach((n,e)=>Ot(n,.45,"triangle",.2,0,e*.14)),lose:()=>[392,330,262,196].forEach((n,e)=>Ot(n,.5,"triangle",.2,0,e*.18)),summon:()=>[330,440,554,659,880].forEach((n,e)=>Ot(n,.35,"sine",.14,0,e*.08)),ssr:()=>[523,659,784,1047,1319,1568].forEach((n,e)=>Ot(n,.5,"triangle",.16,0,e*.07)),warn:()=>dr("wa",1500)&&[880,660].forEach((n,e)=>Ot(n,.15,"square",.08,0,e*.18))},lg=.05;function CT(){fr=dt.createGain(),fr.gain.value=0,fr.connect(bo);let n=dt.createBiquadFilter();n.type="lowpass",n.frequency.value=420,n.connect(fr),RT=[55,82.4,110.2,164.8].map((i,s)=>{let r=dt.createOscillator();r.type=s%2?"triangle":"sawtooth",r.frequency.value=i,r.detune.value=(s-1.5)*6;let a=dt.createGain();return a.gain.value=.25/(s+1),r.connect(a),a.connect(n),r.start(),r});let e=dt.createOscillator(),t=dt.createGain();e.frequency.value=.08,t.gain.value=180,e.connect(t),t.connect(n.frequency),e.start(),ug(hg)}function jl(n){lg=n?.16:.05,fr&&dt&&fr.gain.setTargetAtTime(hg?lg:0,dt.currentTime,1.2)}var dg=[["tower",6],["hut",0],["tower",11],["torch",8],["lodge",3],["tower",13],["totem",1],["hut",2],["torch",14],["tower",9],["up",6],["up",11],["well",4],["totem",5],["up",13],["up",1],["torch",10],["tower",15],["tower",7],["up",9],["up",0],["up",6],["up",11],["up",5],["up",1],["tower",12],["up",4],["up",13],["up",9],["up",15],["up",7],["up",3]];function iv(n={}){let e=n.skill??.8,t=0,i=0,s=n.rnd||Math.random;return function(a,o){if(a.choice){ma(a,n.pick?n.pick(a.choice):a.choice[Math.floor(s()*a.choice.length)]);return}t-=o;let l=a.sh;if(a.fuel<a.fuelMax*(a.phase==="night"?.55:.45)&&a.wood>=10)fa(a);else if(i<dg.length){let[T,M]=dg[i],R=a.plots[M].b;T==="up"?R?R.lv>=3?i++:ki(a,Xt[R.type].cost[R.lv])&&(a.fuel>a.fuelMax*.5||a.phase==="day")&&(Io(a,M),i++):i++:R?i++:ki(a,Xt[T].cost[0])&&a.fuel>a.fuelMax*.4&&(pa(a,M,T),i++)}else a.wood>60&&a.fuel<a.fuelMax-15&&fa(a);if(a.phase==="day"&&i>0)for(let T=0;T<i;T++){let[M,R]=dg[T];M!=="up"&&!a.plots[R].b&&ki(a,Xt[M].cost[0])&&pa(a,R,M)}if(t>0||(t=.25+(1-e)*.3,l.dead>0))return;let h=Ts(a),u=null,d=1e9;for(let T of a.en){let M=Math.hypot(T.x,T.z);if(M>h+4)continue;let R=M-($e[T.type].fly?2:0);R<d&&(d=R,u=T)}let p=0,g=1.8,b=a.en.find(T=>$e[T.type].thief&&T.hp>0);if(l.hp<l.max*.35)p=0,g=1.4;else if(b&&s()<e+.15)p=b.x,g=b.z;else if(u){let T=Math.hypot(u.x,u.z)||1,M=Math.max(1.4,T-rn.range*.6);p=u.x/T*M,g=u.z/T*M}let m=p-l.x,f=g-l.z,y=Math.hypot(m,f);y>.4?(l.vx=m/y,l.vz=f/y):(l.vx=0,l.vz=0);let x=0,v=!1;for(let T of a.en)Math.hypot(T.x-l.x,T.z-l.z)<rn.nova.r&&(x++,$e[T.type].boss&&(v=!0));(x>=4||v)&&s()<e&&Lo(a)}}var ft=am(),J=null,Ln="home",mr=1,Ti=!1,bu=null,Yl=0,xs=document.getElementById("hf-c");Zp(xs,ft.settings.gfx);var Gi=da({stage:Math.min(ft.stage,30),diff:"normal",heroes:Sl(ft),seed:7});function xu(){su(ft).forEach(n=>{Oe(`${Tt[n].name} reached level ${ft.village.b[n]}!`,2600),Qe.ssr(),xo()}),Gi.plots.forEach(n=>{n.b=null});for(let n of Ii){let e=ft.village.b[n];e&&(Gi.plots[cc[n]].b={type:n,lv:e,hp:1,max:1,spent:0,up:!!Mi(ft,n)})}}xu();Gi.phase="day";Gi.pt=10;Gi.plen=1e9;Gi.fuel=85;yl(Gi,"home");var PT=()=>{try{return!!localStorage.getItem(ar)}catch{return!1}},xo=()=>om(ft);function rv(){nv(ft.settings.sound),ug(ft.settings.music),tm(ft.settings.gfx)}var ia={meta:ft,sfx:Qe,saveMeta:xo,applySettings:rv,hasRunSave:PT,syncVillage:xu,startStage(n,e){ft.diff=e,xo(),J=da({stage:n,diff:e,heroes:Sl(ft),ups:ft.ups}),Oe("Lighting the fire\u2026",3e3),ro(J).then(()=>fg())},startMode(n){let e=Math.min(Ms.length,pt(Math.min(30,ft.stage)).c);J=da({mode:n,heroes:Sl(ft),ups:ft.ups,theme:Ms[Math.floor(Math.random()*e)].theme}),Oe("Lighting the fire\u2026",3e3),ro(J).then(()=>fg())},runBless(){return J?Object.entries(J.bless||{}).filter(([,n])=>n>0):[]},runMode(){return J?J.mode:"stage"},choose(n){J&&ma(J,n)&&(Qe.buy(),Ti=!1,vu())},continueRun(){try{J=zu(localStorage.getItem(ar))}catch{J=null}if(!J){try{localStorage.removeItem(ar)}catch{}Ht("home");return}ro(J).then(()=>fg(!0))},pause(n){Ti=n},giveUp(){J&&(J.lost=!0,J.over=!0,ov())},cycleSpeed(){mr=mr>=3?1:mr+1},toHome(){if(ia._pendingReload){location.reload();return}Ln="home",J=null,xu(),yl(Gi,"home"),jl(!1),Ht("home")},onSheetClose(){Wh(-1)},act(n,e,t){if(!(!J||J.over))if(n==="nova")Lo(J)?Qe.nova():Qe.deny();else if(n==="feed")fa(J)?Qe.feed():(Qe.deny(),J.wood<10&&Oe("Not enough wood"));else if(n==="skip")Du(J)&&Qe.tap();else if(n==="follow"){let i=J.heroes[e];i&&(Uu(J,e,!i.follow),Qe.tap(),Oe(`${i.id[0].toUpperCase()+i.id.slice(1)} will ${i.follow?"follow you":"guard the fire"}`))}else n==="build"?pa(J,e,t)?(Qe.build(),Ei()):(Qe.deny(),Oe("Not enough wood or souls")):n==="upgrade"?Io(J,e)?(Qe.build(),mu(J)):(Qe.deny(),Oe("Not enough wood or souls")):n==="demolish"&&ku(J,e)&&(Qe.ruin(),Ei())}};$m(ia);rv();function fg(n){Ln="run",Ti=!1,Yl=0,mr=1,bu=window.__auto?iv({skill:.8}):null,yl(J,"run"),Ht("hud"),Jm(J),jl(J.phase==="night");let e=pt(J.stage),t=J.mode==="endless"?"Endless Nights":J.mode==="rush"?"Boss Rush":`Stage ${e.name}`,i=J.mode==="endless"?`Survive as long as you can \xB7 best ${ft.records.endless||0}`:J.mode==="rush"?`${J.nights} boss fights \xB7 best ${ft.records.rush||0}`:`${e.chapter.name} \xB7 survive ${J.nights} nights`;Xl(n?`Day ${J.night}`:t,n?"Your camp waits":i),J.choice&&av(),ft.seenHow||(ft.seenHow=!0,xo(),Ti=!0,$l(),ia.onHowClose=()=>{Ti=!1})}function av(){if(!(!J||!J.choice)){if(bu){ma(J,J.choice[0]);return}Ti=!0,Ei(),Km(J)}}function ov(){Ei();let n=J.won?J.nights:J.night-1,e=Nu(J),t={loot:J.loot,goldK:J.goldK,elites:J.elites,goblins:J.goblins,bossKills:J.bossKills};if(J.mode!=="stage"){let s=Mm(ft,J.mode,n,J.kills,Math.random,t);xo();try{localStorage.removeItem(ar)}catch{}s.record?Qe.win():Qe.lose(),sg(J,{...s,nights:n}),window.__lastResult={mode:J.mode,nights:n,rw:s.rw,record:s.record};return}let i=_m(ft,J.stage,J.diff,J.won,n,J.nights,e,J.kills,Math.random,t);xo();try{localStorage.removeItem(ar)}catch{}J.won?Qe.win():Qe.lose(),ig(J,{...i,stars:e,nights:n,power:ms(ft),rec:ca(J.stage)}),window.__lastResult={won:J.won,nights:n,stars:e,rw:i.rw}}function IT(n){for(let e of n)switch(e.t){case"night":Qe.night(),jl(!0),Xl(e.mode==="rush"?`Boss ${e.n}/${e.of}`:`Night ${e.n}`,e.boss?`${e.boss.map(t=>$e[t].name).join(" and ")} awakens!`:e.n===e.of?"The last night":"They are coming",2400),Ei(),LT(e.paths);break;case"dawn":Qe.dawn(),jl(!1),Xl(`Day ${e.n}`,"The light holds. Choose a blessing."),vu();break;case"choice":setTimeout(av,J&&J.night>1?900:300);break;case"goblin":Qe.boss(),Oe("A Treasure Goblin! Catch it before it escapes",3200);break;case"escape":Oe("The Treasure Goblin escaped");break;case"loot":Qe.buy(),Oe(e.goblin?`Goblin caught! +${e.gems} gems, +${e.gold} gold`:`Elite defeated: +${e.gems} gems`,2200);break;case"recruit":setTimeout(()=>Oe(`${e.n} new villager${e.n>1?"s":""} joined the camp`),1500);break;case"boss":Qe.boss(),Oe(`${$e[e.type].name} approaches!`,2600);break;case"die":e.boss?Qe.boom():Qe.die();break;case"cast":Qe.cast();break;case"dn":if(Ln==="run"&&!Ti){let t=ao(e.x,1.7,e.z);rg(t.x,t.y,e.n,e.s,e.big)}break;case"chain":Qe.chain();break;case"boom":Qe.boom();break;case"skill":Qe.skill();break;case"ruin":Qe.ruin(),Oe("A building was destroyed"),ql()&&mu(J);break;case"vdie":Oe("A villager was lost");break;case"hurt":Qe.hurt();break;case"hattack":{let t=J.heroes[e.i];t&&(t.id==="wren"||t.id==="corvin")&&Qe.arrow();break}case"win":case"lose":setTimeout(ov,1600);break}}function vu(){if(!(!J||J.over))try{localStorage.setItem(ar,Fu(J))}catch{}}function LT(n){let e=innerWidth,t=innerHeight,i=[];for(let s of n){let r=ao(Math.cos(s)*12,0,Math.sin(s)*12),a=ao(0,0,0),o=r.x-a.x,l=r.y-a.y,c=Math.hypot(o,l)||1;o/=c,l/=c;let h=50,u=Math.min((e/2-h)/Math.abs(o||1e-6),(t/2-h)/Math.abs(l||1e-6));i.push({x:e/2+o*u,y:t/2+l*u,rot:Math.atan2(l,o)+Math.PI/2})}eg(i)}var We=null,si=null,pr=48;function lv(n,e,t){Ln!=="run"||Ti||(We={id:n,x0:e,y0:t,x:e,y:t,t:performance.now(),drag:!1},gu())}function cv(n,e,t){if(!We||We.id!==n)return;We.x=e,We.y=t;let i=e-We.x0,s=t-We.y0,r=Math.hypot(i,s);if(!We.drag&&r>10&&(We.drag=!0,Zm(),ql()&&Ei()),We.drag){r>pr*1.3&&(We.x0=e-i/r*pr*1.3,We.y0=t-s/r*pr*1.3,i=e-We.x0,s=t-We.y0);let a=Math.min(1,Math.hypot(i,s)/pr),o=Math.hypot(i,s)||1;J&&(J.sh.vx=i/o*Math.max(.35,a),J.sh.vz=s/o*Math.max(.35,a)),go(!0,We.x0,We.y0,Math.max(-pr,Math.min(pr,i)),Math.max(-pr,Math.min(pr,s)))}}function yu(n){!We||We.id!==n||(!We.drag&&performance.now()-We.t<400&&J&&!J.over&&kT(We.x,We.y),We=null,J&&(J.sh.vx=0,J.sh.vz=0),go(!1))}function kT(n,e){let t=qh(n,e);if(!t)return;let i=-1,s=1.7*1.7;ke.forEach((r,a)=>{let o=(r.x-t.x)**2+(r.z-t.z)**2;o<s&&(s=o,i=a)}),i>=0?(Qe.tap(),Wh(i),tg(J,i)):ql()&&Ei()}var hv=n=>Math.hypot(n[0].clientX-n[1].clientX,n[0].clientY-n[1].clientY);xs.addEventListener("touchstart",n=>{n.preventDefault(),We&&We.id!=="m"&&![...n.touches].some(t=>t.identifier===We.id)&&(We=null,J&&(J.sh.vx=0,J.sh.vz=0),go(!1));let e=[...n.touches].filter(t=>t.target===xs);if(Ln==="run"&&e.length>=2){si={d0:hv(e),z0:Xh(),ids:[e[0].identifier,e[1].identifier]},We&&(We=null,J&&(J.sh.vx=0,J.sh.vz=0),go(!1));return}for(let t of n.changedTouches)!We&&!si&&lv(t.identifier,t.clientX,t.clientY)},{passive:!1});xs.addEventListener("touchmove",n=>{if(n.preventDefault(),si){let e=si.ids.map(t=>[...n.touches].find(i=>i.identifier===t)).filter(Boolean);e.length===2&&$h(si.z0*si.d0/Math.max(20,hv(e)));return}for(let e of n.changedTouches)cv(e.identifier,e.clientX,e.clientY)},{passive:!1});var uv=n=>{if(si&&[...n.changedTouches].some(e=>si.ids.includes(e.identifier))){si=null;return}for(let e of n.changedTouches)yu(e.identifier)};xs.addEventListener("touchend",uv);xs.addEventListener("touchcancel",uv);document.addEventListener("touchend",n=>{We&&We.id!=="m"&&![...n.touches].some(e=>e.identifier===We.id)&&yu(We.id),si&&n.touches.length<2&&(si=null)},{passive:!0});document.addEventListener("touchcancel",n=>{We&&We.id!=="m"&&![...n.touches].some(e=>e.identifier===We.id)&&yu(We.id),si=null},{passive:!0});var Kl=null,dv=n=>n.target===xs||n.target.id==="hf-home"||n.target.id==="hf-vlab";addEventListener("pointerdown",n=>{Kl=Ln==="home"&&dv(n)?{x:n.clientX,y:n.clientY,t:performance.now()}:null});addEventListener("pointerup",n=>{if(Ln!=="home"||!Kl||fu()!=="home"||!dv(n))return;let e=Math.hypot(n.clientX-Kl.x,n.clientY-Kl.y);if(Kl=null,e>12)return;let t=qh(n.clientX,n.clientY);if(!t)return;let i=null,s=2.4*2.4;for(let r of Ii){if(!ft.village.b[r])continue;let a=ke[cc[r]],o=(a.x-t.x)**2+(a.z-t.z)**2;o<s&&(s=o,i=r)}i&&(Qe.tap(),Bi(i))});xs.addEventListener("mousedown",n=>lv("m",n.clientX,n.clientY));addEventListener("mousemove",n=>cv("m",n.clientX,n.clientY));addEventListener("mouseup",()=>yu("m"));xs.addEventListener("wheel",n=>{Ln==="run"&&$h(Xh()*(1+Math.sign(n.deltaY)*.08))},{passive:!0});document.addEventListener("touchstart",()=>gu(),{passive:!0});document.addEventListener("click",()=>gu());var Hi={};addEventListener("keydown",n=>{Hi[n.key.toLowerCase()]=!0,n.key===" "&&ia.act("nova"),n.key.toLowerCase()==="f"&&ia.act("feed")});addEventListener("keyup",n=>{Hi[n.key.toLowerCase()]=!1});function mg(){if(!J||We)return;let n=(Hi.d||Hi.arrowright?1:0)-(Hi.a||Hi.arrowleft?1:0),e=(Hi.s||Hi.arrowdown?1:0)-(Hi.w||Hi.arrowup?1:0);(n||e||mg.was)&&(J.sh.vx=n,J.sh.vz=e,mg.was=!!(n||e))}var sv=performance.now(),pg=0;function fv(n){requestAnimationFrame(fv);let e=Math.min(.1,(n-sv)/1e3);if(sv=n,Ln==="run"&&J){if(!Ti&&!J.over){mg(),Yl+=e*mr;let t=0,i=1/30;for(;Yl>=i&&t<12;)bu&&bu(J,i),Ou(J,i),Yl-=i,t++;t>=12&&(Yl=0)}if(J.ev.length){let t=J.ev.splice(0);Qp(J,t),IT(t)}pg-=e,pg<=0&&(pg=.1,Qm(J,mr))}else Gi.ev.length=0,fu()==="home"&&qm(t=>{let i=ke[cc[t]];return ao(i.x,0,i.z)});em(Ti?0:e*(Ln==="run"?Math.min(mr,2):1))}requestAnimationFrame(fv);(async()=>{let n=0,e=setInterval(()=>{n=Math.min(.9,n+.04),Vl(n)},120);await dl(),Vl(.7),await ro(Gi).catch(()=>{}),clearInterval(e),Vl(1);let t=document.getElementById("hf-load");setTimeout(()=>{t.style.opacity=0,setTimeout(()=>t.remove(),500)},200),Ht("home"),Kr(ft)&&setTimeout(()=>pu(),600)})();Ht("home");document.addEventListener("visibilitychange",()=>{document.hidden&&Ln==="run"&&J&&!J.over&&(vu(),Ti||Wl()),document.hidden||bg()});var gg=(document.querySelector('script[src^="app.js"]')||{}).getAttribute?.("src")?.split("v=")[1]||"";async function bg(){if(!(!gg||!/^https?:$/.test(location.protocol)))try{let e=(await(await fetch(`index.html?check=${Date.now()}`,{cache:"no-store"})).text()).match(/app\.js\?v=([a-f0-9]+)/);if(!e||e[1]===gg)return;Ln!=="run"?location.reload():(vu(),Oe("Update ready: it installs when you return home",4e3),ia._pendingReload=!0)}catch{}}"serviceWorker"in navigator&&gg&&(location.protocol==="https:"||location.hostname==="localhost")&&navigator.serviceWorker.register("sw.js").catch(()=>{});setInterval(bg,300*1e3);bg();setInterval(()=>{Ln!=="run"&&ft.village.jobs.some(n=>n.until<=Date.now())&&(xu(),Xm())},1e3);window.__hf={get S(){return J},meta:ft,app:ia,R:nm,Sim:Bu,M:au,UI:ag,VERSION:ec,setSpeed(n){mr=n},get mode(){return Ln}};})();
