(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var b=[{id:`calm`,boss:`hullback`,name:`Calm`,tide:0,cold:0,rain:.12,regrow:1},{id:`gale`,boss:`squall`,name:`Gale`,tide:.45,cold:.12,rain:.6,regrow:1},{id:`frost`,boss:`rimebell`,name:`Frost`,tide:-.1,cold:.75,rain:0,regrow:.4},{id:`bloom`,boss:`tangle`,name:`Bloom`,tide:.2,cold:0,rain:.3,regrow:2},{id:`glare`,boss:null,name:`Glare`,tide:-.15,cold:0,heat:.6,rain:.04,regrow:.7}],T={marl:{name:`Marl`,role:`The diver`,text:`Steady all round. Dries off twice as fast and starts with a torch.`,hp:100,hunger:1,dmg:1,wear:1,dry:2,start:{torch:1}},tansy:{name:`Tansy`,role:`The gardener`,text:`Gathers one extra from every plant. Nerve holds longer, but less health.`,hp:75,hunger:1,dmg:1,wear:1,dry:1,nerve:.6,green:1,start:{berry:4}},bricket:{name:`Bricket`,role:`The shipbreaker`,text:`Hits harder and tools last twice as long. Always hungry.`,hp:125,hunger:1.45,dmg:1.3,wear:.5,dry:1,start:{shard:2}}},ld={bellwood:{name:`The Bellwood`,tint:`#2a5a42`,likes:[`tree`]},meadow:{name:`Lowing Meadow`,tint:`#7f8436`,likes:[`bush`]},fen:{name:`Glowfen`,tint:`#2c3166`,likes:[`glowcaps`]},scar:{name:`The Scar`,tint:`#757982`,likes:[`boulder`,`rubble`]},kiln:{name:`The Kiln`,tint:`#74402f`,likes:[`dewpod`,`cinder`],heat:.4},sump:{name:`The Sump`,tint:`#22261b`,likes:[`bog`],slow:.78},coral:{name:`Coral Steps`,tint:`#b8687e`,likes:[`coral`],far:!0},pearl:{name:`Pearl Banks`,tint:`#8d97a8`,likes:[`oyster`],far:!0}},W={wood:{name:`Driftwood`,fuel:45},reed:{name:`Saltreed`,fuel:15,pot:`filler`,cost:0},timber:{name:`Bellwood timber`,fuel:90},stone:{name:`Stone`},shard:{name:`Black shard`},brass:{name:`Salvaged brass`},shell:{name:`Scuttler shell`},hide:{name:`Tuskback hide`},ooze:{name:`Lamp ooze`,fuel:120},berry:{name:`Brineberries`,eat:[9,1,0],spoil:4,pot:`fruit`,cost:1},glowcap:{name:`Glowcap`,eat:[6,-4,10,12],spoil:5,pot:`cap`,cost:2},clam:{name:`Raw clam`,eat:[8,-3,0,-6],spoil:2,pot:`fish`,cost:2},meat:{name:`Raw meat`,eat:[12,-6,0,-10],spoil:2.5,pot:`meat`,cost:3},bakedclam:{name:`Baked clam`,eat:[18,4,8,2],spoil:4,pot:`fish`,cost:5},roast:{name:`Roast`,eat:[30,6,12,4],spoil:4,pot:`meat`,cost:6},chowder:{name:`Clam chowder`,eat:[48,18,40,18],spoil:7},stew:{name:`Keeper stew`,eat:[75,25,40,25],spoil:8},feast:{name:`Tidekeeper's feast`,eat:[100,60,50,50],spoil:6},skewer:{name:`Salt skewer`,eat:[38,10,15,8],spoil:5},preserve:{name:`Brine preserve`,eat:[32,8,5,15],spoil:20},mush:{name:`Grey mush`,eat:[12,0,0,-8],spoil:3},poultice:{name:`Ooze poultice`,eat:[0,40,0]},crystal:{name:`Lumen crystal`},silk:{name:`Flitsilk`},emberroot:{name:`Emberroot`,eat:[14,2,30,5],spoil:6,pot:`root`,cost:3},emberbroth:{name:`Ember broth`,eat:[42,12,90,20],spoil:8},lantern:{name:`Lumen lantern`,slot:`hand`,dmg:12,light:7,cold:!0,burn:700,dur:700},lumenpick:{name:`Lumen pick`,slot:`hand`,tool:`pick`,dmg:26,dur:190},silkcoat:{name:`Silk coat`,slot:`body`,armor:.35,warm:.55,dry:.5,dur:1100},mulch:{name:`Mulch`,fuel:12},heartwick:{name:`Heartwick`},stormfin:{name:`Stormfin`},rimeheart:{name:`Rimeheart`},queenseed:{name:`Queen seed`},galecloak:{name:`Gale cloak`,slot:`body`,armor:.2,dry:.9,warm:.3,fast:1.2,dur:1800},rimeblade:{name:`Rimeblade`,slot:`hand`,dmg:46,chill:.7,dur:220},bloomstaff:{name:`Bloomstaff`,slot:`hand`,dmg:30,reach:.8,leech:4,dur:220},everlamp:{name:`Everlamp`,slot:`hand`,dmg:30,light:8,dur:400},fish:{name:`Tidefin`,eat:[10,-2,0,-5],spoil:1.5,pot:`fish`,cost:2},bakedfish:{name:`Baked tidefin`,eat:[24,6,8,3],spoil:3,pot:`fish`,cost:5},jerky:{name:`Salt-dried strip`,eat:[22,5,0,8],spoil:18},dewpod:{name:`Dewpod`,eat:[8,2,-6,3],cool:45,spoil:5,pot:`fruit`,cost:2},peat:{name:`Sump peat`,fuel:150},cinderstone:{name:`Cinderstone`},drownstone:{name:`Drownstone`},coralite:{name:`Coralite`},pearl:{name:`Tide pearl`},coralmail:{name:`Coral mail`,slot:`body`,armor:.72,dur:420},draught:{name:`Pearl draught`,eat:[0,15,0,60]},skiff:{name:`Skiff`,build:!0},spade:{name:`Shard spade`,slot:`hand`,tool:`spade`,dmg:13,dur:45},cinderbrand:{name:`Cinderbrand`,slot:`hand`,dmg:36,light:4.5,warms:.5,dur:240},homeshell:{name:`Homing shell`,recall:!0},rod:{name:`Reed rod`,slot:`hand`,tool:`rod`,dmg:8,dur:45},mallet:{name:`Mallet`,slot:`hand`,tool:`mallet`,dmg:12,dur:60},sling:{name:`Shard sling`,slot:`hand`,dmg:22,reach:6,ammo:`stone`,dur:90},mantle:{name:`Reed mantle`,slot:`body`,shade:.6,dry:.3,dur:900},lathe:{name:`Brass lathe`,build:!0},locker:{name:`Lumen locker`,build:!0},rack:{name:`Drying line`,build:!0},fence:{name:`Timber stakes`,build:!0},wall:{name:`Stone bank`,build:!0},door:{name:`Reed gate`,build:!0},mast:{name:`Storm mast`,build:!0},bell:{name:`Tide bell`,build:!0},chest:{name:`Sea chest`,build:!0},axe:{name:`Shard axe`,slot:`hand`,tool:`axe`,dmg:15,dur:70},pick:{name:`Shard pick`,slot:`hand`,tool:`pick`,dmg:14,dur:55},spear:{name:`Reed spear`,slot:`hand`,dmg:25,reach:.8,dur:60},harpoon:{name:`Brass harpoon`,slot:`hand`,dmg:42,reach:1.1,dur:140},torch:{name:`Wick torch`,slot:`hand`,dmg:9,light:5.5,burn:110,dur:110},oilskin:{name:`Oilskin`,slot:`body`,dry:.75,warm:.6,dur:1400},shellguard:{name:`Shellguard`,slot:`body`,armor:.55,dur:220},campfire:{name:`Campfire`,build:!0},brazier:{name:`Stone brazier`,build:!0},bench:{name:`Workbench`,build:!0},pot:{name:`Stewpot`,build:!0},planter:{name:`Berry planter`,build:!0},bedroll:{name:`Bedroll`,build:!0},glowpost:{name:`Glow post`,build:!0}},i=[{id:`axe`,tab:`Tools`,need:{wood:1,shard:1},hint:`Fells bellwood trees`},{id:`pick`,tab:`Tools`,need:{wood:2,shard:1},hint:`Breaks boulders and wrecks`},{id:`torch`,tab:`Tools`,need:{wood:1,reed:2},hint:`Carried light. Keeps damplings back`},{id:`spear`,tab:`Fight`,need:{wood:2,shard:1,reed:2},hint:`A longer, harder hit`},{id:`harpoon`,tab:`Fight`,at:`bench`,need:{timber:2,brass:2,reed:3},hint:`Hits hard from a safe distance`},{id:`everlamp`,tab:`Fight`,at:`bench`,need:{heartwick:1,brass:2,ooze:3},hint:`A weapon that shines and never burns down`},{id:`galecloak`,tab:`Tools`,at:`bench`,need:{stormfin:1,hide:3,reed:4},hint:`Run a fifth faster and shrug off rain`},{id:`rimeblade`,tab:`Fight`,at:`bench`,need:{rimeheart:1,timber:2,brass:2},hint:`Hits hardest of all and freezes small creatures`},{id:`bloomstaff`,tab:`Fight`,at:`bench`,need:{queenseed:1,timber:2,ooze:2},hint:`Every hit heals you`},{id:`lantern`,tab:`Tools`,at:`bench`,need:{crystal:3,brass:1,ooze:1},hint:`Cold light. Lasts for days and lampflits ignore it`},{id:`lumenpick`,tab:`Tools`,at:`bench`,need:{crystal:3,timber:2},hint:`Outlasts three shard picks`},{id:`silkcoat`,tab:`Fight`,at:`bench`,need:{silk:5,hide:2},hint:`Warm, dry and hard to bite through`},{id:`oilskin`,tab:`Tools`,at:`bench`,need:{hide:3,reed:4},hint:`Keeps out rain and cold`},{id:`shellguard`,tab:`Fight`,at:`bench`,need:{shell:5,reed:4},hint:`Soaks up more than half of each hit`},{id:`campfire`,tab:`Camp`,need:{wood:3,reed:2},hint:`Warmth, light and cooking. Build it above the tide line`},{id:`bench`,tab:`Camp`,need:{timber:3,stone:3},hint:`Unlocks better recipes nearby`},{id:`chest`,tab:`Camp`,at:`bench`,need:{timber:4,reed:2},hint:`Twelve slots. Food keeps longer inside`},{id:`brazier`,tab:`Camp`,at:`bench`,need:{stone:8,timber:2},hint:`Holds more fuel and throws more light`},{id:`pot`,tab:`Camp`,at:`bench`,need:{stone:5,brass:1,timber:2},hint:`Cook any four ingredients into a meal`},{id:`planter`,tab:`Camp`,at:`bench`,need:{timber:3,berry:4,reed:2},hint:`Grows brineberries at home`},{id:`bedroll`,tab:`Camp`,at:`bench`,need:{hide:2,reed:6},hint:`Sleep through a lit night`},{id:`glowpost`,tab:`Camp`,at:`bench`,need:{timber:1,ooze:2,shell:1},hint:`A small light that never goes out`},{id:`skiff`,tab:`Sea`,at:`bench`,need:{timber:8,reed:8,hide:2},hint:`Reaches the islands offshore. Place it on water at least knee deep`},{id:`coralmail`,tab:`Fight`,at:`lathe`,need:{coralite:5,hide:2,silk:2},hint:`The toughest armour there is`},{id:`draught`,tab:`Food`,need:{pearl:1,reed:1},hint:`Steadies the worst of nerves`},{id:`spade`,tab:`Tools`,need:{wood:2,shard:2},hint:`Digs peat from the Sump and caches from odd sand`},{id:`homeshell`,tab:`Tools`,at:`lathe`,need:{drownstone:1,shell:3},hint:`Crush it to be carried back to the beacon`},{id:`cinderbrand`,tab:`Fight`,at:`lathe`,need:{cinderstone:2,brass:2,timber:1},hint:`A glowing blade that keeps its holder warm`},{id:`rod`,tab:`Sea`,need:{wood:2,reed:3},hint:`Catches tidefins where the shallows ripple`},{id:`mallet`,tab:`Tools`,need:{wood:2,stone:2},hint:`Takes buildings down and returns half the materials`},{id:`mantle`,tab:`Tools`,need:{reed:8},hint:`Your own shade for the Glare`},{id:`sling`,tab:`Fight`,at:`bench`,need:{hide:1,reed:3,timber:1},hint:`Throws stones from a safe distance`},{id:`lathe`,tab:`Camp`,at:`bench`,need:{timber:4,brass:3,crystal:2},hint:`Unlocks the finest camp gear nearby`},{id:`fence`,tab:`Camp`,need:{wood:2,reed:1},hint:`A quick barrier. Creatures must break it to pass`},{id:`door`,tab:`Camp`,need:{timber:1,reed:3},hint:`You can walk through it. Creatures cannot`},{id:`wall`,tab:`Camp`,at:`bench`,need:{stone:3},hint:`Takes three times the beating of stakes`},{id:`rack`,tab:`Camp`,at:`bench`,need:{timber:2,reed:4},hint:`Dries three raw meats or fish so they keep for weeks`},{id:`mast`,tab:`Camp`,at:`lathe`,need:{brass:3,timber:3},hint:`Draws lightning away from you`},{id:`locker`,tab:`Camp`,at:`lathe`,need:{crystal:4,brass:2,timber:3},hint:`Nine cold slots. Food barely ages inside`},{id:`bell`,tab:`Camp`,at:`lathe`,need:{brass:4,ooze:4,silk:2},hint:`If you fall, it rings once and calls you back`},{id:`bakedfish`,tab:`Food`,at:`fire`,need:{fish:1},hint:`Crisp skin, no bones`},{id:`bakedclam`,tab:`Food`,at:`fire`,need:{clam:1},hint:`Safe to eat once cooked`},{id:`roast`,tab:`Food`,at:`fire`,need:{meat:1},hint:`Hot and filling`},{id:`poultice`,tab:`Food`,need:{ooze:1,reed:2},hint:`Restores 40 health`}],a={meat:`meat`,fish:`clam`,root:`emberroot`,cap:`glowcap`,fruit:`berry`,filler:`reed`},o=[{id:`feast`,mix:{meat:1,fish:1,root:1,cap:1},time:40,hint:`One of everything. The best meal there is`},{id:`emberbroth`,mix:{root:2},filler:1,time:25,hint:`The cure for a freezing night`},{id:`stew`,mix:{meat:2},filler:1,time:30,hint:`A full day of food`},{id:`chowder`,mix:{fish:2},filler:1,time:25,hint:`Warms you right through`},{id:`skewer`,mix:{meat:1,filler:1},time:15,hint:`Makes one piece of meat go further`},{id:`preserve`,mix:{fruit:3},time:20,hint:`Keeps for weeks`},{id:`mush`,mix:{},time:10,hint:`It is food, just about`}],s={driftwood:{name:`Driftwood`,verb:`Gather`,zone:[0,1.5],count:110,hits:1,give:{wood:2},days:1.6},reeds:{name:`Saltreeds`,verb:`Cut`,zone:[0,1.5],count:110,hits:1,give:{reed:2},days:1.6},clams:{name:`Clam bed`,verb:`Dig`,zone:[0,.75],count:45,hits:2,give:{clam:2},days:1},rubble:{name:`Shard rubble`,verb:`Gather`,zone:[.4,6],count:55,hits:1,give:{shard:1,stone:1},days:3},bush:{name:`Brineberry bush`,verb:`Pick`,zone:[1,5],count:55,hits:1,give:{berry:3},days:2},glowcaps:{name:`Glowcaps`,verb:`Pick`,zone:[1.8,6],count:32,hits:1,give:{glowcap:2},days:2.5},tree:{name:`Bellwood`,verb:`Fell`,tool:`axe`,zone:[1.5,6],count:130,hits:5,give:{timber:2,wood:1},days:4,r:.45},boulder:{name:`Boulder`,verb:`Break`,tool:`pick`,zone:[1.2,6],count:48,hits:5,give:{stone:4,shard:2},days:5,r:.85},wreck:{name:`Shipwreck`,verb:`Salvage`,tool:`pick`,zone:[.05,.9],count:9,hits:6,give:{brass:3,wood:3},days:0,r:1.3,gap:14},waylamp:{name:`Way lamp`,verb:`Light`,way:!0,zone:[1.4,6],count:0,hits:1,give:{},days:.6,r:.35},dewpod:{name:`Dewpod plant`,verb:`Pick`,only:`kiln`,zone:[1.3,6],count:14,hits:1,give:{dewpod:2},days:2.5},cinder:{name:`Cinder rock`,verb:`Break`,tool:`pick`,only:`kiln`,zone:[1.3,6],count:6,hits:6,give:{cinderstone:1,stone:2},days:10,r:.7,gap:5},bog:{name:`Peat mound`,verb:`Dig`,tool:`spade`,only:`sump`,zone:[1.3,6],count:14,hits:3,give:{peat:2},days:3},cache:{name:`Odd sand`,verb:`Dig`,tool:`spade`,zone:[.1,1.2],count:9,hits:4,give:{brass:1},luck:[[`shard`,3,.6],[`crystal`,2,.4],[`silk`,2,.3],[`drownstone`,1,.2],[`cinderstone`,1,.2]],days:0,gap:14},coral:{name:`Coral stand`,verb:`Break`,tool:`pick`,only:`coral`,far:!0,zone:[.2,6],count:12,hits:4,give:{coralite:2},days:6,r:.55},oyster:{name:`Oyster bed`,verb:`Open`,only:`pearl`,far:!0,zone:[0,1.4],count:12,hits:3,give:{clam:1},luck:[[`pearl`,1,.6]],days:2.5},pillar:{name:`Court pillar`,verb:`Break`,tool:`pick`,ruin:!0,zone:[1,6],count:14,hits:8,give:{stone:3},days:0,r:.5},vault:{name:`Tide vault`,verb:`Open`,ruin:!0,night:!0,zone:[1,6],count:2,hits:1,give:{drownstone:2,brass:2},luck:[[`crystal`,3,.5],[`heartwick`,1,.1],[`cinderstone`,1,.3]],days:6,r:.9},shoal:{name:`Rippling shoal`,verb:`Fish`,tool:`rod`,zone:[-.6,-.3],count:14,hits:4,give:{fish:2},days:1.2},lumen:{name:`Lumen cluster`,verb:`Break`,tool:`pick`,deep:!0,zone:[.3,5],count:30,hits:4,give:{crystal:2},days:6,r:.6},seam:{name:`Brass seam`,verb:`Mine`,tool:`pick`,deep:!0,zone:[.3,5],count:12,hits:6,give:{brass:2,stone:1},days:9,r:.8,gap:7},emberroots:{name:`Emberroot`,verb:`Pull`,deep:!0,zone:[1.3,5],count:24,hits:1,give:{emberroot:1},days:3}},c={seam:12,lumen:30,boulder:14,emberroots:24,glowcaps:20,rubble:16},l={wreck:4,coral:12,oyster:12,boulder:8,tree:16,bush:10,cache:5,clams:8,rubble:10,driftwood:22,reeds:22,shoal:10},u={...l,dewpod:3,cinder:1,bog:3},d={scuttler:{name:`Scuttler`,hp:24,speed:4.1,dmg:0,loot:{shell:1,meat:1},max:16,zone:[.05,1.4]},tuskback:{name:`Tuskback`,hp:110,speed:4.3,dmg:19,range:2,loot:{meat:3,hide:2},max:9,zone:[1.5,5]},dampling:{name:`Dampling`,hp:55,speed:3.7,dmg:13,range:1.6,loot:{ooze:1}},lurk:{name:`Stonelurk`,deep:!0,hp:95,speed:4,dmg:22,range:1.9,loot:{crystal:1,meat:1,stone:1},max:9,zone:[1.2,5]},flit:{name:`Lampflit`,deep:!0,hp:16,speed:4.5,dmg:5,range:1.3,loot:{silk:1},max:14,zone:[.3,5]},squall:{name:`The Squallkite`,boss:!0,windup:.8,hp:480,speed:6,dmg:26,range:2,r:1.5,loot:{stormfin:1,hide:3,brass:3},text:`The Squallkite rides in on the storm. Leave the marked ground, and strike when it crashes after a dive.`},rimebell:{name:`The Rimebell`,boss:!0,windup:.95,hp:600,speed:2.3,dmg:30,range:3.1,r:1.4,loot:{rimeheart:1,crystal:4,ooze:3},text:`The Rimebell drifts ashore. Its cold kills fires. Keep warm and stay off the ice marks.`},tangle:{name:`Mother Tangle`,boss:!0,windup:.8,hp:660,speed:0,dmg:28,range:3.3,r:1.5,loot:{queenseed:1,berry:8,timber:4},text:`Mother Tangle has taken root. Keep moving: her roots strike where you stand.`},mudmaw:{name:`Mudmaw`,home:`sump`,hp:70,speed:3.9,dmg:14,range:1.7,loot:{hide:1,meat:1},max:5,zone:[1.3,6]},strider:{name:`Kiln strider`,home:`kiln`,hp:30,speed:5,dmg:0,loot:{meat:2},max:5,zone:[1.3,6]},warden:{name:`Court warden`,hp:140,speed:3.1,dmg:24,range:2,loot:{stone:3,drownstone:1}},keelbiter:{name:`Keelbiter`,swim:!0,hp:80,speed:5,dmg:24,range:2.1,loot:{meat:2,hide:1},max:2,zone:[-4,-1.2]},shellcart:{name:`Shellcart`,hp:120,speed:1.7,dmg:16,range:2,loot:{shell:3,meat:2},max:5,zone:[.3,5]},echo:{name:`Drowned echo`,hp:34,speed:3.3,dmg:9,range:1.5,loot:{}},sprig:{name:`Sprig`,hp:18,speed:4,dmg:7,range:1.3,loot:{reed:1}},hullback:{name:`The Hullback`,boss:!0,windup:.95,text:`The Hullback has come ashore. Light will not stop it. Step aside when it rears.`,hp:520,speed:2.7,dmg:36,range:3.4,r:1.7,loot:{heartwick:1,brass:4,hide:3,meat:4}}},f={campfire:{fire:!0,fuel:150,max:240,light:7,r:.4},brazier:{fire:!0,fuel:180,max:600,light:9.5,r:.6},bench:{r:.8},chest:{r:.55,slots:12},pot:{r:.6,slots:4},planter:{r:.8},bedroll:{r:0},glowpost:{light:5,r:.25},lathe:{r:.8},locker:{r:.6,slots:9,keep:.1},rack:{r:.7},mast:{r:.3},skiff:{r:.8,boat:!0,hull:220,mend:`timber`},bell:{r:.6},fence:{r:.45,wall:90,mend:`wood`},wall:{r:.45,wall:280,mend:`stone`},door:{r:.45,wall:110,mend:`reed`,door:!0}},p=[{name:`Clear the footing`,need:{stone:10,wood:10}},{name:`Raise the frame`,need:{timber:12,reed:10}},{name:`Mend the gearwork`,need:{brass:8,timber:6}},{name:`Set the lens`,need:{shell:6,brass:4,stone:10}},{name:`Light the wick`,need:{ooze:8,glowcap:8}}],m=.22,h={marl:{ability:{id:`pulse`,name:`Depth Pulse`,text:`Ring out a wave of light that throws sea creatures back and stuns them.`,cool:45},paths:[{name:`Diver`,skills:[{id:`sealegs`,name:`Sea Legs`,text:`Shallow water no longer slows you, and you can wade deeper.`},{id:`warmcore`,name:`Warm Core`,text:`Lose warmth a third slower.`},{id:`salvager`,name:`Wreck Sense`,text:`Shipwrecks give 2 more brass.`}]},{name:`Lampkeeper`,skills:[{id:`longwick`,name:`Long Wick`,text:`Torches burn twice as long.`},{id:`brightglass`,name:`Bright Glass`,text:`All your lights reach a fifth further.`},{id:`deeptoll`,name:`Deep Toll`,text:`Depth Pulse deals 35 damage and returns 15 seconds sooner.`}]}]},tansy:{ability:{id:`quickgrow`,name:`Quickgrow`,text:`Ripen every picked plant and planter close to you.`,cool:90},paths:[{name:`Forager`,skills:[{id:`lightfoot`,name:`Light Foot`,text:`Move a tenth faster.`},{id:`larder`,name:`Cool Larder`,text:`Food spoils much more slowly.`},{id:`hearty`,name:`Hearty Helpings`,text:`Food fills you a quarter more.`}]},{name:`Rootwise`,skills:[{id:`calm`,name:`Slow Breath`,text:`Lose nerve at half the rate.`},{id:`herbal`,name:`Herbalist`,text:`Food and poultices heal half as much again.`},{id:`snare`,name:`Snareroot`,text:`Quickgrow also roots creatures in place for 5 seconds.`}]}]},bricket:{ability:{id:`breaker`,name:`Breaker`,text:`Leap and slam. Hurts creatures and shatters trees, boulders and wrecks around you.`,cool:60},paths:[{name:`Bruiser`,skills:[{id:`heavy`,name:`Heavy Hands`,text:`Hit a fifth harder.`},{id:`thick`,name:`Thick Hide`,text:`Take a fifth less damage from creatures.`},{id:`aftershock`,name:`Aftershock`,text:`Breaker reaches half as far again.`}]},{name:`Scrapper`,skills:[{id:`lunch`,name:`Packed Lunch`,text:`Hunger falls a quarter slower.`},{id:`strip`,name:`Strip Clean`,text:`Trees give 1 more timber, boulders 1 more stone.`},{id:`mend`,name:`Field Mending`,text:`Tools last half as long again.`}]}]}},g=Object.keys(W).filter(e=>W[e].pot);function _(e){if(e.length!==4||e.some(e=>!W[e]?.pot)||e.every(e=>W[e].pot===`filler`))return null;let t={};for(let n of e)t[W[n].pot]=(t[W[n].pot]||0)+1;return o.find(e=>Object.entries(e.mix).every(([e,n])=>(t[e]||0)>=n)&&(t.filler||0)<=(e.filler??4)).id}function v(e,t){let n=g.filter(e=>t(e)>0),r=null,i=1/0,a=(o,s,c)=>{if(!(c>=i)){if(s.length===4)_(s)===e&&(r=[...s],i=c);else for(let e=o;e<n.length;e++){let r=n[e];s.filter(e=>e===r).length<t(r)&&a(e,[...s,r],c+W[r].cost)}}};return a(0,[],0),r}var y={en:`English`,vi:`Tiếng Việt`,es:`Español`},e=Object.keys(y),x=`Clear the footing | Dọn nền móng | Despejar la base
Raise the frame | Dựng khung | Levantar la estructura
Mend the gearwork | Sửa bộ bánh răng | Reparar el engranaje
Set the lens | Lắp thấu kính | Colocar la lente
Light the wick | Thắp bấc đèn | Encender la mecha
The Bellwood | Rừng Chuông | El Bosque Campana
Lowing Meadow | Đồng Cỏ Rống | Pradera Mugiente
Glowfen | Đầm Sáng | Ciénaga Luminosa
The Scar | Vết Sẹo | La Cicatriz
The Hollows | Hang Rỗng | Las Oquedades
Beacon Hill | Đồi Hải Đăng | Colina del Faro
The Flats | Bãi Triều | La Marisma
Driftwood | Gỗ trôi | Madera de deriva
Saltreed | Sậy mặn | Junco salado
Saltreeds | Bụi sậy mặn | Juncos salados
Bellwood timber | Gỗ chuông | Tablón de campana
Bellwood | Cây chuông | Árbol campana
Stone | Đá | Piedra
Black shard | Mảnh đá đen | Esquirla negra
Salvaged brass | Đồng thau vớt được | Latón rescatado
Scuttler shell | Vỏ cua lủi | Caparazón de correteador
Tuskback hide | Da thú lưng ngà | Piel de lomocolmillo
Lamp ooze | Nhớt đèn | Baba de lámpara
Brineberries | Quả mọng mặn | Bayas salobres
Glowcap | Nấm sáng | Seta luminosa
Glowcaps | Cụm nấm sáng | Setas luminosas
Raw clam | Nghêu sống | Almeja cruda
Raw meat | Thịt sống | Carne cruda
Baked clam | Nghêu nướng | Almeja asada
Roast | Thịt nướng | Asado
Clam chowder | Súp nghêu | Sopa de almejas
Keeper stew | Món hầm người gác | Guiso del farero
Tidekeeper's feast | Đại tiệc người giữ triều | Festín del guardamareas
Salt skewer | Xiên nướng muối | Brocheta salada
Brine preserve | Mứt quả mặn | Conserva de bayas
Grey mush | Cháo xám | Gachas grises
Ooze poultice | Cao nhớt | Cataplasma de baba
Lumen crystal | Tinh thể sáng | Cristal lumen
Flitsilk | Tơ bướm đèn | Seda de polilla
Emberroot | Củ than hồng | Raíz de ascua
Ember broth | Canh than hồng | Caldo de ascuas
Lumen lantern | Đèn lồng tinh thể | Farol lumen
Lumen pick | Cuốc tinh thể | Pico lumen
Silk coat | Áo choàng tơ | Abrigo de seda
Mulch | Mùn | Mantillo
Heartwick | Bấc tim | Mecha corazón
Everlamp | Đèn vĩnh cửu | Lámpara eterna
Sea chest | Rương biển | Cofre marino
Shard axe | Rìu đá đen | Hacha de esquirla
Shard pick | Cuốc đá đen | Pico de esquirla
Reed spear | Giáo sậy | Lanza de junco
Brass harpoon | Lao đồng thau | Arpón de latón
Wick torch | Đuốc bấc | Antorcha
Oilskin | Áo dầu | Impermeable
Shellguard | Giáp vỏ cua | Coraza de caparazón
Campfire | Lửa trại | Hoguera
Stone brazier | Lò lửa đá | Brasero de piedra
Workbench | Bàn chế tác | Banco de trabajo
Stewpot | Nồi hầm | Olla
Berry planter | Chậu trồng quả | Jardinera de bayas
Bedroll | Túi ngủ | Petate
Glow post | Cột sáng | Poste luminoso
The diver | Thợ lặn | Submarinista
Steady all round. Dries off twice as fast and starts with a torch. | Cân bằng mọi mặt. Khô nhanh gấp đôi và có sẵn một cây đuốc. | Equilibrio en todo. Se seca el doble de rápido y empieza con una antorcha.
The gardener | Người làm vườn | Jardinería
Gathers one extra from every plant. Nerve holds longer, but less health. | Hái thêm một phần từ mỗi cây. Giữ bình tĩnh lâu hơn nhưng ít máu hơn. | Obtiene uno extra de cada planta. Conserva mejor el temple, pero tiene menos salud.
The shipbreaker | Thợ phá tàu | Desguace naval
Hits harder and tools last twice as long. Always hungry. | Đánh mạnh hơn, dụng cụ bền gấp đôi. Lúc nào cũng đói. | Golpea más fuerte y sus herramientas duran el doble. Siempre tiene hambre.
Scuttler | Cua lủi | Correteador
Tuskback | Thú lưng ngà | Lomocolmillo
Dampling | Ma ẩm | Humedal
Stonelurk | Đá rình | Acechapiedra
Lampflit | Bướm đèn | Polilla de lámpara
The Hullback | Quái Lưng Tàu | El Lomocasco
The Squallkite | Diều Bão | La Cometa Borrasca
The Rimebell | Chuông Băng | La Campana de Escarcha
Mother Tangle | Mẹ Rễ Rối | Madre Maraña
Sprig | Mầm con | Brotecillo
The Squallkite rides in on the storm. Leave the marked ground, and strike when it crashes after a dive. | Diều Bão cưỡi cơn bão kéo đến. Hãy rời chỗ đất bị đánh dấu, và tấn công khi nó rơi xuống sau cú bổ nhào. | La Cometa Borrasca llega con la tormenta. Sal del suelo marcado y golpea cuando se estrelle tras un picado.
The Rimebell drifts ashore. Its cold kills fires. Keep warm and stay off the ice marks. | Chuông Băng trôi vào bờ. Hơi lạnh của nó dập tắt lửa. Hãy giữ ấm và tránh các dấu băng. | La Campana de Escarcha llega a la orilla. Su frío apaga los fuegos. Abrígate y evita las marcas de hielo.
Mother Tangle has taken root. Keep moving: her roots strike where you stand. | Mẹ Rễ Rối đã bén rễ. Hãy di chuyển liên tục: rễ của nó đâm vào chỗ bạn đứng. | Madre Maraña ha echado raíces. No te detengas: sus raíces golpean donde estés.
Stormfin | Vây bão | Aleta de tormenta
Rimeheart | Tim băng | Corazón de escarcha
Queen seed | Hạt chúa | Semilla reina
Gale cloak | Áo choàng gió | Capa de vendaval
Rimeblade | Kiếm băng | Hoja de escarcha
Bloomstaff | Trượng hoa | Bastón floral
Run a fifth faster and shrug off rain | Chạy nhanh hơn một phần năm và không ngại mưa | Corre una quinta parte más rápido y resiste la lluvia
Hits hardest of all and freezes small creatures | Đánh mạnh nhất và đóng băng sinh vật nhỏ | El golpe más fuerte, y congela a las criaturas pequeñas
Every hit heals you | Mỗi đòn đánh đều hồi máu | Cada golpe te cura
Gather | Nhặt | Recoger
Cut | Cắt | Cortar
Clam bed | Bãi nghêu | Lecho de almejas
Dig | Đào | Cavar
Shard rubble | Đống đá vụn | Escombros de esquirla
Brineberry bush | Bụi quả mọng mặn | Arbusto de bayas
Pick | Hái | Arrancar
Fell | Đốn | Talar
Boulder | Tảng đá | Roca
Break | Đập | Romper
Shipwreck | Xác tàu | Naufragio
Salvage | Tháo dỡ | Desguazar
Lumen cluster | Cụm tinh thể sáng | Cúmulo lumen
Brass seam | Mạch đồng thau | Veta de latón
Mine | Khai thác | Extraer
Pull | Nhổ | Tirar de
Fells bellwood trees | Dùng để đốn cây chuông | Tala árboles campana
Breaks boulders and wrecks | Đập tảng đá và xác tàu | Rompe rocas y naufragios
Carried light. Keeps damplings back | Ánh sáng mang theo. Đẩy lùi ma ẩm | Luz portátil. Mantiene lejos a los humedales
A longer, harder hit | Đánh xa và mạnh hơn | Un golpe más largo y fuerte
Hits hard from a safe distance | Đánh mạnh từ khoảng cách an toàn | Golpea fuerte a distancia segura
A weapon that shines and never burns down | Vũ khí phát sáng, không bao giờ cháy hết | Un arma que brilla y nunca se consume
Cold light. Lasts for days and lampflits ignore it | Ánh sáng lạnh. Dùng được nhiều ngày, bướm đèn không để ý | Luz fría. Dura días y las polillas la ignoran
Outlasts three shard picks | Bền hơn ba chiếc cuốc đá đen | Dura más que tres picos de esquirla
Warm, dry and hard to bite through | Ấm, khô và khó cắn thủng | Cálido, seco y difícil de morder
Keeps out rain and cold | Che mưa và chắn lạnh | Protege de la lluvia y el frío
Soaks up more than half of each hit | Chặn hơn nửa sát thương mỗi đòn | Absorbe más de la mitad de cada golpe
Warmth, light and cooking. Build it above the tide line | Sưởi ấm, chiếu sáng và nấu ăn. Hãy dựng trên mực triều | Calor, luz y cocina. Constrúyela por encima de la marea
Unlocks better recipes nearby | Mở công thức tốt hơn khi ở gần | Desbloquea mejores recetas cerca
Twelve slots. Food keeps longer inside | Mười hai ô. Thức ăn để bên trong lâu hỏng hơn | Doce huecos. La comida dura más dentro
Holds more fuel and throws more light | Chứa nhiều nhiên liệu và sáng hơn | Admite más combustible y da más luz
Cook any four ingredients into a meal | Nấu bốn nguyên liệu bất kỳ thành một bữa ăn | Cocina cuatro ingredientes cualesquiera
Grows brineberries at home | Trồng quả mọng mặn tại trại | Cultiva bayas en casa
Sleep through a lit night | Ngủ qua đêm khi có ánh sáng | Duerme durante una noche iluminada
A small light that never goes out | Ngọn đèn nhỏ không bao giờ tắt | Una pequeña luz que nunca se apaga
Safe to eat once cooked | Nấu chín là ăn được | Se puede comer una vez cocinada
Hot and filling | Nóng hổi và no bụng | Caliente y saciante
Warms you right through | Làm ấm cả người | Te calienta por completo
A full day of food | Đủ ăn cả ngày | Comida para todo un día
One of everything. The best meal there is | Mỗi thứ một ít. Bữa ăn ngon nhất | Uno de cada cosa. La mejor comida que hay
Makes one piece of meat go further | Giúp một miếng thịt no lâu hơn | Hace que un trozo de carne cunda más
Keeps for weeks | Để được nhiều tuần | Se conserva durante semanas
It is food, just about | Cũng tạm gọi là thức ăn | Es comida, más o menos
The cure for a freezing night | Thuốc chữa đêm giá buốt | El remedio para una noche helada
Restores 40 health | Hồi 40 máu | Restaura 40 de salud
Calm | Mùa Lặng | Calma
Gale | Mùa Bão | Vendaval
Frost | Mùa Giá | Escarcha
Bloom | Mùa Hoa | Floración
Depth Pulse | Sóng Biển Sâu | Pulso Abisal
Ring out a wave of light that throws sea creatures back and stuns them. | Phát ra làn sóng ánh sáng hất lùi và làm choáng sinh vật biển. | Emite una onda de luz que empuja y aturde a las criaturas marinas.
Diver | Thợ lặn | Buceo
Sea Legs | Chân Biển | Piernas de Mar
Shallow water no longer slows you, and you can wade deeper. | Nước nông không làm chậm bạn, và bạn lội được sâu hơn. | El agua poco profunda ya no te frena y puedes vadear más hondo.
Warm Core | Lõi Ấm | Núcleo Cálido
Lose warmth a third slower. | Mất nhiệt chậm hơn một phần ba. | Pierdes calor un tercio más despacio.
Wreck Sense | Mắt Tìm Xác Tàu | Olfato de Naufragios
Shipwrecks give 2 more brass. | Xác tàu cho thêm 2 đồng thau. | Los naufragios dan 2 de latón más.
Lampkeeper | Người giữ đèn | Guardaluz
Long Wick | Bấc Dài | Mecha Larga
Torches burn twice as long. | Đuốc cháy lâu gấp đôi. | Las antorchas duran el doble.
Bright Glass | Kính Sáng | Cristal Brillante
All your lights reach a fifth further. | Mọi nguồn sáng của bạn chiếu xa hơn một phần năm. | Todas tus luces alcanzan una quinta parte más.
Deep Toll | Hồi Chuông Sâu | Tañido Profundo
Depth Pulse deals 35 damage and returns 15 seconds sooner. | Sóng Biển Sâu gây 35 sát thương và hồi nhanh hơn 15 giây. | Pulso Abisal causa 35 de daño y vuelve 15 segundos antes.
Quickgrow | Lớn Nhanh | Brote Veloz
Ripen every picked plant and planter close to you. | Làm chín mọi cây đã hái và chậu trồng ở gần bạn. | Madura todas las plantas recogidas y jardineras cercanas.
Forager | Hái lượm | Recolección
Light Foot | Chân Nhẹ | Pie Ligero
Move a tenth faster. | Di chuyển nhanh hơn một phần mười. | Te mueves una décima parte más rápido.
Cool Larder | Kho Mát | Despensa Fresca
Food spoils much more slowly. | Thức ăn lâu hỏng hơn nhiều. | La comida se estropea mucho más despacio.
Hearty Helpings | Suất Ăn Đầy | Raciones Generosas
Food fills you a quarter more. | Thức ăn làm no hơn một phần tư. | La comida te llena una cuarta parte más.
Rootwise | Hiểu rễ cây | Saber de raíces
Slow Breath | Thở Chậm | Respiración Lenta
Lose nerve at half the rate. | Mất bình tĩnh chậm bằng một nửa. | Pierdes temple a la mitad de velocidad.
Herbalist | Thầy Thuốc Lá | Herboristería
Food and poultices heal half as much again. | Thức ăn và cao thuốc hồi máu nhiều hơn một nửa. | La comida y las cataplasmas curan la mitad más.
Snareroot | Rễ Bẫy | Raíz Trampa
Quickgrow also roots creatures in place for 5 seconds. | Lớn Nhanh còn trói chân sinh vật trong 5 giây. | Brote Veloz también inmoviliza a las criaturas durante 5 segundos.
Breaker | Phá Tan | Rompeolas
Leap and slam. Hurts creatures and shatters trees, boulders and wrecks around you. | Nhảy lên rồi giáng xuống. Gây sát thương cho sinh vật và phá cây, tảng đá, xác tàu quanh bạn. | Salta y golpea el suelo. Hiere criaturas y destroza árboles, rocas y naufragios a tu alrededor.
Bruiser | Đấu sĩ | Fuerza bruta
Heavy Hands | Tay Nặng | Manos Pesadas
Hit a fifth harder. | Đánh mạnh hơn một phần năm. | Golpeas una quinta parte más fuerte.
Thick Hide | Da Dày | Piel Gruesa
Take a fifth less damage from creatures. | Nhận ít hơn một phần năm sát thương từ sinh vật. | Recibes una quinta parte menos de daño de las criaturas.
Aftershock | Dư Chấn | Réplica
Breaker reaches half as far again. | Phá Tan lan rộng hơn một nửa. | Rompeolas alcanza la mitad más de distancia.
Scrapper | Nhặt phế liệu | Chatarrería
Packed Lunch | Cơm Hộp | Almuerzo Preparado
Hunger falls a quarter slower. | Đói chậm hơn một phần tư. | El hambre baja una cuarta parte más despacio.
Strip Clean | Vét Sạch | Limpieza Total
Trees give 1 more timber, boulders 1 more stone. | Cây cho thêm 1 gỗ, tảng đá cho thêm 1 đá. | Los árboles dan 1 tablón más y las rocas 1 piedra más.
Field Mending | Sửa Tại Chỗ | Arreglos de Campo
Tools last half as long again. | Dụng cụ bền hơn một nửa. | Las herramientas duran la mitad más.
The sea is out. Gather driftwood, reeds and shards from the flats before dusk. | Triều đã rút. Hãy nhặt gỗ trôi, sậy và mảnh đá ở bãi triều trước khi trời tối. | La marea está baja. Recoge madera, juncos y esquirlas en la marisma antes del anochecer.
The Hollows. No daylight reaches here, and lampflits come to flame. | Hang Rỗng. Ánh ngày không tới được đây, và bướm đèn bị lửa thu hút. | Las Oquedades. Aquí no llega la luz del día y las polillas acuden a la llama.
Fresh air. You are back on the island. | Không khí trong lành. Bạn đã trở lại đảo. | Aire fresco. Has vuelto a la isla.
You have a skill point to spend (K). | Bạn có điểm kỹ năng để dùng (K). | Tienes un punto de habilidad por gastar (K).
Your pack is full. | Túi đồ đã đầy. | Tu mochila está llena.
{x} is used up. | {x} đã hỏng. | Se ha gastado: {x}.
This is below the high tide line. The sea will put it out tonight. | Chỗ này thấp hơn mực triều cao. Đêm nay biển sẽ dập tắt nó. | Está por debajo de la marea alta. El mar lo apagará esta noche.
needs an axe | cần rìu | requiere un hacha
needs a pick | cần cuốc | requiere un pico
Attack {x} | Tấn công {x} | Atacar: {x}
Climb to the surface | Trèo lên mặt đất | Subir a la superficie
Climb down into the Hollows | Trèo xuống Hang Rỗng | Bajar a las Oquedades
Pick up {x} | Nhặt {x} | Recoger: {x}
Deliver to the beacon | Giao đồ cho hải đăng | Entregar al faro
The beacon is lit | Hải đăng đã sáng | El faro está encendido
Add fuel | Thêm nhiên liệu | Añadir combustible
Relight | Nhóm lại | Volver a encender
Sleep until dawn | Ngủ đến bình minh | Dormir hasta el alba
Harvest berries | Thu hoạch quả | Cosechar bayas
Feed with mulch | Bón mùn | Abonar con mantillo
Berries still growing | Quả đang lớn | Las bayas aún crecen
Open the stewpot | Mở nồi hầm | Abrir la olla
Cooking: {n}s left | Đang nấu: còn {n} giây | Cocinando: faltan {n} s
Take the {x} | Lấy {x} | Coger: {x}
{x} is ready. | {x} đã chín. | Ya está listo: {x}.
That does not go in the pot. | Thứ đó không nấu được. | Eso no va en la olla.
You need an axe for that. | Bạn cần rìu để làm việc này. | Necesitas un hacha para eso.
You need a pick for that. | Bạn cần cuốc để làm việc này. | Necesitas un pico para eso.
It is under water. | Nó đang ngập nước. | Está bajo el agua.
Nothing to burn. Bring driftwood or reeds. | Không có gì để đốt. Hãy mang gỗ trôi hoặc sậy. | No hay nada que quemar. Trae madera o juncos.
The fire is already well fed. | Lửa đã đủ nhiên liệu. | El fuego ya tiene bastante combustible.
The beacon grows. | Hải đăng cao thêm. | El faro crece.
Done. Next: {x}. | Xong. Tiếp theo: {x}. | Hecho. Ahora: {x}.
The beacon needs {x}. | Hải đăng cần {x}. | El faro necesita: {x}.
It is too bright to sleep. Wait for night. | Trời còn sáng, chưa ngủ được. Hãy đợi đêm xuống. | Hay demasiada luz para dormir. Espera a la noche.
Not in the dark. Put a light beside the bedroll. | Không ngủ trong bóng tối được. Hãy đặt nguồn sáng cạnh túi ngủ. | A oscuras no. Pon una luz junto al petate.
Not with that thing out there. | Không thể ngủ khi thứ đó còn ngoài kia. | No con esa cosa ahí fuera.
You made it to morning. | Bạn đã sống sót tới sáng. | Has llegado a la mañana.
{x} falls. | {x} đã gục. | Ha caído: {x}.
High tide. Stay near a light: something is climbing out of the water. | Triều cao. Hãy ở gần ánh sáng: có thứ gì đó đang trồi lên khỏi mặt nước. | Marea alta. Quédate cerca de una luz: algo está saliendo del agua.
You hear the sea breathing under the hills. There must be a way down. | Bạn nghe tiếng biển thở dưới những ngọn đồi. Hẳn phải có đường xuống. | Oyes respirar al mar bajo las colinas. Debe de haber una forma de bajar.
The Hullback has come ashore. Light will not stop it. Step aside when it rears. | Quái Lưng Tàu đã lên bờ. Ánh sáng không cản được nó. Hãy né khi nó chồm lên. | El Lomocasco ha llegado a tierra. La luz no lo detendrá. Apártate cuando se alce.
Your nerve is going. The light looks smaller, and the sea has noticed. | Bạn đang mất bình tĩnh. Ánh sáng như thu nhỏ lại, và biển đã nhận ra. | Estás perdiendo el temple. La luz parece menor y el mar lo ha notado.
{x} leaves with the dawn. | {x} rời đi khi trời sáng. | Con el alba se marcha: {x}.
Tools | Dụng cụ | Útiles
Camp | Trại | Refugio
Food | Thức ăn | Comida
hand | tay | mano
body | thân | cuerpo
Right-click to drop | Nhấp chuột phải để bỏ | Clic derecho para soltar
Click to eat | Nhấp để ăn | Clic para comer
Click to equip | Nhấp để trang bị | Clic para equipar
Click to place | Nhấp để đặt | Clic para colocar
Click to take off | Nhấp để tháo ra | Clic para quitar
Click to take | Nhấp để lấy | Clic para coger
Click to store | Nhấp để cất | Clic para guardar
Click to add | Nhấp để thêm | Clic para añadir
Click to craft | Nhấp để chế tạo | Clic para fabricar
Click to fill the pot | Nhấp để cho vào nồi | Clic para llenar la olla
Missing ingredients | Thiếu nguyên liệu nấu | Faltan ingredientes
Goes in the stewpot | Nấu được trong nồi hầm | Sirve para la olla
Stewpot mix: | Công thức nồi hầm: | Mezcla para la olla:
anything that fits no other dish | bất cứ thứ gì không thành món khác | cualquier cosa que no dé otro plato
any {n} more | thêm {n} thứ bất kỳ | {n} más cualesquiera
Dishes | Món ăn | Platos
Makes: {x} | Sẽ thành: {x} | Saldrá: {x}
Add any four ingredients from your pack. | Cho bốn nguyên liệu bất kỳ từ túi đồ vào. | Añade cuatro ingredientes cualesquiera de tu mochila.
Cook | Nấu | Cocinar
Empty | Đổ ra | Vaciar
Take it | Lấy món | Cogerlo
For full meals, build a Stewpot (Camp tab) and put four ingredients in it. | Để có bữa ăn no, hãy dựng Nồi hầm (thẻ Trại) và cho bốn nguyên liệu vào. | Para comidas completas, construye una Olla (pestaña Campamento) y pon cuatro ingredientes.
Missing materials | Thiếu nguyên liệu | Faltan materiales
Made from: | Làm từ: | Se hace con:
Found: | Lấy từ: | Se obtiene de:
Used for: | Dùng cho: | Sirve para:
the beacon | hải đăng | el faro
Food that has spoiled | Thức ăn bị hỏng | Comida estropeada
Building | Công trình | Construcción
Clothing | Đồ mặc | Ropa
Tool | Công cụ | Herramienta
Light | Đèn | Luz
Weapon | Vũ khí | Arma
Material | Nguyên liệu | Material
Damage {n} | Sát thương {n} | Daño {n}
Longer reach | Tầm đánh xa hơn | Mayor alcance
Fells trees | Đốn được cây | Tala árboles
Breaks boulders, wrecks and seams | Phá được đá tảng, xác tàu và mạch quặng | Rompe rocas, naufragios y vetas
Gives light | Phát sáng | Da luz
Heals {n} with each hit | Hồi {n} máu mỗi đòn đánh | Cura {n} con cada golpe
Freezes small creatures | Đóng băng sinh vật nhỏ | Congela a las criaturas pequeñas
Blocks {n}% of damage | Chặn {n}% sát thương | Bloquea el {n}% del daño
Keeps out {n}% of the cold | Chắn {n}% cái lạnh | Protege del {n}% del frío
Keeps off {n}% of the rain | Chắn {n}% nước mưa | Protege del {n}% de la lluvia
Move {n}% faster | Di chuyển nhanh hơn {n}% | Te mueves un {n}% más rápido
Burns as fuel in a fire | Dùng làm chất đốt | Sirve de combustible para el fuego
Feeds a berry planter | Bón cho chậu trồng quả | Abona una jardinera de bayas
Condition {n}% | Độ bền {n}% | Estado {n}%
Freshness {n}% | Độ tươi {n}% | Frescura {n}%
Wet {n}%: standing in the sea | Ướt {n}%: đang đứng dưới biển | Mojado {n}%: estás en el mar
Wet {n}%: rain | Ướt {n}%: trời mưa | Mojado {n}%: lluvia
Wet {n}%: drying off | Ướt {n}%: đang khô dần | Mojado {n}%: secándote
It starts to rain. A fire or an oilskin will keep you dry. | Trời bắt đầu mưa. Lửa hoặc áo dầu sẽ giúp bạn khô ráo. | Empieza a llover. Un fuego o un impermeable te mantendrá en seco.
The rain stops. | Mưa đã tạnh. | Deja de llover.
Close | Đóng | Cerrar
Click items to move them in or out. | Nhấp vào vật phẩm để cất hoặc lấy ra. | Haz clic en los objetos para guardarlos o sacarlos.
Ready | Sẵn sàng | Listo
Skills | Kỹ năng | Habilidades
{n} to spend | Còn {n} điểm | {n} por gastar
Skill points: {n}. Earn 1 each dawn and each beacon stage, 2 for each boss. | Điểm kỹ năng: {n}. Nhận 1 điểm mỗi bình minh và mỗi giai đoạn hải đăng, 2 điểm cho mỗi trùm. | Puntos de habilidad: {n}. Ganas 1 cada amanecer y cada fase del faro, y 2 por cada jefe.
Learned | Đã học | Aprendida
Learn for 1 point | Học với 1 điểm | Aprender por 1 punto
Locked | Đã khóa | Bloqueada
Needs a workbench nearby | Cần bàn chế tác ở gần | Requiere un banco de trabajo cerca
Needs a lit fire nearby | Cần lửa đang cháy ở gần | Requiere un fuego encendido cerca
Beacon {n}/5: {x} | Hải đăng {n}/5: {x} | Faro {n}/5: {x}
Day {n}, {x} | Ngày {n}, {x} | Día {n}, {x}
Low tide | Triều thấp | Marea baja
Tide rising | Triều đang lên | Sube la marea
High tide | Triều cao | Marea alta
Tide falling | Triều đang rút | Baja la marea
Health | Máu | Salud
Hunger | Độ no | Hambre
Warmth | Hơi ấm | Calor
Nerve | Bình tĩnh | Temple
Who washes ashore? | Ai dạt vào bờ? | ¿Quién llega a la orilla?
Each keeper survives differently. | Mỗi người gác đèn có cách sinh tồn riêng. | Cada guardián sobrevive a su manera.
The beacon went dark, and every night the sea climbs a little higher to look for it. Gather on the flats while the tide is out. Be somewhere bright when it comes back. | Hải đăng đã tắt, và mỗi đêm biển lại dâng cao hơn để tìm nó. Hãy thu nhặt trên bãi khi triều rút. Hãy ở nơi có ánh sáng khi triều trở lại. | El faro se apagó y cada noche el mar sube un poco más para buscarlo. Recoge en la marisma mientras la marea está baja. Busca un lugar con luz cuando vuelva.
Continue | Tiếp tục | Continuar
New island | Đảo mới | Nueva isla
Settings | Cài đặt | Ajustes
Paused | Tạm dừng | En pausa
Your island is saved. | Đảo của bạn đã được lưu. | Tu isla está guardada.
Resume | Chơi tiếp | Reanudar
Sound off. | Đã tắt tiếng. | Sonido desactivado.
Sound on. | Đã bật tiếng. | Sonido activado.
It will not fit there. | Không đặt được ở đó. | Ahí no cabe.
Dawn of day {n}. The flats are open. | Bình minh ngày {n}. Bãi triều đã lộ ra. | Amanece el día {n}. La marisma está abierta.
The season turns: {x}. | Chuyển mùa: {x}. | Cambia la estación: {x}.
The sea keeps you | Biển giữ bạn lại | El mar te retiene
Hunger ended your watch on day {n}. | Cơn đói đã kết thúc phiên gác của bạn vào ngày {n}. | El hambre puso fin a tu guardia el día {n}.
The cold ended your watch on day {n}. | Cái lạnh đã kết thúc phiên gác của bạn vào ngày {n}. | El frío puso fin a tu guardia el día {n}.
Deep water ended your watch on day {n}. | Nước sâu đã kết thúc phiên gác của bạn vào ngày {n}. | El agua profunda puso fin a tu guardia el día {n}.
A creature ended your watch on day {n}. | Một sinh vật đã kết thúc phiên gác của bạn vào ngày {n}. | Una criatura puso fin a tu guardia el día {n}.
The beacon burns | Hải đăng rực cháy | El faro arde
You relit it on day {n}. Damplings will keep clear of its light from now on. | Bạn đã thắp lại nó vào ngày {n}. Từ giờ ma ẩm sẽ tránh xa ánh sáng của nó. | Lo encendiste el día {n}. Desde ahora los humedales evitarán su luz.
Stay a while | Ở lại thêm | Quedarse un rato
Language | Ngôn ngữ | Idioma
Master volume | Âm lượng tổng | Volumen general
Music | Nhạc | Música
Effects | Hiệu ứng | Efectos
Sea and weather | Biển và thời tiết | Mar y clima
Back | Quay lại | Volver
Test mode | Chế độ thử | Modo de prueba
Powers | Sức mạnh | Poderes
Never get hurt | Bất tử | Invulnerable
One-hit kills | Hạ gục một đòn | Matar de un golpe
Free crafting | Chế tạo miễn phí | Fabricación gratis
Move fast | Chạy nhanh | Moverse rápido
Boss and creatures | Trùm và sinh vật | Jefe y criaturas
Summon: {x} | Gọi: {x} | Invocar: {x}
Skip to boss night | Tới đêm có trùm | Ir a la noche del jefe
Remove all creatures | Xóa mọi sinh vật | Quitar todas las criaturas
Time and weather | Thời gian và thời tiết | Tiempo y clima
Next dawn | Bình minh kế tiếp | Próximo amanecer
Next night | Đêm kế tiếp | Próxima noche
Next season | Mùa kế tiếp | Próxima estación
Rain on or off | Bật hoặc tắt mưa | Lluvia sí o no
Travel and progress | Di chuyển và tiến độ | Viaje y progreso
Island or caves | Đảo hoặc hang | Isla o cuevas
Go to the beacon | Tới hải đăng | Ir al faro
Show whole map | Hiện toàn bản đồ | Mostrar todo el mapa
Finish beacon stage | Xong một giai đoạn hải đăng | Completar fase del faro
Add 6 skill points | Thêm 6 điểm kỹ năng | Añadir 6 puntos de habilidad
Refill everything | Hồi đầy mọi chỉ số | Rellenar todo
Items | Vật phẩm | Objetos
Best weapon and armour | Vũ khí và giáp tốt nhất | Mejor arma y armadura
WASD or click to move. Space to gather and use. F to attack, R for your ability, K for skills. 1 to 9 to use items. Q and E turn the camera, scroll zooms. M opens the map, N mutes, Esc pauses. H hides the panels. | WASD hoặc nhấp chuột để di chuyển. Space để nhặt và sử dụng. F để tấn công, R dùng tuyệt kỹ, K mở kỹ năng. 1 đến 9 dùng vật phẩm. Q và E xoay camera, cuộn chuột để thu phóng. M mở bản đồ, N tắt tiếng, Esc tạm dừng. H ẩn các bảng. | WASD o clic para moverte. Espacio para recoger y usar. F para atacar, R para tu poder, K para habilidades. Del 1 al 9 para usar objetos. Q y E giran la cámara y la rueda acerca o aleja. M abre el mapa, N silencia, Esc pausa. H oculta los paneles.
Glare | Nắng Gắt | Resol
Tidefin | Cá vây triều | Aleta de marea
Baked tidefin | Cá vây triều nướng | Aleta de marea asada
Salt-dried strip | Thịt khô muối | Tira seca salada
Reed rod | Cần câu sậy | Caña de junco
Mallet | Búa gỗ | Mazo
Shard sling | Ná bắn đá | Honda de esquirlas
Reed mantle | Áo choàng sậy | Manto de junco
Brass lathe | Máy tiện đồng | Torno de latón
Lumen locker | Tủ lạnh lumen | Arcón de lumen
Drying line | Dây phơi | Tendedero
Timber stakes | Hàng cọc gỗ | Estacas de madera
Stone bank | Tường đá | Muro de piedra
Reed gate | Cổng sậy | Puerta de junco
Storm mast | Cột thu sét | Mástil de tormenta
Tide bell | Chuông triều | Campana de marea
Catches tidefins where the shallows ripple | Câu cá ở chỗ nước nông gợn sóng | Pesca donde ondula el agua poco profunda
Takes buildings down and returns half the materials | Tháo công trình và trả lại một nửa vật liệu | Desmonta construcciones y devuelve la mitad del material
Your own shade for the Glare | Bóng râm của riêng bạn trong mùa Nắng Gắt | Tu propia sombra para el Resol
Throws stones from a safe distance | Ném đá từ khoảng cách an toàn | Lanza piedras a distancia segura
Unlocks the finest camp gear nearby | Mở khóa đồ trại tốt nhất khi ở gần | Desbloquea cerca el mejor equipo de campamento
A quick barrier. Creatures must break it to pass | Rào chắn dựng nhanh. Sinh vật phải phá mới qua được | Una barrera rápida. Las criaturas deben romperla para pasar
You can walk through it. Creatures cannot | Bạn đi qua được. Sinh vật thì không | Tú puedes cruzarla. Las criaturas no
Takes three times the beating of stakes | Chịu đòn gấp ba lần hàng cọc | Aguanta el triple que las estacas
Dries three raw meats or fish so they keep for weeks | Phơi ba miếng thịt hoặc cá sống để giữ được hàng tuần | Seca tres carnes o pescados crudos para que duren semanas
Draws lightning away from you | Hút sét ra xa bạn | Aleja los rayos de ti
Nine cold slots. Food barely ages inside | Chín ô lạnh. Thức ăn bên trong hầu như không hỏng | Nueve huecos fríos. La comida apenas envejece dentro
If you fall, it rings once and calls you back | Nếu bạn gục ngã, chuông vang một lần và gọi bạn trở lại | Si caes, suena una vez y te llama de vuelta
Crisp skin, no bones | Da giòn, không xương | Piel crujiente, sin espinas
Rippling shoal | Đàn cá gợn sóng | Banco ondulante
Fish | Câu | Pescar
Drowned echo | Tiếng vọng chết chìm | Eco ahogado
needs a rod | cần cần câu | necesita una caña
You need a rod for that. | Bạn cần một cần câu để làm việc đó. | Necesitas una caña para eso.
Take down {x} | Tháo dỡ {x} | Desmontar {x}
Repair with {x} | Sửa bằng {x} | Reparar con {x}
Hang raw meat or fish | Treo thịt hoặc cá sống | Colgar carne o pescado crudo
Take the dried food | Lấy đồ khô | Recoger la comida seca
Drying: {n}% | Đang phơi: {n}% | Secando: {n}%
Open the {x} | Mở {x} | Abrir {x}
Out of stones to throw. | Hết đá để ném. | No quedan piedras que lanzar.
The tide bell cracks, and you wake beside it. Your pack lies where you fell. | Chuông triều nứt vỡ và bạn tỉnh dậy bên cạnh. Hành lý nằm ở nơi bạn gục ngã. | La campana de marea se agrieta y despiertas a su lado. Tu mochila está donde caíste.
The heat is getting to you. Find shade under a tree, or wade into the sea. | Bạn đang bị nóng. Hãy tìm bóng cây hoặc lội xuống biển. | El calor te afecta. Busca sombra bajo un árbol o entra en el mar.
Something that is not there is walking toward you. | Một thứ không có thật đang bước về phía bạn. | Algo que no está ahí camina hacia ti.
Something broke through your wall. | Có thứ gì đó đã phá tường của bạn. | Algo ha roto tu muro.
Catches fish | Câu được cá | Pesca peces
Takes down buildings | Tháo dỡ công trình | Desmonta construcciones
Uses 1 {x} per shot | Tốn 1 {x} mỗi lần bắn | Usa 1 {x} por disparo
Keeps off {n}% of the sun | Che {n}% ánh nắng | Protege del {n}% del sol
Needs a brass lathe nearby | Cần máy tiện đồng ở gần | Necesita un torno de latón cerca
Fight | Chiến đấu | Combate
Heat {n}% | Nóng {n}% | Calor {n}%
The heat ended your watch on day {n}. | Cái nóng đã kết thúc phiên canh của bạn vào ngày {n}. | El calor terminó tu guardia el día {n}.
The Kiln | Lò Nung | El Horno
The Sump | Đầm Lầy Trũng | El Sumidero
Dewpod | Quả sương | Vaina de rocío
Dewpod plant | Cây quả sương | Planta de vaina de rocío
Sump peat | Than bùn | Turba del Sumidero
Cinderstone | Đá than hồng | Piedra de ascua
Drownstone | Đá chìm | Piedra ahogada
Shard spade | Xẻng đá đen | Pala de esquirla
Cinderbrand | Kiếm than hồng | Hoja de ascua
Homing shell | Vỏ ốc về nhà | Concha de regreso
Digs peat from the Sump and caches from odd sand | Đào than bùn ở Đầm Lầy Trũng và kho giấu dưới cát lạ | Saca turba del Sumidero y tesoros de la arena extraña
Crush it to be carried back to the beacon | Bóp vỡ để được đưa về hải đăng | Aplástala para volver al faro
A glowing blade that keeps its holder warm | Lưỡi kiếm rực sáng giữ ấm cho người cầm | Una hoja brillante que da calor a quien la lleva
Cinder rock | Tảng than hồng | Roca de ascua
Peat mound | Gò than bùn | Montículo de turba
Odd sand | Cát lạ | Arena extraña
Court pillar | Cột sân cổ | Pilar del patio
Tide vault | Hầm triều | Bóveda de la marea
Open | Mở | Abrir
Mudmaw | Hàm bùn | Fauce de barro
Kiln strider | Chân dài Lò Nung | Zancudo del Horno
Court warden | Lính gác sân cổ | Guardián del patio
needs a spade | cần xẻng | necesita una pala
You need a spade for that. | Bạn cần một cái xẻng để làm việc đó. | Necesitas una pala para eso.
The shell bursts into spray, and you are standing by the beacon. | Vỏ ốc vỡ thành bụi nước, và bạn đang đứng cạnh hải đăng. | La concha estalla en espuma y apareces junto al faro.
Tide vault: the lock only opens at high tide | Hầm triều: khóa chỉ mở khi triều cao | Bóveda de la marea: solo se abre con la marea alta
An old court, older than the beacon. Its vault is locked until high tide. | Một sân cổ, xưa hơn cả hải đăng. Hầm của nó khóa cho đến khi triều cao. | Un patio antiguo, más viejo que el faro. Su bóveda está cerrada hasta la marea alta.
Digs | Đào đất | Cava
Keeps you warm while held | Giữ ấm khi cầm trên tay | Da calor mientras se empuña
Heat {n} | Nóng {n} | Calor {n}
Go to a ruin | Đến một tàn tích | Ir a unas ruinas
Sunken court | Sân cổ chìm | Patio hundido
Way up | Lối lên | Subida
Sinkhole | Hố sụt | Sima
Map | Bản đồ | Mapa
Coral Steps | Bậc San Hô | Escalones de Coral
Pearl Banks | Bãi Ngọc Trai | Bancos de Perlas
Coralite | Mảnh san hô | Coralita
Tide pearl | Ngọc trai triều | Perla de marea
Coral mail | Giáp san hô | Cota de coral
Pearl draught | Thuốc ngọc trai | Brebaje de perla
Skiff | Thuyền nhỏ | Esquife
Reaches the islands offshore. Place it on water at least knee deep | Đi được tới các đảo ngoài khơi. Đặt lên nước sâu ít nhất đến đầu gối | Llega a las islas de la costa. Colócalo en agua hasta la rodilla
The toughest armour there is | Bộ giáp cứng nhất | La armadura más resistente que existe
Steadies the worst of nerves | Làm dịu cả tinh thần tệ nhất | Calma hasta los peores nervios
Coral stand | Cụm san hô | Macizo de coral
Oyster bed | Bãi hàu | Banco de ostras
Keelbiter | Kẻ cắn đáy thuyền | Muerdequillas
Shellcart | Ốc kéo xe | Caracol carretero
The skiff is too far from the water. Wait for the tide. | Thuyền ở quá xa mặt nước. Hãy chờ triều lên. | El esquife está muy lejos del agua. Espera a la marea.
You are afloat. Steer into a beach or press Space to land. There are islands off every coast, and more past the edge of the map. | Bạn đang nổi trên nước. Lái vào bãi biển hoặc nhấn Space để lên bờ. Ngoài khơi mọi bờ biển đều có đảo, và ngoài rìa bản đồ còn nhiều hơn. | Estás a flote. Dirígete a una playa o pulsa Espacio para desembarcar. Hay islas frente a cada costa, y más allá del borde del mapa.
Your skiff is taking on water. Land and mend it with bellwood timber. | Thuyền đang bị ngấm nước. Hãy lên bờ và sửa bằng gỗ chuông. | Tu esquife hace agua. Desembarca y repáralo con tablón de campana.
The skiff breaks up. You wake on the nearest beach, half drowned. | Thuyền vỡ tan. Bạn tỉnh dậy trên bãi biển gần nhất, suýt chết đuối. | El esquife se deshace. Despiertas en la playa más cercana, medio ahogado.
The beacon hill sinks behind you. Ahead lie the Outer Isles. | Đồi hải đăng khuất dần sau lưng. Phía trước là Quần Đảo Ngoài. | La colina del faro se hunde a tu espalda. Delante están las Islas Exteriores.
You know this coast. Beacon Hill rises ahead. | Bạn nhận ra bờ biển này. Đồi Hải Đăng hiện ra phía trước. | Conoces esta costa. La Colina del Faro se alza delante.
Board the skiff | Lên thuyền | Subir al esquife
Skiff hull {n}% | Thân thuyền {n}% | Casco del esquife {n}%
Open water | Biển khơi | Mar abierto
Sail the Outer Isles | Ra Quần Đảo Ngoài | Navegar a las Islas Exteriores
Click to go there. Right-click pins a place. Drag to move, scroll to zoom. | Bấm để đến đó. Bấm chuột phải để ghim. Kéo để di chuyển, cuộn để phóng to. | Haz clic para ir allí. Clic derecho para marcar. Arrastra para mover, rueda para ampliar.
Right-click pins a place. Drag to move, scroll to zoom. | Bấm chuột phải để ghim. Kéo để di chuyển, cuộn để phóng to. | Clic derecho para marcar. Arrastra para mover, rueda para ampliar.
Way lamp | Đèn đường | Farol del camino
Sea | Biển | Mar`.split(`
`).map(e=>e.split(` | `).map(e=>e.trim())),S=Object.fromEntries(e.map((e,t)=>[e,new Map(x.map(e=>[e[0],e[t]]))])),C=`en`,w=e=>(S[e]&&(C=e),C),t=()=>{let e=(globalThis.navigator?.language||`en`).slice(0,2);return S[e]?e:`en`},E=(e,t)=>{let n=S[C].get(e)||e;return t?n.replace(/\{(\w+)\}/g,(e,n)=>t[n]??e):n},D=e=>E(e).toLowerCase(),O=1440,k={160:{many:1,gap:1,far:0,count:1,countGap:1,wild:1},320:{many:4,gap:4,far:0,count:4,countGap:4,wild:3},480:{many:7,gap:4,far:2,count:5,countGap:3,wild:5},640:{many:7,gap:4,far:2,count:5,countGap:3,wild:5},960:{many:7,gap:4,far:2,count:17,countGap:11,wild:12},1440:{many:33,gap:17,far:5,count:5,countGap:3,wild:18}},A=80,j=161;function ee(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var M=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function te(e){let t=(t,n)=>{let r=Math.imul(t,374761393)+Math.imul(n,668265263)+Math.imul(e,0x4bf19f61);return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296};return(e,n)=>{let r=Math.floor(e),i=Math.floor(n),a=M(0,1,e-r),o=M(0,1,n-i);return(t(r,i)*(1-a)+t(r+1,i)*a)*(1-o)+(t(r,i+1)*(1-a)+t(r+1,i+1)*a)*o}}function ne(e,t=160){let n=t/2,r=t+1;return(i,a)=>{let o=Math.min(t-.001,Math.max(0,i+n)),s=Math.min(t-.001,Math.max(0,a+n)),c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=l*r+c,p=e[f],m=e[f+1],h=e[f+r],g=e[f+r+1];return u+d<1?p+u*(m-p)+d*(h-p):g+(1-u)*(h-g)+(1-d)*(m-g)}}function re(e,t=6,n=160){let r=n/2,i=n+1,a=n>=O,o=a?540:240,s=n>160?o/80:1,c=s>1?1.35:1,l=a?5:s>1?2.4:1,u=te(e),d=new Float32Array(i*i);for(let e=0;e<i;e++)for(let t=0;t<i;t++){let n=t-r,o=e-r,f=Math.hypot(n,o);if(a&&f>625){d[e*i+t]=-4;continue}let p=u(n/(23*c)+50,o/(23*c)+50)*.62+u(n/10+90,o/10)*.26+u(n/4,o/4+70)*.12,m=f/(72*s)+(u(n/(17*l)+9,o/(17*l)+31)-.5)*.35,h=(p-.5)*6.5+1.75-5.5*M(.62,1.12,m);h>.2&&h<1.2&&(h=.2+(h-.2)*.75),h+=(4.6-h)*(1-M(6,17,f)),d[e*i+t]=Math.max(-4,h-6*(a?M(590,625,f):M(r-8,r,f)))}let f=ne(d,n);if(s>1){let s={seed:e,size:n,land:o,coast:a?560:238,grid:d,height:f,...function(e,t,n,r,i){let a=ee(e^45326),o=Object.keys(ld).slice(0,i),s=[],c={},l=r>240,u=l?24e3:6e3;for(let e=0;e<u&&s.length<(l?90:30);e++){let t=a()*6.28,i=24+Math.sqrt(a())*(r-64),u={x:Math.cos(t)*i,z:Math.sin(t)*i};if(s.some(t=>Math.hypot(t.x-u.x,t.z-u.z)<(l?e<18e3?64:48:e<4e3?48:36))||n(u.x,u.z)<1.4)continue;let d=[...s].sort((e,t)=>Math.hypot(e.x-u.x,e.z-u.z)-Math.hypot(t.x-u.x,t.z-u.z)).slice(0,2).map(e=>e.id);u.id=o.map(e=>[(c[e]||0)+(d.includes(e)?2.5:0)+a()*.5,e]).sort((e,t)=>e[0]-t[0])[0][1],c[u.id]=(c[u.id]||0)+1,s.push(u)}let d=(e,n)=>{let r=e+(t(e/16,n/16)-.5)*26,i=n+(t(e/16+40,n/16)-.5)*26,a=null,o=1e9;for(let t of p(e,n)){let e=(t.x-r)**2+(t.z-i)**2;e<o&&(o=e,a=t.id)}return a},f=new Map,p=(e,t)=>{let n=Math.floor(e/32),r=Math.floor(t/32),i=n*1e3+r,a=f.get(i);if(!a){let e=n*32+16,t=r*32+16,o=s.map(n=>Math.hypot(n.x-e,n.z-t)),c=Math.min(...o)+84;a=s.filter((e,t)=>o[t]<=c),f.set(i,a)}return a},m=(e,t,n,r)=>{let i=t.x-e.x,a=t.z-e.z,o=Math.min(1,Math.max(0,((n-e.x)*i+(r-e.z)*a)/(i*i+a*a)));return Math.hypot(n-e.x-i*o,r-e.z-a*o)},h=new Map,g=(e,t)=>{let n=Math.floor(e/32),r=Math.floor(t/32),i=n*1e3+r,a=h.get(i);return a||(a=y.filter(e=>m(e[0],e[1],n*32+16,r*32+16)<46),h.set(i,a)),a},_=[{x:0,z:0}],v=[...s],y=[];for(;v.length;){let e=[1e9];for(let t of _)for(let n of v){let r=Math.hypot(t.x-n.x,t.z-n.z);r<e[0]&&(e=[r,t,n])}y.push([e[1],e[2]]),_.push(e[2]),v.splice(v.indexOf(e[2]),1)}return{biome:d,sites:s,road:(e,n)=>{let r=e+(t(e/14+7,n/14)-.5)*11,i=n+(t(e/14,n/14+7)-.5)*11,a=99;for(let[t,o]of g(e,n))a=Math.min(a,m(t,o,r,i));return a},roads:y}}(e,u,f,o,t)};for(let e=0;e<i;e++)for(let t=0;t<i;t++){let n=d[e*i+t];if(n<.4&&Math.hypot(t-r,e-r)<o-4){let a=s.road(t-r,e-r);a<3.5&&(d[e*i+t]=n+(.4-n)*(1-M(2,3.5,a)))}}if(n>480){let t=ee(e^4085),r=[`coral`,`pearl`,`kiln`,`pearl`,`coral`,`bellwood`],i=t()*6.28,o=Array.from({length:a?28:12},(e,n)=>{let o=i+(n+t()*.4)*(a?.2244:.5236),s=a?616+t()*48:264+t()*16;return{x:Math.cos(o)*s,z:Math.sin(o)*s,r:a?17+t()*16:15+t()*9,id:r[n%6],isle:!0}});ie(d,n,o,u,s.coast),s.sites.push(...o)}return s}let p=ee(e^45326),m=Object.keys(ld).slice(0,t),h=p()*6.28,g=Array.from({length:12},(e,n)=>{let r=h+n*.5236*2+p()*.5,i=n<6?14+p()*12:40+p()*16;return{x:Math.cos(r)*i,z:Math.sin(r)*i,id:m[(n+(n>=6?t>4?3:2:0))%m.length]}});return{seed:e,size:n,grid:d,height:f,biome:(e,t)=>{let n=e+(u(e/7,t/7)-.5)*9,r=t+(u(e/7+40,t/7)-.5)*9,i=null,a=1e9;for(let e of g){let t=Math.hypot(e.x-n,e.z-r);t<a&&(a=t,i=e.id)}return i},sites:g}}function ie(e,t,n,r,i){let a=t/2,o=t+1;for(let s of n)for(let n=Math.max(0,Math.floor(s.z+a-s.r*1.9));n<=Math.min(t,s.z+a+s.r*1.9);n++)for(let c=Math.max(0,Math.floor(s.x+a-s.r*1.9));c<=Math.min(t,s.x+a+s.r*1.9);c++){let t=c-a,l=n-a,u=Math.hypot(t,l),d=-3+6.4*M(-.55,.75,1-Math.hypot(t-s.x,l-s.z)/s.r+(r(t/6,l/6)-.5)*.45)+(r(t/4,l/4)-.5)*.5;(!i||u>i)&&(e[n*o+c]=Math.max(-4,e[n*o+c],d-(i?5*(1-M(i,i+8,u)):0)))}}function ae(e,t=160){let n=t/2,r=t+1,i=t>160,a=te(e^30634),o=ee(e^51838),s=[{x:0,z:0,r:10}],c=[];for(let e=0;e<(i?6e3:900)&&s.length<(i?44:12);e++){let e=o()*6.28,t=18+(i?Math.sqrt(o())*(n-38):o()*42),r={x:Math.cos(e)*t,z:Math.sin(e)*t,r:6.5+o()*4.5};if(s.some(e=>Math.hypot(e.x-r.x,e.z-r.z)<19))continue;let a=[...s].sort((e,t)=>Math.hypot(e.x-r.x,e.z-r.z)-Math.hypot(t.x-r.x,t.z-r.z));c.push([a[0],r]),a[1]&&o()<.35&&c.push([a[1],r]),s.push(r)}let l=(e,t)=>{let n=(a(e/5,t/5)-.5)*3,r=1e9;for(let i of s)r=Math.min(r,Math.hypot(e-i.x,t-i.z)-i.r+n);for(let[i,a]of c){let o=a.x-i.x,s=a.z-i.z,c=Math.min(1,Math.max(0,((e-i.x)*o+(t-i.z)*s)/(o*o+s*s)));r=Math.min(r,Math.hypot(e-i.x-o*c,t-i.z-s*c)-2.6+n*.3)}return r},u=new Float32Array(r*r);for(let e=0;e<r;e++)for(let t=0;t<r;t++){let i=t-n,o=e-n,s=l(i,o);u[e*r+t]=.9+a(i/15+20,o/15)*2.1+a(i/4,o/4)*.25+M(-.2,1.5,s)*(2.3+a(i/6,o/6+9)*.9)}return{seed:e,size:t,grid:u,height:ne(u,t),deep:!0,rooms:s,open:(e,t)=>l(e,t)<-.35,biome:()=>`deep`}}function oe(e,t=160){if(t>160){let n=te(e^5605),r=ee(e^64018),i=[],a=[`coral`,`pearl`,`kiln`,`sump`,`pearl`,`coral`,`bellwood`,`scar`],o=new Float32Array((t+1)**2).fill(-3.4);for(let e=0;e<(t>480?4e4:9e3)&&i.length<(t>480?70:20);e++){let e=r()*6.28,n=12+Math.sqrt(r())*(t/2-58),o={x:Math.cos(e)*n,z:Math.sin(e)*n,r:15+r()*15,id:a[i.length%8]};i.some(e=>Math.hypot(e.x-o.x,e.z-o.z)<e.r+o.r+14)||i.push(o)}return ie(o,t,i,n,!1),{seed:e,size:t,grid:o,height:ne(o,t),biome:(e,t)=>{let n=`coral`,r=1e9;for(let a of i){let i=Math.hypot(a.x-e,a.z-t)-a.r;i<r&&(r=i,n=a.id)}return n},sites:i,isles:!0}}let n=te(e^5605),r=ee(e^64018),i=[],a=[`coral`,`pearl`],o=new Float32Array(25921);for(let e=0;e<4e3&&i.length<7;e++){let e=r()*6.28,t=8+r()*46,n={x:Math.cos(e)*t,z:Math.sin(e)*t,r:11+r()*5,id:a[i.length%2]};i.some(e=>Math.hypot(e.x-n.x,e.z-n.z)<e.r+n.r+3)||i.push(n)}for(let e=0;e<j;e++)for(let t=0;t<j;t++){let r=t-A,a=e-A,s=-9;for(let e of i)s=Math.max(s,1-Math.hypot(r-e.x,a-e.z)/e.r);o[e*j+t]=Math.max(-4,-3+6.4*M(-.55,.75,s+(n(r/6,a/6)-.5)*.45)+(n(r/4,a/4)-.5)*.5)}return{seed:e,size:t,grid:o,height:ne(o),biome:(e,t)=>i.reduce((n,r)=>{let i=Math.hypot(r.x-e,r.z-t)-r.r;return i<n[0]?[i,r.id]:n},[1e9,`coral`])[1],sites:i,isles:!0}}function se(e,t,[n,r],i=60){for(let a=0;a<i;a++){let i=t()*Math.PI*2,a=Math.sqrt(t())*(e.size/2-6),o=Math.cos(i)*a,s=Math.sin(i)*a,c=e.height(o,s);if(c>=n&&c<=r&&(!e.open||e.open(o,s)))return{x:o,z:s}}return null}function ce(e,t,n=null){let r=k[e.size],i=r.many,a=new Map,o=(e,t)=>Math.floor(e/15)*1e3+Math.floor(t/15),c=[],l=new Set(Object.values(ld).flatMap(e=>e.likes)),u=e=>i>1?Math.round(e*100)/100:e,d=(e,t)=>{let n=o(t.x,t.z);a.has(n)||a.set(n,[]),a.get(n).push(t),t.type=e,f(e,t)},f=(e,n)=>c.push({id:c.length+1,type:e,x:u(n.x),z:u(n.z),hits:s[e].hits,ready:!0,t:0,rot:u(t()*6.28),s:u(.85+t()*.35)});for(let c of n?Object.keys(n):[`wreck`,`boulder`,`tree`,`bush`,`glowcaps`,`clams`,`rubble`,`driftwood`,`reeds`,`shoal`,`dewpod`,`cinder`,`bog`,`cache`,...i>1?[`coral`,`oyster`]:[]]){let u=s[c],f=n?n[c]*(u.gap?r.countGap:r.count):u.count*(u.far?r.far:u.gap?r.gap:i);for(let r=0,i=0;r<f&&i<f*(n||u.only?400:160);i++){let n=se(e,t,u.zone,8);if(!n||Math.hypot(n.x,n.z)<7||u.only&&e.biome(n.x,n.z)!==u.only||!e.deep&&!e.isles&&l.has(c)&&!ld[e.biome(n.x,n.z)].likes.includes(c)&&t()>.13||e.road&&e.road(n.x,n.z)<1.9+(u.r||0))continue;let i=[];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let r=a.get(o(n.x+e*15,n.z+t*15));r&&i.push(...r)}i.some(e=>{let t=e.type===c&&u.gap?u.gap:1.1+(u.r||.3)+(s[e.type].r||.3);return Math.hypot(e.x-n.x,e.z-n.z)<t})||(d(c,n),r++)}}return c}var le=18,ue=20,de=1.7,N=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),fe=e=>!!d[e.type].boss,pe=288,me={axe:()=>[E(`needs an axe`),E(`You need an axe for that.`)],pick:()=>[E(`needs a pick`),E(`You need a pick for that.`)],rod:()=>[E(`needs a rod`),E(`You need a rod for that.`)],spade:()=>[E(`needs a spade`),E(`You need a spade for that.`)]},he=[`scuttler`,`tuskback`,`mudmaw`,`strider`,`keelbiter`],ge={top:he,deep:[`lurk`,`flit`],far:[`scuttler`,`shellcart`,`keelbiter`]},_e=(e,t=0,n=100)=>Math.min(n,Math.max(t,e)),ve=e=>{let t=[...new Set(e.map(e=>e.type))];return{types:t,data:e.map(e=>[e.id,t.indexOf(e.type),e.x,e.z,e.rot,e.s,...e.ready&&e.hits===s[e.type].hits&&!e.t?[]:[e.hits,+!!e.ready,Math.round(e.t*10)/10]].join()).join(`;`)}},ye=e=>e.data?e.data.split(`;`).map(t=>{let[n,r,i,a,o,c,l,u,d]=t.split(`,`).map(Number),f=e.types[r];return{id:n,type:f,x:i,z:a,hits:l??s[f].hits,ready:u!==0,t:d||0,rot:o,s:c}}):[],be=new Map,xe=(e,...t)=>{let n=e.name+t.join(),r=be.get(n);return r||(r=e(...t),be.size>=6&&be.delete(be.keys().next().value),be.set(n,r)),r},Se=class{constructor(e=1,t=null,n=`marl`,r=O){if(this.events=[],t){t.hazards=[];for(let e of[t,...Object.values(t.layers||{})])e.nodes?.types&&(e.nodes=ye(e.nodes))}let i=r>160,a=t?t.seed:e;if(this.worlds={top:xe(re,a,t?t.regions||4:6,t?t.size||160:r),deep:xe(ae,a,t?t.deepSize||160:i?320:160),far:xe(oe,a,t?t.farSize||160:i?960:160)},this.world=this.worlds[t?.layer||`top`],this.rand=ee((t?t.seed+Math.floor(t.time):e)^20973),t){this.s=t,t.player.intent=t.player.work=null,t.skills??=[],t.points??=1+this.day,t.layers||this.digHollows(),t.layer!==`far`&&(t.layers.far??=this.chartIsles());for(let e of[t,...Object.values(t.layers)])for(let t of e.builds||[])t.type===`pot`&&(t.inv||=[,,,,].fill(null));t.player.heat??=0;let e=t.layers.top||t;e.nodes.some(e=>e.type===`shoal`)||e.nodes.push(...ce(this.worlds.top,this.rand,{shoal:s.shoal.count}).map(e=>({...e,id:e.id+9e4})))}else{this.s={v:2,regions:6,size:r,farSize:i?960:160,deepSize:i?320:160,who:n,seed:e,time:28.8,nextId:1e5,nodes:ce(this.world,this.rand),builds:[],mobs:[],drops:[],beacon:{stage:0,have:{}},skills:[],points:1,hazards:[],rain:0,rainT:288,spawnT:0,won:!1,dead:!1,player:{x:0,z:5,face:0,hp:T[n].hp,hunger:85,warmth:100,nerve:100,wet:0,heat:0,inv:Array(le).fill(null),hand:null,body:null,cool:0,ability:0,work:null,moving:!1,intent:null,stuck:0}},this.raiseRuins(),this.standLamps();for(let e of he)for(let t=0;t<this.cap(e);t++)this.spawnWild(e);this.digHollows(),this.s.layers.far=this.chartIsles();for(let e in this.keeper.start)this.give(e,this.keeper.start[e]);this.events=[],this.emit(`say`,{text:E(`The sea is out. Gather driftwood, reeds and shards from the flats before dusk.`)})}}emit(e,t={}){this.events.push({type:e,...t})}drain(){let e=this.events;return this.events=[],e}save(){return JSON.stringify(this.s)}store(){let e=this.s,t=e=>({...e,nodes:ve(e.nodes)});return JSON.stringify({...t(e),layers:Object.fromEntries(Object.entries(e.layers).map(([e,n])=>[e,t(n)]))})}get deep(){return this.s.layer===`deep`}get home(){return this.s.layer===`top`}get raining(){return this.deep||this.season.id===`frost`?0:this.s.rain}get wetFrom(){let e=this.s.player;return!e.boat&&this.depth(e.x,e.z)>.15?`sea`:this.raining&&!this.station(`fire`)?`rain`:`drying`}get edge(){return this.world.size/2}cap(e){return Math.round(d[e].max*k[this.world.size].wild)}near(e,t){let n=this.s.nodes,r=(e,t)=>(e+500)*1e3+t+500,i=Math.floor(e/8),a=Math.floor(t/8);if(this.gridOf!==n||this.gridN!==n.length){this.gridOf=n,this.gridN=n.length,this.cells=new Map,this.around=new Map,this.ways=n.filter(e=>e.type===`waylamp`);for(let e of n){let t=r(Math.floor(e.x/8),Math.floor(e.z/8));this.cells.has(t)||this.cells.set(t,[]),this.cells.get(t).push(e)}}let o=r(i,a),s=this.around.get(o);if(!s){s=[];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)s.push(...this.cells.get(r(i+e,a+t))||[]);this.around.set(o,s)}return s}standLamps(){let e=this.s,t=this.world,n=7e4;if(!t.roads)return;let r=[];for(let[i,a]of t.roads)for(let o of[.5,1])for(let s=0;s<60;s++){let s=this.rand()*6.28,c=this.rand()*14,l=i.x+(a.x-i.x)*o+Math.cos(s)*c,u=i.z+(a.z-i.z)*o+Math.sin(s)*c,d=t.road(l,u);if(d<1.8||d>3.6||t.height(l,u)<1.4||Math.hypot(l,u)<14||r.some(e=>Math.hypot(e.x-l,e.z-u)<24)||e.ruins.some(e=>Math.hypot(e.x-l,e.z-u)<9))continue;e.nodes=e.nodes.filter(e=>Math.hypot(e.x-l,e.z-u)>1.6);let f={id:n++,type:`waylamp`,x:l,z:u,hits:1,ready:!0,t:0,rot:0,s:1};e.nodes.push(f),r.push(f);break}}raiseRuins(){let e=this.s,t=this.world,n=e.ruins=[],r=t.size>160,i=t.size>=O,a=i?17:5,o=i?24:r?7:2,c=8e4;for(let l=0;l<(i?6e4:16e3)&&n.length<o;l++){let o=se(t,this.rand,[1.4,5]),u=e=>Array.from({length:7},(t,n)=>({x:o.x+Math.cos(n*.8976)*e,z:o.z+Math.sin(n*.8976)*e}));if(!o||Math.hypot(o.x,o.z)<22||n.some(e=>N(e,o)<(r?62:34))||t.road?.(o.x,o.z)<7||r&&Math.hypot(o.x,o.z)>t.coast!=n.length>=a||u(5).some(e=>t.height(e.x,e.z)<(l<(i?5e4:9e3)?1.2:.8)))continue;n.push({x:o.x,z:o.z}),e.nodes=e.nodes.filter(e=>N(e,o)>6.6);let d=(t,n)=>e.nodes.push({id:c++,type:t,x:n.x,z:n.z,hits:s[t].hits,ready:!0,t:0,rot:this.rand()*6.28,s:.9+this.rand()*.2});d(`vault`,o),u(5).forEach(e=>d(`pillar`,e));for(let e of[.45,3.6])this.spawn(`warden`,o.x+Math.cos(e)*2.8,o.z+Math.sin(e)*2.8)}}digHollows(){let e=this.s,t=this.worlds.top,n=this.worlds.deep,r=[],i=t.size>160;e.layer=`top`;for(let n=0;n<3e4&&r.length<(t.size>=1440?14:i?5:2);n++){let n=se(t,this.rand,[1.9,4.4]);!n||Math.hypot(n.x,n.z)<15||r.some(e=>N(e,n)<(i?80:28))||i&&Math.hypot(n.x,n.z)>(r.length?t.land*.9:60)||e.ruins?.some(e=>N(e,n)<12)||e.nodes.some(e=>N(e,n)<2.6)||e.builds.some(e=>N(e,n)<3.5)||r.push({id:r.length+1,x:n.x,z:n.z})}e.gates=r;let a=[...n.rooms.slice(1)].sort((e,t)=>Math.hypot(t.x,t.z)-Math.hypot(e.x,e.z)),o=[n.rooms[0],...a].slice(0,r.length).map((e,t)=>({id:t+1,x:e.x,z:e.z}));e.layers={deep:{nodes:ce(n,this.rand,c).filter(e=>o.every(t=>N(t,e)>2.8)),builds:[],mobs:[],drops:[],gates:o,left:e.time,fresh:!0}}}chartIsles(){return{nodes:ce(this.worlds.far,this.rand,this.worlds.far.size>160?u:l),builds:[],mobs:[],drops:[],gates:[],left:this.s.time,fresh:!0}}goHome(){this.deep?this.travel(this.s.gates[0]):this.home||(this.moor(),this.swapLayer(`top`,()=>({x:0,z:5})))}travel(e){let t=this.deep?`top`:`deep`;this.swapLayer(t,()=>{let t=this.s.gates.find(t=>t.id===e.id)||this.s.gates[0];return{x:t.x,z:t.z+1.3}}),this.emit(`say`,{text:E(t===`deep`?`The Hollows. No daylight reaches here, and lampflits come to flame.`:`Fresh air. You are back on the island.`)})}swapLayer(e,t){let n=this.s,r=n.player,i=n.layers[e];if(n.layers[n.layer]={nodes:n.nodes,builds:n.builds,mobs:n.mobs,drops:n.drops,gates:n.gates,left:n.time},delete n.layers[e],n.nodes=i.nodes,n.builds=i.builds,n.mobs=i.mobs,n.drops=i.drops,n.gates=i.gates,n.layer=e,this.world=this.worlds[e],Object.assign(r,t()),r.intent=r.work=null,r.lock=!0,r.cool=.4,n.hazards=[],i.fresh)for(let t of ge[e])for(let e=0;e<this.cap(t);e++)this.spawnWild(t);this.catchUp(i.left,n.time),n.mobs=n.mobs.filter(e=>e.type!==`dampling`&&!(fe(e)&&this.day>e.born)&&N(e,r)>7),this.emit(`travel`,{to:e})}board(e){let t=this.s,n=t.player,r=null;for(let t=0;t<11&&!r;t+=.7)for(let n=0;n<6.28&&!r;n+=.4){let i=e.x+Math.cos(n)*t,a=e.z+Math.sin(n)*t;this.depth(i,a)>.45&&(r={x:i,z:a})}return r?(t.builds.splice(t.builds.indexOf(e),1),Object.assign(n,r,{boat:{hp:e.hp},intent:null,work:null,lock:!0,cool:.4,bump:0}),this.emit(`splash`,r),t.sailed||(t.sailed=!0,this.emit(`say`,{text:E(`You are afloat. Steer into a beach or press Space to land. There are islands off every coast, and more past the edge of the map.`)}))):this.emit(`say`,{text:E(`The skiff is too far from the water. Wait for the tide.`)}),!0}moor(e=this.s.player.x,t=this.s.player.z){let n=this.s.player;n.boat&&=(this.s.builds.push({id:this.s.nextId++,type:`skiff`,x:e,z:t,fuel:0,t:0,hp:n.boat.hp}),null)}landing(e){let t=this.s.player;for(let n=.9;n<=e;n+=.4)for(let e=0;e<6.28;e+=.26){let r=t.x+Math.sin(t.face+(e>3.14?3.14-e:e))*n,i=t.z+Math.cos(t.face+(e>3.14?3.14-e:e))*n;if(this.depth(r,i)<.25&&!this.near(r,i).some(e=>e.ready&&s[e.type].r&&Math.hypot(e.x-r,e.z-i)<s[e.type].r+.4)&&!this.s.builds.some(e=>f[e.type].r&&Math.hypot(e.x-r,e.z-i)<f[e.type].r+.4))return{x:r,z:i}}return null}shore(e=3){let t=this.s.player,n=this.landing(e);return n?(this.moor(),Object.assign(t,n,{lock:!0,cool:.5,intent:null,work:null}),this.emit(`splash`,n),!0):!1}stepBoat(e){let t=this.s.player,n=t.boat.hp,r=Math.hypot(t.x,t.z);if(t.boat.hp-=e*(t.moving?.3:.05)*(this.raining?this.season.id===`gale`?5:2:1),n>=55&&t.boat.hp<55&&this.emit(`say`,{text:E(`Your skiff is taking on water. Land and mend it with bellwood timber.`)}),t.boat.hp<=0){t.boat=null;let e=this.landing(150);return e&&Object.assign(t,e),t.wet=100,t.nerve=_e(t.nerve-20),t.intent=t.work=null,this.emit(`splash`,{x:t.x,z:t.z}),this.emit(`say`,{text:E(`The skiff breaks up. You wake on the nearest beach, half drowned.`)}),this.hurt(Math.min(30,Math.max(0,t.hp-5)),`sea`)}if(this.depth(t.x,t.z)<.2){let e=this.landing(3)||{x:t.x+1.3,z:t.z};this.moor(),Object.assign(t,e,{lock:!0,intent:null})}else if(r>this.edge-2){let e=this.home?`far`:`top`,n=Math.atan2(t.z,t.x)+Math.PI;this.swapLayer(e,()=>({x:Math.cos(n)*(this.edge-6),z:Math.sin(n)*(this.edge-6)})),t.lock=!0,this.emit(`say`,{text:E(e===`far`?`The beacon hill sinks behind you. Ahead lie the Outer Isles.`:`You know this coast. Beacon Hill rises ahead.`)})}}catchUp(e,t){let n=t-e,r=this.world.height;if(n<=0)return;for(let e of this.s.nodes)!e.ready&&s[e.type].days&&(e.t-=n*this.season.regrow)<=0&&(e.ready=!0);let i=-9;for(let n=e;n<=t;n+=5)i=Math.max(i,this.tideAt(n/360%1));for(let e of this.s.builds)e.t+=n,this.stepPot(e,n),e.fuel=i-r(e.x,e.z)>.12?0:Math.max(0,e.fuel-n);this.rot(n,!1)}get cheat(){return this.s.cheat||={god:!1,free:!1,strong:!1,fast:!1}}jump(e){let t=this.s,n=t.time,r=this.day,i=this.season;t.time+=e,this.catchUp(n,t.time),t.mobs=t.mobs.filter(e=>e.type!==`dampling`&&!(fe(e)&&this.day>e.born)),this.day>r&&(this.emit(`newday`,{day:this.day}),this.earn(this.day-r,E(`You made it to morning.`)),this.season!==i&&this.emit(`season`,{name:this.season.name}))}skipTo(e,t=!1){let n=this.day;for(;n+e<=this.s.time/360+1e-6||t&&(n%6!=5||!b[Math.floor(n/6)%b.length].boss);)n++;this.jump((n+e)*360-this.s.time)}warp(e,t){let n=this.s,r=n.player;if(!this.cheat.god||n.dead)return!1;let i=(e,t)=>(this.deep?this.world.open(e,t):Math.hypot(e,t)<this.edge-3&&(!this.home||Math.hypot(e,t)>3))&&this.depth(e,t)<.6&&!this.near(e,t).some(n=>n.ready&&s[n.type].r&&Math.hypot(n.x-e,n.z-t)<s[n.type].r+.5)&&!n.builds.some(n=>f[n.type].r&&Math.hypot(n.x-e,n.z-t)<f[n.type].r+.5),a=r.boat&&this.depth(e,t)>.6&&Math.hypot(e,t)<this.edge-3,o=a?{x:e,z:t}:null;for(let n=0;n<500&&!o;n+=n<40?.8:3)for(let r=0,a=Math.max(1,Math.ceil(n*5));r<a&&!o;r++){let s=r/a*6.283,c={x:e+Math.cos(s)*n,z:t+Math.sin(s)*n};i(c.x,c.z)&&(o=c)}return o?(r.boat&&!a&&this.moor(),Object.assign(r,o,{intent:null,work:null,lock:!0,stuck:0}),n.hazards=[],this.emit(`warp`,o),!0):!1}runCheat(e){let t=this.s,n=t.player;if(!t.dead){if(e in this.cheat)this.cheat[e]=!this.cheat[e];else if(e===`dawn`)this.skipTo(.06);else if(e===`night`)this.skipTo(.675);else if(e===`season`)this.jump((6-this.day%6+.06)*360-t.time%360);else if(e===`bossnight`)this.goHome(),this.skipTo(.675,!0);else if(e===`boss`||e.startsWith(`boss:`)){this.goHome();let n=e.slice(5)||this.season.boss;if(!d[n]?.boss)return;t.mobs=t.mobs.filter(e=>!fe(e)&&e.type!==`sprig`),t.hazards=[],this.wakeBoss(n,!0)}else if(e===`clear`)t.mobs=[],t.hazards=[];else if(e===`rain`)t.rain=+!t.rain,t.rainT=108;else if(e===`layer`){let e=this.deep;this.goHome(),this.moor(),e||this.travel(t.gates[0])}else if(e===`isles`)this.goHome(),this.moor(),this.swapLayer(`far`,()=>({x:this.edge-6,z:0})),n.boat={hp:f.skiff.hull};else if(e===`home`)this.goHome(),n.x=0,n.z=5,n.intent=n.work=null;else if(e===`ruin`){this.goHome();let e=t.ruins?.[(this.toRuin=(this.toRuin??-1)+1)%t.ruins.length];e&&(n.x=e.x+7.5,n.z=e.z,n.intent=n.work=null)}else if(e===`points`)t.points+=6;else if(e===`heal`)n.hp=this.keeper.hp,n.hunger=n.warmth=n.nerve=100,n.wet=n.heat=n.ability=0;else if(e===`stage`){let e=p[t.beacon.stage];e&&(t.beacon.have={...e.need},this.deliver())}else if(e===`gear`)for(let e of[`harpoon`,`shellguard`,`lantern`,`axe`,`lumenpick`])this.give(e);else e.startsWith(`item:`)&&W[e.slice(5)]&&this.give(e.slice(5),W[e.slice(5)].dur||W[e.slice(5)].build?1:10)}}get keeper(){return T[this.s.who]}knows(e){return this.s.skills.includes(e)}get ability(){let e=h[this.s.who].ability;return{...e,cool:e.cool-(this.knows(`deeptoll`)?15:0)}}canLearn(e){for(let{skills:t}of h[this.s.who].paths){let n=t.findIndex(t=>t.id===e);if(n>=0)return this.s.points>0&&!this.knows(e)&&(n===0||this.knows(t[n-1].id))}return!1}learn(e){return this.s.dead||!this.canLearn(e)?!1:(this.s.points--,this.s.skills.push(e),this.emit(`learn`,{id:e}),!0)}earn(e,t){this.s.points+=e,h[this.s.who].paths.flatMap(e=>e.skills).length-this.s.skills.length>0&&this.emit(`say`,{text:`${t} ${E(`You have a skill point to spend (K).`)}`})}useAbility(){let e=this.s.player;return this.s.dead||e.ability>0||e.work?.kind===`ability`?!1:(e.intent=null,e.work={kind:`ability`,t:.35},this.emit(`action`,{clip:this.ability.id}),!0)}fireAbility(){let e=this.s.player,t=this.ability,n=t=>this.s.mobs.filter(n=>N(n,e)<t+(d[n.type].r||0)),r=7;if(e.ability=t.cool,t.id===`pulse`)for(let t of n(r)){let n=Math.max(.1,N(t,e)),r=fe(t);if(t.daze=r?1.2:3,t.wind=0,!r)for(let r=0;r<8;r++)this.push(t,(t.x-e.x)/n*.6,(t.z-e.z)/n*.6);this.knows(`deeptoll`)&&this.hitMob(t,35)}if(t.id===`quickgrow`){for(let t of this.s.nodes)!t.ready&&[`reeds`,`bush`,`glowcaps`,`tree`,`emberroots`].includes(t.type)&&N(t,e)<r&&N(t,e)>1&&(t.ready=!0,t.t=0,this.emit(`node`,{node:t.id}));for(let t of this.s.builds)t.type===`planter`&&N(t,e)<r&&(t.t=540);if(this.knows(`snare`))for(let e of n(r))e.daze=fe(e)?2:5,e.wind=0}if(t.id===`breaker`){r=this.knows(`aftershock`)?5.4:3.6;for(let e of n(r))e.daze=.8,this.hitMob(e,70);for(let t of this.s.nodes)t.ready&&s[t.type].tool&&N(t,e)<r+s[t.type].r&&(this.emit(`hit`,{node:t.id,what:t.type,x:t.x,z:t.z}),this.harvest(t))}this.emit(`ability`,{id:t.id,x:e.x,z:e.z,r})}harvest(e){let t=s[e.type];for(let[n,r,i]of t.luck||[])this.rand()<i&&this.give(n,r,e);e.ready=!1,e.hits=t.hits,e.t=t.days*360;for(let n in t.give)this.give(n,t.give[n]+(this.keeper.green&&[`reeds`,`bush`,`glowcaps`,`emberroots`].includes(e.type)?1:0)+(this.knows(`salvager`)&&e.type===`wreck`&&n===`brass`?2:0)+(this.knows(`strip`)&&(e.type===`tree`&&n===`timber`||e.type===`boulder`&&n===`stone`)?1:0),e);this.emit(`node`,{node:e.id})}heal(e){let t=this.s.player;t.hp=_e(t.hp+e,0,this.keeper.hp)}get day(){return Math.floor(this.s.time/360)}get phase(){return this.s.time/360%1}get season(){return b[Math.floor(this.day/6)%b.length]}get daylight(){if(this.deep)return 0;let e=this.phase;return Math.min(M(-.04,.06,e)+M(.94,1.04,e),1-M(.55,.71,e)+M(.94,1.04,e))}get night(){return this.phase>.68&&this.phase<.95}tideAt(e){return-.25+(1.45+this.season.tide)*(M(.5,.73,e)-M(.91,1,e))}get sea(){return this.tideAt(this.phase)}depth(e,t){return this.sea-this.world.height(e,t)}lights(){let{builds:e,player:t,won:n}=this.s,r=[];for(let t of e){let e=f[t.type];e.light&&(!e.fire||t.fuel>0)&&r.push({x:t.x,z:t.z,r:e.fire?e.light*(.6+.4*Math.min(1,t.fuel/60)):e.light,kind:t.type})}t.hand&&W[t.hand.id].light&&r.push({x:t.x,z:t.z,r:W[t.hand.id].light,kind:W[t.hand.id].cold?`lantern`:`torch`}),this.near(t.x,t.z);for(let e of this.ways)e.ready||r.push({x:e.x,z:e.z,r:8,kind:`campfire`});if(n&&this.home&&r.push({x:0,z:0,r:26,kind:`beacon`}),this.knows(`brightglass`))for(let e of r)e.r*=1.2;if(t.nerve<25)for(let e of r)e.r*=.7;return r}lit(e){return this.lights().find(t=>N(t,e)<t.r)}count(e){return this.s.player.inv.reduce((t,n)=>t+(n&&n.id===e?n.n:0),0)}has(e){return Object.entries(e).every(([e,t])=>this.count(e)>=t)}take(e,t){let n=this.s.player.inv;for(let r=n.length-1;r>=0&&t>0;r--)if(n[r]?.id===e){let e=Math.min(t,n[r].n);n[r].n-=e,t-=e,n[r].n||(n[r]=null)}}give(e,t=1,n=this.s.player,r=1){let i=this.s.player.inv,a=W[e],o=a.dur?1:ue,s=t;if(!a.dur){for(let n of i)if(n&&n.id===e&&n.n<o&&t>0){let e=Math.min(t,o-n.n);a.spoil&&(n.fresh=(n.fresh*n.n+r*e)/(n.n+e)),n.n+=e,t-=e}}for(let n=0;n<i.length&&t>0;n++)if(!i[n]){let s=Math.min(t,o);i[n]={id:e,n:s,...a.dur&&{dur:a.dur},...a.spoil&&{fresh:r}},t-=s}s>t&&this.emit(`gain`,{id:e,n:s-t}),t>0&&(this.drop(e,t,n.x,n.z,0,r),this.emit(`say`,{text:E(`Your pack is full.`)}))}drop(e,t,n,r,i,a){let o=this.rand()*6.28;this.s.drops.push({id:this.s.nextId++,item:e,n:t,...i&&{dur:i},...a&&{fresh:a},x:n+Math.cos(o)*.7,z:r+Math.sin(o)*.7})}dropSlot(e){let t=this.s.player,n=t.inv[e];n&&(t.inv[e]=null,this.drop(n.id,n.n,t.x,t.z,n.dur,n.fresh))}shift(e,t,n){let r=e[t];if(!r)return;let i=W[r.id];if(!i.dur){for(let e of n)if(e&&e.id===r.id&&r.n>0){let t=Math.min(r.n,ue-e.n);t>0&&(i.spoil&&(e.fresh=(e.fresh*e.n+r.fresh*t)/(e.n+t)),e.n+=t,r.n-=t)}}let a=n.indexOf(null);r.n>0&&a>=0?(n[a]=r,e[t]=null):r.n||(e[t]=null),this.emit(`equip`)}rot(e,t=!0){let n=e/360*(this.season.id===`frost`?.5:1)*(this.knows(`larder`)?.55:1),r=(e,t)=>e.forEach((r,i)=>{r?.fresh!==void 0&&(r.fresh-=n*t/W[r.id].spoil,r.fresh<=0&&(e[i]={id:`mulch`,n:r.n}))});t&&r(this.s.player.inv,1);for(let e of this.s.builds)e.inv&&r(e.inv,f[e.type].keep??.4)}swap(e,t){let n=this.s.player.inv;[n[e],n[t]]=[n[t],n[e]]}eats(e){let[t,n,r,i=0]=W[e].eat;return{hunger:t*(this.knows(`hearty`)?1.25:1),hp:n*(n>0&&this.knows(`herbal`)?1.5:1),warmth:r,nerve:i}}use(e){let t=this.s.player,n=t.inv[e];if(!n||this.s.dead)return;let r=W[n.id];if(r.slot)t.inv[e]=t[r.slot],t[r.slot]=n,this.emit(`equip`);else if(r.recall)this.take(n.id,1),this.moor(),this.goHome(),Object.assign(t,{x:0,z:5,intent:null,work:null}),this.emit(`revive`,{x:0,z:5}),this.emit(`say`,{text:E(`The shell bursts into spray, and you are standing by the beacon.`)});else if(r.eat){let e=this.eats(n.id);r.cool&&(t.heat=_e(t.heat-r.cool)),t.hunger=_e(t.hunger+e.hunger),this.heal(e.hp),t.warmth=_e(t.warmth+e.warmth),t.nerve=_e(t.nerve+e.nerve),this.take(n.id,1),this.emit(`eat`)}else if(r.build)return{place:n.id}}unequip(e){let t=this.s.player,n=t.inv.indexOf(null);t[e]&&n>=0&&(t.inv[n]=t[e],t[e]=null,this.emit(`equip`))}wear(e,t=1){let n=this.s.player,r=n[e];r&&(e===`hand`&&!W[r.id].burn&&(t*=this.keeper.wear*(this.knows(`mend`)?.67:1)),r.dur-=t,r.dur<=0&&(n[e]=null,this.emit(`break`,{id:r.id}),this.emit(`say`,{text:E(`{x} is used up.`,{x:E(W[r.id].name)})})))}addToPot(e,t){let n=this.s.player.inv[t],r=e.inv.indexOf(null);if(n&&!e.cook){if(!W[n.id].pot)return this.emit(`say`,{text:E(`That does not go in the pot.`)});r<0||(e.inv[r]={id:n.id,n:1,...n.fresh!==void 0&&{fresh:n.fresh}},--n.n||(this.s.player.inv[t]=null),this.emit(`equip`))}}emptyPot(e){e.inv.forEach((t,n)=>{t&&(e.inv[n]=null,this.give(t.id,t.n,e,t.fresh))})}potDish(e){return _(e.inv.filter(Boolean).map(e=>e.id))}fillPot(e,t){if(e.cook)return!1;let n=t=>e.inv.filter(e=>e?.id===t).length,r=v(t,e=>this.count(e)+n(e));if(!r)return!1;let i=this.s.player,a=e.inv.filter(Boolean);e.inv.fill(null),r.forEach((t,n)=>{let r=a.findIndex(e=>e.id===t);if(r>=0)e.inv[n]=a.splice(r,1)[0];else{r=i.inv.findIndex(e=>e?.id===t);let a=i.inv[r];e.inv[n]={id:t,n:1,...a.fresh!==void 0&&{fresh:a.fresh}},--a.n||(i.inv[r]=null)}});for(let t of a)this.give(t.id,t.n,e,t.fresh);return this.emit(`equip`),!0}cook(e){let t=!e.cook&&this.potDish(e);if(!t)return!1;let n=e.inv.filter(e=>e.fresh!==void 0),r=n.reduce((e,t)=>e+t.fresh,0)/n.length,i=o.find(e=>e.id===t).time;return e.cook={id:t,t:i,total:i,fresh:.5+r/2},e.inv.fill(null),this.emit(`fuel`,{x:e.x,z:e.z}),!0}collect(e){let t=e.cook;return!t||t.t>0?!1:(e.cook=null,this.give(t.id,1,e,t.fresh),!0)}stepPot(e,t){e.cook?.t>0&&(e.cook.t-=t)<=0&&(e.cook.t=0,this.emit(`dish`,{x:e.x,z:e.z}),this.emit(`say`,{text:E(`{x} is ready.`,{x:E(W[e.cook.id].name)})}))}station(e){if(!e)return!0;let t=this.s.player;return this.s.builds.some(n=>N(n,t)<5&&(e===`fire`?f[n.type].fire&&n.fuel>0:n.type===e))}canCraft(e){return this.s.cheat?.free||this.has(e.need)&&this.station(e.at)}craft(e){let t=i.find(t=>t.id===e);if(this.s.dead||!t||!this.canCraft(t))return!1;if(!this.s.cheat?.free)for(let e in t.need)this.take(e,t.need[e]);return this.give(e),this.emit(`craft`,{id:e}),!0}canPlace(e,t,n){let r=f[e].r+.5,i=e=>Math.hypot(e.x-t,e.z-n);return i(this.s.player)<7&&(f[e].boat?!this.deep&&this.depth(t,n)>.25:this.world.height(t,n)>.05&&this.depth(t,n)<0)&&(this.deep?this.world.open(t,n):!this.home||Math.hypot(t,n)>4)&&this.s.gates.every(e=>i(e)>r+1.2)&&!this.s.nodes.some(e=>(e.ready||e.type===`bush`)&&i(e)<r+(s[e.type].r||.2))&&!this.s.builds.some(t=>i(t)<r+f[t.type].r-(f[e].wall&&f[t.type].wall?.5:0))}place(e,t,n){return this.s.dead||!this.count(e)||!this.canPlace(e,t,n)?!1:(this.take(e,1),this.s.builds.push({id:this.s.nextId++,type:e,x:t,z:n,fuel:f[e].fuel||0,t:0,...(f[e].wall||f[e].hull)&&{hp:f[e].wall||f[e].hull},...f[e].slots&&{inv:Array(f[e].slots).fill(null)}}),this.emit(`build`,{x:t,z:n}),f[e].fire&&this.world.height(t,n)<1.2+this.season.tide&&this.emit(`say`,{text:E(`This is below the high tide line. The sea will put it out tonight.`)}),!0)}find(e,t){return e===`beacon`?{id:0,x:0,z:0}:this.s[e].find(e=>e.id===t)}reach(e,t){return de+(e===`gates`?.4:e===`beacon`?2.2:e===`nodes`?s[t.type].r||0:e===`builds`?f[t.type].r:e===`mobs`?this.weapon().reach+(d[t.type].r||0):0)}weapon(e=this.s.player.hand?.id){let t=e&&W[e];return{dmg:(t?t.dmg:8)*this.keeper.dmg*(this.knows(`heavy`)?1.2:1)*(this.s.cheat?.strong?20:1),reach:.4+(t?.reach||0)}}usable(e,t){return e===`nodes`?t.ready&&(!s[t.type].night||this.night):e===`builds`?this.wrecking||f[t.type].boat||f[t.type].fire||t.type===`bedroll`||t.type===`rack`&&(t.n?t.t>=pe:this.count(`meat`)+this.count(`fish`)>0)||t.hp<f[t.type].wall&&this.count(f[t.type].mend)>0||t.type===`chest`||t.type===`locker`||t.type===`pot`||t.type===`planter`&&(t.t>=540||this.count(`mulch`)>0):e!==`beacon`||this.s.beacon.stage<p.length}label(e,t){if(t.type===`vault`&&!this.night)return E(`Tide vault: the lock only opens at high tide`);if(e===`nodes`){let e=s[t.type];return`${E(e.verb)} ${D(e.name)}${e.tool&&!this.toolFor(e.tool)?` (${me[e.tool]()[0]})`:``}`}return e===`mobs`?E(`Attack {x}`,{x:D(d[t.type].name)}):e===`gates`?this.deep?E(`Climb to the surface`):E(`Climb down into the Hollows`):e===`drops`?E(`Pick up {x}`,{x:D(W[t.item].name)}):e===`beacon`?this.s.beacon.stage<p.length?E(`Deliver to the beacon`):E(`The beacon is lit`):this.wrecking?E(`Take down {x}`,{x:D(W[t.type].name)}):f[t.type].wall?`${E(W[t.type].name)} ${Math.ceil(t.hp/f[t.type].wall*100)}%${t.hp<f[t.type].wall?`. ${E(`Repair with {x}`,{x:D(W[f[t.type].mend].name)})}`:``}`:f[t.type].boat?`${this.leaky(t)?E(`Repair with {x}`,{x:D(W.timber.name)}):E(`Board the skiff`)} (${Math.ceil(t.hp/f[t.type].hull*100)}%)`:t.type===`rack`?t.n?t.t>=pe?E(`Take the dried food`):E(`Drying: {n}%`,{n:Math.floor(t.t/pe*100)}):E(`Hang raw meat or fish`):f[t.type].fire?t.fuel>0?E(`Add fuel`):E(`Relight`):t.type===`bedroll`?E(`Sleep until dawn`):t.type===`planter`?t.t>=540?E(`Harvest berries`):this.count(`mulch`)?E(`Feed with mulch`):E(`Berries still growing`):t.type===`chest`||t.type===`locker`?E(`Open the {x}`,{x:D(W[t.type].name)}):t.type===`pot`?t.cook?t.cook.t>0?E(`Cooking: {n}s left`,{n:Math.ceil(t.cook.t)}):E(`Take the {x}`,{x:D(W[t.cook.id].name)}):E(`Open the stewpot`):E(W[t.type].name)}get wrecking(){return this.s.player.hand?.id===`mallet`}leaky(e){return e.hp<f[e.type].hull-50&&this.count(`timber`)>0}toolFor(e){let t=this.s.player;return t.hand&&W[t.hand.id].tool===e||t.inv.some(t=>t&&W[t.id].tool===e)}nearest(e=4){let t=this.s.player,n=null,r=e,i=(e,i)=>{for(let a of i){let i=N(a,t)-this.reach(e,a)+de;i>=r||!this.usable(e,a)||a.cook?.t>0||t.lock&&f[a.type]?.boat||e===`nodes`&&s[a.type].tool&&!this.toolFor(s[a.type].tool)||(r=i,n={kind:e,id:a.id})}};return i(`nodes`,this.s.nodes),i(`drops`,this.s.drops),this.wrecking||i(`builds`,this.s.builds),this.home&&i(`beacon`,[{id:0,x:0,z:0}]),!n&&!t.lock&&i(`gates`,this.s.gates),n}nearestMob(e=7){let t=this.s.player,n=null,r=e;for(let e of this.s.mobs){let i=N(e,t)+(e.type===`dampling`||e.angry>0?0:2);i<r&&(r=i,n={kind:`mobs`,id:e.id})}return n}target(e){this.s.dead||(this.s.player.intent=e,this.s.player.stuck=0,this.s.player.work?.kind!==`ability`&&(this.s.player.work=null))}begin(e,t){let n=this.s.player,r=e===`nodes`&&s[t.type].tool;if(r&&!(n.hand&&W[n.hand.id].tool===r)){let i=n.inv.findIndex(e=>e&&W[e.id].tool===r);if(i<0)return this.act(e,t);this.use(i)}n.face=Math.atan2(t.x-n.x,t.z-n.z);let i=n.hand&&W[n.hand.id],a=e===`mobs`?i?i.reach?`thrust`:`slash`:`punch`:e===`nodes`?r===`axe`?`chop`:r===`rod`?`use`:r?`mine`:`gather`:e===`drops`?`gather`:`use`;return n.work={kind:e,t:m},this.emit(`action`,{clip:a}),!1}act(e,t){let n=this.s.player;if(e===`gates`)return this.travel(t),!0;n.face=Math.atan2(t.x-n.x,t.z-n.z);let r=e===`mobs`&&n.hand&&W[n.hand.id].ammo;if(r){if(!this.count(r))return this.emit(`say`,{text:E(`Out of stones to throw.`)}),!0;this.take(r,1),this.emit(`shot`,{x:n.x,z:n.z,tx:t.x,tz:t.z})}if(e===`builds`&&this.wrecking)return this.dismantle(t);if(e===`mobs`){n.cool=r?.7:.27,this.emit(`swing`),this.hitMob(t,this.weapon().dmg);let e=n.hand&&W[n.hand.id];return e?.leech&&this.heal(e.leech),e?.chill&&!fe(t)&&(t.daze=e.chill),n.hand&&!W[n.hand.id].burn&&this.wear(`hand`),!1}if(e===`drops`){this.s.drops.splice(this.s.drops.indexOf(t),1);let e=n.inv.indexOf(null);return t.dur&&e>=0?(n.inv[e]={id:t.item,n:1,dur:t.dur},this.emit(`gain`,{id:t.item,n:1})):this.give(t.item,t.n,n,t.fresh),!0}if(e===`nodes`){let e=s[t.type];if(!t.ready)return!0;if(e.tool){if(!(n.hand&&W[n.hand.id].tool===e.tool)){let t=n.inv.findIndex(t=>t&&W[t.id].tool===e.tool);if(t<0)return this.emit(`say`,{text:me[e.tool]()[1]}),!0;this.use(t)}this.wear(`hand`)}if(e.way){let e=[`wood`,`reed`,`peat`,`timber`].find(e=>this.count(e));if(!e)return this.emit(`say`,{text:E(`Nothing to burn. Bring driftwood or reeds.`)}),!0;this.take(e,1),this.emit(`fuel`,{x:t.x,z:t.z})}return n.cool=.25,t.hits--,this.emit(`hit`,{node:t.id,what:t.type,x:t.x,z:t.z}),t.hits>0?!1:(this.harvest(t),!0)}if(n.cool=.3,e===`beacon`)return this.deliver();if(f[t.type].fire){if(this.depth(t.x,t.z)>0)return this.emit(`say`,{text:E(`It is under water.`)}),!0;let e=f[t.type].max,n=[`wood`,`reed`,`timber`,`peat`,`ooze`].find(e=>this.count(e));n?t.fuel>e-20?this.emit(`say`,{text:E(`The fire is already well fed.`)}):(this.take(n,1),t.fuel=Math.min(e,t.fuel+W[n].fuel),this.emit(`fuel`,{x:t.x,z:t.z})):this.emit(`say`,{text:E(`Nothing to burn. Bring driftwood or reeds.`)})}else if(t.type===`planter`&&t.t>=540)t.t=0,this.give(`berry`,5,t);else if(t.type===`planter`&&this.count(`mulch`))this.take(`mulch`,1),t.t+=144,this.emit(`fuel`,{x:t.x,z:t.z});else if(t.type===`pot`&&t.cook&&t.cook.t<=0)this.collect(t);else if(f[t.type].boat){if(!this.leaky(t))return this.board(t);this.take(`timber`,1),t.hp=Math.min(f[t.type].hull,t.hp+60),this.emit(`fuel`,{x:t.x,z:t.z})}else if(f[t.type].wall)this.take(f[t.type].mend,1),t.hp=Math.min(f[t.type].wall,t.hp+45),this.emit(`fuel`,{x:t.x,z:t.z});else if(t.type===`rack`){if(t.n)this.give(`jerky`,t.n,t),t.n=0;else{let e=3;for(let t of[`meat`,`fish`]){let n=Math.min(e,this.count(t));this.take(t,n),e-=n}t.n=3-e,t.t=0,this.emit(`equip`)}}else f[t.type].slots?this.emit(`open`,{id:t.id}):t.type===`bedroll`&&this.sleep(t);return!0}dismantle(e){let t=this.s,n=i.find(t=>t.id===e.type).need;t.builds.splice(t.builds.indexOf(e),1);for(let t of e.inv||[])t&&this.drop(t.id,t.n,e.x,e.z,t.dur,t.fresh);e.cook&&this.drop(e.cook.id,1,e.x,e.z,0,e.cook.fresh),e.n&&this.drop(`jerky`,e.n,e.x,e.z,0,1);for(let t in n)n[t]>1&&this.give(t,Math.floor(n[t]/2),e);return this.wear(`hand`),this.s.player.cool=.4,this.emit(`hit`,{what:`wreck`,x:e.x,z:e.z}),!0}revive(){let e=this.s,t=e.player,n=Object.keys(e.layers).find(t=>e.layers[t].builds.some(e=>e.type===`bell`)),r=e.builds.some(e=>e.type===`bell`);if(!r&&!n)return!1;this.moor();for(let e of[...t.inv,t.hand,t.body])e&&this.drop(e.id,e.n,t.x,t.z,e.dur,e.fresh);t.inv.fill(null),t.hand=t.body=null,r||this.swapLayer(n,()=>{let t=e.builds.find(e=>e.type===`bell`);return{x:t.x,z:t.z}});let i=e.builds.find(e=>e.type===`bell`);return e.builds.splice(e.builds.indexOf(i),1),Object.assign(t,{x:i.x,z:i.z,hp:this.keeper.hp/2,hunger:Math.max(45,t.hunger),warmth:70,nerve:50,wet:0,heat:0,safe:4,intent:null,work:null}),e.hazards=[],e.mobs=e.mobs.filter(e=>fe(e)||N(e,t)>9),this.emit(`revive`,{x:t.x,z:t.z}),this.emit(`say`,{text:E(`The tide bell cracks, and you wake beside it. Your pack lies where you fell.`)}),!0}deliver(){let e=this.s.beacon,t=p[e.stage];if(!t)return!0;let n=!1;for(let r in t.need){let i=Math.min(t.need[r]-(e.have[r]||0),this.count(r));i>0&&(this.take(r,i),e.have[r]=(e.have[r]||0)+i,n=!0)}return Object.keys(t.need).every(n=>(e.have[n]||0)>=t.need[n])?(e.stage++,e.have={},this.emit(`stage`,{stage:e.stage}),this.earn(1,E(`The beacon grows.`)),e.stage===p.length?(this.s.won=!0,this.emit(`win`)):this.emit(`say`,{text:E(`Done. Next: {x}.`,{x:D(p[e.stage].name)})})):n?this.emit(`fuel`,{x:0,z:0}):this.emit(`say`,{text:E(`The beacon needs {x}.`,{x:Object.entries(t.need).filter(([t,n])=>(e.have[t]||0)<n).map(([t,n])=>`${n-(e.have[t]||0)} ${D(W[t].name)}`).join(`, `)})}),!0}sleep(e){let t=this.s.player;if(!this.night)return this.emit(`say`,{text:E(`It is too bright to sleep. Wait for night.`)});if(!this.lit(e))return this.emit(`say`,{text:E(`Not in the dark. Put a light beside the bedroll.`)});if(this.s.mobs.some(e=>fe(e)))return this.emit(`say`,{text:E(`Not with that thing out there.`)});let n=(1.02-this.phase)*360;this.s.time+=n,t.hunger=_e(t.hunger-25),this.heal(35),t.nerve=_e(t.nerve+45),this.rot(n),t.warmth=_e(t.warmth+40,0,100),t.wet=0;for(let e of this.s.builds)e.t+=n,e.fuel=Math.max(0,e.fuel-n);for(let e of this.s.nodes)e.ready||(e.t-=n);this.s.mobs=this.s.mobs.filter(e=>e.type!==`dampling`),this.emit(`sleep`),this.emit(`newday`,{day:this.day}),this.earn(1,E(`You made it to morning.`))}hitMob(e,t){if(e.mode===`under`)return;e.hp-=t,e.hurt=.25,e.angry=14,fe(e)||(e.wind=0);let n=this.s.player,r=Math.max(.1,N(e,n));if(fe(e)||this.push(e,(e.x-n.x)/r*.45,(e.z-n.z)/r*.45),e.type===`tuskback`)for(let t of this.s.mobs)t.type===`tuskback`&&N(t,e)<10&&(t.angry=14);if(e.type===`echo`&&e.hp<=0&&(n.nerve=_e(n.nerve+18)),this.emit(`strike`,{x:e.x,z:e.z}),e.hp<=0){this.s.mobs.splice(this.s.mobs.indexOf(e),1);for(let t in d[e.type].loot)this.drop(t,d[e.type].loot[t],e.x,e.z);this.emit(`die`,{x:e.x,z:e.z,what:e.type,id:e.id}),fe(e)&&(this.s.hazards=[],this.s.mobs=this.s.mobs.filter(e=>e.type!==`sprig`),this.earn(2,E(`{x} falls.`,{x:E(d[e.type].name)})))}}hurt(e,t){let n=this.s.player;if(this.s.cheat?.god||this.s.dead||n.safe>0)return;let r=t===`mob`&&n.body&&W[n.body.id].armor||0;r&&this.wear(`body`,e),n.hp-=e*(1-r)*(t===`mob`&&this.knows(`thick`)?.8:1),t===`mob`&&this.emit(`ouch`),n.hp<=0&&!this.revive()&&(n.hp=0,this.s.dead=!0,n.intent=null,this.emit(`dead`,{why:t,day:this.day+1}))}spawn(e,t,n){let r={id:this.s.nextId++,type:e,x:t,z:n,hx:t,hz:n,hp:d[e].hp,face:0,angry:0,wind:0,cool:0,hurt:0,wt:0,wx:t,wz:n};return this.s.mobs.push(r),r}spawnWild(e){let t=d[e].home,n=null;for(let r=0;r<(t?40:1)&&(n=se(this.world,this.rand,d[e].zone),!(!t||n&&this.world.biome(n.x,n.z)===t));r++)n=null;let r=d[e].swim;n&&N(n,this.s.player)>18&&(r||!(this.depth(n.x,n.z)>.3))&&this.spawn(e,n.x,n.z)}push(e,t,n){(!this.deep||this.world.open(e.x+t,e.z+n))&&this.world.height(e.x+t,e.z+n)>-.9&&(e.x+=t,e.z+=n)}move(e,t,n,r,i){let a=e.x+t,o=e.z+n,c=e===this.s.player&&e.boat;c&&(r=.8);let l=(e,t)=>{let n=Math.hypot(a-e.x,o-e.z),i=r+t;n<i&&n>1e-4&&(a=e.x+(a-e.x)/n*i,o=e.z+(o-e.z)/n*i)};for(let e of this.near(a,o))(e.ready||e.type===`waylamp`)&&s[e.type].r&&Math.abs(e.x-a)<3&&Math.abs(e.z-o)<3&&l(e,s[e.type].r);for(let t of this.s.builds)f[t.type].r&&!(f[t.type].door&&e===this.s.player)&&l(t,f[t.type].r);this.home&&l({x:0,z:0},2.1);let u=(t,n)=>{if(this.deep&&!this.world.open(t,n))return!1;if(c)return this.depth(t,n)>.25;let r=this.depth(t,n);return r<i||r<=this.depth(e.x,e.z)},d=e.x,p=e.z;return u(a,o)?(e.x=a,e.z=o):u(a,p)?e.x=a:u(d,o)&&(e.z=o),Math.hypot(e.x-d,e.z-p)}step(e,t={}){let n=this.s;if(n.player,n.dead)return;let r=this.day,i=this.night,a=this.season;n.time+=e,this.day>r&&(this.emit(`newday`,{day:this.day}),this.earn(1,E(`You made it to morning.`)),this.season!==a&&this.emit(`season`,{name:this.season.name})),this.night&&!i&&this.emit(`say`,{text:E(`High tide. Stay near a light: something is climbing out of the water.`)}),this.day===1&&r===0&&this.emit(`say`,{text:E(`You hear the sea breathing under the hills. There must be a way down.`)}),this.night&&!i&&this.home&&this.day%6==5&&!this.s.mobs.some(fe)&&this.wakeBoss(),this.stepWeather(e),this.stepPlayer(e,t),n.dead||(this.stepWorld(e),this.stepHazards(e),n.dead||this.stepMobs(e))}wakeBoss(e=this.season.boss,t=!1){let n=this.s,r=n.player,i=d[e],a=null;if(!i)return null;for(let t=0;t<500&&!a;t++){let t=this.rand()*6.28,n=e===`tangle`?8+this.rand()*8:18+this.rand()*30,i=r.x+Math.cos(t)*n,o=r.z+Math.sin(t)*n,s=this.depth(i,o);(e===`squall`?n<26:e===`tangle`?s<-.4&&Math.hypot(i,o)>5:s>.2&&s<1.6)&&(a={x:i,z:o})}if(!a&&t&&(a={x:r.x+14,z:r.z}),!a)return null;let o=this.spawn(e,a.x,a.z);return o.born=this.day,o.hp+=Math.min(3,Math.floor(this.day/6))*120,o.next=2.5,o.n=0,e===`squall`&&(n.rain=1,n.rainT=360*.35),this.emit(`boss`,a),this.emit(`say`,{text:E(i.text)}),o}mark(e,t,n,r,i,a){this.s.hazards.push({id:this.s.nextId++,type:e,x:t,z:n,r,t:i,total:i,dmg:a})}stepHazards(e){let t=this.s,n=t.player;for(let r of[...t.hazards])(r.t-=e)>0||(t.hazards.splice(t.hazards.indexOf(r),1),this.emit(`blast`,{what:r.type,x:r.x,z:r.z,r:r.r}),N(r,n)<r.r+.2&&(this.hurt(r.dmg,`mob`),r.type===`ice`&&(n.chill=3,n.warmth=_e(n.warmth-14)),r.type===`bolt`&&(n.wet=_e(n.wet+10))))}stepBoss(e,t,n){let r=this.s,i=r.player,a=d[e.type],o=(n,r,i)=>{let a=Math.max(.01,Math.hypot(n,r));e.x+=n/a*Math.min(a,i*t),e.z+=r/a*Math.min(a,i*t),e.moving=!0};if(e.next=(e.next??2.5)-t,e.n??=0,e.moving=!1,e.type===`squall`)return e.mode||=`circle`,e.ang=(e.ang??Math.atan2(e.z-i.z,e.x-i.x))+t*.75,e.mode===`circle`?(o(i.x+Math.cos(e.ang)*7.5-e.x,i.z+Math.sin(e.ang)*7.5-e.z,n>16?a.speed*1.8:a.speed),e.face=Math.atan2(i.x-e.x,i.z-e.z),e.next<=0&&n<16&&(++e.n%4==0?(e.mode=`wind`,e.wind=a.windup,this.emit(`windup`,{x:e.x,z:e.z})):(this.mark(`bolt`,i.x,i.z,1.7,.95,24),e.next=1.9))):e.mode===`wind`?(e.face=Math.atan2(i.x-e.x,i.z-e.z),(e.wind-=t)<=0&&(e.wind=0,e.mode=`dash`,e.next=.85,e.struck=!1)):e.mode===`dash`?(e.x+=Math.sin(e.face)*14*t,e.z+=Math.cos(e.face)*14*t,e.moving=!0,!e.struck&&n<a.range&&(e.struck=!0,this.hurt(a.dmg,`mob`)),e.next<=0&&(e.mode=`rest`,e.next=3,this.emit(`blast`,{what:`crash`,x:e.x,z:e.z,r:2}))):e.next<=0&&(e.mode=`circle`,e.ang=Math.atan2(e.z-i.z,e.x-i.x),e.next=1.2),!0;if(e.type===`rimebell`){n<6&&(i.warmth=_e(i.warmth-t*2.4*(1-(i.body&&W[i.body.id].warm||0))));for(let n of r.builds)n.fuel>0&&N(n,e)<8&&(n.fuel=Math.max(0,n.fuel-t*22),n.fuel||this.emit(`fireout`,{x:n.x,z:n.z}));if(e.next<=0&&n<18&&!(e.wind>0)){e.next=5.5,this.emit(`chime`,{x:e.x,z:e.z}),this.mark(`ice`,i.x,i.z,1.9,1.1,18);for(let e=0;e<4;e++){let t=e*1.57+this.rand(),n=3+this.rand()*1.5;this.mark(`ice`,i.x+Math.cos(t)*n,i.z+Math.sin(t)*n,1.4,1.3+e*.12,18)}}return!1}if(e.type===`tangle`){if(e.face=Math.atan2(i.x-e.x,i.z-e.z),e.call=(e.call??6)-t,e.mode===`under`){if(e.next<=0){e.mode=`up`,e.next=1.4;for(let t=0;t<80;t++){let t=this.rand()*6.28,n=i.x+Math.cos(t)*7,r=i.z+Math.sin(t)*7;if(this.depth(n,r)<-.2&&Math.hypot(n,r)>4){e.x=n,e.z=r;break}}this.emit(`blast`,{what:`root`,x:e.x,z:e.z,r:2})}return!0}if(e.wind>0)return(e.wind-=t)<=0&&(e.wind=0,e.cool=1.4,n<a.range+.5&&this.hurt(a.dmg,`mob`)),!0;if(n>17)return e.mode=`under`,e.next=1.5,!0;if(n<a.range&&!e.cool)return e.wind=a.windup,this.emit(`windup`,{x:e.x,z:e.z}),!0;if(e.next<=0){e.next=2.7;let t=(i.x-e.x)/Math.max(.1,n),r=(i.z-e.z)/Math.max(.1,n);for(let i=2.4,a=0;i<n+2.6;i+=1.9,a++)this.mark(`root`,e.x+t*i,e.z+r*i,1.25,.75+a*.13,22)}if(e.call<=0){e.call=11;for(let t=r.mobs.filter(e=>e.type===`sprig`).length;t<3;t++){let t=this.rand()*6.28;this.spawn(`sprig`,e.x+Math.cos(t)*2.4,e.z+Math.sin(t)*2.4)}}return!0}return!1}stepWeather(e){let t=this.s,n=this.raining;if(t.rainT-=e,t.rainT<=0&&(t.rain=+(!t.rain&&this.rand()<this.season.rain),t.rainT=360*(t.rain?.15+this.rand()*.25:.2+this.rand()*.3)),this.raining&&!n&&this.emit(`say`,{text:E(`It starts to rain. A fire or an oilskin will keep you dry.`)}),this.raining&&this.season.id===`gale`&&(t.boltT=(t.boltT??12)-e)<=0){let e=t.player,n=t.builds.find(t=>t.type===`mast`&&N(t,e)<16);t.boltT=10+this.rand()*16,n?this.emit(`blast`,{what:`bolt`,x:n.x,z:n.z,r:1}):this.mark(`bolt`,e.x+this.rand()*8-4,e.z+this.rand()*8-4,1.7,1.3,16)}!this.raining&&n&&this.emit(`say`,{text:E(`The rain stops.`)})}stepPlayer(e,t){let n=this.s.player,r=n.boat?0:this.depth(n.x,n.z),i=n.body&&W[n.body.id];n.cool=Math.max(0,n.cool-e),n.ability=Math.max(0,(n.ability||0)-e),n.chill=Math.max(0,(n.chill||0)-e),n.safe=Math.max(0,(n.safe||0)-e),t.act||(n.lock=!1);let a=n.work?.kind===`ability`;a&&(n.work.t-=e)<=0&&(n.work=null,this.fireAbility());let o=!this.deep&&Math.hypot(n.x,n.z)>10&&this.world.height(n.x,n.z)>1.3?ld[this.world.biome(n.x,n.z)]:{},s=this.knows(`sealegs`),c=!n.boat&&r<.1&&this.world.road?.(n.x,n.z)<1.7,l=(n.boat?8.6:5.2)*(n.boat?1:c?1.3:o.slow||1)*(n.chill>0?.55:1)*(i?.fast||1)*(this.knows(`lightfoot`)?1.1:1)*(this.s.cheat?.fast?2.2:1)*(r>(s?.9:.15)?Math.max(.42,1-r*.55):1)*(n.hunger<=0?.8:1),u=t.x||0,d=t.z||0,p=Math.hypot(u,d);if(n.moving=!1,a)u=d=0;else if(p>.01)n.intent=n.work=null,u/=p,d/=p;else if(!n.intent&&n.cool<=0&&(t.attack?n.intent=this.nearestMob():t.act&&!(n.boat&&!n.lock&&this.shore())&&(n.intent=this.nearest())),n.intent){let t=n.intent,r=t.kind===`ground`?t:this.find(t.kind,t.id);if(!r||t.kind!==`ground`&&!this.usable(t.kind,r))n.intent=n.work=null;else{let i=N(r,n);n.work?(u=d=0,(n.work.t-=e)<=0&&(n.work=null,i<=this.reach(t.kind,r)+.9&&this.act(t.kind,r)&&(n.intent=null))):i<=(t.kind===`ground`?.2:this.reach(t.kind,r))?((t.kind===`ground`||n.cool<=0&&this.begin(t.kind,r))&&(n.intent=null),u=d=0):(u=(r.x-n.x)/i,d=(r.z-n.z)/i)}}if(u||d){let t=this.move(n,u*l*e,d*l*e,.35,s?1.5:1.05);n.moving=!0,n.face=Math.atan2(u,d),n.boat&&(n.bump=t<l*e*.45?(n.bump||0)+e:0,n.bump>.35&&(n.bump=0,this.shore(2.4))),n.stuck=n.intent&&t<l*e*.3?n.stuck+e:0,n.stuck>.7&&(n.intent=null,n.stuck=0)}if(n.boat&&(this.stepBoat(e),this.s.dead))return;let m=this.s.builds.find(e=>f[e.type].fire&&e.fuel>0&&N(e,n)<5)||(this.near(n.x,n.z),this.ways.find(e=>!e.ready&&N(e,n)<5)),h=i?.dry||0;n.wet=_e(r>.15?n.wet+14*e*(1-h*.5):n.wet+e*((this.raining?2*(1-h):-1.4*this.keeper.dry)-(m?7:0)));let g=((1-this.daylight)*.34+(this.deep?0:this.season.cold)+n.wet/100*.45)*(1-(i?.warm||0))*(this.knows(`warmcore`)?.67:1);n.warmth=_e(n.warmth+e*(m?3.5:.35-g+(n.hand&&W[n.hand.id].warms||0)));let _=this.deep||this.raining?0:Math.max(this.season.heat||0,this.season.id===`frost`?0:o.heat||0)*this.daylight,v=_&&this.near(n.x,n.z).some(e=>e.type===`tree`&&e.ready&&N(e,n)<2.6),y=n.heat;n.heat=_e(n.heat+e*(r>.15||n.wet>40?-4:v||!_?-1.5:_*(1-(i?.shade||0))*(i?.warm?1.5:1)+(m?.4:0))),y<70&&n.heat>=70&&this.emit(`say`,{text:E(`The heat is getting to you. Find shade under a tree, or wade into the sea.`)}),(i?.warm||i?.shade&&_)&&this.wear(`body`,e),n.hand&&W[n.hand.id].burn&&this.wear(`hand`,e*(this.raining?1.5:1)*(this.knows(`longwick`)?.5:1)),n.hunger=_e(n.hunger-e*.21*this.keeper.hunger*(this.knows(`lunch`)?.75:1)),this.s.cheat?.god&&(n.hp=this.keeper.hp,n.hunger=n.warmth=n.nerve=100,n.wet=n.heat=0),n.heat>=100&&this.hurt(1.1*e,`heat`),n.hunger<=0&&this.hurt(.7*e,`hunger`),n.warmth<=0&&this.hurt(1.1*e,`cold`),r>(s?1.6:1.2)&&this.hurt(3*e,`sea`),n.hunger>60&&n.warmth>40&&this.heal(.12*e);let b=(this.keeper.nerve||1)*(this.knows(`calm`)?.5:1),x=Math.min(2,this.s.mobs.filter(e=>(e.type===`dampling`||fe(e))&&N(e,n)<9).length),S=m?.5:this.lit(n)?.12:this.daylight>.6?.07:-.26*b,C=n.nerve;n.nerve=_e(n.nerve+e*(S-x*.3*b-(n.wet>60?.08:0))),C>=25&&n.nerve<25&&this.emit(`say`,{text:E(`Your nerve is going. The light looks smaller, and the sea has noticed.`)})}stepWorld(e){let t=this.s,n=this.season.regrow;this.rot(e);for(let r of t.nodes)!r.ready&&s[r.type].days&&(r.t-=e*n,r.t<=0&&N(r,t.player)>2&&(r.ready=!0,this.emit(`node`,{node:r.id})));for(let r of t.builds)r.t+=e*(r.type===`planter`?n:r.type===`rack`&&this.raining?0:1),this.stepPot(r,e),r.fuel>0&&(r.fuel-=e*(this.raining?1.35:1),this.depth(r.x,r.z)>.12&&(r.fuel=0),r.fuel<=0&&(r.fuel=0,this.emit(`fireout`,{x:r.x,z:r.z})));if(this.home)for(let e of t.ruins||[])!e.found&&N(e,t.player)<10&&(e.found=!0,this.emit(`say`,{text:E(`An old court, older than the beacon. Its vault is locked until high tide.`)}));if(t.spawnT-=e,t.spawnT<=0){t.spawnT=5;let e=t.player;if(this.night&&t.mobs.filter(e=>e.type===`dampling`).length<Math.min(8,1+Math.floor(this.day*.6))+ +(this.season.id===`gale`)+(e.nerve<25?2:0))for(let t=0;t<24;t++){let t=this.rand()*6.28,n=11+this.rand()*26,r=e.x+Math.cos(t)*n,i=e.z+Math.sin(t)*n,a=this.depth(r,i);if(a>.1&&a<1.2&&(!this.deep||this.world.open(r,i))){this.spawn(`dampling`,r,i),this.emit(`rise`,{x:r,z:i});break}}if(e.nerve<25&&t.mobs.filter(e=>e.type===`echo`).length<3){let t=this.rand()*6.28,n=e.x+Math.cos(t)*9,r=e.z+Math.sin(t)*9;(!this.deep||this.world.open(n,r))&&(this.spawn(`echo`,n,r),this.emit(`say`,{text:E(`Something that is not there is walking toward you.`)}))}for(let e of ge[t.layer])(this.deep||!this.night)&&this.rand()<.08&&t.mobs.filter(t=>t.type===e).length<this.cap(e)&&this.spawnWild(e)}}batter(e,t,n){let r=this.s.builds.find(t=>t.hp>0&&f[t.type].wall&&N(t,e)<n);r&&(r.hp-=t)<=0&&(this.s.builds.splice(this.s.builds.indexOf(r),1),this.emit(`hit`,{what:`wreck`,x:r.x,z:r.z}),this.emit(`say`,{text:E(`Something broke through your wall.`)}))}stepMobs(e){let t=this.s,n=t.player,r=this.lights(),i=t.layer;for(let a of[...t.mobs]){if(t.dead||t.layer!==i)return;if(!t.mobs.includes(a))continue;let o=d[a.type],s=N(a,n);if(s>60&&!o.boss&&![`dampling`,`echo`,`sprig`].includes(a.type)){a.moving=!1;continue}let c=0,l=0,u=o.speed;if(a.cool=Math.max(0,a.cool-e),a.hurt=Math.max(0,a.hurt-e),a.angry=Math.max(0,a.angry-e),a.daze>0){a.daze-=e,a.moving=!1;continue}let f=!1;if(a.type===`dampling`){if(!this.night){a.fade=(a.fade||0)+e,a.fade>2.5&&t.mobs.splice(t.mobs.indexOf(a),1);continue}let i=r.find(e=>N(e,a)<e.r+.3);if(i){let e=Math.max(.1,N(i,a));c=(a.x-i.x)/e,l=(a.z-i.z)/e,a.wind=0}else r.some(e=>N(e,n)<e.r)?s>13&&(c=(n.x-a.x)/s,l=(n.z-a.z)/s,u*=.5):f=s<40}else if(fe(a)){if(this.day>a.born&&this.daylight>.5){a.fade||this.emit(`say`,{text:E(`{x} leaves with the dawn.`,{x:E(d[a.type].name)})}),a.fade=(a.fade||0)+e,a.fade>3&&t.mobs.splice(t.mobs.indexOf(a),1);continue}if(this.stepBoss(a,e,s))continue;f=!0}else if(a.type===`echo`){if(n.nerve>35){a.fade=(a.fade||0)+e,a.moving=!1,a.fade>1.5&&t.mobs.splice(t.mobs.indexOf(a),1);continue}f=!0}else if(a.type===`sprig`){if(!t.mobs.some(fe)){a.fade=(a.fade||0)+e,a.fade>2&&t.mobs.splice(t.mobs.indexOf(a),1);continue}f=!0}else if(a.type===`lurk`){if(!a.awake&&(s<3||a.angry>0)&&(a.awake=!0,a.cool=.5,this.emit(`wake`,{x:a.x,z:a.z})),a.awake&&s>13&&(a.awake=!1),!a.awake){a.moving=!1;continue}f=!0}else if(o.swim){let r=s<15&&(n.boat||this.depth(n.x,n.z)>.5),i=(e,t)=>{this.depth(e,t)>.5&&(a.x=e,a.z=t,a.moving=!0)};if(a.moving=!1,a.wind>0)(a.wind-=e)<=0&&(a.wind=0,a.cool=3.2,s<o.range+.6&&(n.boat&&!t.cheat?.god?(n.boat.hp-=o.dmg,this.emit(`ouch`),this.emit(`hit`,{what:`wreck`,x:n.x,z:n.z})):this.hurt(o.dmg,`mob`)));else if(r&&s<o.range&&!a.cool)a.wind=.6,this.emit(`windup`,{x:a.x,z:a.z});else{a.wt-=e,a.wt<=0&&(a.wt=3+this.rand()*4,a.turn=this.rand()*6.28);let t=r?Math.atan2(n.x-a.x,n.z-a.z)+(a.cool?1.9:0):a.turn||0,s=o.speed*(r?1:.35);a.face=t;let c=a.x+Math.sin(t)*s*e,l=a.z+Math.cos(t)*s*e;Math.hypot(c,l)<this.edge-1&&i(c,l),a.moving||(a.wt=Math.min(a.wt,.2))}continue}else if(a.type===`warden`){let e=Math.hypot(a.x-a.hx,a.z-a.hz),t=a.awake;if(e>13&&(a.angry=0),a.awake=e<13&&!a.back&&(a.angry>0||this.night&&s<7),a.awake&&!t&&this.emit(`wake`,{x:a.x,z:a.z}),a.awake)f=!0;else{if(a.back=e>.8,a.wind=0,!a.back){a.moving=!1;continue}c=(a.hx-a.x)/e,l=(a.hz-a.z)/e,u*=.7}}else a.type===`mudmaw`?f=s<6||a.angry>0&&s<14:a.type===`flit`?!(f=s<15&&r.some(e=>e.kind===`torch`&&N(e,n)<1))&&a.angry>10&&(c=(a.x-n.x)/Math.max(.1,s),l=(a.z-n.z)/Math.max(.1,s)):a.type===`scuttler`||a.type===`strider`?(s<4.5||a.angry>10)&&(c=(a.x-n.x)/s,l=(a.z-n.z)/s):f=a.angry>0&&s<20;if(f)a.wind>0?(a.wind-=e,a.wind<=0&&(a.cool=1.3,s<o.range+.5&&(this.hurt(o.dmg,`mob`),a.type===`flit`&&n.hand&&W[n.hand.id].burn&&!W[n.hand.id].cold&&this.wear(`hand`,9)))):s<o.range?a.cool||(a.wind=o.windup||.5,this.emit(`windup`,{x:a.x,z:a.z})):(c=(n.x-a.x)/s,l=(n.z-a.z)/s),a.face=Math.atan2(n.x-a.x,n.z-a.z);else if(!c&&!l&&a.type!==`dampling`){a.wind=0,a.wt-=e,a.wt<=0&&(a.wt=3+this.rand()*6,a.wx=a.hx+(this.rand()-.5)*12,a.wz=a.hz+(this.rand()-.5)*12);let t=Math.hypot(a.wx-a.x,a.wz-a.z);t>.5&&(c=(a.wx-a.x)/t,l=(a.wz-a.z)/t,u*=.3)}if(a.moving=!!(c||l),a.moving&&fe(a))a.x+=c*u*e,a.z+=l*u*e,this.batter(a,90*e,o.r+.6);else if(a.type===`echo`)a.x+=c*u*e,a.z+=l*u*e;else if(a.moving){let t=this.move(a,c*u*e,l*u*e,.45,a.type===`dampling`||a.type===`flit`?3:.7);f&&t<u*e*.6&&this.batter(a,o.dmg*e*.8,1.15),f||(a.face=Math.atan2(c,l))}}}},Ce=1e3,we=1001,Te=1002,P=1003,Ee=1004,et=1005,tt=1006,nt=1007,rt=1008,it=1009,F=1010,at=1011,ot=1012,I=1013,st=1014,L=1015,ct=1016,lt=1017,ut=1018,dt=1020,ft=35902,pt=35899,mt=1021,ht=1022,gt=1023,_t=1026,vt=1027,yt=1028,bt=1029,xt=1030,St=1031,Ct=1033,wt=33776,Tt=33777,Et=33778,en=33779,tn=35840,nn=35841,rn=35842,an=35843,on=36196,sn=37492,cn=37496,ln=37488,un=37489,dn=37490,fn=37491,pn=37808,mn=37809,hn=37810,gn=37811,_n=37812,vn=37813,yn=37814,bn=37815,xn=37816,Sn=37817,Cn=37818,wn=37819,Tn=37820,En=37821,er=36492,tr=36494,nr=36495,rr=36283,ir=36284,ar=36285,or=36286,sr=2300,cr=2301,lr=2302,ur=2303,dr=2400,fr=2401,pr=2402,mr=3200,hr=`srgb`,gr=`srgb-linear`,_r=`linear`,vr=`srgb`,yr=7680,br=35044,xr=2e3;function Sr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Cr={};function wr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=Tr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=Tr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Er(...e){let t=e.join(` `);t in Cr||(Cr[t]=!0,R(...e))}var ei={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ni=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ri=1234567,ii=Math.PI/180,ai=180/Math.PI;function oi(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ni[e&255]+ni[e>>8&255]+ni[e>>16&255]+ni[e>>24&255]+`-`+ni[t&255]+ni[t>>8&255]+`-`+ni[t>>16&15|64]+ni[t>>24&255]+`-`+ni[n&63|128]+ni[n>>8&255]+`-`+ni[n>>16&255]+ni[n>>24&255]+ni[r&255]+ni[r>>8&255]+ni[r>>16&255]+ni[r>>24&255]).toLowerCase()}function si(e,t,n){return Math.max(t,Math.min(n,e))}function ci(e,t){return(e%t+t)%t}function li(e,t,n){return(1-n)*e+n*t}function ui(e){return 2**Math.floor(Math.log2(e))}function di(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fi(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=di(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pi(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=di(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var mi={DEG2RAD:ii,RAD2DEG:ai,generateUUID:oi,clamp:si,euclideanModulo:ci,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:li,damp:function(e,t,n,r){return li(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ci(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ri=e);let t=ri+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ii},radToDeg:function(e){return e*ai},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ui,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pi,denormalize:fi},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=si(this.x,e.x,t.x),this.y=si(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=si(this.x,e,t),this.y=si(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(si(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(si(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(si(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_i.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_i.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=si(this.x,e.x,t.x),this.y=si(this.y,e.y,t.y),this.z=si(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=si(this.x,e,t),this.y=si(this.y,e,t),this.z=si(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(si(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gi.copy(this).projectOnVector(e),this.sub(gi)}reflect(e){return this.sub(gi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(si(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gi=new V,_i=new hi,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Er(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vi.makeScale(e,t)),this}rotate(e){return Er(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vi.makeRotation(-e)),this}translate(e,t){return Er(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vi=new H,yi=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bi=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),xi=function(){let e={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Si(e.r),e.g=Si(e.g),e.b=Si(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ci(e.r),e.g=Ci(e.g),e.b=Ci(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_r:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gr]:{primaries:t,whitePoint:r,transfer:_r,toXYZ:yi,fromXYZ:bi,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:hr},outputColorSpaceConfig:{drawingBufferColorSpace:hr}},[hr]:{primaries:t,whitePoint:r,transfer:vr,toXYZ:yi,fromXYZ:bi,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:hr}}}),e}();function Si(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ci(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wi,Ti=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wi===void 0&&(wi=Sr(`canvas`)),wi.width=e.width,wi.height=e.height;let t=wi.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Sr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Si(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Si(t[e]/255)*255):t[e]=Si(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ei=0,ea=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ei++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ta(r[t].image)):e.push(ta(r[t]))}else e=ta(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ta(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ti.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var na=0,ra=new V,ia=class e extends ti{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=we,i=we,a=tt,o=rt,s=gt,c=it,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:na++}),this.uuid=oi(),this.name=``,this.source=new ea(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ra).x}get height(){return this.source.getSize(ra).y}get depth(){return this.source.getSize(ra).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ce:e.x-=Math.floor(e.x);break;case we:e.x=e.x<0?0:1;break;case Te:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ce:e.y-=Math.floor(e.y);break;case we:e.y=e.y<0?0:1;break;case Te:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ia.DEFAULT_IMAGE=null,ia.DEFAULT_MAPPING=300,ia.DEFAULT_ANISOTROPY=1;var aa=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=si(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=si(this.x,e.x,t.x),this.y=si(this.y,e.y,t.y),this.z=si(this.z,e.z,t.z),this.w=si(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=si(this.x,e,t),this.y=si(this.y,e,t),this.z=si(this.z,e,t),this.w=si(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(si(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oa=class extends ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new aa(0,0,e,t),this.scissorTest=!1,this.viewport=new aa(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ia({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ea(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},sa=class extends oa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ca=class extends ia{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=P,this.minFilter=P,this.wrapR=we,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},la=class extends ia{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=P,this.minFilter=P,this.wrapR=we,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ua=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/da.setFromMatrixColumn(e,0).length(),i=1/da.setFromMatrixColumn(e,1).length(),a=1/da.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pa,e,ma)}lookAt(e,t,n){let r=this.elements;return _a.subVectors(e,t),_a.lengthSq()===0&&(_a.z=1),_a.normalize(),ha.crossVectors(n,_a),ha.lengthSq()===0&&(Math.abs(n.z)===1?_a.x+=1e-4:_a.z+=1e-4,_a.normalize(),ha.crossVectors(n,_a)),ha.normalize(),ga.crossVectors(_a,ha),r[0]=ha.x,r[4]=ga.x,r[8]=_a.x,r[1]=ha.y,r[5]=ga.y,r[9]=_a.y,r[2]=ha.z,r[6]=ga.z,r[10]=_a.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=da.set(r[0],r[1],r[2]).length(),o=da.set(r[4],r[5],r[6]).length(),s=da.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fa.copy(this);let c=1/a,l=1/o,u=1/s;return fa.elements[0]*=c,fa.elements[1]*=c,fa.elements[2]*=c,fa.elements[4]*=l,fa.elements[5]*=l,fa.elements[6]*=l,fa.elements[8]*=u,fa.elements[9]*=u,fa.elements[10]*=u,t.setFromRotationMatrix(fa),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},da=new V,fa=new ua,pa=new V(0,0,0),ma=new V(1,1,1),ha=new V,ga=new V,_a=new V,va=new ua,ya=new hi,ba=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(si(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-si(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(si(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-si(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(si(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-si(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return va.makeRotationFromQuaternion(e),this.setFromRotationMatrix(va,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ya.setFromEuler(this),this.setFromQuaternion(ya,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ba.DEFAULT_ORDER=`XYZ`;var xa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Sa=0,Ca=new V,wa=new hi,Ta=new ua,Ea=new V,eo=new V,to=new V,no=new hi,ro=new V(1,0,0),io=new V(0,1,0),ao=new V(0,0,1),oo={type:`added`},so={type:`removed`},co={type:`childadded`,child:null},lo={type:`childremoved`,child:null},uo=!0,fo=!0,po=class e extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sa++}),this.uuid=oi(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new ba,r=new hi,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ua},normalMatrix:{value:new H}}),this.matrix=new ua,this.matrixWorld=new ua,this.matrixAutoUpdate=uo,this.matrixWorldAutoUpdate=fo,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.multiply(wa),this}rotateOnWorldAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.premultiply(wa),this}rotateX(e){return this.rotateOnAxis(ro,e)}rotateY(e){return this.rotateOnAxis(io,e)}rotateZ(e){return this.rotateOnAxis(ao,e)}translateOnAxis(e,t){return Ca.copy(e).applyQuaternion(this.quaternion),this.position.add(Ca.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ro,e)}translateY(e){return this.translateOnAxis(io,e)}translateZ(e){return this.translateOnAxis(ao,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ta.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ea.copy(e):Ea.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ta.lookAt(eo,Ea,this.up):Ta.lookAt(Ea,eo,this.up),this.quaternion.setFromRotationMatrix(Ta),r&&(Ta.extractRotation(r.matrixWorld),wa.setFromRotationMatrix(Ta),this.quaternion.premultiply(wa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oo),co.child=e,this.dispatchEvent(co),co.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(so),lo.child=e,this.dispatchEvent(lo),lo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ta.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ta.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ta),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oo),co.child=e,this.dispatchEvent(co),co.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,e,to),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,no,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Er(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),uo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Er(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),uo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Er(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Er(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fo=e}};po.DEFAULT_UP=new V(0,1,0);var mo=class extends po{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ho={type:`move`},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ho)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_o={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},vo={h:0,s:0,l:0},yo={h:0,s:0,l:0};function bo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xi.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xi.workingColorSpace){return this.r=e,this.g=t,this.b=n,xi.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xi.workingColorSpace){if(e=ci(e,1),t=si(t,0,1),n=si(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=bo(i,r,e+1/3),this.g=bo(i,r,e),this.b=bo(i,r,e-1/3)}return xi.colorSpaceToWorking(this,r),this}setStyle(e,t=hr){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hr){let n=_o[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hr){return xi.workingToColorSpace(xo.copy(this),e),Math.round(si(xo.r*255,0,255))*65536+Math.round(si(xo.g*255,0,255))*256+Math.round(si(xo.b*255,0,255))}getHexString(e=hr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xi.workingColorSpace){xi.workingToColorSpace(xo.copy(this),t);let n=xo.r,r=xo.g,i=xo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xi.workingColorSpace){return xi.workingToColorSpace(xo.copy(this),t),e.r=xo.r,e.g=xo.g,e.b=xo.b,e}getStyle(e=hr){xi.workingToColorSpace(xo.copy(this),e);let t=xo.r,n=xo.g,r=xo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(vo),this.setHSL(vo.h+e,vo.s+t,vo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vo),e.getHSL(yo),vo.s===0&&(vo.h=yo.h),yo.s===0&&(yo.h=vo.h);let n=li(vo.h,yo.h,t),r=li(vo.s,yo.s,t),i=li(vo.l,yo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xo=new U;U.NAMES=_o;var So=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Co=class extends po{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ba,this.environmentIntensity=1,this.environmentRotation=new ba,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wo=new V,To=new V,Eo=new V,es=new V,ts=new V,ns=new V,rs=new V,is=new V,as=new V,os=new V,ss=new aa,cs=new aa,ls=new aa,us=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wo.subVectors(e,t),r.cross(wo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wo.subVectors(r,t),To.subVectors(n,t),Eo.subVectors(e,t);let a=wo.dot(wo),o=wo.dot(To),s=wo.dot(Eo),c=To.dot(To),l=To.dot(Eo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,es)!==null&&es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,es)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,es.x),s.addScaledVector(a,es.y),s.addScaledVector(o,es.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ss.setScalar(0),cs.setScalar(0),ls.setScalar(0),ss.fromBufferAttribute(e,t),cs.fromBufferAttribute(e,n),ls.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ss,i.x),a.addScaledVector(cs,i.y),a.addScaledVector(ls,i.z),a}static isFrontFacing(e,t,n,r){return wo.subVectors(n,t),To.subVectors(e,t),wo.cross(To).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wo.subVectors(this.c,this.b),To.subVectors(this.a,this.b),wo.cross(To).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ts.subVectors(r,n),ns.subVectors(i,n),is.subVectors(e,n);let s=ts.dot(is),c=ns.dot(is);if(s<=0&&c<=0)return t.copy(n);as.subVectors(e,r);let l=ts.dot(as),u=ns.dot(as);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ts,a);os.subVectors(e,i);let f=ts.dot(os),p=ns.dot(os);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ns,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return rs.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(rs,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ts,a).addScaledVector(ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ds=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ps.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ps.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ps.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ps):ps.fromBufferAttribute(r,t),ps.applyMatrix4(e.matrixWorld),this.expandByPoint(ps);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ms.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ms.copy(e.boundingBox)),ms.applyMatrix4(e.matrixWorld),this.union(ms)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ps),ps.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xs),Ss.subVectors(this.max,xs),hs.subVectors(e.a,xs),gs.subVectors(e.b,xs),_s.subVectors(e.c,xs),!Es(Ts,hs,gs,_s,Ss)))return!1;vs.subVectors(gs,hs),ys.subVectors(_s,gs),bs.subVectors(hs,_s);let t=[0,-vs.z,vs.y,0,-ys.z,ys.y,0,-bs.z,bs.y,vs.z,0,-vs.x,ys.z,0,-ys.x,bs.z,0,-bs.x,-vs.y,vs.x,0,-ys.y,ys.x,0,-bs.y,bs.x,0];return Es(t,hs,gs,_s,Ss)?(Cs.crossVectors(vs,ys),t=[Cs.x,Cs.y,Cs.z],Es(t,hs,gs,_s,Ss)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ps).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ps).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fs=[new V,new V,new V,new V,new V,new V,new V,new V],ps=new V,ms=new ds,hs=new V,gs=new V,_s=new V,vs=new V,ys=new V,bs=new V,xs=new V,Ss=new V,Cs=new V,ws=new V,Ts=[1,0,0,0,1,0,0,0,1];function Es(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ws.fromArray(e,a);let o=i.x*Math.abs(ws.x)+i.y*Math.abs(ws.y)+i.z*Math.abs(ws.z),s=t.dot(ws),c=n.dot(ws),l=r.dot(ws);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ec=new V,tc=new B,nc=0,rc=class extends ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=br,this.updateRanges=[],this.gpuType=L,this.version=0,this._normalizationScale=e===void 0?void 0:di(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tc.fromBufferAttribute(this,t),tc.applyMatrix3(e),this.setXY(t,tc.x,tc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ec.fromBufferAttribute(this,t),ec.applyMatrix3(e),this.setXYZ(t,ec.x,ec.y,ec.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ec.fromBufferAttribute(this,t),ec.applyMatrix4(e),this.setXYZ(t,ec.x,ec.y,ec.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ec.fromBufferAttribute(this,t),ec.applyNormalMatrix(e),this.setXYZ(t,ec.x,ec.y,ec.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ec.fromBufferAttribute(this,t),ec.transformDirection(e),this.setXYZ(t,ec.x,ec.y,ec.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fi(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pi(e,this.array):Math.round(e*t)}},ic=class extends rc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ac=class extends rc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},oc=class extends rc{constructor(e,t,n){super(new Float32Array(e),t,n)}},sc=new ds,cc=new V,lc=new V,uc=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?sc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cc.subVectors(e,this.center);let t=cc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(cc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cc.copy(e.center).add(lc)),this.expandByPoint(cc.copy(e.center).sub(lc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dc=0,fc=new ua,pc=new po,mc=new V,hc=new ds,gc=new ds,_c=new V,vc=new V,yc=new V,bc=class e extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dc++}),this.uuid=oi(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ac:ic)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fc.makeRotationFromQuaternion(e),this.applyMatrix4(fc),this}rotateX(e){return fc.makeRotationX(e),this.applyMatrix4(fc),this}rotateY(e){return fc.makeRotationY(e),this.applyMatrix4(fc),this}rotateZ(e){return fc.makeRotationZ(e),this.applyMatrix4(fc),this}translate(e,t,n){return fc.makeTranslation(e,t,n),this.applyMatrix4(fc),this}scale(e,t,n){return fc.makeScale(e,t,n),this.applyMatrix4(fc),this}lookAt(e){return pc.lookAt(e),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mc).negate(),this.translate(mc.x,mc.y,mc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new oc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hc.setFromBufferAttribute(n),this.morphTargetsRelative?(vc.addVectors(this.boundingBox.min,hc.min),yc.addVectors(this.boundingBox.max,hc.max),this.boundingBox.expandByPoint(vc),this.boundingBox.expandByPoint(yc)):(this.boundingBox.expandByPoint(hc.min),this.boundingBox.expandByPoint(hc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(hc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gc.setFromBufferAttribute(n),this.morphTargetsRelative?(vc.addVectors(hc.min,gc.min),yc.addVectors(hc.max,gc.max),hc.expandByPoint(vc),hc.expandByPoint(yc)):(hc.expandByPoint(gc.min),hc.expandByPoint(gc.max))}hc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_c.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_c));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_c.fromBufferAttribute(a,t),o&&(mc.fromBufferAttribute(e,t),_c.add(mc)),r=Math.max(r,n.distanceToSquared(_c))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new rc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new rc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_c.fromBufferAttribute(e,t),_c.normalize(),e.setXYZ(t,_c.x,_c.y,_c.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new rc(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xc=new V,Sc=new V,Cc=new H,wc=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xc.subVectors(n,t).cross(Sc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cc.getNormalMatrix(e),r=this.coplanarPoint(xc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tc=0,Ec=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tc++}),this.uuid=oi(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},el=new V,tl=new V,nl=new V,rl=new V,il=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,el)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=el.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(el.copy(this.origin).addScaledVector(this.direction,t),el.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){tl.copy(e).add(t).multiplyScalar(.5),nl.copy(t).sub(e).normalize(),rl.copy(this.origin).sub(tl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(nl),o=rl.dot(this.direction),s=-rl.dot(nl),c=rl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(tl).addScaledVector(nl,d),f}intersectSphere(e,t){if(e.radius<0)return null;el.subVectors(e.center,this.origin);let n=el.dot(this.direction),r=el.dot(el)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,el)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,N=oe*ae-se*ie;if(r){if(ue<0||de<0||N<0)return null}else if((ue<0||de<0||N<0)&&(ue>0||de>0||N>0))return null;let fe=ue+de+N;if(fe===0)return null;let pe=re*(ue*D+de*A+N*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},al=class extends Ec{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ba,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ol=new ua,sl=new il,cl=new uc,ll=new V,ul=new V,dl=new V,fl=new V,pl=new V,ml=new V,hl=new V,gl=new B,_l=new B,vl=new B,yl=new aa,bl=new aa,xl=new V,Sl=new V,Cl=class extends po{constructor(e=new bc,t=new al){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){bl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(yl.fromBufferAttribute(a[e],t),o?bl.addScaledVector(yl,r):bl.addScaledVector(yl.sub(n),r))}n.add(bl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(i),sl.copy(e.ray).recast(e.near),cl.containsPoint(sl.origin)===!1&&(sl.intersectSphere(cl,ll)===null||sl.origin.distanceToSquared(ll)>(e.far-e.near)**2)||(ol.copy(i).invert(),sl.copy(e.ray).applyMatrix4(ol),(n.boundingBox===null||sl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,sl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=wl(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=wl(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=wl(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=wl(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function wl(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ul),e.getVertexAttribute(`position`,c,dl),e.getVertexAttribute(`position`,l,fl);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Sl.copy(s),Sl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Sl);return c<n.near||c>n.far?null:{distance:c,point:Sl.clone(),object:e}}(e,t,n,r,ul,dl,fl,xl);if(u){let t=new V;us.getBarycoord(xl,ul,dl,fl,t),i&&(e.getVertexAttribute(`uv`,s,gl),e.getVertexAttribute(`uv`,c,_l),e.getVertexAttribute(`uv`,l,vl),u.uv=new B().addScaledVector(gl,t.x).addScaledVector(_l,t.y).addScaledVector(vl,t.z)),a&&(e.getVertexAttribute(`uv1`,s,gl),e.getVertexAttribute(`uv1`,c,_l),e.getVertexAttribute(`uv1`,l,vl),u.uv1=new B().addScaledVector(gl,t.x).addScaledVector(_l,t.y).addScaledVector(vl,t.z)),o&&(e.getVertexAttribute(`normal`,s,pl),e.getVertexAttribute(`normal`,c,ml),e.getVertexAttribute(`normal`,l,hl),u.normal=new V().addScaledVector(pl,t.x).addScaledVector(ml,t.y).addScaledVector(hl,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};us.getNormal(ul,dl,fl,n.normal),u.face=n,u.barycoord=t}return u}var Tl=class extends ia{constructor(e=null,t=1,n=1,r,i,a,o,s,c=P,l=P,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},El=class extends rc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},eu=new ua,tu=new ua,nu=[],ru=new ds,iu=new ua,au=new Cl,ou=new uc,su=class extends Cl{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new El(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,iu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ds),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,eu),ru.copy(e.boundingBox).applyMatrix4(eu),this.boundingBox.union(ru)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new uc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,eu),ou.copy(e.boundingSphere).applyMatrix4(eu),this.boundingSphere.union(ou)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(au.geometry=this.geometry,au.material=this.material,au.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ou.copy(this.boundingSphere),ou.applyMatrix4(n),e.ray.intersectsSphere(ou)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,eu),tu.multiplyMatrices(n,eu),au.matrixWorld=tu,au.raycast(e,nu);for(let e=0,n=nu.length;e<n;e++){let n=nu[e];n.instanceId=i,n.object=this,t.push(n)}nu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new El(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tl(new Float32Array(r*this.count),r,this.count,yt,L));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cu=new uc,lu=new B(.5,.5),uu=new V,du=class{constructor(e=new wc,t=new wc,n=new wc,r=new wc,i=new wc,a=new wc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cu)}intersectsSprite(e){return cu.center.set(0,0,0),cu.radius=.7071067811865476+lu.distanceTo(e.center),cu.applyMatrix4(e.matrixWorld),this.intersectsSphere(cu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(uu.x=r.normal.x>0?e.max.x:e.min.x,uu.y=r.normal.y>0?e.max.y:e.min.y,uu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(uu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fu=new ua,pu=class e{constructor(){this.coordinateSystem=xr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new du),n[e].setFromProjectionMatrix(fu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new du),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},mu=class extends Ec{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hu=new ua,gu=new il,_u=new uc,vu=new V,yu=class extends po{constructor(e=new bc,t=new mu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_u.copy(n.boundingSphere),_u.applyMatrix4(r),_u.radius+=i,e.ray.intersectsSphere(_u)===!1)return;hu.copy(r).invert(),gu.copy(e.ray).applyMatrix4(hu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);vu.fromBufferAttribute(l,n),bu(vu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)vu.fromBufferAttribute(l,a),bu(vu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function bu(e,t,n,r,i,a,o){let s=gu.distanceSqToPoint(e);if(s<n){let n=new V;gu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var xu=class extends ia{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Su=class extends ia{constructor(e,t,n=st,r,i,a,o=P,s=P,c,l=_t,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ea(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cu=class extends Su{constructor(e,t=st,n=301,r,i,a=P,o=P,s,c=_t){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wu=class extends ia{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tu=class e extends bc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new oc(c,3)),this.setAttribute(`normal`,new oc(l,3)),this.setAttribute(`uv`,new oc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Eu=class e extends bc{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new oc(a,3)),this.setAttribute(`normal`,new oc(o,3)),this.setAttribute(`uv`,new oc(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ed=class e extends bc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new oc(u,3)),this.setAttribute(`normal`,new oc(d,3)),this.setAttribute(`uv`,new oc(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},td=class e extends ed{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nd=class e extends bc{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new oc(i,3)),this.setAttribute(`normal`,new oc(i.slice(),3)),this.setAttribute(`uv`,new oc(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},rd=class e extends nd{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},id=class e extends bc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new oc(p,3)),this.setAttribute(`normal`,new oc(m,3)),this.setAttribute(`uv`,new oc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ad=class e extends bc{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new oc(s,3)),this.setAttribute(`normal`,new oc(c,3)),this.setAttribute(`uv`,new oc(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},od=class e extends bc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new oc(p,3)),this.setAttribute(`normal`,new oc(m,3)),this.setAttribute(`uv`,new oc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},sd=class e extends bc{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new oc(c,3)),this.setAttribute(`normal`,new oc(l,3)),this.setAttribute(`uv`,new oc(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function cd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ud(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ud(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=cd(e[n]);for(let e in r)t[e]=r[e]}return t}function ud(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function dd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xi.workingColorSpace}var fd={clone:cd,merge:n},pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hd=class extends Ec{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cd(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new aa().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ua().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gd=class extends hd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},_d=class extends Ec{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ba,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vd=class extends Ec{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yd=class extends Ec{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function xd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Sd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Cd=class extends Sd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dr,endingEnd:dr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case fr:i=e,o=2*t-n;break;case pr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case fr:a=e,s=2*n-t;break;case pr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},wd=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Td=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ed=class extends Sd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=nf(n,t,g,y,r);i[p]=ef(x,o,_,b,m)}return i}};function ef(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function tf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function nf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ef(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=tf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var rf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=bd(t,this.TimeBufferType),this.values=bd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bd(e.times,Array),values:bd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),xd(e.settings)&&(n.settings={inTangents:bd(e.settings.inTangents,Array),outTangents:bd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ed(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sr:t=this.InterpolantFactoryMethodDiscrete;break;case cr:t=this.InterpolantFactoryMethodLinear;break;case lr:t=this.InterpolantFactoryMethodSmooth;break;case ur:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return cr;case this.InterpolantFactoryMethodSmooth:return lr;case this.InterpolantFactoryMethodBezier:return ur}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;xd(this.settings)&&(af(this.settings.inTangents,e),af(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;xd(this.settings)&&(of(this.settings.inTangents,e),of(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,xd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function af(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function of(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}rf.prototype.ValueTypeName=``,rf.prototype.TimeBufferType=Float32Array,rf.prototype.ValueBufferType=Float32Array,rf.prototype.DefaultInterpolation=cr;var r=class extends rf{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=sr,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var sf=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}};sf.prototype.ValueTypeName=`color`;var cf=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}};cf.prototype.ValueTypeName=`number`;var lf=class extends Sd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hi.slerpFlat(i,0,a,c-o,a,c,s);return i}},uf=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new lf(this.times,this.values,this.getValueSize(),e)}};uf.prototype.ValueTypeName=`quaternion`,uf.prototype.InterpolantFactoryMethodSmooth=void 0;var df=class extends rf{constructor(e,t,n){super(e,t,n)}};df.prototype.ValueTypeName=`string`,df.prototype.ValueBufferType=Array,df.prototype.DefaultInterpolation=sr,df.prototype.InterpolantFactoryMethodLinear=void 0,df.prototype.InterpolantFactoryMethodSmooth=void 0;var ff=class extends rf{constructor(e,t,n,r){super(e,t,n,r)}};ff.prototype.ValueTypeName=`vector`;var pf=class extends po{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},mf=class extends pf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(po.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hf=new ua,gf=new V,_f=new V,vf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=it,this.map=null,this.mapPass=null,this.matrix=new ua,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new du,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new aa(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(gf),_f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_f),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){hf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(hf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yf=new V,bf=new hi,xf=new V,Sf=class extends po{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ua,this.projectionMatrix=new ua,this.projectionMatrixInverse=new ua,this.coordinateSystem=xr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yf,bf,xf),xf.x===1&&xf.y===1&&xf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yf,bf,xf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(yf,bf,xf),xf.x===1&&xf.y===1&&xf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yf,bf,xf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Cf=new V,wf=new B,Tf=new B,Ef=class extends Sf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ai*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ii*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ai*2*Math.atan(Math.tan(ii*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cf.x,Cf.y).multiplyScalar(-e/Cf.z),Cf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cf.x,Cf.y).multiplyScalar(-e/Cf.z)}getViewSize(e,t){return this.getViewBounds(e,wf,Tf),t.subVectors(Tf,wf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ii*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ep=class extends vf{constructor(){super(new Ef(90,1,.5,500)),this.isPointLightShadow=!0}},tp=class extends pf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ep}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},np=class extends Sf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rp=class extends vf{constructor(){super(new np(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ip=class extends pf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(po.DEFAULT_UP),this.updateMatrix(),this.target=new po,this.shadow=new rp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ap=-90,op=1,sp=class extends po{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ef(ap,op,e,t);r.layers=this.layers,this.add(r);let i=new Ef(ap,op,e,t);i.layers=this.layers,this.add(i);let a=new Ef(ap,op,e,t);a.layers=this.layers,this.add(a);let o=new Ef(ap,op,e,t);o.layers=this.layers,this.add(o);let s=new Ef(ap,op,e,t);s.layers=this.layers,this.add(s);let c=new Ef(ap,op,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cp=class extends Ef{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lp=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=up.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function up(){this._document.hidden===!1&&this.reset()}var dp=RegExp(`[\\[\\]\\.:\\/]`,`g`),fp=`[^\\[\\]\\.:\\/]`,pp=`((?:WC+[\\/:])*)`.replace(`WC`,fp),mp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,fp),hp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,fp),gp=RegExp(`^`+pp+`([^\\[\\]:\\/]+)?`+mp+hp+`$`),_p=[`material`,`materials`,`bones`,`map`],vp=[`__proto__`,`constructor`,`prototype`],yp=class{constructor(e,t,n){let r=n||bp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(dp,``)}static parseTrackName(e){let t=gp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_p.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(vp.includes(r)||vp.includes(n.objectIndex)||vp.includes(i)||vp.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bp.Composite=yp,bp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},bp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},bp.prototype.GetterByBindingType=[bp.prototype._getValue_direct,bp.prototype._getValue_array,bp.prototype._getValue_arrayElement,bp.prototype._getValue_toArray],bp.prototype.SetterByBindingTypeAndVersioning=[[bp.prototype._setValue_direct,bp.prototype._setValue_direct_setNeedsUpdate,bp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bp.prototype._setValue_array,bp.prototype._setValue_array_setNeedsUpdate,bp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bp.prototype._setValue_arrayElement,bp.prototype._setValue_arrayElement_setNeedsUpdate,bp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bp.prototype._setValue_fromArray,bp.prototype._setValue_fromArray_setNeedsUpdate,bp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xp=new ua,Sp=class{constructor(e,t,n=0,r=1/0){this.ray=new il(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new xa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return xp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xp),this}intersectObject(e,t=!0,n=[]){return wp(e,this,n,t),n.sort(Cp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)wp(e[r],this,n,t);return n.sort(Cp),n}};function Cp(e,t){return e.distance-t.distance}function wp(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)wp(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Tp=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),Ep=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&R(`DataUtils.toHalfFloat(): Value out of range.`),e=si(e,-65504,65504),Tp.floatView[0]=e;let t=Tp.uint32View[0],n=t>>23&511;return Tp.baseTable[n]+((t&8388607)>>Tp.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return Tp.uint32View[0]=Tp.mantissaTable[Tp.offsetTable[t]+(e&1023)]+Tp.exponentTable[t],Tp.floatView[0]}(e)}};function em(e,t,n,r){let i=function(e){switch(e){case it:case F:return{byteLength:1,components:1};case ot:case at:case ct:return{byteLength:2,components:1};case lt:case ut:return{byteLength:2,components:4};case st:case I:case L:return{byteLength:4,components:1};case ft:case pt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case mt:return e*t;case yt:case bt:return e*t/i.components*i.byteLength;case xt:case St:return e*t*2/i.components*i.byteLength;case ht:return e*t*3/i.components*i.byteLength;case gt:case Ct:return e*t*4/i.components*i.byteLength;case wt:case Tt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Et:case en:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nn:case an:return Math.max(e,16)*Math.max(t,8)/4;case tn:case rn:return Math.max(e,8)*Math.max(t,8)/2;case on:case sn:case ln:case un:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case cn:case dn:case fn:case pn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case hn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case gn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _n:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case vn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case yn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case bn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Sn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Cn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case wn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Tn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case En:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case er:case tr:case nr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rr:case ir:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ar:case or:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function tm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function nm(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var rm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},im=class extends sa{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Tu(5,5,5),i=new hd({name:`CubemapFromEquirect`,uniforms:cd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Cl(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=tt),new sp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},am=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new sp(1,10,null),this._boxMesh=new Cl(new Tu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=lm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function om(e,t,n){return new im(e,{minFilter:rt,generateMipmaps:t,type:ct,colorSpace:gr,depthBuffer:n})}function sm(e,t,n){return new hd({name:e,uniforms:t,vertexShader:rm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function cm(e){return sm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function lm(e){return sm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var um=256,dm=256,fm=512,pm=class{constructor(e){this._cubeMapGenerator=new am(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ui(6/i),16),um),o=Math.min(2*a,dm),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=om(a,!1,!1),n.texture.minFilter=tt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=sm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ui(n),dm),fm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=om(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},G={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},mm={basic:{uniforms:n([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:rm.meshbasic_vert,fragmentShader:rm.meshbasic_frag},lambert:{uniforms:n([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:rm.meshlambert_vert,fragmentShader:rm.meshlambert_frag},phong:{uniforms:n([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rm.meshphong_vert,fragmentShader:rm.meshphong_frag},standard:{uniforms:n([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rm.meshphysical_vert,fragmentShader:rm.meshphysical_frag},toon:{uniforms:n([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new U(0)}}]),vertexShader:rm.meshtoon_vert,fragmentShader:rm.meshtoon_frag},matcap:{uniforms:n([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:rm.meshmatcap_vert,fragmentShader:rm.meshmatcap_frag},points:{uniforms:n([G.points,G.fog]),vertexShader:rm.points_vert,fragmentShader:rm.points_frag},dashed:{uniforms:n([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rm.linedashed_vert,fragmentShader:rm.linedashed_frag},depth:{uniforms:n([G.common,G.displacementmap]),vertexShader:rm.depth_vert,fragmentShader:rm.depth_frag},normal:{uniforms:n([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:rm.meshnormal_vert,fragmentShader:rm.meshnormal_frag},sprite:{uniforms:n([G.sprite,G.fog]),vertexShader:rm.sprite_vert,fragmentShader:rm.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rm.background_vert,fragmentShader:rm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:rm.backgroundCube_vert,fragmentShader:rm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rm.cube_vert,fragmentShader:rm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rm.equirect_vert,fragmentShader:rm.equirect_frag},distance:{uniforms:n([G.common,G.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rm.distance_vert,fragmentShader:rm.distance_frag},shadow:{uniforms:n([G.lights,G.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:rm.shadow_vert,fragmentShader:rm.shadow_frag}};mm.physical={uniforms:n([mm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:rm.meshphysical_vert,fragmentShader:rm.meshphysical_frag};var hm={r:0,b:0,g:0},gm=new ua,_m=new H;_m.set(-1,0,0,0,1,0,0,0,1);function vm(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new pm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(hm,dd(e)),n.buffers.color.setClear(hm.r,hm.g,hm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Cl(new Tu(1,1,1),new hd({name:`BackgroundCubeMaterial`,uniforms:cd(mm.backgroundCube.uniforms),vertexShader:mm.backgroundCube.vertexShader,fragmentShader:mm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_m),l.material.toneMapped=xi.getTransfer(i.colorSpace)!==vr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Cl(new id(2,2),new hd({name:`BackgroundMaterial`,uniforms:cd(mm.background.uniforms),vertexShader:mm.background.vertexShader,fragmentShader:mm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xi.getTransfer(i.colorSpace)!==vr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ym(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function bm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function xm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Sm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wc,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Cm=256,wm=3,Tm=20,Em=256,eh=16,th=3,nh=new V,rh=new U,ih=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new am(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=nh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(rh));let h=new sp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cm,ui(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Cm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=om(e,!1,!1),n=Math.log2(e)-wm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=om(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Em}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=sm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/eh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-th)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Em*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ah(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ih(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ih(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new im(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function oh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Er(`WebGLRenderer: `+e+` extension not supported.`),t}}}function sh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ac:ic)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ch(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function lh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function uh(e,t,n){let r=new WeakMap,i=new aa;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ca(h,p,m,u);g.type=L,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function dh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var fh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ph(e,t,n,r,i,a){let o=new sa(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new bc;u.setAttribute(`position`,new oc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new oc([0,2,0,0,2,0],2));let d=new gd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Cl(u,d),p=new np(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new sa(t,n,{type:ct,depthBuffer:!1,stencilBuffer:!1}),c=new sa(t,n,{type:ct,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Su(t,n),a===!0&&(l.format=vt,l.type=dt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xi.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=fh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var mh=new ia,hh=new Su(1,1),gh=new Cu(1),_h=new ca,vh=new la,yh=new xu,bh=[],xh=[],Sh=new Float32Array(16),Ch=new Float32Array(9),wh=new Float32Array(4);function Th(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=bh[i];if(a===void 0&&(a=new Float32Array(i),bh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Eh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function eg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function tg(e,t){let n=xh[t];n===void 0&&(n=new Int32Array(t),xh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ng(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Eh(n,t))return;e.uniform2fv(this.addr,t),eg(n,t)}}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Eh(n,t))return;e.uniform3fv(this.addr,t),eg(n,t)}}function ag(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Eh(n,t))return;e.uniform4fv(this.addr,t),eg(n,t)}}function og(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Eh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),eg(n,t)}else{if(Eh(n,r))return;wh.set(r),e.uniformMatrix2fv(this.addr,!1,wh),eg(n,r)}}function sg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Eh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),eg(n,t)}else{if(Eh(n,r))return;Ch.set(r),e.uniformMatrix3fv(this.addr,!1,Ch),eg(n,r)}}function cg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Eh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),eg(n,t)}else{if(Eh(n,r))return;Sh.set(r),e.uniformMatrix4fv(this.addr,!1,Sh),eg(n,r)}}function lg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Eh(n,t))return;e.uniform2iv(this.addr,t),eg(n,t)}}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Eh(n,t))return;e.uniform3iv(this.addr,t),eg(n,t)}}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Eh(n,t))return;e.uniform4iv(this.addr,t),eg(n,t)}}function pg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Eh(n,t))return;e.uniform2uiv(this.addr,t),eg(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Eh(n,t))return;e.uniform3uiv(this.addr,t),eg(n,t)}}function gg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Eh(n,t))return;e.uniform4uiv(this.addr,t),eg(n,t)}}function _g(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function vg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?_g(hh):mh,n.setTexture2D(t||a,i)}function yg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||vh,i)}function bg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?_g(gh):yh,n.setTextureCube(t||a,i)}function xg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_h,i)}function Sg(e,t){e.uniform1fv(this.addr,t)}function Cg(e,t){let n=Th(t,this.size,2);e.uniform2fv(this.addr,n)}function wg(e,t){let n=Th(t,this.size,3);e.uniform3fv(this.addr,n)}function Tg(e,t){let n=Th(t,this.size,4);e.uniform4fv(this.addr,n)}function Eg(e,t){let n=Th(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function e_(e,t){let n=Th(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function t_(e,t){let n=Th(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function n_(e,t){e.uniform1iv(this.addr,t)}function r_(e,t){e.uniform2iv(this.addr,t)}function i_(e,t){e.uniform3iv(this.addr,t)}function a_(e,t){e.uniform4iv(this.addr,t)}function o_(e,t){e.uniform1uiv(this.addr,t)}function s_(e,t){e.uniform2uiv(this.addr,t)}function c_(e,t){e.uniform3uiv(this.addr,t)}function l_(e,t){e.uniform4uiv(this.addr,t)}function u_(e,t,n){let r=this.cache,i=t.length,a=tg(n,i),o;Eh(r,a)||(e.uniform1iv(this.addr,a),eg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?_g(hh):mh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function d_(e,t,n){let r=this.cache,i=t.length,a=tg(n,i);Eh(r,a)||(e.uniform1iv(this.addr,a),eg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||vh,a[e])}function f_(e,t,n){let r=this.cache,i=t.length,a=tg(n,i),o;Eh(r,a)||(e.uniform1iv(this.addr,a),eg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?_g(gh):yh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function p_(e,t,n){let r=this.cache,i=t.length,a=tg(n,i);Eh(r,a)||(e.uniform1iv(this.addr,a),eg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_h,a[e])}var m_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return ng;case 35664:return rg;case 35665:return ig;case 35666:return ag;case 35674:return og;case 35675:return sg;case 35676:return cg;case 5124:case 35670:return lg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return hg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return xg}}(t.type)}},h_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Sg;case 35664:return Cg;case 35665:return wg;case 35666:return Tg;case 35674:return Eg;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return r_;case 35668:case 35672:return i_;case 35669:case 35673:return a_;case 5125:return o_;case 36294:return s_;case 36295:return c_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}(t.type)}},g_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},__=/(\w+)(\])?(\[|\.)?/g;function v_(e,t){e.seq.push(t),e.map[t.id]=t}function y_(e,t,n){let r=e.name,i=r.length;for(__.lastIndex=0;;){let a=__.exec(r),o=__.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){v_(n,l===void 0?new m_(s,e,t):new h_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new g_(s),v_(n,e)),n=e}}}var b_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);y_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function x_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var S_=37297,C_=0,w_=new H;function T_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var E_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},e1=new V;function t1(e){return e!==``}function n1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function r1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i1=/^[ \t]*#include +<([\w\d./]+)>/gm;function a1(e){return e.replace(i1,o1)}function o1(e,t){let n=rm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return a1(n)}var s1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function c1(e){return e.replace(s1,l1)}function l1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function u1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var d1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},f1={302:`ENVMAP_MODE_REFRACTION`},p1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function m1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return d1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:f1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:p1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(t1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(t1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(t1).join(`
`)).length>0&&(g+=`
`)):(h=[u1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(t1).join(`
`),g=[u1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:rm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=E_[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,rm.colorspace_pars_fragment,function(e,t){let n=function(e){xi._getMatrix(w_,xi.workingColorSpace,e);let t=`mat3( ${w_.elements.map(e=>e.toFixed(4))} )`;switch(xi.getTransfer(e)){case _r:return[t,`LinearTransferOETF`];case vr:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(xi.getLuminanceCoefficients(e1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${e1.x.toFixed(4)}, ${e1.y.toFixed(4)}, ${e1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(t1).join(`
`)),o=a1(o),o=n1(o,n),o=r1(o,n),s=a1(s),s=n1(s,n),s=r1(s,n),o=c1(o),s=c1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=x_(i,i.VERTEX_SHADER,v),x=x_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=T_(i,b,`vertex`),n=T_(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new b_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,S_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=C_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var h1=0,g1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _1(e),t.set(e,n)),n}},_1=class{constructor(e){this.id=h1++,this.code=e,this.usedTimes=0}};function v1(e,t,n,r,i,a){let o=new xa,s=new g1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=mm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,N=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,P=ve&&!!i.iridescenceMap,Ee=ve&&!!i.iridescenceThicknessMap,et=ye&&!!i.sheenColorMap,tt=ye&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,F=be&&!!i.transmissionMap,at=be&&!!i.thicknessMap,ot=!!i.gradientMap,I=!!i.alphaMap,st=i.alphaTest>0,L=!!i.alphaHash,ct=!!i.extensions,lt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(lt=e.toneMapping);let ut=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,dt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xi.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?ut.length-1:null,envMapSize:ae?ut[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:N,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:P,iridescenceThicknessMap:Ee,sheen:ye,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:be,transmissionMap:F,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:I,alphaTest:st,alphaHash:L,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:N&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:P&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:F&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:I&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||I),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&xi.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&xi.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return dt.vertexUv1s=c.has(1),dt.vertexUv2s=c.has(2),dt.vertexUv3s=c.has(3),c.clear(),dt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=mm[t];n=fd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new m1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function y1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function b1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function x1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||b1),r.length>1&&r.sort(t||x1),i.length>1&&i.sort(t||x1)}}}function C1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new S1,e.set(t,[i])):n>=r.length?(i=new S1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function w1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var T1=0;function E1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function e0(e){let t=new w1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new ua,o=new ua;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(E1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=T1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function t0(e){let t=new e0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function n0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new t0(e),t.set(n,[a])):r>=i.length?(a=new t0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var r0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,a0=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],o0=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],s0=new ua,c0=new V,l0=new V;function u0(e,t,n){let r=new du,i=new B,a=new B,o=new aa,s=new vd,c=new yd,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new hd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:r0,fragmentShader:i0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new bc;m.setAttribute(`position`,new rc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Cl(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new sa(i.x,i.y,{format:xt,type:ct,minFilter:tt,magFilter:tt,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Su(i.x,i.y,L),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=_t,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=P,d.map.depthTexture.magFilter=P}else l.isPointLight?(d.map=new im(i.x),d.map.depthTexture=new Cu(i.x,st)):(d.map=new sa(i.x,i.y),d.map.depthTexture=new Su(i.x,i.y,st)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=_t,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=tt,d.map.depthTexture.magFilter=tt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=P,d.map.depthTexture.magFilter=P);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),c0.setFromMatrixPosition(l.matrixWorld),e.position.copy(c0),l0.copy(e.position),l0.add(a0[t]),e.up.copy(o0[t]),e.lookAt(l0),e.updateMatrixWorld(),n.makeTranslation(-c0.x,-c0.y,-c0.z),s0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(s0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new sa(i.x,i.y,{format:xt,type:ct}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function d0(e,t){let n=new function(){let t=!1,n=new aa,r=null,i=new aa(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ei[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new aa().fromArray(ne),ae=new aa().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),ce(e.CULL_FACE),N(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function N(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:N,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?N(0):N(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function f0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Sr(`canvas`)}function v(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_r:xi.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=xi.getPrimaries(xi.workingColorSpace),r=o.colorSpace===``?null:xi.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=he(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ae(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===vt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[Ce]:e.REPEAT,[we]:e.CLAMP_TO_EDGE,[Te]:e.MIRRORED_REPEAT},re={[P]:e.NEAREST,[Ee]:e.NEAREST_MIPMAP_NEAREST,[et]:e.NEAREST_MIPMAP_LINEAR,[tt]:e.LINEAR,[nt]:e.LINEAR_MIPMAP_NEAREST,[rt]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Er(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=P,s=s!==1003&&s!==1006&&a.mipmaps.length>0?Ee:P),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=xi.getPrimaries(xi.workingColorSpace),r=o.colorSpace===``?null:xi.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=he(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===vt,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=se(n.start,r.width,4),c=se(t.start,r.width,4);n.start<=i+1&&a===c&&se(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=em(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=em(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ge(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ge(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function de(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function N(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)de(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?de(i.__webglFramebuffer[0],t,0):de(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ue(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ue(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xi.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&le(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&N(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ue(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)le(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),le(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)le(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else le(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&N(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=N,this.setupFrameBufferTexture=le,this.useMultisampledRTT=me,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function p0(e,t){return{convert:function(n,r=``){let i,a=xi.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var m0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h0=`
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

}`,g0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hd({vertexShader:m0,fragmentShader:h0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Cl(new id(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_0=class extends ti{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new g0,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=null,T=new Ef;T.viewport=new aa;let E=new Ef;E.viewport=new aa;let D=[T,E],O=new cp,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new go,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new go,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new go,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?vt:_t,a=_.stencil?dt:st);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new sa(d.textureWidth,d.textureHeight,{format:gt,type:it,depthTexture:new Su(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new sa(f.framebufferWidth,f.framebufferHeight,{format:gt,type:it,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ai*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new tm;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Ef,o.layers.enable(n),o.viewport=new aa,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new wu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},v0=new ua,y0=new H;y0.set(-1,0,0,0,1,0,0,0,1);function b0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(v0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(y0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,dd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function x0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var S0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),C0=null,w0=class{constructor(e={}){let{canvas:t=function(){let e=Sr(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=it}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Ct,St,bt]),g=new Set([it,st,ot,dt,lt,ut]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=hr;let j=0,ee=0,M=null,te=-1,ne=null,re=new aa,ie=new aa,ae=null,oe=new U(0),se=0,ce=t.width,le=t.height,ue=1,de=null,N=null,fe=new aa(0,0,ce,le),pe=new aa(0,0,ce,le),me=!1,he=new du,ge=new pu,_e=!1,ve=!1,ye=new ua,be=new V,xe=new aa,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Te(){return M===null?ue:1}let P=n;function Ee(e,n){return t.getContext(e,n)}let et,nt,F,at,I,L,ft,pt,mt,ht,gt,_t,vt,yt,wt,Tt,Et,en,tn,nn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),P===null){let t=`webgl2`;if((P=Ee(t,e))===null)throw Ee(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),z(`WebGLRenderer: `+e.message),e}function sn(){et=new oh(P),et.init(),rn=new p0(P,et),nt=new xm(P,et,e,rn),F=new d0(P,et),nt.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),at=new lh(P),I=new y1,L=new f0(P,et,F,I,nt,rn,at),ft=new ah(T),pt=new nm(P),an=new ym(P,pt),mt=new sh(P,pt,at,an),ht=new dh(P,mt,pt,an,at),en=new uh(P,nt,L),wt=new Sm(I),gt=new v1(T,ft,et,nt,an,wt),_t=new b0(T,I),vt=new C1,yt=new n0(et),Et=new vm(T,ft,F,ht,p,s),Tt=new u0(T,ht,nt),on=new x0(P,at,nt,F),tn=new bm(P,et,at),nn=new ch(P,et,at),at.programs=gt.programs,T.capabilities=nt,T.extensions=et,T.properties=I,T.renderLists=vt,T.shadowMap=Tt,T.state=F,T.info=at}m!==1009&&(w=new ph(m,t.width,t.height,o,r,i));let cn=new _0(T,P);function ln(e){e.preventDefault(),wr(`WebGLRenderer: Context Lost.`),E=!0}function un(){wr(`WebGLRenderer: Context Restored.`),E=!1;let e=at.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;sn(),at.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function dn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){gt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&gt.releaseShaderCache(e)})(e),I.remove(e)}(t)}function pn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wn(e,t,r),e.side=0,e.needsUpdate=!0,wn(e,t,r),e.side=2):wn(e,t,r)}this.xr=cn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=et.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=et.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&e!==ue&&(ue=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){cn.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*ue,le*ue).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),F.viewport(re.copy(fe).multiplyScalar(Te()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.scissor(ie.copy(pe).multiplyScalar(Te()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){F.setScissorTest(me=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){N=e},this.getClearColor=function(e){return e.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Et.getClearColor(),r=Et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),w!==null&&w.dispose(),Et.dispose(),vt.dispose(),yt.dispose(),L.dispose(),I.dispose(),ft.dispose(),ht.dispose(),mt.dispose(),an.dispose(),on.dispose(),gt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,hn),cn.removeEventListener(`sessionend`,gn),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=Se),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:xi.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ft.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==ne)){let t=e===ne&&r.id===te;wt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Cn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):wn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),nt.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,L),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,L),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,L),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,L)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,L),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,L),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&en.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(C0===null&&(C0=new Tl(S0,16,16,xt,ct),C0.name=`DFG_LUT`,C0.minFilter=tt,C0.magFilter=tt,C0.wrapS=we,C0.wrapT=we,C0.generateMipmaps=!1,C0.needsUpdate=!0),C0)),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&_t.refreshFogUniforms(j,a),_t.refreshMaterialUniforms(j,r,ue,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}b_.upload(P,Tn(v),j,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(b_.upload(P,Tn(v),j,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,w),on.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=mt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;an.setup(i,r,s,n,c);let h,g=tn;if(c!==null&&(h=pt.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Te()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Te()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(et.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=yt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,(_e=wt.init(this.clippingPlanes,ve))===!0&&wt.setGlobalState(this.clippingPlanes,t),D!==null&&Tt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}et.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new tm;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=ht.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&wt.setGlobalState(T.clippingPlanes,n),r&&F.viewport(re.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=et.has(`EXT_color_buffer_half_float`)||et.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new sa(1,1,{generateMipmaps:!0,type:e?ct:it,minFilter:rt,samples:Math.max(4,nt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xi.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&Et.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&wt.setGlobalState(T.clippingPlanes,r),xn(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),et.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wn(e,t,n){t.isScene!==!0&&(t=Se);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=gt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=gt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=gt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=gt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=b_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=nt.textureFormatReadable(e.format),t.__typeReadable=nt.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,cn.setAnimationLoop(e),e===null?_n.stop():_n.start()},cn.addEventListener(`sessionstart`,hn),cn.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=yt.get(e,C.length),x.init(t),x.state.textureUnits=L.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,xr,t.reversedDepth),ve=this.localClippingEnabled,_e=wt.init(this.clippingPlanes,ve),b=vt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,T.sortObjects)}vn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,N),(Ce=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Et.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&wt.beginShadows();let i=x.state.shadowsArray;if(Tt.render(i,e,t),_e===!0&&wt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);Ce&&Et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(b,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),Ce&&Et.render(e),yn(b,e,t)}M!==null&&ee===0&&(L.updateMultisampleRenderTarget(M),L.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),an.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],L.setTextureUnits(x.state.textureUnits),_e===!0&&wt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,F.viewport(re),F.scissor(ie),F.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(fe).multiplyScalar(ue).round(),ie.copy(pe).multiplyScalar(ue).round(),ae=me;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(re),F.scissor(ie),F.setScissorTest(ae),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=er(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=er(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,F.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xi._getDrawingBufferColorSpace(e),t.unpackColorSpace=xi._getUnpackColorSpace()}},T0={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},E0=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},ev=new np(-1,1,1,-1,0,1),tv=new class extends bc{constructor(){super(),this.setAttribute(`position`,new oc([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new oc([0,2,0,0,2,0],2))}},nv=class{constructor(e){this._mesh=new Cl(tv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ev)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},rv=class extends E0{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof hd?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=fd.clone(e.uniforms),this.material=new hd({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new nv(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},iv=class extends E0{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},av=class extends E0{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},ov=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new sa(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ct}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new rv(T0),this.copyPass.material.blending=0,this.timer=new lp}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}iv!==void 0&&(r instanceof iv?n=!0:r instanceof av&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},sv=class extends E0{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new U}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},cv={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},lv=class extends E0{constructor(){super(),this.isOutputPass=!0,this.uniforms=fd.clone(cv.uniforms),this.material=new gd({name:cv.name,uniforms:this.uniforms,vertexShader:cv.vertexShader,fragmentShader:cv.fragmentShader}),this._fsQuad=new nv(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xi.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},uv={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},dv=class e extends E0{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new U(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new sa(i,a,{type:ct,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new sa(i,a,{type:ct,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new sa(i,a,{type:ct,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=uv;this.highPassUniforms=fd.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new hd({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=fd.clone(T0.uniforms),this.blendMaterial=new hd({uniforms:this.copyUniforms,vertexShader:T0.vertexShader,fragmentShader:T0.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new U,this._oldClearAlpha=1,this._basic=new al,this._fsQuad=new nv(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new hd({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new hd({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};dv.BlurDirectionX=new B(1,0),dv.BlurDirectionY=new B(0,1);var K=(e,t)=>Array.from({length:e},(n,r)=>t(r/e*Math.PI*2,r)).flat(),{cos:q,sin:J,PI:fv}=Math,pv=[1,1,1],mv=[0,0,0],Y=(e,t,n,r,i,a=mv,o=0,s=8)=>[`cyl`,[e,t,n,s],r,i,a,pv,o],hv=(e,t,n,r=pv,i=0)=>[`ball`,[e],t,n,mv,r,i],gv=(e,t,n,r=pv,i=0,a=mv)=>[`dome`,[e],t,n,a,r,i],_v=(e,t,n,r=pv,i=mv)=>[`rock`,[e],t,n,i,r],vv=(e,t,n,r,i,a,o=pv,s=0)=>[`leaves`,[e,t,n,r],i,a,mv,o,s],yv=(e,t,n,r,i,a=mv,o=0)=>[`blade`,[e,t,n],r,i,a,pv,o],bv=(e,t=5,n=.34)=>K(t,t=>[Y(.05,.13,.7,[q(t)*n,.08,J(t)*n],e,[J(t)*-1.15,0,q(t)*1.15],0,6)]),xv=(e,t)=>[Y(.22,.38,.4,[0,.15,0],e),Y(.2,.2,.03,[0,.36,0],t),...bv(e)],Sv=(e,t,n,r,i=.14,a=.4,o=0)=>K(e,(e,s)=>[yv(t,n*(.7+s%4*.17),a+s%3*.15,[q(e)*i*(.4+s%3*.3),0,J(e)*i*(.4+s%3*.3)],r[s%r.length],[0,-e+1.57,0],o)]),Cv=(e,t,n,r=.35)=>[[vv(.58,170,.13,11,[0,.4,0],e,[1.1,.78,1.1]),vv(.36,80,.12,12,[.38,.3,.2],t),...K(10,(e,t)=>[hv(.075,[q(e)*(.46+t%2*.1),.34+t%3*.16,J(e)*(.46+t%2*.1)],n,pv,r)])],[vv(.54,130,.13,11,[0,.34,0],e,[1.05,.68,1.05]),vv(.32,60,.12,12,[.36,.27,.2],t)]],wv=(e,t,n,r,i)=>[Y(r*.13,r*.24,n,[e+i*.5,n/2,t],`#b9b2e6`,[0,0,-i/n]),gv(r,[e+i,n-.08,t],`#4a3fae`,[1,.72,1],.08),Y(r*.94,r*.2,r*.22,[e+i,n-.12,t],`#79e6ff`,mv,.8,14),...K(6,(a,o)=>[hv(r*.09,[e+i+q(a)*r*.62,n+r*(.44-o%2*.1),t+J(a)*r*.62],`#a5f3ff`,[1,.6,1],1.4)])],Tv={bellwood:{ui:`#6fc79b`,map:[44,98,74],sky:`#9cc9ae`,fog:[26,74],sun:`#fff0c4`,mist:.06,tone:[.93,1.05,.96],mote:{c:`#ffc46b`,day:.5,fall:.5,size:.12},boulder:[_v(.85,[0,.4,0],`#55655e`,[1.15,.85,1],[.3,.5,0]),_v(.45,[.65,.2,.35],`#4b5a55`),vv(.7,130,.1,21,[-.05,.72,0],`#4f8a52`,[1.1,.42,1]),gv(.12,[.5,.5,.5],`#e8743f`),Y(.03,.04,.16,[.5,.42,.5],`#f3e3c3`)],bush:Cv(`#2f6d4f`,`#47865a`,`#ff4f6d`)},meadow:{ui:`#f0cf5a`,map:[196,178,74],sky:`#dfe6b8`,fog:[36,100],sun:`#ffefc0`,mist:-.12,tone:[1.03,1.02,.9],mote:{c:`#fff0a0`,day:.75,fall:-.15,size:.09},tree:[[Y(.13,.26,1.5,[0,.72,0],`#d9cfbd`,[0,0,.05]),Y(.09,.13,1.2,[-.05,1.9,0],`#cfc3ae`),...K(3,e=>[Y(.04,.08,1,[q(e)*.36,2.1,J(e)*.36],`#cfc3ae`,[J(e)*.8,0,-q(e)*.8])]),...bv(`#c6b9a2`,4,.26),vv(1.15,230,.15,31,[0,3,0],`#e2b13a`,[1.15,.8,1.15]),...K(4,(e,t)=>[vv(.66,90,.14,32+t,[q(e)*1.05,2.6+t%2*.3,J(e)*1.05],t%2?`#f0cb5c`:`#d2913a`,[1,.8,1])]),...K(9,(e,t)=>[hv(.09,[q(e)*1.25,2.35+t%3*.42,J(e)*1.25],`#fff7e0`,pv,.35)])],xv(`#c6b9a2`,`#f0dfb8`)],boulder:[[`ball`,[.8],[0,.35,0],`#bcae8e`,mv,[1.2,.72,1]],[`ball`,[.42],[.8,.2,.3],`#a99b7c`,mv,[1.1,.8,1]],...Sv(9,.04,.5,[`#d8c25a`,`#a9ac52`],.9),...K(5,e=>[hv(.07,[q(e)*.55,.86,J(e)*.45],`#ffffff`,pv,.2)])],bush:Cv(`#9aa646`,`#c4b04a`,`#ff7a4a`,.2)},fen:{ui:`#8fdcff`,map:[74,80,158],sky:`#6a76bd`,fog:[20,62],sun:`#b9c2f5`,mist:.08,tone:[.88,.94,1.18],mote:{c:`#8ff2ff`,day:.9,fall:-.25,size:.13},tree:[[...wv(0,0,2.9,1.3,.25),...wv(.75,.5,1.5,.6,.12),...wv(-.65,.35,1,.42,-.1),...Sv(8,.05,.6,[`#3c4f9c`,`#4b67b8`],.6,.8),...K(7,(e,t)=>[Y(.012,.012,.7+t%3*.25,[.25+q(e)*.85,2.35-t%3*.12,J(e)*.85],`#79e6ff`,mv,.8,4),hv(.05,[.25+q(e)*.85,1.98-t%3*.24,J(e)*.85],`#d4fbff`,pv,1.8)])],[Y(.2,.32,.4,[0,.15,0],`#b9b2e6`),Y(.18,.18,.03,[0,.36,0],`#79e6ff`,mv,.5),...Sv(8,.05,.4,[`#3c4f9c`,`#4b67b8`],.5,.8)]],boulder:[_v(.85,[0,.4,0],`#3b4276`,[1.1,.95,1],[.3,.5,0]),_v(.42,[.7,.2,.3],`#333a68`),...K(5,(e,t)=>[[`ring`,[.11+t%2*.05,.02,18],[q(e)*.72,.5+t%3*.12,J(e)*.68],`#79e6ff`,[0,-e+1.57,0],pv,1.3]])],bush:Cv(`#3a52a0`,`#5a6fc4`,`#9ff5ff`,1.2)},scar:{ui:`#cfd6e2`,map:[140,144,156],sky:`#c4ccd6`,fog:[28,80],sun:`#eef2ff`,mist:-.04,tone:[.95,.98,1.05],sat:.62,mote:{c:`#e8e4dc`,day:.55,fall:.05,wind:3.4,size:.08},tree:[[Y(.17,.34,1.2,[.08,.55,0],`#6d676c`,[0,0,-.16]),Y(.11,.17,1.2,[.36,1.6,0],`#7c757a`,[0,0,-.35]),Y(.05,.11,1.2,[.95,2.45,.02],`#8c858a`,[0,0,-.85]),...[[.5,1.75,.3,.7],[.72,2.15,-.3,-.7],[.3,1.35,-.25,-.9],[1.1,2.55,.25,.6]].flatMap(([e,t,n,r],i)=>[Y(.02,.06,1.1,[e+.42,t+.18,n],`#8c858a`,[r,0,-1.15],0,5),Y(.008,.02,.6,[e+1.05,t+.42,n*1.7],`#a39ca0`,[r*.6,0,-1.4+i*.1],0,4)]),...bv(`#6d676c`,6,.36),...K(4,e=>[_v(.13,[q(e)*.6,.05,J(e)*.6],`#8f939e`)])],xv(`#6d676c`,`#b7b0b2`)],boulder:K(6,(e,t)=>[_v(.92-t*.09,[J(t*2.1)*.14,.14+t*.27,q(t*1.7)*.12],t%2?`#8d929f`:`#6f7482`,[1.15,.24,1],[.05*J(t*3),t*.9,.06*q(t*2)])]).concat([_v(.4,[.95,.12,.3],`#6f7482`,[1.2,.4,1])]),bush:[[...K(12,(e,t)=>[Y(.008,.03,.9,[q(e)*.3,.36,J(e)*.3],t%2?`#77707a`:`#8f8890`,[J(e)*.8,0,-q(e)*.8],0,4)]),vv(.42,60,.07,14,[0,.4,0],`#9aa08c`,[1.1,.7,1.1]),...K(10,(e,t)=>[hv(.075,[q(e)*.5,.36+t%3*.15,J(e)*.5],`#e0405c`,pv,.3)])],[...K(12,(e,t)=>[Y(.008,.03,.9,[q(e)*.3,.36,J(e)*.3],t%2?`#77707a`:`#8f8890`,[J(e)*.8,0,-q(e)*.8],0,4)])]]},kiln:{ui:`#ff9a5c`,map:[186,84,50],sky:`#f0b088`,fog:[26,78],sun:`#ffd09a`,mist:-.08,tone:[1.07,.97,.88],mote:{c:`#ff8a3c`,day:1,fall:-1.1,size:.11},tree:[[Y(.13,.26,1.3,[0,.6,0],`#2c2022`,[0,0,.12]),Y(.07,.13,1.5,[-.42,1.85,.1],`#352629`,[.1,0,.5]),Y(.07,.12,1.6,[.4,1.85,-.1],`#352629`,[-.1,0,-.5]),...K(5,(e,t)=>[[`box`,[.035,.3,.035],[q(e)*.19,.4+t*.17,J(e)*.19],`#ff7a2c`,[0,e,.12],pv,1.7]]),...bv(`#2c2022`,5,.3),vv(1.05,170,.15,41,[-.85,2.62,.15],`#c8452a`,[1.15,.2,1.05]),vv(1.1,180,.15,42,[.8,2.72,-.15],`#e0712e`,[1.15,.2,1.05]),vv(.75,110,.14,43,[.05,3.05,.1],`#f09a3c`,[1.2,.2,1.1])],xv(`#2c2022`,`#ff8a4a`)],boulder:K(8,(e,t)=>{let n=t?.5:0,r=[1.7,.7,1.15,.5,1.35,.85,.6,1.05][t];return[Y(.27,.29,r,[q(e)*n,r/2-.08,J(e)*n],t%2?`#3b2d33`:`#4a393d`,[0,t,0],0,6)]}).concat(K(3,e=>[hv(.08,[q(e)*.82,.06,J(e)*.82],`#ff7a2c`,[1.5,.5,1],1.8)])),bush:[[...K(5,(e,t)=>[hv(.26,[q(e)*.28,.34+t%2*.24,J(e)*.28],t%2?`#8a9a58`:`#73864e`,[.9,1.25,.42]),Y(.004,.012,.16,[q(e)*.44,.5,J(e)*.44],`#f3e3c3`,[J(e),0,-q(e)],0,4)]),...K(8,(e,t)=>[hv(.08,[q(e)*.36,.66+t%2*.18,J(e)*.36],`#ff4f6d`,pv,.4)])],K(5,(e,t)=>[hv(.26,[q(e)*.28,.34+t%2*.24,J(e)*.28],`#7c8a5a`,[.9,1.25,.42])])]},sump:{ui:`#b6d977`,map:[52,58,40],sky:`#6d765a`,fog:[15,50],sun:`#b9bc8c`,mist:.3,tone:[.93,.98,.82],sat:.72,mote:{c:`#d2ff7a`,day:.8,fall:-.08,size:.14},tree:[[...K(7,e=>[Y(.045,.07,1.15,[q(e)*.42,.42,J(e)*.42],`#2f2a24`,[J(e)*-.62,0,q(e)*.62],0,6)]),Y(.12,.24,1.3,[.06,1.35,0],`#3a332b`,[0,0,-.14]),Y(.07,.13,1.1,[.32,2.4,0],`#453d33`,[.1,0,-.3]),Y(.04,.08,1.2,[-.36,2.2,.15],`#453d33`,[.2,0,.9]),vv(.95,120,.13,51,[.45,2.95,0],`#3b4a26`,[1.25,.4,1.15]),vv(.7,80,.13,52,[-.75,2.6,.25],`#4c5a2c`,[1.2,.4,1.1]),...K(15,(e,t)=>{let n=t%3==2,r=n?-.75:.45,i=n?.6:.92;return[yv(.055,1+t%4*.28,.12,[r+q(e)*i,2.75,J(e)*i],t%2?`#76804a`:`#5b663a`,[fv,e,0])]}),...K(4,(e,t)=>[gv(.14,[.06+q(e)*.2,1.05+t*.24,J(e)*.2],`#d8ff8a`,[1,.4,1],.9)])],[...K(7,e=>[Y(.045,.07,1,[q(e)*.42,.34,J(e)*.42],`#2f2a24`,[J(e)*-.62,0,q(e)*.62],0,6)]),Y(.2,.22,.2,[0,.75,0],`#3a332b`)]],boulder:[_v(.95,[0,.22,0],`#33362c`,[1.25,.6,1.1],[.1,.5,.15]),_v(.5,[.85,.1,.4],`#2b2e26`),vv(.75,110,.09,23,[-.05,.42,0],`#5b6a30`,[1.25,.32,1.1]),...K(4,(e,t)=>[Y(.02,.03,.2+t*.04,[q(e)*.5,.78,J(e)*.4],`#e8e4c0`,mv,0,5),gv(.09,[q(e)*.5,.88+t*.02,J(e)*.4],`#d8ff8a`,pv,1)])],bush:[[...Sv(16,.05,.95,[`#4a5530`,`#2f3a22`,`#6b7440`],.36,.9),...K(10,(e,t)=>[hv(.08,[q(e)*.42,.3+t%3*.16,J(e)*.42],`#e0466e`,pv,.5)])],Sv(16,.05,.8,[`#4a5530`,`#2f3a22`],.36,.9)]},coral:{ui:`#ff9fb2`,map:[226,124,146],sky:`#f6bdc8`,fog:[32,90],sun:`#ffe3d4`,mist:0,tone:[1.08,.96,1.02],mote:{c:`#ffd9e4`,day:.7,fall:-.45,size:.12},tree:[[Y(.24,.42,.9,[0,.4,0],`#c4506e`),...K(5,(e,t)=>{let n=1.5+t%3*.35,r=q(e)*.45,i=J(e)*.45,a=q(e)*.85,o=J(e)*.85,s=[`#ef6f86`,`#ff9a7c`,`#d95f92`][t%3];return[Y(.1,.19,n,[r,.75+n/2,i],s,[J(e)*.42,0,-q(e)*.42]),hv(.15,[a,1.42+n*.88,o],`#ffe0d2`,pv,.15),Y(.06,.1,.7,[r+q(e+1)*.3,1.75,i+J(e+1)*.3],s,[J(e+1)*.8,0,-q(e+1)*.8]),hv(.1,[r+q(e+1)*.56,2.02,i+J(e+1)*.56],`#ffe0d2`,pv,.15),Y(.05,.09,.6,[r+q(e-1)*.28,2.1,i+J(e-1)*.28],s,[J(e-1)*.7,0,-q(e-1)*.7]),hv(.09,[r+q(e-1)*.48,2.36,i+J(e-1)*.48],`#ffe0d2`,pv,.15)]})],[Y(.26,.42,.45,[0,.18,0],`#c4506e`),Y(.22,.24,.05,[0,.42,0],`#ffe0d2`)]],boulder:[gv(.9,[0,0,0],`#e58a72`,[1.1,.95,1]),...K(5,(e,t)=>[[`ring`,[.86-t*.16,.05,24],[0,.22+t*.16,0],`#ffc0a4`,[1.57,0,0],[1.1,1,1]]]),gv(.45,[.95,0,.35],`#cf6a8a`)],bush:[[gv(.42,[0,0,0],`#a8486e`,[1,.7,1]),...K(16,(e,t)=>[yv(.05,.7,.8,[q(e)*(.12+t%3*.09),.22,J(e)*(.12+t%3*.09)],t%2?`#ffb0a0`:`#ff7f9c`,[0,-e+1.57,0],.15)]),...K(9,(e,t)=>[hv(.08,[q(e)*.46,.42+t%3*.14,J(e)*.46],`#ffe25c`,pv,.4)])],[gv(.42,[0,0,0],`#a8486e`,[1,.7,1]),...K(10,e=>[yv(.05,.4,.8,[q(e)*.2,.22,J(e)*.2],`#e07a94`,[0,-e+1.57,0])])]]},pearl:{ui:`#e6eeff`,map:[214,222,236],sky:`#bcd0e4`,fog:[36,100],sun:`#e6ecf5`,mist:.05,tone:[1,1.02,1.08],sat:.85,mote:{c:`#ffffff`,day:.85,fall:.12,size:.08},tree:[[...K(7,(e,t)=>[Y(.13-t*.008,.17-t*.008,.46,[.02*t*t,.2+t*.43,0],t%2?`#a9b2c4`:`#d6d5d2`,[0,0,-.03*t])]),...K(11,(e,t)=>[yv(.17,1.55+t%2*.3,.95,[.8,2.98,0],[`#6fbfb0`,`#a9dcd0`,`#4f9fae`][t%3],[.75,e,0].map((e,t)=>t?e:0),.05)]),...K(4,(e,t)=>[hv(.13,[.8+q(e)*.22,2.82,J(e)*.22],`#fff4fb`,pv,.6)])],[Y(.15,.2,.4,[0,.18,0],`#f3f1ec`),Y(.14,.14,.03,[0,.4,0],`#b9c4d6`)]],boulder:[[`ball`,[.78],[0,.42,0],`#b9c0cf`,mv,[1.15,.72,1]],[`ball`,[.5],[.05,1.05,0],`#a4aec2`,mv,[1.1,.7,1]],[`ball`,[.28],[.02,1.48,0],`#d8d2d0`,mv,[1.1,.75,1]],[`ball`,[.32],[.95,.16,.3],`#99a4b8`]],bush:Cv(`#7fa8a4`,`#a9c8c2`,`#ff86a8`,.3)}},Ev={brake:{n:520,biome:`bellwood`,zone:[1.5,6.5],clump:5,sway:.4,parts:K(9,(e,t)=>[yv(.09,.62+t%3*.14,1.05,mv,t%2?`#3f8a55`:`#2c6b4a`,[0,e,0])])},toadstool:{n:40,biome:`bellwood`,zone:[1.6,6.5],clump:4,parts:K(3,(e,t)=>[Y(.03,.045,.2+t*.07,[q(e)*.13,.1,J(e)*.13],`#f3e3c3`,mv,0,6),gv(.11+t*.03,[q(e)*.13,.19+t*.05,J(e)*.13],`#b03a2c`)])},wheat:{n:1300,biome:`meadow`,zone:[1.5,6.5],clump:12,sway:.42,parts:[...Sv(10,.03,.95,[`#c9ab48`,`#8f9a42`,`#e0c56a`],.2,.3),...K(4,e=>[hv(.045,[q(e)*.16,.98,J(e)*.16+.12],`#fbe7a0`,[.8,2.2,.8])])]},poppy:{n:300,biome:`meadow`,zone:[1.5,6.5],clump:7,sway:.4,parts:K(3,(e,t)=>[Y(.01,.012,.55,[q(e)*.15,.27,J(e)*.15],`#7f9a4a`,mv,0,4),gv(.095,[q(e)*.15,.55,J(e)*.15],[`#f4553c`,`#ffffff`,`#ff8f3c`][t],[1,.8,1],.2,[fv,0,0])])},wisp:{n:80,biome:`fen`,zone:[1.5,6.5],clump:4,sway:.1,parts:K(5,(e,t)=>{let n=.8+t*.22;return[Y(.012,.028,n,[q(e)*.17,n/2,J(e)*.17],`#5d6cc4`,[J(e)*.12,0,-q(e)*.12],.1,5),hv(.085,[q(e)*(.17+n*.06),n,J(e)*(.17+n*.06)],t%2?`#c79bff`:`#8ff2ff`,[1,1.35,1],.7)]})},lily:{n:120,biome:`fen`,zone:[1.4,6.5],clump:4,parts:K(4,(e,t)=>[[`cyl`,[.24,.2,.03,12],[q(e)*.36,.05+t*.012,J(e)*.36],t%2?`#3a77a0`:`#4a5cb0`,mv,pv,.15]]).concat(K(5,e=>[[`cone`,[.05,.2,5],[.36+q(e)*.07,.14,J(e)*.07],`#f0c8ff`,[J(e)*.5,0,-q(e)*.5],pv,.35]]))},slate:{n:130,biome:`scar`,zone:[1.5,6.5],clump:4,parts:[_v(.36,[0,.12,0],`#7f8491`,[.32,1.5,.9],[.2,.4,.35]),_v(.28,[.28,.06,.12],`#666b79`,[.3,1.3,.8],[0,1.2,-.4]),_v(.16,[-.25,.03,.2],`#9a9fab`,[1.3,.35,1])]},ribs:{n:6,biome:`scar`,zone:[1.7,6.5],clump:1,parts:[...K(6,(e,t)=>[-1,1].map(e=>[`ring`,[.95-Math.abs(t-2.2)*.13,.05,24],[(t-2.5)*.5,.1,0],`#e9e2d2`,[0,1.57+e*.06,e*.05]])),Y(.07,.11,3.2,[0,.98,0],`#d8cfbc`,[0,0,1.57])]},drygrass:{n:260,biome:`scar`,zone:[1.5,6.5],clump:5,sway:.6,parts:Sv(8,.018,.42,[`#b3aa8e`,`#918b7c`],.1,.9)},vent:{n:60,biome:`kiln`,zone:[1.5,6.5],clump:1,parts:[[`cone`,[.6,.55,9],[0,.18,0],`#3a2a2c`],Y(.2,.26,.12,[0,.42,0],`#2a1d20`),Y(.17,.17,.04,[0,.48,0],`#ff6a24`,mv,2.2,10),...K(4,e=>[[`box`,[.03,.4,.03],[q(e)*.3,.24,J(e)*.3],`#ff7a2c`,[J(e)*-.8,0,q(e)*.8],pv,1.6]])]},char:{n:330,biome:`kiln`,zone:[1.5,6.5],clump:5,sway:.15,parts:K(7,(e,t)=>[yv(.022,.42+t%3*.16,.5,[q(e)*.07,0,J(e)*.07],t%3?`#4a3230`:`#d8622c`,[0,-e+1.57,0],t%3?0:.5)])},mire:{n:380,biome:`sump`,zone:[1.4,6.5],clump:7,sway:.25,parts:Sv(9,.03,1.05,[`#59643a`,`#39432a`,`#7a8048`],.2,.35)},snag:{n:60,biome:`sump`,zone:[1.5,6.5],clump:1,parts:[Y(.05,.17,1.9,[0,.85,0],`#2b2620`,[.12,0,.2],0,7),Y(.02,.06,.8,[-.36,1.35,.1],`#2b2620`,[0,0,.9],0,5),Y(.02,.05,.6,[.02,1.65,-.16],`#2b2620`,[-.8,0,-.3],0,5),...K(5,(e,t)=>[yv(.045,.7,.1,[-.2-t*.12,1.45+t*.05,.05],`#76804a`,[fv,e,0])]),...K(3,(e,t)=>[gv(.12,[.08,.35+t*.28,.12],`#d8ff8a`,[1,.35,1],.8)])]},scum:{n:90,biome:`sump`,zone:[1.4,6.5],clump:4,parts:K(5,(e,t)=>[[`cyl`,[.13+t*.03,.13+t*.03,.015,10],[q(e)*.32,.035,J(e)*.32],t%2?`#4c5528`:`#363f22`]]).concat(K(3,e=>[hv(.06,[q(e)*.12,.05,J(e)*.12],`#c9d98a`,pv,.2)]))},sponge:{n:60,biome:`coral`,zone:[1.2,6],clump:3,parts:K(5,(e,t)=>{let n=.5+t*.17;return[Y(.15,.1,n,[q(e)*.24,n/2,J(e)*.24],t%2?`#f2a24a`:`#b45cc0`,[J(e)*.16,0,-q(e)*.16],0,9),Y(.1,.1,.02,[q(e)*(.24+n*.08),n,J(e)*(.24+n*.08)],`#5a2348`,mv,0,9)]})},conch:{n:16,biome:`pearl`,zone:[.8,6.5],clump:1,parts:K(7,(e,t)=>[[`ball`,[.5-t*.062],[t*.21,.36-t*.02,0],t%2?`#dcbfb4`:`#c98f92`,mv,[.55,1,1]]]).concat([[`cone`,[.3,.6,9],[-.3,.3,.2],`#ff9fb0`,[.5,0,1.4]]])},silver:{n:260,biome:`pearl`,zone:[1.2,6.5],clump:5,sway:.5,parts:Sv(9,.024,.62,[`#8fb9b4`,`#6f9ea4`,`#c9dcd8`],.12,.6)}},ey={r:0,rz:0,l:0,lz:0,lean:0,twist:0,squat:0,fwd:0,hop:0,head:0,wrist:0},X=(e,t={})=>[e,{...ey,...t}],ty={chop:[X(0),X(.13,{r:-2.5,rz:.5,l:-2.1,lz:.3,lean:-.2,twist:.7,head:-.1}),X(.22,{r:-.9,rz:-.35,l:-.9,lz:.3,lean:.32,twist:-.55,squat:.08,fwd:.14,wrist:1.1}),X(.3,{r:-.8,rz:-.35,l:-.8,lean:.35,twist:-.6,squat:.09,fwd:.14,wrist:1.2}),X(.5)],mine:[X(0),X(.14,{r:-3,l:-2.9,lz:.3,lean:-.32,squat:-.05,head:-.25}),X(.22,{r:-.7,l:-.7,lz:.35,lean:.6,squat:.17,fwd:.12,wrist:1.1,head:.1}),X(.3,{r:-.9,l:-.8,lz:.35,lean:.5,squat:.14,fwd:.1,wrist:.9}),X(.5)],gather:[X(0),X(.2,{r:-1.25,l:-1.2,lean:.8,squat:.24,fwd:.1,head:.2,wrist:1.2}),X(.28,{r:-1.1,l:-1.05,lean:.8,squat:.25,fwd:.1,head:.25,wrist:1.2}),X(.42,{r:-1.5,l:-1.6,lean:.05,head:.15}),X(.56)],thrust:[X(0),X(.14,{r:.75,l:-1.1,lean:-.08,twist:-.75,squat:.1,fwd:-.16,wrist:.1}),X(.22,{r:-1.45,l:.5,lean:.25,twist:.6,squat:.12,fwd:.5,wrist:1.75}),X(.3,{r:-1.4,l:.5,lean:.25,twist:.6,squat:.12,fwd:.45,wrist:1.7}),X(.5)],slash:[X(0),X(.13,{r:-1.9,rz:1.3,l:-.5,lean:-.1,twist:-.9,fwd:-.08}),X(.22,{r:-1.4,rz:-.6,l:.6,lean:.25,twist:.8,squat:.07,fwd:.28,wrist:1.3}),X(.3,{r:-1.1,rz:-.9,l:.6,lean:.25,twist:.95,squat:.07,fwd:.24,wrist:1.3}),X(.5)],punch:[X(0),X(.13,{r:.9,l:-1.3,twist:-.6,squat:.08,fwd:-.1}),X(.22,{r:-1.6,l:.3,twist:.75,lean:.2,squat:.08,fwd:.32}),X(.46)],use:[X(0),X(.18,{r:-1.4,l:-1.4,lean:.35,squat:.1,head:.2,wrist:.8}),X(.3,{r:-1.05,l:-1.15,lean:.4,squat:.12,head:.25,wrist:.8}),X(.4,{r:-1.4,l:-1.1,lean:.35,squat:.1,head:.2,wrist:.8}),X(.58)],eat:[X(0),X(.14,{l:-2.25,lz:-.5,head:.12}),X(.24,{l:-2.35,lz:-.55,head:.28}),X(.34,{l:-2.2,lz:-.5,head:.05}),X(.44,{l:-2.35,lz:-.55,head:.28}),X(.7)],hurt:[X(0),X(.07,{r:-.9,rz:.9,l:-.9,lz:.9,lean:-.5,twist:.3,fwd:-.25,head:-.35}),X(.18,{r:-.5,rz:.6,l:-.5,lz:.6,lean:-.25,squat:.14,fwd:-.18,head:.2}),X(.4)],cheer:[X(0),X(.15,{squat:.2,r:.5,l:.5,lean:.15}),X(.35,{r:-2.9,rz:.45,l:-2.9,lz:.45,hop:.5,head:-.25}),X(.55,{r:-2.7,rz:.4,l:-2.7,lz:.4,squat:.12,head:-.2}),X(.75,{r:-2.9,rz:.45,l:-2.9,lz:.45,hop:.28,head:-.25}),X(1.05)],pulse:[X(0),X(.2,{r:-1.5,rz:-.6,l:-1.5,lz:-.6,lean:.3,squat:.22,head:.35}),X(.35,{r:-1.5,rz:1.45,l:-1.5,lz:1.45,lean:-.3,hop:.12,head:-.4}),X(.6,{r:-1.3,rz:1.3,l:-1.3,lz:1.3,lean:-.22,head:-.3}),X(.85)],quickgrow:[X(0),X(.2,{r:-.9,l:-.9,lean:.85,squat:.3,head:.3}),X(.35,{r:-2,rz:.4,l:-2,lz:.4,lean:.1}),X(.6,{r:-2.9,rz:.7,l:-2.9,lz:.7,lean:-.18,hop:.1,twist:.5,head:-.35}),X(.95)],breaker:[X(0),X(.2,{r:-3.1,l:-3.1,lean:-.4,hop:.75,head:-.2}),X(.35,{r:-.6,l:-.6,lean:.85,squat:.3,fwd:.2,head:-.2,wrist:1}),X(.6,{r:-.6,l:-.6,lean:.8,squat:.28,fwd:.2,wrist:1}),X(.9)]};function ny(e,t){let n=ty[e];if(!n||t>=n[n.length-1][0])return null;let r=0;for(;t>=n[r+1][0];)r++;let[i,a]=n[r],[o,s]=n[r+1],c=(t-i)/(o-i),l=o===.22?c*c:c*c*(3-2*c),u={};for(let e in ey)u[e]=a[e]+(s[e]-a[e])*l;return u}var ry={marl:{rate:11,bob:.07,roll:.13,arm:.45,lean:.06,leg:.75,breathe:1.8},tansy:{rate:13.5,bob:.13,roll:.04,arm:.85,lean:.12,leg:.95,breathe:2.4},bricket:{rate:9,bob:.05,roll:.09,arm:.7,lean:.2,leg:.7,breathe:1.4}},iy=`#f3e3c3`,ay=`#f0705a`,oy=`#d9a441`,sy=`#a98563`,cy=`#8d6a8f`,ly=(e,t,n,r=.07)=>[[`ball`,[r,1],[e,t,n],`#fff7e0`],[`ball`,[r*.55,0],[e,t,n+r*.75],`#1c2238`]],uy=e=>[-1,1].flatMap(e),dy=e=>e<0?`L`:`R`,Z=Math.sin,fy={keelbiter:{joints:[[`body`,[0,0,-.3],[[`ball`,[.55,1],[0,0,-.4],`#3c5a74`,[0,0,0],[.9,.7,1.9]],[`cone`,[.3,.9,3],[0,.55,-.5],ay,[-.5,0,0],[.3,1,1]]]],[`tail`,[0,0,-1.3],[[`cone`,[.35,1.2,5],[0,0,-1.8],`#3c5a74`,[-1.57,0,0]],[`cone`,[.35,.6,3],[0,.1,-2.4],ay,[-1.57,0,0],[.25,1,1]]]],[`head`,[0,.1,.5],[[`box`,[.7,.35,.9],[0,.25,.95],`#4d7391`],[`cone`,[.36,.6,4],[0,.25,1.6],`#4d7391`,[1.57,.785,0],[1,1,.6]],...uy(e=>ly(e*.3,.46,1.1,.08))]],[`jaw`,[0,0,.6],[[`box`,[.6,.12,1],[0,0,1.1],`#cdd9d2`],...uy(e=>[[`cone`,[.05,.2,4],[e*.2,.12,1.5],iy]])]]],pose(e,{w:t,go:n,up:r,hit:i,z:a,o}){let s=a*4+o.id;e.body.rotation.y=Z(s)*.12,e.tail.rotation.y=Z(s-1)*.5,e.body.position.y+=Z(a*1.7)*.06,e.head.position.y+=r*.45,e.head.rotation.x=-r*.6+i*.3,e.jaw.rotation.x=r*.7-i*.1,e.head.position.z+=i*.6,e.jaw.position.z+=i*.6}},shellcart:{joints:[[`foot`,[0,.1,0],[[`ball`,[.5,1],[0,.16,.1],`#c9a58f`,[0,0,0],[.8,.4,1.9]]]],[`shell`,[0,.35,-.15],[[`ball`,[.66,1],[0,.8,-.2],`#6f8fa8`,[0,0,0],[.85,1,1.05]],...uy(e=>[[`ring`,[.36,.09,12],[e*.5,.82,-.2],iy,[0,1.57,0]]]),[`cone`,[.12,.4,5],[.1,1.5,-.25],ay],[`cone`,[.09,.3,5],[-.15,1.45,-.1],`#ffb59a`,[0,0,.4]]]],[`head`,[0,.3,.7],[[`ball`,[.24,1],[0,.42,.95],`#dcb9a2`],...uy(e=>[[`cyl`,[.03,.04,.35,4],[e*.12,.7,1],`#dcb9a2`,[0,0,e*-.3]]]),...uy(e=>ly(e*.17,.9,1,.07))]]],pose(e,{w:t,go:n,up:r,hit:i,z:a,o}){e.foot.scale.z=1+Z(t*2)*.08*n,e.shell.rotation.z=Z(t)*.06*n+Z(a*.9+o.id)*.02,e.shell.rotation.x=-r*.35+i*.5,e.head.position.z+=i*.45-r*.3,e.head.rotation.y=Z(a*.7+o.id)*.3*(1-n)}},mudmaw:{joints:[[`body`,[0,.35,0],[[`ball`,[.55,1],[0,.38,-.1],`#5b5140`,[0,0,0],[1.1,.75,1.25]],...[-.45,-.1,.25].map(e=>[`cone`,[.09,.4,3],[0,.85,e-.15],`#7f8f52`,[-.4,0,0]])]],[`jaw`,[0,.38,.25],[[`dome`,[.48],[0,.4,.4],`#6d624c`,[0,0,0],[1,.6,1]],...uy(e=>ly(e*.24,.72,.5,.08)),...[-.25,0,.25].map(e=>[`cone`,[.05,.18,4],[e,.33,.8],iy,[Math.PI,0,0]])]],...uy(e=>[[`leg`+dy(e),[e*.45,.25,0],[[`cyl`,[.1,.16,.3,5],[e*.5,.14,.05],`#473f32`]]]])],pose(e,{w:t,go:n,up:r,hit:i,z:a,o}){e.body.scale.y=1+Z(a*2+o.id)*.03-r*.15,e.body.position.y+=Math.abs(Z(t))*.12*n,e.jaw.position.y=e.body.position.y+.03,e.jaw.position.z+=i*.4-r*.15,e.jaw.rotation.x=-r*.95-Math.max(0,Z(a*1.1+o.id)-.9)*2,e.legL.rotation.x=Z(t)*.7*n,e.legR.rotation.x=-Z(t)*.7*n}},strider:{joints:[[`body`,[0,1.1,0],[[`cyl`,[.22,.36,.5,7],[0,1.25,0],`#d98f5c`],[`ring`,[.3,.04,9],[0,1.25,0],`#7a4a3a`,[1.57,0,0]],[`cone`,[.12,.45,5],[0,1.2,-.38],`#7a4a3a`,[-1.9,0,0]]]],[`head`,[0,1.45,.1],[[`cyl`,[.05,.07,.45,5],[0,1.65,.18],`#d98f5c`,[.4,0,0]],[`ball`,[.15,1],[0,1.88,.3],`#e8b080`],[`cone`,[.05,.25,4],[0,1.85,.5],`#24455c`,[1.57,0,0]],...uy(e=>ly(e*.09,1.93,.4,.04))]],...[[-.2,.12],[.2,.12],[0,-.2]].map(([e,t],n)=>[`leg`+n,[e,1.05,t],[[`cyl`,[.035,.05,1.05,4],[e*1.3,.52,t],`#7a4a3a`,[0,0,e*.3]]]])],pose(e,{w:t,go:n,z:r,o:i}){for(let r=0;r<3;r++)e[`leg`+r].rotation.x=Z(t*.8+r*2.1)*.6*n;e.body.rotation.z=Z(t*.8)*.08*n,e.body.position.y+=Math.abs(Z(t*.8))*.08*n,e.head.rotation.x=n*.25+Math.max(0,Z(r*.8+i.id))*.7*(1-n),e.head.rotation.y=Z(r*.6+i.id)*.5}},warden:{joints:[[`body`,[0,.45,0],[[`cyl`,[.5,.38,.9,6],[0,.95,0],`#7fa3a8`],[`ring`,[.47,.06,6],[0,.85,0],oy,[1.57,0,0]],[`cyl`,[.3,.42,.25,6],[0,1.5,0],`#5c7f88`],[`ball`,[.17,1],[0,1.08,.42],`#7fe0ff`]]],...uy(e=>[[`arm`+dy(e),[e*.55,1.25,0],[[`box`,[.24,.8,.26],[e*.64,.9,0],`#5c7f88`],[`box`,[.34,.32,.36],[e*.64,.42,0],`#7fa3a8`]]],[`leg`+dy(e),[e*.22,.45,0],[[`box`,[.26,.46,.32],[e*.22,.23,0],`#4a6a72`]]]])],pose(e,{w:t,go:n,up:r,hit:i,z:a,wake:o}){e.body.rotation.x=(1-o)*.18+i*.35-r*.2,e.body.rotation.z=Z(t)*.09*n,e.body.position.y-=(1-o)*.1-Z(a*1.6)*.015*o;for(let a of[`L`,`R`]){let o=a===`L`?1:-1;e[`leg`+a].rotation.x=Z(t)*o*.55*n,e[`arm`+a].rotation.x=-Z(t)*o*.4*n-r*2.5-i*.9}}},echo:{joints:[[`body`,[0,.2,0],[[`cone`,[.42,1.5,7],[0,.75,0],`#3b4d8f`],[`ring`,[.34,.05,12],[0,.7,0],`#9fb4ff`,[1.57,0,0]],[`ring`,[.24,.04,12],[0,1.05,0],`#9fb4ff`,[1.57,0,0]]]],[`head`,[0,1.45,0],[[`ring`,[.24,.07,12],[0,1.65,0],`#c8d4ff`],[`ball`,[.09,0],[0,1.65,0],ay]]]],pose(e,{w:t,up:n,hit:r,z:i,o:a}){e.body.rotation.set(.15+n*-.5+r*.8,0,Z(i*1.7+a.id)*.12),e.body.scale.y=1+Z(i*2.3+a.id)*.08+n*.2,e.head.position.y+=Z(i*2+a.id)*.1+n*.25,e.head.position.z+=r*.6,e.head.rotation.y=i*1.4+t*.2}},scuttler:{joints:[[`body`,[0,.25,0],[[`dome`,[.42],[0,.22,0],`#e8895c`,[0,0,0],[1.2,.9,1]],[`cone`,[.13,.35,6],[0,.62,-.05],`#f6c08a`],...uy(e=>ly(e*.16,.42,.36))]],...uy(e=>[[`claw`+dy(e),[e*.36,.26,.24],[[`cyl`,[.04,.05,.2,5],[e*.4,.24,.3],`#b85a44`,[1.2,0,0]],[`ball`,[.13,0],[e*.44,.22,.44],ay,[0,0,0],[.8,.8,1.2]]]],...[-.2,.05,.25].map((t,n)=>[`leg`+dy(e)+n,[e*.36,.24,t],[[`cyl`,[.03,.04,.4,4],[e*.5,.14,t],`#b85a44`,[0,0,e*.9]]]])])],pose(e,{w:t,go:n,z:r,o:i}){e.body.position.y+=Math.abs(Z(t*2))*.05*n,e.body.rotation.z=Z(t)*.1*n;for(let r of[`L`,`R`])for(let i=0;i<3;i++){let a=t*2+i*2.1+(r===`L`?0:Math.PI);e[`leg${r}${i}`].rotation.set(0,Z(a)*.55*n,(r===`L`?-1:1)*Math.max(0,Math.cos(a))*.4*n)}let a=i.angry>0||n>.5&&i.speedy?1:0,o=Z(r*2.3+i.id)>.9?.4:0;e.clawL.rotation.x=-a*1.1-o,e.clawR.rotation.x=-a*1.1-(Z(r*1.9+i.id)>.92?.4:0)}},tuskback:{joints:[[`body`,[0,.95,0],[[`ball`,[.75,1],[0,.95,-.1],cy,[0,0,0],[.9,.8,1.25]],...[.45,0,-.45,-.85].map((e,t)=>[`cone`,[.17,.5-t*.04,4],[0,1.6-t*.05,e],iy,[-.25,0,0]])]],[`head`,[0,1,.7],[[`ball`,[.45,1],[0,.9,.95],`#a17fa2`],[`box`,[.3,.2,.25],[0,.75,1.35],`#c9a4b4`],...uy(e=>[...ly(e*.24,1.08,1.28,.06),[`cone`,[.08,.45,5],[e*.26,.82,1.4],iy,[.6,0,e*-.4]],[`cone`,[.1,.25,4],[e*.36,1.28,.8],cy,[0,0,e*-.6]]])]],[`tail`,[0,1.1,-.95],[[`cyl`,[.03,.06,.5,5],[0,.88,-1.05],`#6b4d70`,[.3,0,0]],[`ball`,[.09,0],[0,.64,-1.12],iy]]],...uy(e=>[.5,-.6].map((t,n)=>[`leg`+dy(e)+n,[e*.38,.6,t],[[`cyl`,[.15,.13,.55,6],[e*.38,.27,t],`#6b4d70`]]]))],pose(e,{w:t,go:n,up:r,hit:i,z:a,o}){for(let[i,a]of[[`legL0`,0],[`legR1`,.4],[`legR0`,Math.PI],[`legL1`,Math.PI+.4]])e[i].rotation.x=Z(t+a)*.7*n-(i[4]===`0`?r*.3:0);e.body.position.y+=Math.abs(Z(t))*.06*n,e.body.rotation.set(r*.14-i*.2,0,Z(t)*.05*n);let s=!n&&!o.angry&&Z(a*.4+o.id)>0?.75+Z(a*5)*.06:0;e.head.rotation.set(s+Z(t*2)*.08*n+r*.75-i*1.1,r?Z(a*30)*.05:0,0),e.head.position.z+=i*.45-r*.2,e.tail.rotation.z=Z(a*(o.angry?14:3)+o.id)*.5,e.body.position.z+=i*.3-r*.15}},dampling:{joints:[[`body`,[0,.05,0],[[`cone`,[.5,1.3,7],[0,.65,0],`#27506b`],...Array.from({length:6},(e,t)=>[`ball`,[.16,0],[Math.cos(t*1.047)*.45,.08,Z(t*1.047)*.45],`#1d3c55`])]],[`head`,[0,.85,0],[[`ball`,[.36,1],[0,1.05,.02],`#34708a`],[`cone`,[.12,.3,5],[0,1.45,-.06],`#34708a`,[-.4,0,0]],...uy(e=>[[`ball`,[.1,1],[e*.15,1.12,.31],`#d9fff2`]])]],...uy(e=>[[`arm`+dy(e),[e*.34,.85,.08],[[`cyl`,[.08,.05,.7,5],[e*.4,.52,.08],`#34708a`,[0,0,e*.12]],[`ball`,[.1,0],[e*.44,.16,.08],`#4a8fa5`]]]])],pose(e,{w:t,go:n,up:r,hit:i,z:a,o}){let s=+(o.daze>0);e.body.rotation.set(.12*n-r*.25+i*.35,0,Z(t)*.13*n+Z(a*1.4+o.id)*.05),e.body.scale.y=1+Z(a*2.6+o.id)*.035+r*.14-i*.1,e.head.rotation.set(-r*.35+i*.4+s*.5,Z(a*.9+o.id)*.3*(1-n),Z(t+.6)*.16*n+Z(a*.8+o.id)*.1),e.head.position.y+=r*.12,e.head.position.z+=i*.18+n*.05;for(let[a,o]of[[`armL`,-1],[`armR`,1]])e[a].rotation.set(-.35*n-Z(t*o)*.35*n-r*2.6-i*1.1-s*2.3,0,o*(.15+r*.35)-o*s*.7)}},hullback:{joints:[[`body`,[0,1.1,0],[[`ball`,[1.5,1],[0,1.1,.2],`#4a6d7c`,[0,0,0],[1,.65,1.2]]]],[`shell`,[0,1.7,-.5],[[`cone`,[1.7,4.4,4],[0,2.15,-.5],`#6d5146`,[-1.57,.785,0],[1,1,.8]],[`box`,[.2,.3,4],[0,3.05,-.4],sy],[`box`,[2.5,.16,.3],[0,1.95,.5],oy],[`box`,[2.1,.16,.3],[0,1.9,-1.2],oy],[`cyl`,[.09,.14,1.7,5],[.25,3.7,-.6],sy,[.2,0,-.35]]]],...uy(e=>[[`eye`+dy(e),[e*.4,1.3,1.6],[[`cyl`,[.09,.14,1.1,5],[e*.45,1.7,1.75],`#5d8796`,[.6,0,e*-.25]],[`ball`,[.24,1],[e*.58,2.2,2.05],`#ffd97a`],[`ball`,[.12,0],[e*.6,2.22,2.25],`#1c2238`]]],[`claw`+dy(e),[e*1.1,1,.9],[[`cyl`,[.2,.26,.8,6],[e*1.2,.85,1.2],`#385766`,[1.2,0,0]],[`ball`,[.55,1],[e*1.25,.7,1.8],ay,[0,e*.4,0],[.8,.8,1.3]],[`cone`,[.2,.6,5],[e*1.05,.95,2.35],`#ffb39f`,[1.4,0,0]]]],...[-1.1,-.2,.7].map((t,n)=>[`leg`+dy(e)+n,[e*1.1,.95,t],[[`cyl`,[.2,.28,1.1,6],[e*1.25,.45,t],`#385766`,[0,0,e*.35]]]])])],pose(e,{w:t,go:n,up:r,hit:i,z:a}){for(let r of[`L`,`R`])for(let i=0;i<3;i++){let a=t*.8+i*1.3+(r===`L`?0:Math.PI);e[`leg${r}${i}`].rotation.set(Z(a)*.45*n,0,0),e[`leg${r}${i}`].position.y+=Math.max(0,Math.cos(a))*.22*n}e.body.position.y+=r*.35-i*.25,e.body.rotation.x=-r*.25+i*.2,e.shell.position.y+=r*.4-i*.25,e.shell.rotation.set(-r*.3+i*.25,0,Z(t*.8)*.07*n+Z(a)*.02),e.clawL.rotation.x=-r*1.9+i*.45+Z(t*.8)*.15*n,e.clawR.rotation.x=-r*1.9+i*.45-Z(t*.8)*.15*n;for(let t of[e.clawL,e.clawR])t.position.y+=r*.5,t.position.z+=i*.5;e.eyeL.rotation.set(Z(a*1.7)*.12+r*.3,0,Z(a*1.1)*.15),e.eyeR.rotation.set(Z(a*1.4+1)*.12+r*.3,0,Z(a*1.3+2)*.15)}},squall:{joints:[[`body`,[0,.9,0],[[`ball`,[.95,1],[0,.9,0],`#3f4f86`,[0,0,0],[.95,.42,1.5]],[`ball`,[.6,1],[0,1.12,-.1],`#5a6fb0`,[0,0,0],[.8,.4,1.5]],...uy(e=>[...ly(e*.42,1.05,1.1,.13),[`cone`,[.14,.8,5],[e*.42,.85,1.6],`#ffd45e`,[1.5,0,e*.2]]]),...[.5,0,-.5].map(e=>[`cone`,[.12,.4,4],[0,1.45,e],`#ffd45e`,[-.4,0,0]])]],...uy(e=>[[`wing`+dy(e),[e*.7,.95,0],[[`cone`,[1.15,1.9,4],[e*1.5,.95,0],`#4a5c9c`,[0,0,e*-1.57],[.12,1,1]].slice(0,6),[`box`,[1.5,.05,.1],[e*1.4,1.1,.1],`#ffd45e`,[0,e*.3,0]]]],[`tip`+dy(e),[e*2,.95,0],[[`cone`,[.6,1.5,3],[e*2.65,.95,-.15],`#7088d0`,[0,0,e*-1.57],[.14,1,1]]]]]),[`tail`,[0,.9,-1.2],[[`cyl`,[.07,.17,1.7,5],[0,.9,-2],`#3f4f86`,[-1.57,0,0]],...uy(e=>[[`cone`,[.12,.8,4],[e*.2,.9,-3.1],`#ffd45e`,[-1.57,0,e*-.4]]])]]],pose(e,{up:t,z:n,o:r,g:i,air:a=1}){let o=Z(n*(r.mode===`dash`?3:4.2))*.4*a+(r.mode===`dash`?-.35:0)+t*.7-(1-a)*.12;e.wingL.rotation.z=-o,e.wingR.rotation.z=o;let s=Z(n*4.2-.9)*.45*a;for(let[t,n]of[[`tipL`,-1],[`tipR`,1]])e[t].position.y+=Math.sin(o)*1.3,e[t].position.x-=n*(1-Math.cos(o))*1.3,e[t].rotation.z=n*(o+s*.6);e.tail.rotation.set(Z(n*2.4)*.15-t*.4,Z(n*1.8)*.45,0),i.rotation.x=r.mode===`dash`?.25:-t*.45,i.rotation.z=r.mode===`circle`?.22:0,r.mode===`rest`&&(i.rotation.z=Z(n*9)*.05)}},rimebell:{joints:[[`bell`,[0,2.6,0],[[`dome`,[1.35],[0,1.7,0],`#a9d8ee`,[0,0,0],[1,1.25,1]],[`ring`,[1.36,.16,14],[0,1.72,0],`#e8f8ff`,[1.57,0,0]],[`cone`,[.3,1.1,5],[0,3.7,0],`#e8f8ff`],...Array.from({length:5},(e,t)=>[`cone`,[.2,.75,4],[Math.cos(t*1.257)*.65,3.2,Z(t*1.257)*.65],`#d2effc`,[Z(t*1.257)*.5,0,-Math.cos(t*1.257)*.5]]),...uy(e=>[[`ball`,[.2,1],[e*.45,2.2,1.12],`#24406e`],[`ball`,[.08,0],[e*.42,2.27,1.28],`#ffffff`]])]],[`clapper`,[0,2.4,0],[[`cyl`,[.05,.05,1.1,5],[0,1.8,0],`#6fa7cc`],[`ball`,[.36,1],[0,1.2,0],`#8fe6ff`]]],...Array.from({length:6},(e,t)=>{let n=Math.cos(t*1.047+.5),r=Z(t*1.047+.5);return[`ten`+t,[n*1.1,1.7,r*1.1],[[`cone`,[.16,.8,4],[n*1.1,1.3,r*1.1],`#bfe6f7`,[Math.PI,0,0]],[`cone`,[.12,.7,4],[n*1.1,.75,r*1.1],`#8cc4e2`,[Math.PI,0,0]]]]})],pose(e,{up:t,hit:n,z:r,g:i,go:a}){let o=Z(r*1.6)*.14;i.position.y+=.25+o+t*.9-n*.55,e.bell.rotation.set(a*.1-t*.3+n*.35,0,Z(r*1.3)*.08),e.bell.scale.set(1+t*.08,1-t*.08+n*.1,1+t*.08),e.clapper.rotation.set(Z(r*2.6)*.35+t*.6,0,Math.cos(r*2.2)*.25);for(let i=0;i<6;i++)e[`ten`+i].rotation.set(Z(r*2+i)*.25+t*.7-n*.5-a*.2,0,Math.cos(r*1.7+i*1.3)*.25)}},tangle:{joints:[[`base`,[0,.2,0],[[`ball`,[1.25,1],[0,.6,0],`#3f7a4a`,[0,0,0],[1,.7,1]],...Array.from({length:8},(e,t)=>[`cone`,[.24,1.9,5],[Math.cos(t*.785)*1.6,.2,Z(t*.785)*1.6],`#5b4038`,[Z(t*.785)*1.35,0,-Math.cos(t*.785)*1.35]])]],[`stalk`,[0,.9,0],[[`cyl`,[.42,.7,1.7,7],[0,1.7,0],`#4d9158`],...[0,1,2].map(e=>[`cone`,[.1,.35,4],[e===1?-.55:.5,1.4+e*.35,.1],iy,[0,0,e===1?1.3:-1.3]])]],[`head`,[0,2.5,0],[[`ball`,[.85,1],[0,2.85,.1],`#d8487a`,[0,0,0],[1,.85,1]],[`ball`,[.5,1],[0,2.9,.62],`#6e1f45`,[0,0,0],[1,.8,.6]],...Array.from({length:6},(e,t)=>[`cone`,[.08,.28,4],[Math.cos(t*1.047)*.36,2.9+Z(t*1.047)*.3,.92],iy,[1.57,0,0]]),...uy(e=>ly(e*.42,3.4,.55,.14))]],...Array.from({length:6},(e,t)=>{let n=t*1.047+.52;return[`petal`+t,[Math.cos(n)*.6,2.85+Z(n)*.55,.1],[[`cone`,[.42,1.25,4],[Math.cos(n)*1.2,2.85+Z(n)*1.1,.05],t%2?`#ff8fb0`:`#ffb0c4`,[0,0,n-1.57],[1,1,.3]]]]}),...uy(e=>[[`vine`+dy(e),[e*.8,1.2,0],[[`cyl`,[.09,.15,1.9,5],[e*1.35,1.9,.1],`#3f7a4a`,[0,0,e*-.65]],[`ball`,[.28,1],[e*1.95,2.7,.1],`#ffd45e`],[`cone`,[.12,.45,4],[e*2.15,3,.1],iy,[0,0,e*-.7]]]]])],pose(e,{up:t,hit:n,z:r,o:i,g:a,sink:o=0}){a.position.y-=o*4;let s=Z(r*1.5)*.09;e.base.rotation.y=Z(r*.6)*.06,e.stalk.rotation.set(-t*.25+n*.35,0,s),e.head.rotation.set(-t*.45+n*.65,Z(r*.8)*.15,-s*1.4),e.head.position.x-=s*1.6,e.head.position.z+=n*.9-t*.45,e.head.position.y-=n*.45;for(let i=0;i<6;i++){let a=e[`petal`+i];a.position.x+=e.head.position.x,a.position.z+=e.head.position.z,a.position.y-=n*.45,a.rotation.set(t*.5,0,Z(r*2+i)*.08),a.scale.setScalar(1+t*.25+Z(r*2+i*1.7)*.05)}e.vineL.rotation.set(-t*.7+n*1.7+Z(r*1.8)*.2,0,Z(r*1.4)*.2),e.vineR.rotation.set(-t*.7+n*1.7+Z(r*1.6+1)*.2,0,Z(r*1.3+2)*.2)}},sprig:{joints:[[`body`,[0,.35,0],[[`ball`,[.3,1],[0,.5,0],`#5aa860`,[0,0,0],[1,1.15,1]],[`cone`,[.2,.4,4],[0,.95,0],`#ff8fb0`],...uy(e=>ly(e*.12,.58,.26,.06))]],...uy(e=>[[`leaf`+dy(e),[e*.22,.6,0],[[`cone`,[.14,.5,4],[e*.42,.72,0],`#86c46a`,[0,0,e*-1.1],[1,1,.3]]]],[`leg`+dy(e),[e*.14,.3,0],[[`cone`,[.07,.32,4],[e*.14,.14,0],`#5b4038`,[Math.PI,0,0]]]]])],pose(e,{w:t,go:n,up:r,hit:i,z:a}){e.legL.rotation.x=Z(t*2)*.9*n,e.legR.rotation.x=-Z(t*2)*.9*n,e.body.position.y+=Math.abs(Z(t*2))*.12*n,e.body.position.z+=i*.3-r*.15,e.body.rotation.x=i*.5-r*.35,e.leafL.rotation.z=Z(a*6)*.25+r,e.leafR.rotation.z=-Z(a*6)*.25-r}},lurk:{joints:[[`body`,[0,.5,0],[[`rock`,[.8],[0,.4,0],`#7c8796`,[.3,.5,0],[1.1,.7,1]],[`ball`,[.5,1],[0,.3,.2],`#c96a8a`,[0,0,0],[1.1,.5,1]]]],[`lid`,[0,.55,-.6],[[`rock`,[.78],[0,.72,0],`#6a7484`,[.1,.9,0],[1.1,.6,1.02]],[`cone`,[.14,.5,4],[-.3,1.2,.1],`#33364d`,[0,0,.4]],...[-.4,-.13,.13,.4].map(e=>[`cone`,[.08,.26,4],[e,.42,.62-Math.abs(e)*.4],iy,[Math.PI,0,0]])]],[`eyes`,[0,.6,.3],uy(e=>ly(e*.22,.62,.42,.1))],...uy(e=>[.4,-.4].map((t,n)=>[`leg`+dy(e)+n,[e*.55,.45,t],[[`cyl`,[.12,.16,.6,5],[e*.72,.18,t],`#b5597a`,[0,0,e*.4]]]]))],pose(e,{w:t,go:n,up:r,hit:i,z:a,o,wake:s}){for(let[r,i]of[[`legL0`,0],[`legR1`,0],[`legR0`,Math.PI],[`legL1`,Math.PI]])e[r].rotation.x=Z(t*1.3+i)*.8*n,e[r].scale.setScalar(Math.max(.01,s));let c=s*.3+Math.abs(Z(t*1.3))*.1*n;e.body.position.y+=c-.1,e.lid.position.y+=c-.1,e.eyes.position.y+=c-.05+r*.1,e.eyes.scale.setScalar(Math.max(.01,s)),e.lid.rotation.x=-(s*(.28+Math.abs(Z(t*1.3))*.12*n)+r*.75)*(1-i)+Z(a*.7+o.id)*.008;for(let t of[`body`,`lid`,`eyes`])e[t].position.z+=i*.55-r*.25}},flit:{joints:[[`body`,[0,1.4,0],[[`ball`,[.17,1],[0,1.4,0],`#e9d6d0`,[0,0,0],[.8,.8,1.7]],[`ball`,[.13,1],[0,1.45,.3],`#8a6f9e`],...uy(e=>[...ly(e*.08,1.48,.38,.05),[`cyl`,[.012,.02,.3,3],[e*.1,1.64,.36],`#8a6f9e`,[.5,0,e*-.5]]])]],...uy(e=>[[`wing`+dy(e),[e*.1,1.46,0],[[`cone`,[.42,.8,3],[e*.48,1.46,.08],`#cbb7ea`,[0,0,e*1.57],[1,1,.08]].slice(0,6),[`ball`,[.3,0],[e*.42,1.46,-.22],`#a78fd6`,[0,0,0],[1.1,.07,.9]],[`ball`,[.1,0],[e*.45,1.49,-.18],`#ffd97a`,[0,0,0],[1,.2,1]]]]])],pose(e,{up:t,hit:n,z:r,o:i,g:a}){let o=Z(r*(i.wind>0?38:24)+i.id)*.75;e.wingL.rotation.z=-o-.15,e.wingR.rotation.z=o+.15,e.body.rotation.x=.15+n*.6-t*.5,a.position.y+=Z(r*3+i.id*2)*.18+t*.35-n*.55,a.rotation.z=Z(r*2+i.id)*.15}}};function py(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new bc;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=my(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=my(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function my(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?L:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new rc(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var hy=new Float64Array(1),gy=new Int32Array(hy.buffer);function _y(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)hy[0]=u[e+t],n^=gy[0]^gy[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,vy(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>vy(e,y,b));return x.setIndex(v>65535?new ac(_.buffer,1):new ic(_,1)),x}function vy(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var yy=e=>e>=7?Math.round(e*1.6):e,by=(e,t,n)=>Math.sin(e*2.1+t*1.3)*Math.cos(n*2.4-e*1.7)+.5*Math.sin(t*4.3+n*3.1+e),xy={box:e=>new Tu(...e),cyl:e=>new ed(e[0],e[1],e[2],yy(e[3]||7),e[2]>.6?3:1),ball:e=>new rd(e[0],e[0]<.09?1:e[0]<.2?2:3),rock:e=>function(e){let t=new rd(1,e>.3?3:1);t.deleteAttribute(`uv`),t.deleteAttribute(`normal`),t=_y(t,.001);let n=t.attributes.position,r=new V;for(let t=0;t<n.count;t++){r.fromBufferAttribute(n,t);let i=1;for(let[e,t,n,a]of[[.7,.6,.3,.8],[-.6,.7,.4,.84],[.2,.75,-.7,.82],[-.8,-.1,-.6,.86],[.9,-.2,-.4,.88],[.1,.1,1,.86]]){let o=Math.hypot(e,t,n),s=(r.x*e+r.y*t+r.z*n)/o;s>a&&(i=Math.min(i,a/s))}r.multiplyScalar(e*i*(1+by(r.x*1.6,r.y*1.6,r.z*1.6)*.055)),n.setXYZ(t,r.x,r.y,r.z)}return t.computeVertexNormals(),t}(e[0]),leaves:function([e,t,n,r=1]){let i=[],a=[],o=r*9301+7,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff,c=new V,l=new V,u=new V,d=new V;for(let r=0;r<t;r++){let o=1-2*(r+.5)/t,f=r*2.39996+s()*.6,p=Math.sqrt(1-o*o);c.set(Math.cos(f)*p,o,Math.sin(f)*p),d.copy(c).multiplyScalar(e*(.62+s()*.42)),l.set(s()-.5,s()-.5,s()-.5).cross(c).normalize(),u.crossVectors(c,l).addScaledVector(c,(s()-.35)*1.1).normalize();let m=n*(.7+s()*.6),h=d.clone().addScaledVector(u,m),g=d.clone().addScaledVector(u,-m),_=d.clone().addScaledVector(l,m*.42).addScaledVector(c,m*.12),v=d.clone().addScaledVector(l,-m*.42).addScaledVector(c,m*.12);for(let e of[g,_,h,g,h,v])i.push(e.x,e.y,e.z),a.push(c.x,c.y,c.z)}let f=new bc;return f.setAttribute(`position`,new oc(i,3)),f.setAttribute(`normal`,new oc(a,3)),f},blade:function([e,t,n=.3]){let r=r=>[e*(1-r)**.7,t*r*(1-n*n*r*.4),t*n*r*r],i=[],a=[];for(let e=0;e<3;e++){let[t,n,o]=r(e/3),[s,c,l]=r((e+1)/3),u=[[-t,n,o],[t,n,o],[s,c,l],[-t,n,o],[s,c,l],[-s,c,l]];for(let t of e===2?u.slice(0,3):u)i.push(...t),a.push(0,.9,.44)}let o=new bc;return o.setAttribute(`position`,new oc(i,3)),o.setAttribute(`normal`,new oc(a,3)),o},cone:e=>new td(e[0],e[1],yy(e[2]||7)),ring:e=>new sd(e[0],e[1],8,Math.max(18,e[2]||12)),dome:e=>new od(e[0],18,9,0,Math.PI*2,0,e[1]||Math.PI/2)},Sy=(e,t)=>Array.from({length:e},(n,r)=>t(r/e*Math.PI*2,r)).flat(),Cy=`#a98563`,wy=`#6d5146`,Ty=`#d9a441`,Ey=`#7c8796`,e2=`#f0705a`,t2=`#7fe8d0`,n2=`#f3e3c3`,r2=`#8d6a8f`,i2={driftwood:[[[`cyl`,[.12,.16,1.3],[0,.16,0],Cy,[0,.3,1.5]],[`cyl`,[.08,.11,1],[.1,.34,.1],`#c2a07c`,[.2,1.4,1.45]],[`cyl`,[.03,.06,.5],[.4,.4,0],Cy,[0,0,-.6]]]],reeds:[Sy(13,(e,t)=>[[`blade`,[.035,1+t%4*.22,.25+t%3*.12],[Math.cos(e)*(.08+t%3*.08),0,Math.sin(e)*(.08+t%3*.08)],t%3?`#a8a35a`:`#7f9a5c`,[0,-e+1.57,0]]]).concat(Sy(4,e=>[[`cyl`,[.035,.035,.24,6],[Math.cos(e)*.13,1.16,Math.sin(e)*.13],`#6b4a34`],[`cyl`,[.01,.012,1.1,4],[Math.cos(e)*.13,.55,Math.sin(e)*.13],`#9a9455`]])),Sy(8,e=>[[`blade`,[.03,.18,.1],[Math.cos(e)*.16,0,Math.sin(e)*.16],`#8a8a50`,[0,-e,0]]])],clams:[Sy(3,e=>[[`dome`,[.2],[Math.cos(e)*.3,.02,Math.sin(e)*.3],`#e9d6d0`,[.35,e,0],[1,.7,.8]],[`dome`,[.13],[Math.cos(e)*.3,.1,Math.sin(e)*.3],e2,[.35,e,0],[1,.6,.8]]])],rubble:[[[`cone`,[.16,.5,4],[0,.18,0],`#33364d`,[.3,0,.4]],[`cone`,[.12,.36,4],[.25,.12,.1],`#484c6b`,[-.4,0,-.5]],[`rock`,[.17],[-.25,.1,.1],Ey],[`rock`,[.12],[0,.08,.3],`#939eac`]]],bush:[[[`leaves`,[.58,170,.13,11],[0,.4,0],`#3f7d57`,[0,0,0],[1.1,.78,1.1]],[`leaves`,[.36,80,.12,12],[.38,.3,.2],`#578f5e`],...Sy(10,(e,t)=>[[`ball`,[.075],[Math.cos(e)*(.46+t%2*.1),.34+t%3*.16,Math.sin(e)*(.46+t%2*.1)],`#ff4f6d`,[0,0,0],[1,1,1],.35]])],[[`leaves`,[.54,130,.13,11],[0,.34,0],`#5a7458`,[0,0,0],[1.05,.68,1.05]],[`leaves`,[.32,60,.12,12],[.36,.27,.2],`#6b8262`]]],glowcaps:[Sy(5,(e,t)=>{let n=.2+t*.1,r=Math.cos(e)*.22,i=Math.sin(e)*.22;return[[`cyl`,[.03,.055,n,7],[r,n/2,i],`#d9cfe8`,[0,0,r*.5]],[`dome`,[.14+t*.022],[r,n-.02,i],`#7a62d8`,[0,0,0],[1,.8,1],.5],[`cyl`,[.12+t*.02,.05,.05,9],[r,n-.02,i],`#9ff0ff`,[0,0,0],[1,1,1],1.6]]})],tree:[[[`cyl`,[.2,.36,1.1,9],[.02,.5,0],`#4a3c40`,[0,0,.1]],[`cyl`,[.15,.21,1.1,9],[-.12,1.45,.03],`#54444a`,[.08,.4,.14]],[`cyl`,[.07,.15,1.2,8],[-.13,2.45,.1],`#5d4c52`,[.05,0,-.12]],...Sy(5,(e,t)=>[[`cyl`,[.05,.13,.7,6],[Math.cos(e)*.34,.08,Math.sin(e)*.34],`#4a3c40`,[Math.sin(e)*-1.15,0,Math.cos(e)*1.15]]]),...Sy(4,e=>[[`cyl`,[.03,.08,1.1,6],[Math.cos(e+.5)*.42-.1,2,Math.sin(e+.5)*.42],`#5d4c52`,[Math.sin(e+.5)*.85,0,-Math.cos(e+.5)*.85]]]),[`leaves`,[.95,190,.17,3],[-.1,3.15,.1],`#2f7d74`,[0,0,0],[1,.78,1]],...Sy(5,(e,t)=>[[`leaves`,[.7,105,.16,t+5],[Math.cos(e+.5)*.88-.08,2.35+t%2*.3,Math.sin(e+.5)*.88],t%2?`#256a68`:`#3c8f7c`,[0,t,0],[1.05,.66,1.05]]]),...Sy(6,(e,t)=>{let n=Math.cos(e)*1.05,r=Math.sin(e)*1.05,i=1.55-t%3*.13;return[[`cyl`,[.008,.008,.45,3],[n,i+.28,r],`#54444a`],[`cyl`,[.03,.09,.15,8],[n,i,r],`#ffd98a`,[0,0,0],[1,1,1],1.5]]})],[[`cyl`,[.24,.4,.4,9],[0,.15,0],`#4a3c40`],[`cyl`,[.21,.21,.03,9],[0,.36,0],`#c9a27a`],...Sy(5,e=>[[`cyl`,[.05,.13,.7,6],[Math.cos(e)*.34,.08,Math.sin(e)*.34],`#4a3c40`,[Math.sin(e)*-1.15,0,Math.cos(e)*1.15]]])]],boulder:[[[`rock`,[.85],[0,.4,0],Ey,[.3,.5,0],[1.1,.85,1]],[`rock`,[.45],[.65,.2,.35],`#6a7484`],[`cone`,[.14,.5,4],[-.35,1,.2],`#33364d`,[0,0,.4]]],[[`rock`,[.2],[0,.05,0],Ey],[`rock`,[.15],[.4,.03,.2],Ey]]],waylamp:[[[`cyl`,[.3,.42,.3,6],[0,.12,0],Ey],[`cyl`,[.13,.2,1.1,6],[0,.75,0],`#6a7484`],[`cyl`,[.36,.18,.28,6],[0,1.4,0],Ty],[`cone`,[.4,.3,6],[0,2.02,0],`#24455c`],...Sy(3,e=>[[`cyl`,[.03,.03,.45,4],[Math.cos(e)*.28,1.72,Math.sin(e)*.28],Ty]])],[[`cyl`,[.3,.42,.3,6],[0,.12,0],Ey],[`cyl`,[.13,.2,1.1,6],[0,.75,0],`#6a7484`],[`cyl`,[.36,.18,.28,6],[0,1.4,0],Ty],[`cone`,[.2,.55,6],[0,1.72,0],`#ffb347`,[0,0,0],[1,1,1],3],[`cone`,[.4,.3,6],[0,2.1,0],`#24455c`],...Sy(3,e=>[[`cyl`,[.03,.03,.5,4],[Math.cos(e)*.28,1.75,Math.sin(e)*.28],Ty]])]],coral:[[[`cyl`,[.3,.45,.35,7],[0,.12,0],`#a85a6c`],...Sy(5,(e,t)=>[[`cyl`,[.07,.13,.9+t%3*.3,5],[Math.cos(e)*.3,.55,Math.sin(e)*.3],t%2?`#ff8fa0`:`#ffb59a`,[Math.sin(e)*.4,0,-Math.cos(e)*.4]],[`ball`,[.14,0],[Math.cos(e)*.52,1+t%3*.14,Math.sin(e)*.52],`#ffd6c0`]])],Sy(4,e=>[[`cyl`,[.06,.1,.25,5],[Math.cos(e)*.25,.1,Math.sin(e)*.25],`#a85a6c`]])],oyster:[Sy(4,(e,t)=>[[`dome`,[.24],[Math.cos(e)*.32,.03,Math.sin(e)*.32],`#5f6d7d`,[.4,e,0],[1.1,.5,.85]],[`ball`,[.07,1],[Math.cos(e)*.32,.2,Math.sin(e)*.32],t%2?`#f6f0ff`:`#cfe0ee`]]),Sy(4,e=>[[`dome`,[.18],[Math.cos(e)*.32,.01,Math.sin(e)*.32],`#5f6d7d`,[.1,e,0],[1,.3,.8]]])],dewpod:[[...Sy(6,(e,t)=>[[`cone`,[.13,.7,4],[Math.cos(e)*.25,.25,Math.sin(e)*.25],t%2?`#7fae86`:`#5f9478`,[Math.sin(e)*.9,0,-Math.cos(e)*.9]]]),[`ball`,[.22,1],[0,.45,0],`#8fd8ff`],[`ball`,[.13,1],[.2,.32,.12],`#c4ecff`]],Sy(6,e=>[[`cone`,[.12,.5,4],[Math.cos(e)*.22,.16,Math.sin(e)*.22],`#6d9474`,[Math.sin(e)*1.1,0,-Math.cos(e)*1.1]]])],cinder:[[[`rock`,[.7],[0,.35,0],`#4a3438`,[.3,.4,0],[1,1.1,1]],[`cone`,[.16,.7,5],[.2,.95,.1],`#ff6a35`,[0,0,-.3]],[`cone`,[.12,.5,5],[-.25,.85,.15],`#ffb04a`,[0,0,.4]],[`cone`,[.1,.4,5],[.1,.55,.6],`#ff6a35`,[1.1,0,0]]],[[`rock`,[.25],[0,.05,0],`#4a3438`],[`rock`,[.16],[.35,.04,.2],`#4a3438`]]],bog:[[[`ball`,[.55,1],[0,.08,0],`#4a3a2c`,[0,0,0],[1.2,.55,1]],...Sy(5,e=>[[`cone`,[.04,.5,3],[Math.cos(e)*.4,.4,Math.sin(e)*.35],`#7f8f52`,[Math.sin(e)*.3,0,-Math.cos(e)*.3]]])],[[`cyl`,[.5,.35,.08,9],[0,.03,0],`#352a20`]]],cache:[[[`cone`,[.6,.28,9],[0,.08,0],`#e8cf9c`],[`cyl`,[.03,.04,.6,4],[.15,.35,0],wy,[0,0,.35]],[`box`,[.24,.12,.03],[.06,.55,0],e2,[0,0,.35]]],[[`cyl`,[.45,.3,.06,9],[0,.03,0],`#a88a5c`]]],pillar:[[[`cyl`,[.55,.62,.25,6],[0,.12,0],`#5c7f88`],[`cyl`,[.36,.42,1.9,6],[0,1.15,0],`#7fa3a8`,[0,0,.04]],[`ring`,[.4,.06,6],[0,1.4,0],Ty,[1.57,0,0]],[`cyl`,[.55,.4,.25,6],[.05,2.15,0],`#5c7f88`,[0,.3,.12]]],[[`cyl`,[.45,.6,.35,6],[0,.12,0],`#5c7f88`],[`rock`,[.2],[.6,.08,.2],`#7fa3a8`]]],vault:[[[`cyl`,[1,1.15,.4,8],[0,.2,0],`#5c7f88`],[`dome`,[.85],[0,.4,0],`#3f6470`,[0,0,0],[1,.75,1]],[`ring`,[.45,.09,12],[0,.72,.62],Ty,[-.75,0,0]],[`ball`,[.2,1],[0,.74,.64],`#7fe0ff`]],[[`cyl`,[1,1.15,.4,8],[0,.2,0],`#5c7f88`],[`cyl`,[.75,.75,.04,8],[0,.42,0],`#12222c`],[`dome`,[.85],[-.85,.35,-.5],`#3f6470`,[.4,0,1.1],[1,.75,1]]]],shoal:[[[`ring`,[.75,.025,20],[0,.32,0],`#dff7f2`,[1.57,0,0]],[`ring`,[.42,.025,16],[.1,.33,.1],`#dff7f2`,[1.57,0,0]],[`ball`,[.17,1],[0,.42,0],`#8fb4c9`,[0,0,.5],[1.7,.8,.5]],[`cone`,[.13,.25,3],[-.3,.28,0],`#5f8aa5`,[0,0,-1]]],[[`ring`,[.3,.015,14],[0,.32,0],`#a9cfd0`,[1.57,0,0]]]],lumen:[Sy(5,(e,t)=>[[`cone`,[.17,.9+t%3*.35,5],[Math.cos(e)*.3,.4+t%3*.12,Math.sin(e)*.3],t%2?`#7ff0e4`:`#58c7e8`,[Math.sin(e)*.45,0,-Math.cos(e)*.45]]]).concat([[`cone`,[.24,1.7,5],[0,.75,0],`#b4fff2`]]),Sy(4,e=>[[`cone`,[.08,.2,4],[Math.cos(e)*.25,.08,Math.sin(e)*.25],`#4a8fa5`]])],seam:[[[`rock`,[.8],[0,.4,0],`#4d4a63`,[.2,.3,0],[1.1,.95,.9]],[`box`,[.16,1,.2],[.2,.6,.62],Ty,[.35,.3,.7]],[`box`,[.12,.7,.2],[-.35,.5,.6],`#f0c060`,[.2,-.3,-.5]],[`box`,[.14,.8,.2],[.1,1.08,.1],Ty,[1.4,.3,.8]]],[[`rock`,[.25],[0,.05,0],`#4d4a63`],[`rock`,[.16],[.4,.03,.2],`#4d4a63`]]],emberroots:[Sy(5,e=>[[`cone`,[.09,.55,5],[Math.cos(e)*.16,.22,Math.sin(e)*.16],`#ff7a45`,[Math.sin(e)*.6,0,-Math.cos(e)*.6]]]).concat([[`ball`,[.16,0],[0,.15,0],`#ffc060`]])],wreck:[[...[-1,-.35,.3,.95].flatMap((e,t)=>[[`cyl`,[.06,.1,1.7-t*.12],[.62,.65,e],wy,[0,0,-.45]],[`cyl`,[.06,.1,1.35+t*.1],[-.62,.5,e],wy,[0,0,.5]]]),[`box`,[.2,.22,2.9],[0,.1,0],`#54403c`],[`box`,[.07,.35,2.2],[.5,.4,0],Cy,[0,0,-.45]],[`box`,[.07,.35,1.5],[-.48,.35,.3],Cy,[0,0,.5]],[`ring`,[.35,.07,10],[.1,.5,1.45],Ty],[`cyl`,[.17,.17,.4,8],[0,.35,-.5],Ty,[1.4,0,.3]]],[[`box`,[.2,.2,2.9],[0,.06,0],`#54403c`],[`cyl`,[.06,.1,.8],[.5,.3,.4],wy,[0,0,-.5]]]]},a2={campfire:[...Sy(5,e=>[[`cyl`,[.07,.09,.75,5],[Math.cos(e)*.2,.2,Math.sin(e)*.2],Cy,[Math.sin(e)*.8,0,-Math.cos(e)*-.8]]]),...Sy(8,e=>[[`rock`,[.13],[Math.cos(e)*.5,.05,Math.sin(e)*.5],Ey]])],brazier:[[`cyl`,[.65,.4,.5,8],[0,.65,0],Ey],[`cyl`,[.22,.4,.45,6],[0,.2,0],`#5d6776`],[`ring`,[.62,.06,12],[0,.88,0],Ty,[1.57,0,0]],[`cyl`,[.09,.09,.8,5],[0,.95,0],Cy,[0,.4,1.4]]],bench:[[`box`,[1.5,.14,.8],[0,.75,0],Cy],...[[-.6,-.3],[.6,-.3],[-.6,.3],[.6,.3]].map(([e,t])=>[`box`,[.13,.7,.13],[e,.35,t],wy]),[`cyl`,[.05,.05,.5,5],[.3,.87,0],wy,[0,.6,1.57]],[`box`,[.2,.14,.14],[.5,.9,-.14],Ey],[`cone`,[.09,.35,4],[-.4,.88,.1],`#33364d`,[1.5,0,0]]],chest:[[`box`,[1,.45,.65],[0,.25,0],Cy],[`cyl`,[.33,.33,1,8],[0,.48,0],wy,[0,0,1.57]],[`box`,[.12,.72,.7],[-.32,.36,0],Ty],[`box`,[.12,.72,.7],[.32,.36,0],Ty],[`ball`,[.09,0],[0,.45,.35],e2]],pot:[[`ball`,[.5,1],[0,.55,0],Ty,[0,0,0],[1,.8,1]],[`ring`,[.42,.07,12],[0,.83,0],`#a87628`,[1.57,0,0]],[`cyl`,[.38,.38,.06,10],[0,.82,0],e2],...Sy(3,e=>[[`cyl`,[.05,.05,.4,5],[Math.cos(e)*.35,.15,Math.sin(e)*.35],wy]])],planter:[[`box`,[1.5,.4,1],[0,.2,0],Cy],[`box`,[1.3,.1,.8],[0,.4,0],`#4a3833`],[`ball`,[.28,0],[-.35,.55,0],`#52a566`],[`ball`,[.28,0],[.35,.55,0],`#3f8f5b`]],bedroll:[[`box`,[.95,.12,1.8],[0,.07,0],r2],[`box`,[.8,.06,1.1],[0,.15,.25],e2],[`cyl`,[.16,.16,.8,7],[0,.2,-.7],n2,[0,0,1.57]]],glowpost:[[`cyl`,[.07,.11,1.5,6],[0,.75,0],wy],[`ball`,[.23,1],[0,1.6,0],t2],[`cone`,[.3,.22,7],[0,1.86,0],`#e9d6d0`]]};Object.assign(a2,{skiff:[[`box`,[.95,.14,2.2],[0,.06,0],wy],[`box`,[.1,.34,2.2],[.5,.26,0],Cy,[0,0,-.2]],[`box`,[.1,.34,2.2],[-.5,.26,0],Cy,[0,0,.2]],[`cone`,[.56,.9,4],[0,.2,1.45],Cy,[1.57,.785,0],[1,1,.55]],[`box`,[1,.36,.1],[0,.26,-1.1],Cy],[`cyl`,[.045,.06,2.7,6],[0,1.4,-.72],wy],[`box`,[1.15,1.25,.04],[0,1.85,-.64],`#d8c79a`,[.1,0,0]],[`box`,[.4,.4,.05],[.25,1.6,-.61],e2,[.1,0,0]],[`cyl`,[.03,.03,1.3,5],[0,2.48,-.64],Cy,[0,0,1.57]],[`ring`,[.16,.04,9],[.5,.35,.5],Ty,[0,1.57,0]]],lathe:[[`box`,[1.4,.16,.75],[0,.7,0],wy],...[-.5,.5].map(e=>[`box`,[.18,.65,.6],[e,.33,0],Cy]),[`ring`,[.34,.08,14],[-.45,1.12,0],Ty,[0,1.57,0]],[`cyl`,[.07,.07,.9,7],[0,1.1,0],Ty,[0,0,1.57]],[`cone`,[.13,.5,5],[.5,1.02,0],`#7ff0e4`]],locker:[[`box`,[.95,1.1,.7],[0,.57,0],`#4a5f7c`],[`box`,[.75,.85,.08],[0,.57,.36],`#b9d9e8`],[`cyl`,[.05,.05,.3,5],[.28,.6,.43],Ty],...Sy(3,e=>[[`cone`,[.1,.4,5],[Math.cos(e)*.25,1.28,Math.sin(e)*.18],`#7ff0e4`]])],rack:[...[-.65,.65].map(e=>[`cyl`,[.05,.08,1.4,5],[e,.7,0],wy]),[`cyl`,[.025,.025,1.4,4],[0,1.25,0],n2,[0,0,1.57]],...[-.65,.65].map(e=>[`cyl`,[.04,.04,.7,4],[e,.3,0],Cy,[1,0,0]])],fence:[...[-.32,0,.32].map((e,t)=>[`cone`,[.15,1.15+t%2*.2,5],[e,.5,0],t%2?`#c2a07c`:Cy,[0,t,e*.2]]),[`cyl`,[.04,.04,.95,4],[0,.5,.13],`#c9b458`,[0,0,1.57]]],wall:[[`rock`,[.42],[-.18,.28,0],Ey],[`rock`,[.38],[.24,.3,.05],`#6a7484`],[`rock`,[.33],[0,.78,0],`#939eac`],[`rock`,[.18],[.3,.75,.05],Ey]],door:[...[-.42,.42].map(e=>[`cyl`,[.07,.1,1.5,6],[e,.7,0],wy]),...[-.25,-.08,.09,.26].map((e,t)=>[`cyl`,[.035,.035,.9,4],[e,.65,0],t%2?`#c9b458`:`#8fae5d`]),[`cyl`,[.05,.05,1,5],[0,1.35,0],Ty,[0,0,1.57]]],mast:[[`cyl`,[.06,.12,3,6],[0,1.5,0],wy],[`cone`,[.08,.8,5],[0,3.35,0],Ty],[`ring`,[.22,.04,10],[0,2.8,0],Ty,[1.57,0,0]],[`ring`,[.3,.04,10],[0,2.45,0],`#a87628`,[1.57,0,0]]],bell:[...[-.55,.55].map(e=>[`cyl`,[.07,.1,1.7,6],[e,.8,0],wy,[0,0,e*-.25]]),[`cyl`,[.06,.06,1.1,5],[0,1.6,0],Cy,[0,0,1.57]],[`cyl`,[.12,.4,.6,9],[0,1.15,0],Ty],[`ring`,[.4,.05,12],[0,.86,0],`#a87628`,[1.57,0,0]],[`ball`,[.1,0],[0,.8,0],t2]]});var o2=[[[`cyl`,[2.3,2.6,.5,10],[0,.1,0],`#5d6776`],[`rock`,[.5],[1.1,.5,.6],Ey],[`rock`,[.35],[-.9,.45,-.8],Ey],[`box`,[.2,1.7,.2],[-.9,.9,.7],wy,[.3,0,.35]]],[[`cyl`,[2.1,2.5,.8,10],[0,.3,0],Ey],[`cyl`,[1.9,1.9,.12,10],[0,.75,0],`#939eac`]],[...Sy(6,e=>[[`cyl`,[.1,.14,4.6,6],[Math.cos(e)*1.3,3,Math.sin(e)*1.3],Cy,[Math.sin(e)*-.12,0,Math.cos(e)*.12]]]),[`cyl`,[1.2,1.2,.15,6],[0,3,0],wy],[`cyl`,[1.35,1.2,.2,6],[0,5.3,0],wy]],[[`ring`,[.75,.13,12],[0,2,0],Ty,[0,.6,0]],[`ring`,[.45,.1,10],[.5,3.8,.3],Ty,[0,-.4,0]],[`cyl`,[.12,.12,4.6,6],[0,3,0],`#a87628`]],[[`cyl`,[.85,.85,.15,10],[0,5.5,0],Ty],[`ball`,[.72,1],[0,6.25,0],`#bfe9f2`],[`cone`,[1.15,.8,8],[0,7.4,0],e2],...Sy(4,e=>[[`cyl`,[.05,.05,1.6,5],[Math.cos(e)*.85,6.3,Math.sin(e)*.85],Ty]])],[[`ball`,[.8,1],[0,6.25,0],`#fff0b0`]]],s2=(e,t,n)=>Sy(9,(r,i)=>[[`blade`,[.028,n*(.75+i%4*.2),.35+i%3*.2],[Math.cos(r)*(.05+i%3*.05),0,Math.sin(r)*(.05+i%3*.05)],i%2?e:t,[0,-r+1.57+i,0]]]),c2={top:[...Sy(9,(e,t)=>[[`rock`,[.36+t%3*.09],[Math.cos(e)*1.05,.12,Math.sin(e)*1.05],t%2?Ey:`#6a7484`]]),[`cyl`,[.95,.95,.08,14],[0,.07,0],`#0c1020`],[`cyl`,[.05,.05,1.5,5],[-.25,.5,.75],Cy,[-.35,0,0]],[`cyl`,[.05,.05,1.5,5],[.25,.5,.75],Cy,[-.35,0,0]],...[.2,.55,.9].map(e=>[`cyl`,[.04,.04,.55,5],[0,e,.92-e*.36],Cy,[0,0,1.57]])],deep:[[`cyl`,[.95,1.1,.1,12],[0,.04,0],`#d8cfa8`],...[-.3,.3].map(e=>[`cyl`,[.06,.06,5,5],[e,2.4,0],Cy]),...[.5,1,1.5,2,2.5,3,3.5,4].map(e=>[`cyl`,[.045,.045,.62,5],[0,e,0],Cy,[0,0,1.57]])]},l2={...Ev,hover:{n:9,zone:[1.7,6.5],clump:1,lift:2.5,parts:[[`rock`,[.5],[0,.5,0],`#6f7f8c`,[.4,0,.2],[.8,1.7,.7]],[`rock`,[.17],[.55,-.1,.2],`#5e6d7a`],[`rock`,[.11],[-.4,-.35,-.1],`#5e6d7a`],[`ring`,[.16,.025,18],[.02,.62,.36],`#7ff0e4`,[-.15,.1,0],[1,1,1],2.2],[`box`,[.03,.42,.03],[.02,.4,.36],`#7ff0e4`,[-.15,0,.5],[1,1,1],2.2]]},starflower:{n:260,biome:`meadow`,zone:[1.6,6.5],clump:5,sway:.4,parts:[...s2(`#7fa262`,`#6c9a55`,.3),...Sy(3,e=>Sy(5,t=>[[`cone`,[.03,.12,4],[Math.cos(e)*.13+Math.cos(t)*.05,.42,Math.sin(e)*.13+Math.sin(t)*.05],`#ffe9b0`,[Math.sin(t)*1.3,0,-Math.cos(t)*1.3],[1,1,1],.7]]))]},fern:{n:220,biome:`fen`,zone:[1.5,6.5],clump:5,sway:.4,parts:[...Sy(7,(e,t)=>[[`blade`,[.05,.62,1.1],[0,0,0],t%2?`#4a6fa0`:`#3b5688`,[0,e,0]]]),[`ball`,[.05],[0,.4,0],`#9ff0ff`,[0,0,0],[1,1,1],2]]},cracks:{n:200,biome:`kiln`,zone:[1.5,6.5],clump:3,parts:[[`rock`,[.2],[0,.03,0],`#5a3c34`,[0,0,0],[1.4,.5,1]],[`box`,[.36,.03,.035],[0,.11,.05],`#ff7a3c`,[.1,.5,.1],[1,1,1],1.8]]},dusk:{n:160,biome:`sump`,zone:[1.5,6.5],clump:5,sway:.3,parts:[...s2(`#4f5f4a`,`#3a4a42`,.65),[`ball`,[.045],[.1,.7,0],`#c8ff9a`,[0,0,0],[1,1,1],1.8]]},litter:{n:420,biome:`bellwood`,zone:[1.5,6.5],clump:5,parts:Sy(6,(e,t)=>[[`blade`,[.06,.16,.9],[Math.cos(e)*.2,.01,Math.sin(e)*.2],t%2?`#8a6a42`:`#5b7a5a`,[1.2,e,0]]])},fan:{n:260,biome:`coral`,zone:[.6,6],clump:4,sway:.2,parts:Sy(7,(e,t)=>[[`blade`,[.05,.4+t%3*.1,.2],[Math.cos(e)*.08,0,Math.sin(e)*.08],t%2?`#ff8fa0`:`#d8688a`,[0,e,0],[1,1,1],.25]])},spikes:{deep:!0,n:260,zone:[.6,9],clump:3,parts:[[`cone`,[.16,.75,5],[0,.3,0],`#5a5674`],[`cone`,[.1,.4,5],[.24,.15,.08],`#6d6888`]]},moss:{deep:!0,n:500,zone:[.6,3.4],clump:5,glow:.45,parts:Sy(4,(e,t)=>[[`ball`,[.05+t*.012,0],[Math.cos(e)*.14,.04,Math.sin(e)*.14],t%2?`#4fb3a0`:`#6d7fe0`]])},grass:{n:900,biome:`bellwood`,zone:[1.5,6.5],clump:9,sway:.5,parts:s2(`#5f8a55`,`#3f6a4a`,.45)},dune:{n:420,zone:[.95,1.7],clump:4,sway:.3,parts:s2(`#cdbb72`,`#b3ab68`,.4)},pebbles:{n:420,zone:[-.2,2.2],clump:3,parts:[[`rock`,[.09],[0,.03,0],`#a99f92`],[`rock`,[.06],[.16,.02,.07],`#8f98a3`],[`rock`,[.045],[-.1,.02,.13],`#d8c9b0`]]},star:{n:90,zone:[-.3,.9],clump:1,parts:Sy(5,e=>[[`cone`,[.07,.24,4],[Math.cos(e)*.1,.03,Math.sin(e)*.1],`#e98a6a`,[0,-e,-1.57]]])},weed:{n:260,zone:[-1.2,.35],clump:3,sway:.5,parts:s2(`#3f7f6d`,`#2f6a66`,.5)}},u2={marl:[[`cyl`,[.24,.46,.75,8],[0,.72,0],`#e2674a`],[`cyl`,[.47,.5,.09,8],[0,.38,0],n2],[`ball`,[.4,1],[0,1.33,0],Ty],[`ring`,[.27,.05,12],[0,1.07,0],`#a87628`,[1.57,0,0]],[`cyl`,[.25,.25,.1,12],[0,1.35,.35],`#a87628`,[1.57,0,0]],[`cyl`,[.19,.19,.12,12],[0,1.35,.36],`#24455c`,[1.57,0,0]],[`ball`,[.045,0],[-.075,1.37,.43],n2],[`ball`,[.045,0],[.075,1.37,.43],n2],[`cyl`,[.05,.05,.16,5],[0,1.77,0],`#a87628`],[`box`,[.34,.4,.2],[0,.85,-.36],`#24455c`]],tansy:[[`cyl`,[.2,.44,.8,7],[0,.72,0],`#4d8f6a`],[`cyl`,[.45,.48,.08,7],[0,.36,0],`#ffe08a`],[`ball`,[.29,1],[0,1.28,0],`#b97a56`],[`ball`,[.045,0],[-.1,1.29,.27],`#1c2238`],[`ball`,[.045,0],[.1,1.29,.27],`#1c2238`],[`cone`,[.43,.34,9],[0,1.6,0],`#d8c06a`],[`ball`,[.1,0],[.2,1.6,.18],`#ff7a8a`],[`ball`,[.08,0],[.29,1.53,.06],n2],[`cyl`,[.24,.18,.35,8],[0,.8,-.34],Cy]],bricket:[[`cyl`,[.4,.52,.75,8],[0,.72,0],`#3f5f8c`],[`box`,[.62,.5,.12],[0,.66,.42],wy],[`ball`,[.31,1],[0,1.27,0],`#e0b08c`],[`ball`,[.24,1],[0,1.13,.16],`#b5532f`,[0,0,0],[1.15,.75,.8]],[`ball`,[.045,0],[-.1,1.33,.29],`#1c2238`],[`ball`,[.045,0],[.1,1.33,.29],`#1c2238`],[`cyl`,[.24,.33,.28,8],[0,1.58,0],Ey],[`ring`,[.33,.04,10],[0,1.46,0],`#5d6776`,[1.57,0,0]]],leg:[[`cyl`,[.1,.1,.36,6],[0,-.14,0],`#24455c`],[`box`,[.2,.13,.3],[0,-.32,.05],wy]],arm:e=>{let[t,n,r]={marl:[`#c9563c`,n2,1],tansy:[`#3e7a58`,`#b97a56`,.85],bricket:[`#34507a`,`#e0b08c`,1.35]}[e];return[[`cyl`,[.08*r,.1*r,.45,6],[0,-.2,0],t],[`ball`,[.1*r,0],[0,-.45,0],n]]}},d2=(e=1.1)=>[`cyl`,[.04,.05,e,5],[0,e/2-.15,0],Cy],f2={wood:i2.driftwood[0],reed:i2.reeds[0],shard:i2.rubble[0].slice(0,2),timber:[[`cyl`,[.2,.2,1.2,8],[0,.2,0],wy,[0,0,1.57]],[`cyl`,[.17,.17,1.22,8],[0,.2,0],`#dcb98d`,[0,0,1.57]],[`cyl`,[.2,.2,1.1,8],[0,.5,.05],wy,[0,.3,1.57]]],stone:[[`rock`,[.38],[0,.3,0],Ey],[`rock`,[.22],[.4,.15,.2],`#939eac`]],brass:[[`ring`,[.32,.1,10],[0,.4,0],Ty],[`cyl`,[.12,.12,.5,8],[.35,.2,.2],`#a87628`,[.5,0,.6]]],shell:[[`dome`,[.42],[0,.1,0],`#e8895c`,[.3,0,0],[1.2,.9,1]],[`cone`,[.13,.35,6],[0,.55,.1],`#f6c08a`]],hide:[[`box`,[.9,.08,.8],[0,.2,0],r2,[.4,.2,0]],[`box`,[.6,.1,.5],[0,.27,.02],`#b99abb`,[.4,.2,0]]],ooze:[[`ball`,[.36,1],[0,.35,0],t2,[0,0,0],[1,.8,1]],[`ball`,[.15,0],[.35,.15,.2],`#b6fff0`]],berry:[[`ball`,[.2,1],[-.18,.2,0],`#ff5d73`],[`ball`,[.2,1],[.18,.22,.05],`#e8445e`],[`ball`,[.2,1],[0,.48,0],`#ff7a8a`],[`cone`,[.12,.3,4],[.15,.72,0],`#3f8f5b`,[0,0,-.7]]],glowcap:[[`cyl`,[.08,.11,.45,6],[0,.2,0],n2],[`dome`,[.4],[0,.4,0],`#8f7bff`]],clam:[[`dome`,[.42],[0,.15,0],`#e9d6d0`,[.3,0,0],[1,.7,.9]],[`dome`,[.42],[0,.13,.05],`#c9b0ad`,[3.1,0,0],[1,.4,.9]]],bakedclam:[[`dome`,[.42],[0,.35,-.15],`#c79c80`,[-.7,0,0],[1,.7,.9]],[`dome`,[.42],[0,.15,0],`#a87e66`,[3.14,0,0],[1,.5,.9]],[`ball`,[.22,1],[0,.2,.05],`#ffd08a`]],meat:[[`ball`,[.4,1],[0,.35,0],`#d9536a`,[0,0,0],[1.1,.7,.8]],[`cyl`,[.09,.09,.7,6],[.4,.4,0],n2,[0,0,1.3]]],roast:[[`ball`,[.42,1],[0,.35,0],`#9b5a33`,[0,0,0],[1.1,.75,.8]],[`cyl`,[.09,.09,.7,6],[.4,.4,0],n2,[0,0,1.3]]],chowder:[[`dome`,[.5],[0,.5,0],`#e9d6d0`,[3.14,0,0]],[`cyl`,[.44,.44,.06,10],[0,.49,0],`#ffe0a8`],[`ball`,[.1,0],[.12,.53,.1],e2],[`ball`,[.1,0],[-.15,.53,0],`#ff5d73`]],stew:[[`dome`,[.5],[0,.5,0],`#24455c`,[3.14,0,0]],[`cyl`,[.44,.44,.06,10],[0,.49,0],`#b5602f`],[`ball`,[.12,0],[.12,.54,.1],`#9b5a33`],[`ball`,[.1,0],[-.15,.54,0],`#8f7bff`]],poultice:[[`cyl`,[.2,.3,.5,7],[0,.28,0],`#bfe9f2`],[`cyl`,[.25,.31,.25,7],[0,.17,0],t2],[`cyl`,[.12,.12,.16,6],[0,.6,0],Cy]],crystal:[[`cone`,[.2,1,5],[0,.45,0],`#b4fff2`,[0,0,.15]],[`cone`,[.14,.7,5],[.24,.3,.05],`#58c7e8`,[0,0,-.35]],[`cone`,[.12,.55,5],[-.22,.25,.05],`#7ff0e4`,[0,0,.5]]],silk:[[`ball`,[.36,1],[0,.35,0],`#cbb7ea`,[0,0,0],[1.2,.7,.8]],[`ring`,[.3,.05,10],[0,.36,0],n2,[0,1.57,0]],[`ring`,[.32,.04,10],[.12,.36,0],n2,[.4,1.4,0]]],emberroot:[[`cone`,[.2,.95,6],[0,.4,0],`#ff7a45`,[Math.PI,0,.3]],[`cone`,[.1,.5,5],[.22,.45,0],`#ffc060`,[Math.PI,0,-.5]],[`ball`,[.16,0],[-.1,.9,0],`#6c9a55`]],feast:[[`cyl`,[.6,.5,.1,12],[0,.25,0],`#e8d9b8`],[`ball`,[.26,1],[-.15,.45,0],`#9b5a33`],[`cyl`,[.05,.05,.4,5],[-.42,.55,0],n2,[0,0,.9]],[`ball`,[.15,1],[.25,.4,.15],e2],[`cone`,[.1,.35,5],[.2,.45,-.2],`#ff8a4a`,[.6,0,-.5]],[`ball`,[.12,1],[.05,.4,.33],`#8f7bff`]],skewer:[[`cyl`,[.035,.035,1.3,5],[0,.5,0],Cy,[0,0,.8]],...[-.3,0,.3].map((e,t)=>[`ball`,[.17,1],[-e*.95,.5+e*.92,0],t===1?`#d9a05a`:`#9b5a33`])],preserve:[[`cyl`,[.33,.33,.6,10],[0,.35,0],`#d8435f`],[`cyl`,[.35,.35,.14,10],[0,.72,0],n2],[`box`,[.32,.24,.02],[0,.36,.33],`#f6ead0`]],mush:[[`dome`,[.5],[0,.5,0],`#5d4a3c`,[3.14,0,0]],[`cyl`,[.44,.44,.06,10],[0,.49,0],`#8b9088`],[`ball`,[.13,0],[.1,.52,.05],`#a3a89e`]],emberbroth:[[`dome`,[.5],[0,.5,0],`#5a5674`,[3.14,0,0]],[`cyl`,[.44,.44,.06,10],[0,.49,0],`#ff8a4a`],[`ball`,[.1,0],[.12,.54,.1],`#ffc060`],[`ball`,[.09,0],[-.15,.54,0],`#ffe0a8`]],lantern:[d2(.9),[`cyl`,[.2,.2,.07,8],[0,.74,0],Ty],[`cone`,[.14,.5,5],[0,1,0],`#b4fff2`],[`cone`,[.24,.2,8],[0,1.32,0],Ty],...Sy(4,e=>[[`cyl`,[.02,.02,.5,4],[Math.cos(e)*.18,1,Math.sin(e)*.18],Ty]])],lumenpick:[d2(),[`cone`,[.1,.55,4],[.26,.78,0],`#7ff0e4`,[0,0,-1.8]],[`cone`,[.1,.55,4],[-.26,.78,0],`#58c7e8`,[0,0,1.8]],[`ball`,[.1,0],[0,.82,0],Ty]],silkcoat:[[`cyl`,[.22,.5,.8,8],[0,.45,0],`#cbb7ea`],[`ring`,[.24,.08,10],[0,.84,0],n2,[1.57,0,0]],[`cyl`,[.4,.42,.08,8],[0,.38,0],`#8a6f9e`]],stormfin:[[`cone`,[.42,1,3],[0,.45,0],`#5a6fb0`,[0,0,.3],[1,1,.25]],[`box`,[.07,.8,.08],[.02,.45,.08],`#ffd45e`,[0,0,.35]]],rimeheart:[[`ball`,[.34,1],[0,.4,0],`#8fe6ff`],...Sy(5,e=>[[`cone`,[.1,.45,4],[Math.cos(e)*.36,.4+Math.sin(e)*.36,0],`#e8f8ff`,[0,0,e-1.57]]])],queenseed:[[`ball`,[.36,1],[0,.4,0],`#d8487a`,[0,0,0],[.85,1.15,.85]],[`cone`,[.18,.4,5],[0,.95,0],`#86c46a`],[`cone`,[.12,.35,4],[.25,.85,0],`#5aa860`,[0,0,-.9]]],galecloak:[[`cyl`,[.22,.55,.85,7],[0,.45,0],`#5a6fb0`],[`ring`,[.25,.07,10],[0,.88,0],`#ffd45e`,[1.57,0,0]],[`cone`,[.16,.5,3],[.35,.85,0],`#7088d0`,[0,0,-.9]],[`cone`,[.16,.5,3],[-.35,.85,0],`#7088d0`,[0,0,.9]]],rimeblade:[d2(.6),[`box`,[.42,.08,.12],[0,.45,0],Ty],[`cone`,[.17,1.3,4],[0,1.12,0],`#bfeeff`,[0,0,0],[1,1,.4]],[`cone`,[.07,.4,4],[.14,.7,0],`#8fe6ff`,[0,0,-.5]]],bloomstaff:[d2(1.5),[`ball`,[.16,1],[0,1.45,0],`#ffd45e`],...Sy(5,e=>[[`cone`,[.12,.35,4],[Math.cos(e)*.24,1.45,Math.sin(e)*.24],`#ff8fb0`,[Math.sin(e)*1.3,0,-Math.cos(e)*1.3]]])],mulch:[[`ball`,[.4,0],[0,.2,0],`#5f4a3a`,[0,0,0],[1.2,.6,1]],[`ball`,[.16,0],[.25,.4,.1],`#7b8a4a`],[`ball`,[.12,0],[-.2,.42,.15],`#8a6a4a`]],heartwick:[[`ball`,[.34,1],[0,.35,0],`#ff8f5a`],[`ring`,[.42,.06,10],[0,.35,0],Ty],[`cone`,[.14,.45,5],[0,.82,0],`#ffe27a`]],everlamp:[d2(1.3),[`ring`,[.24,.05,10],[0,1.4,0],Ty],[`ball`,[.18,1],[0,1.4,0],`#ffe27a`],[`cone`,[.09,.3,4],[0,1.78,0],Ty]],axe:[d2(),[`cone`,[.24,.42,4],[.2,.75,0],`#33364d`,[0,0,1.57],[1,1,.4]]],pick:[d2(),[`cone`,[.09,.5,4],[.24,.78,0],`#33364d`,[0,0,-1.8]],[`cone`,[.09,.5,4],[-.24,.78,0],`#33364d`,[0,0,1.8]]],spear:[d2(1.7),[`cone`,[.09,.4,4],[0,1.7,0],`#33364d`],[`cyl`,[.07,.07,.15,6],[0,1.45,0],`#c9b458`]],harpoon:[d2(1.7),[`cone`,[.1,.5,4],[0,1.75,0],Ty],[`cone`,[.05,.3,4],[.13,1.5,0],Ty,[0,0,-2.6]],[`cone`,[.05,.3,4],[-.13,1.5,0],Ty,[0,0,2.6]]],torch:[d2(.9),[`ball`,[.14,0],[0,.8,0],`#8fae5d`],[`cone`,[.13,.36,5],[0,1,0],`#ffb347`]],oilskin:[[`cyl`,[.2,.48,.8,8],[0,.45,0],`#4f7f6b`],[`dome`,[.24],[0,.82,0],`#3e6a59`],[`box`,[.05,.6,.05],[0,.42,.36],Ty,[-.3,0,0]]],shellguard:[[`dome`,[.5],[0,.35,0],`#e8895c`,[1.3,0,0],[1,.6,1]],[`ring`,[.42,.06,10],[0,.35,.02],n2]]},p2=[[`cyl`,[.95,1,.12,6],[0,.02,0],`#6d8d93`]];Object.assign(f2,{coralite:[[`cyl`,[.08,.14,.8,5],[0,.4,0],`#ff8fa0`,[0,0,.15]],[`cyl`,[.06,.09,.5,5],[.2,.5,0],`#ffb59a`,[0,0,-.7]],[`cyl`,[.06,.09,.45,5],[-.2,.45,.05],`#ffb59a`,[0,0,.8]],[`ball`,[.11,0],[-.06,.82,0],`#ffd6c0`]],pearl:[[`dome`,[.4],[0,.32,0],`#5f6d7d`,[3.14,0,0],[1.1,.7,1]],[`ball`,[.24,2],[0,.42,0],`#f6f0ff`]],coralmail:[[`cyl`,[.42,.48,.75,8],[0,.45,0],`#a85a6c`],...[.25,.47,.69].map(e=>[`ring`,[.46,.06,8],[0,e,0],`#ff8fa0`,[1.57,0,0]]),[`ball`,[.17,0],[.45,.82,0],`#ffb59a`],[`ball`,[.17,0],[-.45,.82,0],`#ffb59a`]],draught:[[`cyl`,[.12,.3,.5,8],[0,.28,0],`#cfe0ee`],[`cyl`,[.09,.09,.22,7],[0,.62,0],`#cfe0ee`],[`ball`,[.12,1],[0,.78,0],`#f6f0ff`]],dewpod:[[`ball`,[.36,1],[0,.38,0],`#8fd8ff`,[0,0,0],[.9,1.1,.9]],[`cone`,[.2,.35,5],[0,.85,0],`#5f9478`],[`ball`,[.07,0],[.18,.5,.26],`#ffffff`]],peat:[[`box`,[.8,.28,.5],[0,.16,0],`#4a3a2c`],[`box`,[.7,.26,.45],[.05,.43,0],`#5c4836`,[0,.3,0]],[`cone`,[.05,.3,3],[.1,.68,0],`#7f8f52`]],cinderstone:[[`cone`,[.34,.5,6],[0,.65,0],`#ff7a3c`],[`cone`,[.34,.45,6],[0,.2,0],`#d8482a`,[Math.PI,0,0]],[`ring`,[.33,.04,6],[0,.42,0],`#ffd06a`,[1.57,0,0]]],drownstone:[[`ball`,[.38,0],[0,.42,0],`#2f7fa8`,[.3,.4,0],[.8,1.25,.8]],[`ball`,[.16,0],[.1,.5,.22],`#9fe8ff`]],spade:[d2(1.1),[`box`,[.34,.42,.05],[0,1.1,0],`#33364d`],[`cone`,[.2,.22,4],[0,1.4,0],`#33364d`,[0,.785,0],[1.2,1,.2]]],cinderbrand:[d2(.6),[`ring`,[.14,.05,8],[0,.48,0],Ty],[`box`,[.2,.9,.07],[0,1,0],`#4a3438`],[`box`,[.08,.85,.1],[0,1,0],`#ff7a3c`],[`cone`,[.14,.3,4],[0,1.58,0],`#ffb04a`,[0,.785,0],[1,1,.4]]],homeshell:[[`cone`,[.32,.85,7],[0,.45,0],`#f3e3c3`,[0,0,.7]],[`ring`,[.24,.07,9],[.18,.22,0],`#7fe0ff`,[0,1.2,.5]],[`ball`,[.12,0],[.22,.2,.05],`#2f7fa8`]],fish:[[`ball`,[.34,1],[0,.35,0],`#8fb4c9`,[0,0,.3],[1.5,.75,.45]],[`cone`,[.24,.4,3],[-.55,.18,0],`#5f8aa5`,[0,0,-1.2],[1,1,.3]],[`ball`,[.06,0],[.32,.5,.13],`#1c2238`]],bakedfish:[[`ball`,[.34,1],[0,.35,0],`#c98a4a`,[0,0,.3],[1.5,.75,.45]],[`cone`,[.24,.4,3],[-.55,.18,0],`#8a5a33`,[0,0,-1.2],[1,1,.3]]],jerky:[[`box`,[.24,.95,.07],[-.15,.45,0],`#8a4434`,[0,0,.2]],[`box`,[.2,.8,.07],[.18,.42,.08],`#a55a40`,[.1,0,-.25]]],rod:[d2(1.8),[`cyl`,[.012,.012,.9,3],[.22,1.25,0],n2,[0,0,.5]],[`ball`,[.07,0],[.43,.86,0],e2]],mallet:[d2(1),[`cyl`,[.17,.17,.5,8],[0,.85,0],wy,[0,0,1.57]],[`ring`,[.17,.03,10],[.2,.85,0],Ty,[0,1.57,0]]],sling:[d2(.8),[`cyl`,[.03,.04,.4,5],[.14,.78,0],Cy,[0,0,-.6]],[`cyl`,[.03,.04,.4,5],[-.14,.78,0],Cy,[0,0,.6]],[`cyl`,[.02,.02,.5,4],[0,.93,.05],r2,[0,0,1.57]],[`cone`,[.07,.2,4],[0,.95,.1],`#33364d`,[1.57,0,0]]],mantle:[[`cone`,[.6,.6,9],[0,.55,0],`#d8c06a`],[`ring`,[.5,.05,12],[0,.32,0],`#8fae5d`,[1.57,0,0]],[`cyl`,[.12,.2,.18,8],[0,.88,0],e2]]});for(let e in a2)f2[e]=a2[e];var m2=new Map,h2=(e,t)=>(m2.has(e)||m2.set(e,function(e){return py(e.map(([e,t,n,r,i=[0,0,0],a=[1,1,1],o=0])=>{let s=xy[e](t);s.index&&(s=s.toNonIndexed()),s.deleteAttribute(`uv`),s.applyMatrix4(new ua().compose(new V(...n),new hi().setFromEuler(new ba(...i)),new V(...a)));let c=new U(r),l=s.attributes.position.count,u=new Float32Array(l*3),d=e===`leaves`,f=e===`blade`,p=s.attributes.position;for(let e=0;e<l;e+=3){let r=d?(.5+.62*Math.min(1,Math.max(0,(p.getY(e)-n[1])/(t[0]*a[1])*.5+.5)))*(.8+(e/6|0)*7919%97/97*.42):1;for(let t=0;t<3;t++)u[(e+t)*3]=c.r*r,u[(e+t)*3+1]=c.g*r,u[(e+t)*3+2]=c.b*r}if(f)for(let e=0;e<l;e++){let n=.45+.75*Math.min(1,p.getY(e)/(t[1]*.9));for(let t=0;t<3;t++)u[e*3+t]*=n}return s.setAttribute(`color`,new rc(u,3)),s.setAttribute(`glow`,new rc(new Float32Array(l).fill(o),1)),s}))}(t)),m2.get(e)),g2={uniforms:{tDiffuse:{value:null},night:{value:0},t:{value:0},tone:{value:new V(1,1,1)},sat:{value:1}},vertexShader:`varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform sampler2D tDiffuse; uniform float night,t,sat; uniform vec3 tone; varying vec2 u; void main(){ vec3 c=texture2D(tDiffuse,u).rgb; float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.1*sat)*tone;
    c=mix(c*mix(vec3(.9,.97,1.1),vec3(.86,.93,1.2),night),c*vec3(1.07,1.01,.9),smoothstep(.15,.75,l)); c=mix(c,c*c*(3.-2.*c),.35);
    vec2 q=u-.5; c*=1.-smoothstep(.32,.86,length(q*vec2(1.05,1.)))*.5; c+=(fract(sin(dot(u*913.+t,vec2(12.9898,78.233)))*43758.5)-.5)*.018; gl_FragColor=vec4(c,1.); }`},_2=e=>new U(e),v2=new V,y2=new po,b2=58,x2=40,S2=()=>{let e=new Uint16Array(32**3),t=ee(977);for(let n=0;n<e.length;n++)e[n]=Ep.toHalfFloat(t());let n=new la(e,32,32,32);return n.format=yt,n.type=ct,n.minFilter=n.magFilter=tt,n.wrapS=n.wrapT=n.wrapR=Ce,n.unpackAlignment=1,n.needsUpdate=!0,n},C2=`uniform highp sampler3D uN; float tn(vec3 x){vec3 i=floor(x),f=x-i;return texture(uN,(i+f*f*(3.-2.*f)+.5)/32.).r;}
float tf(vec3 p){return tn(p)*.6+tn(p*2.7+3.1)*.28+tn(p*6.3+7.7)*.12;}`,w2=()=>{let e=new Uint8Array(262144),t=ee(4711),n=Array.from({length:64},()=>[t(),t(),t()]);for(let t=0;t<256;t++)for(let r=0;r<256;r++){let i=r/256*8,a=t/256*8,o=9,s=9,c=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let r=Math.floor(i)+t,l=Math.floor(a)+e,u=n[(l+8)%8*8+(r+8)%8],d=Math.hypot(r+u[0]-i,l+u[1]-a);d<o?(s=o,o=d,c=u[2]):d<s&&(s=d)}e.set([Math.min(255,(s-o)*255),c*255,Math.min(255,o*200),255],(t*256+r)*4)}let r=new Tl(e,256,256);return r.wrapS=r.wrapT=Ce,r.magFilter=tt,r.minFilter=rt,r.generateMipmaps=!0,r.needsUpdate=!0,r},T2=Object.keys(ld),E2={sky:`#8fd0cf`,fog:[30,85],sun:`#ffe6bd`,mist:0,tone:[1,1,1],mote:{c:`#c9ffd9`,day:0,fall:0,size:.13}},e4={waylamp:.15,cinder:.35,vault:.2,lumen:.7,emberroots:.45,glowcaps:.55,glowpost:.6},t4=class{constructor(e){let t=this.r=new w0({canvas:e,antialias:!0,powerPreference:`high-performance`});this.sharp=Math.min(devicePixelRatio,1.5),this.pace={sum:0,n:0,good:0,cap:this.sharp},t.setPixelRatio(this.sharp),t.shadowMap.enabled=!0,t.toneMapping=4,t.toneMappingExposure=1.15,this.cam=new Ef(38,1,.5,260),this.yaw=Math.PI/4,this.yawTo=this.yaw,this.zoom=21,this.shake=0,this.focus=new V,this.uSnow={value:0},this.air={uN:{value:S2()},uC:{value:w2()},uSnow:this.uSnow,uRim:{value:_2(`#000`)},uMistC:{value:_2(`#000`)},uNight:{value:0},uMist:{value:0},uT:{value:0},uSea:{value:0}},this.mat=this.toon(),this.uHole={value:new aa(0,0,1,0)},this.uWind={value:new B(0,1)},this.time=0;let n=new sa(4,4,{type:ct,samples:2});this.lens=new ov(t,n),this.shot=new sv(new Co,this.cam),this.bloom=new dv(new B(4,4),.5,.75,.82),this.grade=new rv(g2);for(let e of[this.shot,this.bloom,new lv,this.grade])this.lens.addPass(e);addEventListener(`resize`,()=>this.resize())}skin(e,t=0,n=!1){Object.assign(e.uniforms,this.air),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float glow; varying vec3 vW, vO; varying float vG, vUp;`+(n?`
attribute vec4 landA, landB; varying vec4 vA, vB;`:``)).replace(`#include <project_vertex>`,`#include <project_vertex>
      vec4 wq = vec4(transformed, 1.); vec3 nq = objectNormal; vO = position;
      #ifdef USE_INSTANCING
      wq = instanceMatrix * wq; nq = mat3(instanceMatrix) * nq; vO += instanceMatrix[3].xyz;
      #endif
      vW = (modelMatrix * wq).xyz; vUp = normalize(mat3(modelMatrix) * nq).y; vG = glow;${n?` vA = landA; vB = landB;`:``}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      uniform vec3 uRim, uMistC; uniform float uSnow, uNight, uMist, uT, uSea; varying vec3 vW, vO; varying float vG, vUp;
${n?`uniform sampler2D uC; varying vec4 vA, vB;`:``}
`+C2).replace(`#include <color_fragment>`,`#include <color_fragment>
      ${n?`float big = tf(vW * .22), mid = tf(vW * 1.3), small = tn(vW * 9.); diffuseColor.rgb *= .62 + .34 * big + .3 * mid + .16 * small;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.12, 1.02, .82), smoothstep(.5, .75, tn(vW * .5 + 9.)));
      // each land has its own ground: a is forest, meadow, fen, scar; b is kiln, sump, coral, pearl
      vec2 lp = vW.xz + (vec2(tn(vW * .8), tn(vW * .8 + 5.)) - .5) * .7; vec4 slab = texture2D(uC, lp * .042), clay = texture2D(uC, lp * .098); vec3 lc = diffuseColor.rgb;
      float ember = 0., pool = 0., rime = 0.;
      lc = mix(lc, mix(lc * (.62 + .75 * mid), vec3(.42, .21, .07), .55 * smoothstep(.66, .8, small) * smoothstep(.4, .6, mid)), vA.x);
      lc = mix(lc, lc * (.92 + .16 * sin(lp.x * 1.1 + lp.y * .6 + big * 11.)) + vec3(.07, .045, 0.) * smoothstep(.5, .7, mid), vA.y);
      float bog = smoothstep(.56, .63, tn(vW * .27 + 3.)); pool += bog * vA.z; lc = mix(lc, mix(lc * (.8 + .4 * mid), vec3(.02, .07, .16), bog), vA.z);
      float crackA = 1. - smoothstep(.03, .12, slab.r); lc = mix(lc, lc * (.62 + .75 * slab.g) * (1. - .72 * crackA), vA.w);
      float crackB = 1. - smoothstep(.04, .2, clay.r); lc = mix(lc, lc * (.7 + .55 * clay.g) * (1. - .8 * crackB), vB.x); ember = crackB * vB.x * smoothstep(.52, .72, tn(vW * .16 + 2.));
      float mire = smoothstep(.46, .55, tn(vW * .2 + 7.)); pool += mire * vB.y; lc = mix(lc, mix(lc * (.75 + .6 * mid), vec3(.018, .024, .014) + vec3(.03, .05, .01) * smoothstep(.55, .6, tn(vW * 2.2)), mire), vB.y);
      lc = mix(lc, lc * (.92 + .1 * sin(clay.b * 26.)) * (.84 + .34 * clay.g), vB.z);
      lc = mix(lc, lc * (.93 + .09 * sin(lp.y * 5.5 + big * 16.)), vB.w); rime = vB.w * smoothstep(.86, .95, small);
      diffuseColor.rgb = lc; pool = min(pool, 1.);
      float steep = 1. - smoothstep(.72, .9, vUp); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.2, .19, .22) * (.6 + mid), steep * .75);
      float wet = 1. - smoothstep(.0, .42, vW.y - uSea); diffuseColor.rgb *= 1. - .42 * wet;`:`diffuseColor.rgb *= .74 + .5 * tf(vO * 3.7);`}
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .87, .97), uSnow * smoothstep(.45, .85, vUp + .2 * tn(vW * 2.)));`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
${n?`roughnessFactor = mix(roughnessFactor, .12, pool);`:``}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      ${n?`totalEmissiveRadiance += vec3(1., .26, .04) * ember * (.55 + .3 * sin(uT * 1.3 + vW.x + vW.z)) * (.8 + uNight) + vec3(.7, .8, 1.) * rime * (.12 + .2 * uNight) + vec3(.1, .55, .75) * vA.z * smoothstep(.53, .56, tn(vW * .27 + 3.)) * smoothstep(.6, .57, tn(vW * .27 + 3.)) * (.12 + .4 * uNight);`:``}
      totalEmissiveRadiance += vColor.rgb * (${t.toFixed(2)} + vG) * (.55 + .75 * uNight) + uRim * pow(1. - saturate(abs(dot(normal, normalize(vViewPosition)))), 3.) * ${n?`.12`:`.55`};
      ${n?`float vein = abs(tn(vW * vec3(.16, .0, .16) + tn(vW * .5) * .7) - .5); totalEmissiveRadiance += vec3(.12, .75, .78) * smoothstep(.022, .0, vein) * uNight * saturate(vA.x + vA.y + vA.z * .5) * smoothstep(1.5, 2.1, vW.y) * (.22 + .3 * sin(uT * .6 + vW.x * .2 + vW.z * .13) * sin(uT * .37)) * smoothstep(.35, .6, tn(vW * .09 + 4.));`:``}`).replace(`#include <fog_fragment>`,`float haze = uMist * smoothstep(2.3, -.2, vW.y - uSea - .4) * smoothstep(.3, .75, tf(vec3(vW.xz * .07 + vec2(uT * .05, uT * .03), uT * .04)));
      gl_FragColor.rgb = mix(gl_FragColor.rgb, uMistC, haze);
#include <fog_fragment>`)}toon(e=0){let t=new _d({vertexColors:!0,roughness:.82});return t.onBeforeCompile=t=>this.skin(t,e),t.customProgramCacheKey=()=>`skin`+e,t}sway(e,t=!1){let n=this.toon();return n.side=2,n.onBeforeCompile=n=>{this.skin(n),n.uniforms.uWind=this.uWind,n.fragmentShader=n.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal = normalize(vNormal);`),t&&(n.uniforms.uHole=this.uHole,n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 uHole;`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
          if (vViewPosition.z < uHole.w - .7) { float away = distance(gl_FragCoord.xy, uHole.xy) / uHole.z; if (away < 1. && mod(floor(gl_FragCoord.x * .5) + floor(gl_FragCoord.y * .5), 2.) + step(away, .7) > .5) discard; }`)),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
uniform vec2 uWind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        #ifdef USE_INSTANCING
        vec2 root = instanceMatrix[3].xz; float bend = max(position.y, 0.) * max(position.y, 0.) * ${e.toFixed(4)} * uWind.y;
        transformed.x += sin(uWind.x * 1.5 + root.x * .33 + root.y * .21) * bend; transformed.z += cos(uWind.x * 1.1 + root.y * .37) * bend * .6;
        #endif`)},n.customProgramCacheKey=()=>`sway`+e+t,n}decor(){let e=ee(this.sim.world.seed^57024),t=this.sim.world.height,n={160:1,320:4,960:34,1440:78}[this.sim.world.size]||8,r=this.sim.world.size/2-6,i=this.sim.world.road||(()=>99);this.cover=[];for(let[a,o]of Object.entries(l2)){if(!!o.deep!=!!this.sim.deep)continue;let s=[],c=o.n*n,l=this.sim.world.open||(()=>!0);for(let n=0;n<c*14&&s.length<c;n++){let n=e()*6.28,a=Math.sqrt(e())*r,u=Math.cos(n)*a,d=Math.sin(n)*a,f=t(u,d);if(!(f<o.zone[0]||f>o.zone[1]||a<3||!l(u,d)||o.biome&&this.sim.world.biome(u,d)!==o.biome))for(let n=0;n<o.clump&&s.length<c;n++){let n=u+(e()-.5)*2.4,r=d+(e()-.5)*2.4,a=t(n,r);a>=o.zone[0]&&l(n,r)&&i(n,r)>1.6&&s.push([n,a,r,e()*6.28,.65+e()*.7])}}let u=new su(h2(`decor`+a,o.parts),o.sway?this.sway(o.sway):o.glow?this.toon(o.glow):this.mat,Math.min(s.length,7e3)),d=new Float32Array(s.length*16);s.forEach(([e,t,n,r,i],a)=>{y2.position.set(e,t-.02+(o.lift||0),n),y2.rotation.set(0,r,0),y2.scale.setScalar(i),y2.updateMatrix(),y2.matrix.toArray(d,a*16)}),u.count=0,this.cover.push({im:u,all:d,n:s.length}),u.receiveShadow=!0,u.frustumCulled=!1,this.scene.add(u)}let a=new bc;a.setAttribute(`position`,new rc(new Float32Array(390),3)),this.motes=new yu(a,new mu({color:`#c9ffd9`,size:.13,transparent:!0,opacity:0,depthWrite:!1,blending:2})),this.motes.frustumCulled=!1,this.moteAt=Array.from({length:130},()=>[Math.random()*30,Math.random()*30,Math.random()*6.28]),this.rings=Array.from({length:6},()=>{let e=new Cl(new ad(.4,.47,20).rotateX(-Math.PI/2),new al({color:`#eafff8`,transparent:!0,opacity:0,depthWrite:!1}));return e.renderOrder=5,this.scene.add(e),e}),this.ringT=0,this.beam=new mo;for(let e of[1,-1]){let t=new Cl(new ed(.4,3.4,30,12,1,!0).rotateZ(Math.PI/2*e).translate(e*15.6,0,0),new al({color:`#ffe9a3`,transparent:!0,opacity:.1,depthWrite:!1,side:2,blending:2,fog:!1}));this.beam.add(t)}this.beam.position.y=t(0,0)+6.25,this.scene.add(this.motes,this.beam)}ambience(e,t,n){let r=this.sim,i=r.s.player,a=r.world.height,o=this.time;this.uWind.value.x+=e*(r.season.id===`gale`?2:1),this.uWind.value.y+=((r.season.id===`gale`?2:1)+r.raining*.5-this.uWind.value.y)*e;let s=r.raining||r.season.id===`frost`&&!r.deep?0:Math.max(1-t,this.now?.day||0),c=this.now,l=c?.land.mote||E2.mote,u=this.motes.geometry.attributes.position;if(this.motes.material.opacity=s*(.65+.25*Math.sin(o*2)),this.motes.visible=s>.02,c&&(this.motes.material.color.copy(c.mote),this.motes.material.size=c.size*(1+t*.5)),this.motes.visible){let e=(e,t)=>t+((e-t)%30+45)%30-15;this.moteAt.forEach(([t,n,s],c)=>{let d=((s*3-o*l.fall*(.6+s*.12))%4.5+4.5)%4.5,f=e(t+o*(l.wind||0),i.x)+Math.sin(o*.5+s)*1.2,p=e(n,i.z)+Math.cos(o*.4+s*2)*1.2;u.setXYZ(c,f,Math.max(a(f,p),r.sea)+(l.fall?.15+d:.7)+Math.sin(o+s)*.3,p)}),u.needsUpdate=!0}if(this.ringT-=e,r.depth(i.x,i.z)>.06&&i.moving&&this.ringT<=0){this.ringT=.2;let e=this.rings.reduce((e,t)=>t.material.opacity<e.material.opacity?t:e);e.position.set(i.x,r.sea+.04,i.z),e.scale.setScalar(.7),e.material.opacity=.75}for(let t of this.rings)t.material.opacity=Math.max(0,t.material.opacity-e*.8),t.scale.addScalar(e*1.8),t.visible=t.material.opacity>0;this.beam.visible=r.s.won&&r.home&&t<.9,this.beam.rotation.y=o*.45;for(let e of this.beam.children)e.material.opacity=.13*(1-t)}setSharp(e){this.sharp=e,this.r.setPixelRatio(e),this.resize()}keepPace(e){let t=this.pace;if(e>.09||document.hidden||(t.sum+=e,++t.n<45))return;let n=t.sum/t.n*1e3;t.sum=t.n=0,n>20&&this.sharp>.7?(t.cap=Math.max(.7,this.sharp-.05),t.good=0,this.setSharp(Math.max(.7,this.sharp*Math.max(.75,Math.sqrt(16/n))))):n<17.5&&++t.good>=12&&this.sharp+.1<=t.cap&&(t.good=0,this.setSharp(this.sharp+.1))}resize(){let e=innerWidth,t=innerHeight;this.r.setSize(e,t,!1),this.lens.setPixelRatio(this.r.getPixelRatio()),this.lens.setSize(e,t),this.bloom.setSize(e*.5,t*.5),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}load(e){this.sim=e,this.scene?.traverse(e=>e.isInstancedMesh&&e.dispose()),this.sun?.dispose(),this.once?.forEach(e=>e.dispose()),this.once=[],this.dying=[],this.fx=[];let t=this.scene=new Co;if(t.fog=new So(`#000`,30,85),t.background=_2(`#000`),this.hemi=new mf(`#fff`,`#557`,1),this.sun=new ip(`#fff`,2),Object.assign(this.sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:110}),this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.normalBias=.06,this.sun.castShadow=!0,t.add(this.hemi,this.sun,this.sun.target),this.lamps=Array.from({length:5},()=>{let e=new tp(`#ffa95e`,0,14,1.4);return t.add(e),e}),this.anchor=null,this.tiles=new Map,this.paint(),this.water(),this.nodes(),this.decor(),this.weather(),this.objs=new Map,e.home)for(let n of e.s.ruins||[])for(let r=0;r<19;r++){let i=r*2.4,a=Math.sqrt(r/19)*5.6,o=n.x+Math.cos(i)*a,s=n.z+Math.sin(i)*a,c=new Cl(h2(`slab`,p2),this.mat);c.position.set(o,e.world.height(o,s),s),c.rotation.set(Math.sin(r*7)*.06,r,Math.cos(r*5)*.06),c.receiveShadow=!0,t.add(c)}for(let n of e.s.gates){let r=new Cl(h2(`gate`+e.s.layer,c2[e.s.layer]),this.mat);r.position.set(n.x,e.world.height(n.x,n.z),n.z),r.castShadow=r.receiveShadow=!0,t.add(r)}this.sparks=[],this.shakes=new Map,this.beacon=new mo,this.beacon.position.y=e.world.height(0,0),this.beacon.visible=e.home,t.add(this.beacon),this.stage=-1;let n=this.keeper=new mo,r=e.s.who,i=this.hips=new mo,a=(e,t,n,r,i)=>{let a=new Cl(h2(`k`+e,t),this.mat);return a.position.set(n,r,0),a.castShadow=!0,i.add(a),a},o=r===`bricket`?.44:r===`tansy`?.3:.34,s=(e,t)=>e.map(([e,n,[r,i,a],...o])=>[e,n,[r,i-t,a],...o]);i.position.y=.4,n.add(i),this.heldId=null,a(r+`torso`,s(u2[r].filter(e=>e[2][1]<1),.4),0,0,i),this.head=a(r+`head`,s(u2[r].filter(e=>e[2][1]>=1),1.04),0,.64,i),this.legs=[a(`leg`,u2.leg,-.17,.4,n),a(`leg`,u2.leg,.17,.4,n)];let c=u2.arm(r);this.arms=[a(`arm`+r,c,-o,.6,i),a(`arm`+r,c,o,.6,i)],this.held=null,this.clip=null,this.walk=this.stride=0,this.waves=[],t.add(n),this.skiff=new Cl(h2(`bskiff`,a2.skiff),this.mat),this.skiff.castShadow=!0,this.skiff.visible=!1,t.add(this.skiff),this.ghost=new Cl(void 0,new al({transparent:!0,opacity:.55,depthWrite:!1})),this.ghost.visible=!1,t.add(this.ghost),this.mark=new Cl(new ad(.62,.72,28).rotateX(-Math.PI/2),new al({color:`#fff3cf`,transparent:!0,opacity:.85,depthTest:!1})),this.mark.visible=!1,t.add(this.mark),this.focus.set(e.s.player.x,0,e.s.player.z),this.resize()}refresh(e){if(this.anchor&&Math.hypot(e.x-this.anchor.x,e.z-this.anchor.z)<8)return;this.anchor={x:e.x,z:e.z};let t=(t,n)=>(t-e.x)**2+(n-e.z)**2>3364,n={};this.slot.clear();for(let e in this.inst)n[e]=0;for(let e of this.sim.s.nodes){if(t(e.x,e.z))continue;let r=this.look.get(e.id);!r||n[r]>=1500||(this.slot.set(e.id,{n:e,key:r,i:n[r]++}),this.setNode(e.id))}for(let e in this.inst)for(let t of this.inst[e])t.count=n[e];for(let{im:e,all:n,n:r}of this.cover){let i=e.instanceMatrix.array,a=0;for(let e=0;e<r&&a<7e3;e++)t(n[e*16+12],n[e*16+14])||i.set(n.subarray(e*16,e*16+16),16*a++);e.count=a,e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,a*16),e.instanceMatrix.needsUpdate=!0}let r=this.sim.world.size/x2;for(let t=0;t<r;t++)for(let n=0;n<r;n++){let r=(t+.5)*x2-this.sim.world.size/2,i=(n+.5)*x2-this.sim.world.size/2,a=t*100+n;!this.tiles.has(a)&&Math.hypot(r-e.x,i-e.z)<98&&this.tiles.set(a,this.ground(t*x2,n*x2))}}ground(e,t){let{grid:n,size:r,road:i}=this.sim.world,a=r/2,o=r+1,s=[],c=[],l=_2(`#000`),u=_2(`#000`),d=(e,t)=>[e-a,n[t*o+e],t-a],f=[[-4,`#1d3f4c`],[-.6,`#5d7568`],[-.1,`#a88f6c`],[.8,`#c9ad80`],[1.25,`#a89f6c`],[1.6,`#6d8a58`],[3,`#55794f`],[4.4,`#667f66`],[6.5,`#8d8f82`]].map(([e,t])=>[e,_2(t)]),p=Object.fromEntries(Object.entries(ld).map(([e,t])=>[e,_2(t.tint)])),{biome:m}=this.sim.world,h=this.sim.deep,g=_2(`#9c7f5c`),_=[_2(`#34344f`),_2(`#5a5474`),_2(`#1c1930`)],v=(e,t)=>n[Math.min(r,Math.max(0,t))*o+Math.min(r,Math.max(0,e))],y=[],b=[],x=[],S=[],C=new Float32Array(8),w=new V,T=!0;for(let n=t;n<=t+x2;n++)for(let t=e;t<=e+x2;t++){let[e,r,a]=d(t,n);if(r>-3.2&&(T=!1),s.push(e,r,a),w.set(v(t-1,n)-v(t+1,n),2,v(t,n-1)-v(t,n+1)).normalize(),b.push(w.x,w.y,w.z),h&&(this.sim.world.open(e,a)?l.lerpColors(_[0],_[1],mi.clamp((r-.8)/2.2,0,1)):l.copy(_[2])),C.fill(0),!h){let t=0;for(;t<f.length-2&&r>f[t+1][0];)t++;let[n,o]=f[t],[s,c]=f[t+1];l.lerpColors(o,c,mi.clamp((r-n)/(s-n),0,1));let d=.94*mi.smoothstep(r,1.15,1.7);if(d>0){u.setRGB(0,0,0);for(let[t,n]of[[1.7,.6],[-1.6,1.1],[.2,-1.9]]){let r=m(e+t,a+n),i=p[r];C[T2.indexOf(r)]+=d/3,u.r+=i.r/3,u.g+=i.g/3,u.b+=i.b/3}l.lerp(u,d)}if(i&&r>.3){let t=1-mi.smoothstep(i(e,a),1,2.2);l.lerp(g,.7*t);for(let e=0;e<8;e++)C[e]*=1-t}}c.push(l.r,l.g,l.b),x.push(C[0],C[1],C[2],C[3]),S.push(C[4],C[5],C[6],C[7])}if(T)return null;for(let e=0;e<x2;e++)for(let t=0;t<x2;t++){let n=e*41+t,r=n+1,i=n+41,a=i+1;y.push(n,i,r,r,i,a)}let E=new bc;E.setIndex(y),E.setAttribute(`position`,new oc(s,3)),E.setAttribute(`normal`,new oc(b,3)),E.setAttribute(`color`,new oc(c,3)),E.setAttribute(`landA`,new oc(x,4)),E.setAttribute(`landB`,new oc(S,4)),this.once.push(E);let D=new Cl(E,this.soil);return D.receiveShadow=!0,this.scene.add(D),D}paint(){let e=this.soil=this.toon();e.roughness=.95,e.onBeforeCompile=e=>this.skin(e,0,!0),e.customProgramCacheKey=()=>`ground`,this.once.push(e)}water(){let e=this.sim.world.size/2,t=this.sim.world.size+1,n=new Uint16Array(t*t);this.sim.world.grid.forEach((e,t)=>n[t]=Ep.toHalfFloat(e));let r=new Tl(n,t,t,yt,ct);r.minFilter=r.magFilter=tt,r.needsUpdate=!0,this.once.push(r),this.sea=new Cl(new id(520,520).rotateX(-Math.PI/2),new hd({transparent:!0,depthWrite:!1,uniforms:{hmap:{value:r},t:{value:0},level:{value:0},light:{value:_2(`#fff`)},fogC:{value:_2(`#fff`)},fogR:{value:new B(30,85)},lamp:{value:new aa},sunD:{value:new V(0,1,0)},uN:this.air.uN,uNight:this.air.uNight,uMist:this.air.uMist,uMistC:this.air.uMistC},vertexShader:`varying vec3 w; varying float z; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; vec4 v=viewMatrix*vec4(w,1.); z=-v.z; gl_Position=projectionMatrix*v; }`,fragmentShader:`uniform sampler2D hmap; uniform float t,level,uNight,uMist; uniform vec3 light,fogC,sunD,uMistC; uniform vec2 fogR; uniform vec4 lamp; varying vec3 w; varying float z;
${C2}
        float sw(vec2 p){ return tn(vec3(p*.55+vec2(t*.22,t*.12),t*.25))*.6+tn(vec3(p*1.5-vec2(t*.3,-t*.2),t*.4))*.3+tn(vec3(p*4.2+vec2(t*.5,0.),t*.6))*.12; }
        void main(){ vec2 uv=(w.xz+${e}.+.5)/${t}.; float inside=step(0.,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
        float h=mix(-4.,texture2D(hmap,uv).r,inside), d=level-h, e=.12, s0=sw(w.xz), sx=sw(w.xz+vec2(e,0.)), sz=sw(w.xz+vec2(0.,e));
        vec3 n=normalize(vec3((s0-sx)*2.6,1.,(s0-sz)*2.6)), v=normalize(cameraPosition-w); float fr=.03+.6*pow(1.-max(dot(n,v),0.),4.);
        vec3 c=mix(vec3(.2,.52,.5),vec3(.02,.11,.2),smoothstep(.05,2.6,d))*(.8+.4*s0); vec3 lit=c*light;
        lit+=fogC*fr*.9; float sp=pow(max(dot(n,normalize(sunD+v)),0.),220.); lit+=light*sp*1.6;
        lit+=light*.1*smoothstep(.62,.75,tn(vec3(w.xz*2.4+s0*3.,t*.7)))*smoothstep(1.4,.2,d);
        float edge=tn(vec3(w.xz*2.2,t*.35)), foam=smoothstep(.13+.1*edge,.0,d)*.85+smoothstep(.05,.0,abs(d-.36-.13*sin(t*.7+w.x*.25+w.z*.2)))*smoothstep(.4,.7,edge)*.5;
        lit=mix(lit,vec3(.86,.93,.92)*light,clamp(foam,0.,1.)*.8);
        lit+=vec3(.08,.85,.8)*uNight*(foam*.3+smoothstep(.7,.95,tn(vec3(w.xz*5.5+s0*2.,t*.5)))*smoothstep(1.3,.1,d)*(.25+.9*smoothstep(.5,.75,tn(vec3(w.xz*.5,t*.15)))));
        float q=distance(w.xz,lamp.xy); lit+=(c*1.2+sp)*vec3(1.,.62,.3)*lamp.z*smoothstep(lamp.w,0.,q);
        float haze=uMist*.8*smoothstep(.35,.8,tf(vec3(w.xz*.07+vec2(t*.05,t*.03),t*.04))); lit=mix(lit,uMistC,haze);
        gl_FragColor=vec4(mix(lit,fogC,smoothstep(fogR.x,fogR.y,z)),mix(.42,.95,smoothstep(0.,1.7,d)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.scene.add(this.sea)}nodes(){this.inst={},this.slot=new Map;let e=this.sim.world.biome,t={};this.look=new Map;for(let n of this.sim.s.nodes){let r=!this.sim.deep&&[`tree`,`boulder`,`bush`].includes(n.type)?e(n.x,n.z):``,i=Tv[r]?.[n.type]?n.type+`@`+r:n.type;this.look.set(n.id,i),(t[i]||=[]).push(n)}for(let e in t){let n=t[e],[r,i]=e.split(`@`),a=i&&Tv[i][r],o=a?r===`boulder`?[a,i2.boulder[1]]:a:i2[r],s=e4[r]?this.toon(e4[r]):{tree:this.sway(.009,!0),reeds:this.sway(.09),bush:this.sway(.05)}[r]||this.mat;this.inst[e]=o.map((t,r)=>{let i=new su(h2(e+r,t),s,Math.min(n.length,1500));return i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,i.count=0,this.scene.add(i),i})}}setNode(e,t=0){let n=this.slot.get(e);if(!n)return;let{n:r,key:i,i:a}=n;y2.position.set(r.x,this.sim.world.height(r.x,r.z)-.04,r.z),y2.rotation.set(t,r.rot,t*.6),this.inst[i].forEach((e,t)=>{y2.scale.setScalar(t===0===r.ready?r.s:0),y2.updateMatrix(),e.setMatrixAt(a,y2.matrix),e.instanceMatrix.needsUpdate=!0})}weather(){let e=new bc,t=[];for(let e=0;e<900;e++)t.push(e*4,e*4+1,e*4+2,e*4+1,e*4+3,e*4+2);this.drops=Array.from({length:900},()=>[Math.random()*44-22,Math.random()*18,Math.random()*44-22]),e.setAttribute(`position`,new rc(new Float32Array(10800),3)),e.setIndex(t),this.rain=new Cl(e,new al({color:`#dcefff`,transparent:!0,opacity:.55,depthWrite:!1,side:2,fog:!1})),this.rain.frustumCulled=!1,this.scene.add(this.rain),this.splash=new su(new ad(.13,.18,10).rotateX(-Math.PI/2),new al({color:`#eaf6ff`,transparent:!0,opacity:.6,depthWrite:!1}),130),this.splash.frustumCulled=!1,this.scene.add(this.splash),this.splashes=Array.from({length:130},()=>({x:0,z:0,t:Math.random()}))}burst(e,t,n,r=8,i=3){for(let a=0;a<r&&this.sparks.length<120;a++){let r=new Cl(h2(`spark`,[[`rock`,[.09],[0,0,0],`#fff`]]),new al({color:n}));r.position.set(e,this.sim.world.height(e,t)+.6,t),r.userData={v:new V((Math.random()-.5)*4,Math.random()*i+1,(Math.random()-.5)*4),t:.6},this.scene.add(r),this.sparks.push(r)}}flame(e){let t=new mo;for(let[n,r]of[[`#f2542d`,1.25],[`#ff9a2e`,.85],[`#ffe27a`,.45]]){let i=new Cl(h2(`flame`,[[`cone`,[.32,1,6],[0,.5,0],`#fff`]]),new al({color:n,transparent:!0,opacity:.96,depthWrite:!1,toneMapped:!1}));i.renderOrder=3-r,i.scale.setScalar(r*e),t.add(i)}return t}sync(e,t,n,r){let i=new Set;for(let a of t){let t=e+a.id;i.add(t);let o=this.objs.get(t);o||(o=n(a),o.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),this.scene.add(o),this.objs.set(t,o)),r(o,a)}for(let[t,n]of this.objs)t.startsWith(e)&&!i.has(t)&&(this.scene.remove(n),this.objs.delete(t))}play(e){this.clip={name:e,t:0}}wave(e,t,n,r){let i=new Cl(h2(`wave`,[[`ring`,[1,.022,48],[0,0,0],`#fff`,[Math.PI/2,0,0]]]),new al({color:r,transparent:!0,depthWrite:!1}));i.position.set(e,Math.max(this.sim.world.height(e,t),this.sim.sea)+.25,t),i.userData={r:n,t:0},this.scene.add(i),this.waves.push(i)}pose(e,t,n){let r=ry[this.sim.s.who],i=this.clip;i&&(i.t+=e);let a=i&&ny(i.name,i.t)||ny(`chop`,0);i&&!ny(i.name,i.t)&&(this.clip=null),this.stride+=(+!!t.moving-this.stride)*Math.min(1,e*12),t.moving?this.walk+=e*r.rate:this.stride<.02&&(this.walk=0);let o=this.stride,s=Math.sin(this.walk)*o,c=Math.sin(n*r.breathe),l=+!!t.hand,[u,d]=this.arms;this.hips.position.set(0,.4+Math.abs(Math.cos(this.walk))*r.bob*o+c*.012-a.squat+a.hop,a.fwd),this.hips.rotation.set(a.lean+r.lean*o,a.twist+s*.14,s*r.roll),this.hips.scale.set(1-c*.008,1+c*.012,1-c*.008),this.head.rotation.set(a.head-a.lean*.45,-a.twist*.6+Math.sin(n*.7)*.16*(1-o),-s*r.roll*.7),this.legs.forEach((e,t)=>{let n=t?-1:1;e.position.set(t?.17:-.17,.4-a.squat*.55+a.hop+Math.max(0,s*n)*.09,a.fwd*(t?.2:.9)),e.rotation.x=s*n*r.leg-(t?-1:1)*Math.max(0,a.fwd)*.8+a.hop*(t?.7:-.5),e.scale.y=1-Math.max(0,a.squat)*1.1});let f=l*-1*(1-Math.min(1,Math.abs(a.r)*1.2));d.rotation.set(a.r+f+s*r.arm*(l?.2:1),0,.28+a.rz+c*.02),u.rotation.set(a.l-s*r.arm,0,-.28-a.lz-c*.02),this.held&&(this.held.rotation.x=1.25+a.wrist),this.waves=this.waves.filter(t=>{let n=t.userData;n.t+=e*1.9;let r=1-(1-Math.min(1,n.t))**3;return t.scale.set(Math.max(.01,n.r*r),1.5,Math.max(.01,n.r*r)),t.material.opacity=1-n.t,n.t>=1&&(this.scene.remove(t),t.material.dispose()),n.t<1})}creature(e){let t=new mo,n={},r=new _d({vertexColors:!0,roughness:e.type===`dampling`?.35:.9,...e.type===`echo`&&{transparent:!0,opacity:.62}});r.onBeforeCompile=e=>this.skin(e),r.customProgramCacheKey=()=>`skin0`;for(let[i,a,o]of fy[e.type].joints){let s=o.map(([e,t,[n,r,i],...o])=>[e,t,[n-a[0],r-a[1],i-a[2]],...o]),c=new Cl(h2(e.type+i,s),r);c.userData.at=a,n[i]=c,t.add(c)}return t.userData={j:n,mat:r,w:0,go:0,hit:0,wake:0,x:e.x,z:e.z,face:e.face},t}moveCreature(e,t,n,r){let i=e.userData,a=Math.hypot(t.x-i.x,t.z-i.z),o=this.sim.world.height,s=d[t.type].boss,c=t.type===`dampling`||t.type===`hullback`?this.sim.sea-.8:t.type===`keelbiter`?this.sim.sea-.12:t.type===`flit`||s?this.sim.sea:-9;i.air=(i.air??1)+((t.mode===`rest`?0:1)-(i.air??1))*Math.min(1,n*7),i.sink=(i.sink??0)+(+(t.mode===`under`)-(i.sink??0))*Math.min(1,n*5),i.x=t.x,i.z=t.z,i.w+=a*(t.type===`hullback`?1.6:3.4),i.go+=(+!!t.moving-i.go)*Math.min(1,n*10);let l=d[t.type].windup||.5,u=t.wind>0?1-(t.wind/l)**2:0;i.up>.7&&!u&&!(t.daze>0)&&!(t.hurt>0)&&(i.hit=1),i.up=u,i.hit=Math.max(0,i.hit-n*3.2),i.wake+=(+!!t.awake-i.wake)*Math.min(1,n*9),i.face+=Math.atan2(Math.sin(t.face-i.face),Math.cos(t.face-i.face))*Math.min(1,n*10),e.position.set(t.x,Math.max(o(t.x,t.z),c)-(t.fade||0)*.6+(t.type===`squall`?(t.mode===`dash`?.2:2.2)*i.air-.45*(1-i.air):0),t.z),e.rotation.set(0,i.face+(t.daze>0?Math.sin(r*22)*.1:0),0),e.scale.setScalar(1+(t.hurt>0?.1:0));for(let e of Object.values(i.j))e.position.set(...e.userData.at),e.rotation.set(0,0,0),e.scale.set(1,1,1);fy[t.type].pose(i.j,{w:i.w,go:i.go,up:u,hit:i.hit>.75?(1-i.hit)*4:i.hit/.75,z:r,o:t,wake:i.wake,g:e,air:i.air,sink:i.sink}),i.mat.emissive.set(t.hurt>0?`#ff5040`:t.type===`dampling`?`#1d5a66`:t.type===`flit`?`#5a4a7a`:t.type===`echo`?`#33408f`:{squall:`#26305e`,rimebell:`#2f6a8c`,tangle:`#3a1028`}[t.type]||`#000`),i.mat.emissiveIntensity=t.hurt>0?.6:.7}fall(e){this.dying=this.dying.filter(t=>{let n=t.userData;n.t+=e*1.5;let r=Math.min(1,n.t*2.2);t.rotation.z=r*r*1.45;let i=Math.max(.01,1-Math.max(0,n.t-.55)*2.2);return t.scale.setScalar(i),t.position.y-=e*(n.t>.55?.8:0),n.t>=1&&(this.scene.remove(t),n.mat.dispose()),n.t<1})}blast({what:e,x:t,z:n,r}){let i=Math.max(this.sim.world.height(t,n),this.sim.sea),a=new mo,o={bolt:`#fff6c0`,ice:`#c6f1ff`,root:`#7a5546`,crash:`#ffd45e`}[e];if(a.position.set(t,i,n),a.userData={t:0,what:e},e===`bolt`){let e=(Math.random()-.5)*3,t=(Math.random()-.5)*3;for(let n=5;n>=0;n--){let r=n?(Math.random()-.5)*1.8:0,i=n?(Math.random()-.5)*1.8:0,s=new V(e,(n+1)*2.6,t),c=new V(r,n*2.6,i),l=new Cl(h2(`bolt`,[[`box`,[.16,1,.16],[0,0,0],`#fff`]]),new al({color:o,transparent:!0,toneMapped:!1}));l.position.copy(s).lerp(c,.5),l.scale.y=s.distanceTo(c),l.quaternion.setFromUnitVectors(new V(0,1,0),s.sub(c).normalize()),a.add(l),e=r,t=i}this.shake=.25}else if(e!==`crash`)for(let e=0;e<9;e++){let t=e*2.4,n=Math.sqrt(e/9)*r*.85,i=new Cl(h2(`spike`,[[`cone`,[.2,1.5,5],[0,.6,0],`#fff`]]),new _d({color:o,flatShading:!0,transparent:!0}));i.position.set(Math.cos(t)*n,0,Math.sin(t)*n),i.rotation.set(Math.sin(t)*.35,0,-Math.cos(t)*.35),i.castShadow=!0,a.add(i)}else this.shake=.35;this.burst(t,n,o,12,5),this.wave(t,n,r*1.3,o),this.scene.add(a),this.fx.push(a)}stepFx(e){this.fx=this.fx.filter(t=>{let n=t.userData,r=n.what===`bolt`?.28:.8;n.t+=e;let i=n.t/r;n.what!==`bolt`&&(t.scale.y=Math.min(1,i*6)*(1-Math.max(0,i-.6)*2.2));for(let e of t.children)e.material.opacity=1-Math.max(0,i-.4)/.6;return i>=1&&(this.scene.remove(t),t.children.forEach(e=>e.material.dispose())),i<1})}onEvent(e){e.type===`action`&&this.play(e.clip);let t={eat:`eat`,craft:`use`,build:`use`,ouch:`hurt`,learn:`cheer`,stage:`cheer`}[e.type];if(t&&this.play(t),e.type===`ability`){let t={pulse:`#ffe9a3`,quickgrow:`#8dffa0`,breaker:`#ffb07a`}[e.id];this.wave(e.x,e.z,e.r,t),this.wave(e.x,e.z,e.r*.6,t),this.burst(e.x,e.z,t,26,6),e.id===`breaker`&&(this.shake=.5)}if(e.type===`hit`&&(e.node&&this.shakes.set(e.node,.3),this.burst(e.x,e.z,{tree:`#dcb98d`,boulder:`#a9b4c2`,wreck:`#d9a441`,bush:`#52a566`,reeds:`#c9b458`,coral:`#ff8fa0`,oyster:`#cfe0ee`,cinder:`#ff7a3c`,bog:`#5c4836`,pillar:`#7fa3a8`,vault:`#7fe0ff`}[e.what]||`#dcbf8b`,5)),e.type===`shot`){let t=new Cl(h2(`stone`,[[`rock`,[.13],[0,0,0],`#a9b4c2`]]),new al({color:`#c9d2dc`}));t.position.set(e.x,this.sim.world.height(e.x,e.z)+1,e.z),t.userData={v:new V((e.tx-e.x)/.22,1.5,(e.tz-e.z)/.22),t:.22},this.scene.add(t),this.sparks.push(t)}if(e.type===`revive`&&(this.wave(e.x,e.z,9,`#ffe9a3`),this.burst(e.x,e.z,`#ffe9a3`,40,8),this.shake=.5),e.type===`node`&&this.setNode(e.node),e.type===`strike`&&this.burst(e.x,e.z,`#ff8a75`,6),e.type===`die`&&this.burst(e.x,e.z,e.what===`dampling`?`#7fe8d0`:`#f3e3c3`,16,5),e.type===`die`){let t=this.objs.get(`m`+e.id);t&&(this.objs.delete(`m`+e.id),t.userData.t=0,this.dying.push(t))}e.type===`blast`&&this.blast(e),e.type===`chime`&&this.wave(e.x,e.z,8,`#bfeeff`),e.type===`wake`&&(this.burst(e.x,e.z,`#a9b4c2`,12,4),this.shake=.2),e.type===`boss`&&(this.burst(e.x,e.z,`#bfe9f2`,40,9),this.shake=.9),e.type===`warp`&&(this.focus.set(e.x,Math.max(this.sim.world.height(e.x,e.z),this.sim.sea)+.8,e.z),this.wave(e.x,e.z,3,`#ffe9a3`)),e.type===`splash`&&(this.burst(e.x,e.z,`#dff7f2`,14,4),this.wave(e.x,e.z,2.4,`#dff7f2`)),e.type===`rise`&&this.burst(e.x,e.z,`#bfe9f2`,14,5),(e.type===`fuel`||e.type===`build`)&&this.burst(e.x,e.z,`#ffc24d`,10,4),e.type===`win`&&(this.cinema=5,this.zoom=30),e.type===`ouch`&&(this.shake=.35),e.type===`stage`&&this.burst(0,0,`#ffe9a3`,40,9)}frame(e,t,n){let{sim:r}=this,i=r.s,a=i.player,o=r.world.height,c=r.daylight,l=this.time+=e,u=r.deep?0:Math.max(0,1-Math.abs(r.phase-.6)/.12)+Math.max(0,1-Math.abs((r.phase+.5)%1-.5)/.07),d=r.raining?.55:0;this.gloom=mi.lerp(this.gloom??d,d,e);let p=_2(`#12213f`).lerp(_2(r.season.id===`frost`?`#bcd3e0`:`#8fd0cf`),c).lerp(_2(`#f0cf8a`),r.season.heat?c*.55:0).lerp(_2(`#f2977a`),Math.min(1,u)*.5).lerp(_2(`#5d7284`),this.gloom*c);r.deep&&p.set(`#0b0c1c`),this.scene.background=p,this.scene.fog.color.copy(p),this.hemi.color.set(`#6f8fd6`).lerp(_2(`#fff4e0`),c),this.hemi.groundColor.set(`#1c2447`).lerp(_2(`#8a7f74`),c),r.deep&&(this.hemi.color.set(`#8d86c9`),this.hemi.groundColor.set(`#1d2a3a`)),this.hemi.intensity=(r.deep?.95:.75)+c*(1.05-this.gloom),this.sun.color.set(`#8fb0ff`).lerp(_2(`#ffe6bd`),c).lerp(_2(`#ff9a66`),Math.min(1,u)*.5),this.sun.intensity=(r.deep?.28:.55)+c*(2.3-this.gloom*3),this.uSnow.value=mi.clamp(this.uSnow.value+(r.season.id===`frost`?e:-e)*.05,0,.85),r.deep&&(this.uSnow.value=0);let m=r.deep||o(a.x,a.z)<1.2?E2:Tv[r.world.biome(a.x,a.z)],h=this.now||={sky:_2(m.sky),sun:_2(m.sun),mote:_2(m.mote.c),tone:new V(1,1,1),sat:1,mist:0,near:30,far:85,day:0,size:.13},g=1-Math.exp(-e*1.1);h.sky.lerp(_2(m.sky),g),h.sun.lerp(_2(m.sun),g),h.mote.lerp(_2(m.mote.c),g),h.tone.lerp(v2.set(...m.tone),g);for(let[e,t]of[[`sat`,m.sat??1],[`mist`,m.mist],[`near`,m.fog[0]],[`far`,m.fog[1]],[`day`,m.mote.day],[`size`,m.mote.size]])h[e]+=(t-h[e])*g;h.land=m,r.deep||(p.lerp(_2(`#12213f`).lerp(h.sky,.16+.84*c),.62*(1-this.gloom*.6)),this.scene.fog.color.copy(p),this.sun.color.lerp(h.sun,.45*c)),this.scene.fog.near=h.near,this.scene.fog.far=h.far,this.sea.material.uniforms.fogR.value.set(h.near,h.far),this.grade.uniforms.tone.value.copy(h.tone),this.grade.uniforms.sat.value=h.sat;let _=this.air;_.uNight.value=r.deep?.9:1-c,_.uT.value=l,_.uSea.value=r.sea,_.uMistC.value.copy(p).lerp(_2(`#b9d6de`),.25+.2*c),_.uMist.value=r.deep?.35:.12+.4*(1-c)+Math.min(1,u)*.25+(r.raining?.15:0)+h.mist,_.uMist.value=Math.max(.02,_.uMist.value),_.uRim.value.set(`#5f86d8`).lerp(_2(`#ffe2b0`),c).multiplyScalar(.5-.22*c),this.sea.material.uniforms.sunD.value.copy(this.sun.position).sub(this.sun.target.position).normalize(),this.yaw+=(this.yawTo-this.yaw)*Math.min(1,e*8),this.shake=Math.max(0,this.shake-e);let v=a.boat?r.sea+.12+Math.sin(l*1.6)*.05:Math.max(o(a.x,a.z),r.sea-.95);this.focus.lerp(this.cinema>0?v2.set(0,o(0,0)+4,0):v2.set(a.x,v+.8,a.z),Math.min(1,e*(this.cinema>0?2.5:7))),this.cinema=Math.max(0,(this.cinema||0)-e);let y=this.shake*.6;this.cam.position.set(this.focus.x+Math.sin(this.yaw)*Math.cos(.88)*this.zoom+Math.sin(l*71)*y,this.focus.y+Math.sin(.88)*this.zoom,this.focus.z+Math.cos(this.yaw)*Math.cos(.88)*this.zoom+Math.cos(l*83)*y),this.cam.lookAt(this.focus),this.sun.position.set(this.focus.x+22*Math.cos(r.phase*5+.3),42,this.focus.z+18),this.sun.target.position.copy(this.focus),this.keeper.position.set(a.x,v,a.z),this.keeper.rotation.y+=Math.atan2(Math.sin(a.face-this.keeper.rotation.y),Math.cos(a.face-this.keeper.rotation.y))*Math.min(1,e*14),this.pose(e,a.boat?{...a,moving:!1}:a,l),this.skiff.visible=!!a.boat,a.boat&&(this.skiff.position.set(a.x,v-.12,a.z),this.skiff.rotation.set(Math.sin(l*1.3)*.04,this.keeper.rotation.y,Math.sin(l*1.7)*.05)),this.cam.updateMatrixWorld(),v2.set(a.x,v+.9,a.z);let b=v2.distanceTo(this.cam.position),x=this.r.getDrawingBufferSize(new B);v2.project(this.cam),this.uHole.value.set((v2.x+1)/2*x.x,(v2.y+1)/2*x.y,x.y*1.9/b,b),this.keeper.rotation.z=i.dead?Math.min(1.5,this.keeper.rotation.z+e*3):0;let S=a.hand?.id||null;S!==this.heldId&&(this.held&&this.arms[1].remove(this.held),this.held=S?new Cl(h2(`i`+S,f2[S]),this.mat):null,this.held&&(this.held.position.set(0,-.42,.05),this.held.rotation.x=1.25,this.arms[1].add(this.held)),this.heldId=S),this.refresh(a);let C=e=>Math.abs(e.x-a.x)<b2&&Math.abs(e.z-a.z)<b2;this.ambience(e,c,v),this.sync(`b`,i.builds.filter(C),e=>{let t=new mo;if(t.add(new Cl(h2(`b`+e.type,a2[e.type]),e4[e.type]?this.toon(e4[e.type]):this.mat)),t.position.set(e.x,o(e.x,e.z),e.z),e.type===`campfire`||e.type===`brazier`){let n=t.userData.f=this.flame(e.type===`brazier`?1.15:.9);n.position.y=e.type===`brazier`?.85:.15,t.add(n)}if(e.type===`rack`&&(t.userData.food=new Cl(h2(`strips`,[-.4,0,.4].map(e=>[`box`,[.2,.55,.06],[e,.98,0],`#b0503f`])),this.mat),t.add(t.userData.food)),e.type===`planter`){let e=t.userData.b=new Cl(h2(`fruit`,[-.45,-.2,.25,.5].map((e,t)=>[`ball`,[.1,0],[e,.72,t%2?.15:-.1],`#ff5d73`])),this.mat);t.add(e)}return t},(t,n)=>{let i=t.userData.f;if(i){i.visible=n.fuel>0;let e=.55+.45*Math.min(1,n.fuel/60);i.scale.set(e*(1+Math.sin(l*13+n.id)*.08),e*(1+Math.sin(l*17+n.id)*.16),e),i.rotation.y=l}if(t.userData.b&&(t.userData.b.visible=r.usable(`builds`,n)),n.type===`skiff`){let e=r.sea-.02;t.position.y=Math.max(o(n.x,n.z),e+Math.sin(l*1.6+n.id)*.04),t.rotation.z=t.position.y>e+.1?.14:Math.sin(l*1.7)*.05}if(n.type===`rack`&&(t.userData.food.visible=n.n>0),f[n.type].wall&&(t.scale.y=.55+.45*n.hp/f[n.type].wall),n.type===`pot`){let r=n.cook,i=r?.t>0,a=t.userData,o=r&&!i?r.id:null;t.rotation.z=i?Math.sin(l*19)*.025:0,t.scale.y=i?1+Math.sin(l*11)*.025:1,i&&Math.random()<e*5&&this.burst(n.x,n.z,`#eef6f8`,1,3),a.dish!==o&&(a.dish=o,a.food&&t.remove(a.food),a.food=null,o&&(a.food=new Cl(h2(`i`+o,f2[o]),this.mat),a.food.scale.setScalar(.8),t.add(a.food))),a.food&&(a.food.position.y=1.15+Math.sin(l*3)*.07,a.food.rotation.y=l)}}),this.sync(`m`,i.mobs.filter(C),e=>this.creature(e),(t,n)=>this.moveCreature(t,n,e,l)),this.fall(e),this.stepFx(e),this.sync(`h`,i.hazards,e=>{let t={bolt:`#ffe14d`,ice:`#7fdcff`,root:`#ff6a4a`}[e.type],n=new mo,i=(e,r)=>{let i=new Cl(e,new al({color:t,transparent:!0,opacity:r,depthTest:!1,depthWrite:!1,toneMapped:!1}));return i.renderOrder=4,n.add(i),i};return this.disc||=new Eu(1,32).rotateX(-Math.PI/2),this.rim||=new ad(.92,1,40).rotateX(-Math.PI/2),i(this.rim,.95),n.userData.fill=i(this.disc,.4),n.position.set(e.x,Math.max(o(e.x,e.z),r.sea)+.1,e.z),n.scale.setScalar(e.r),n},(e,t)=>e.userData.fill.scale.setScalar(Math.max(.01,1-t.t/t.total))),this.sync(`d`,i.drops.filter(C),e=>new Cl(h2(`i`+e.item,f2[e.item]),this.mat),(e,t)=>{e.position.set(t.x,o(t.x,t.z)+.12+Math.sin(l*3+t.id)*.06,t.z),e.rotation.y=l+t.id,e.scale.setScalar(.62)}),this.stage!==i.beacon.stage&&(this.stage=i.beacon.stage,this.beacon.clear(),o2.forEach((e,t)=>{if(t===0?this.stage===0:t<=this.stage){let n=new Cl(h2(`beacon`+t,e),t===5?this.toon(1.8):this.mat);n.castShadow=n.receiveShadow=!0,this.beacon.add(n)}}));for(let[t,n]of this.shakes){let r=n-e;this.setNode(t,r>0?Math.sin(r*50)*r*.25:0),r>0?this.shakes.set(t,r):this.shakes.delete(t)}this.sparks=this.sparks.filter(t=>{let n=t.userData;return n.t-=e,n.v.y-=12*e,t.position.addScaledVector(n.v,e),t.scale.setScalar(Math.max(.01,n.t*1.7)),n.t<=0&&(this.scene.remove(t),t.material.dispose()),n.t>0});let w=r.lights().sort((e,t)=>Math.hypot(e.x-a.x,e.z-a.z)-Math.hypot(t.x-a.x,t.z-a.z));this.lamps.forEach((e,t)=>{let n=w[t];if(!n){e.intensity=0;return}let r=n.kind===`torch`||n.kind===`lantern`?1.3:0;e.position.set(n.x+Math.sin(this.yaw)*r,o(n.x,n.z)+(n.kind===`beacon`?6:r?2.6:1.7),n.z+Math.cos(this.yaw)*r),e.color.set(n.kind===`glowpost`?`#7fe8d0`:n.kind===`lantern`?`#a8f4ff`:n.kind===`beacon`?`#ffe9a3`:`#ff9f52`),e.distance=n.r*2,e.intensity=(.25+(1-c))*n.r*(n.kind===`beacon`?5:2.6)*(1+Math.sin(l*11+t)*.05)});let T=this.sea.material.uniforms;this.sea.position.set(Math.round(a.x),r.sea+Math.sin(l*.9)*.02,Math.round(a.z)),T.level.value=this.sea.position.y,T.t.value=l,T.light.value.set(`#3a5590`).lerp(_2(`#ffffff`),c).lerp(_2(`#ffb79a`),Math.min(1,u)*.4),T.fogC.value.copy(p);let E=w[0];T.lamp.value.set(E?.x||0,E?.z||0,E?(1-c)*.6:0,(E?.r||1)*1.3);let D=r.season.id===`frost`&&!r.deep;if(this.rain.visible=!!r.raining||D,this.rain.visible){let t=this.rain.geometry.attributes.position,n=D?2.2:24,r=D?.12:1.05,i=D?.06:.022,o=Math.cos(this.yaw)*i,s=-Math.sin(this.yaw)*i;this.drops.forEach((i,c)=>{i[1]-=n*e,i[1]<0&&(i[1]+=18);let u=a.x+i[0]+(D?Math.sin(l+c)*.5:0),d=v+i[1]-1,f=a.z+i[2],p=c*4,m=r*.18;t.setXYZ(p,u-o,d,f-s),t.setXYZ(p+1,u+o,d,f+s),t.setXYZ(p+2,u-o+m,d+r,f-s),t.setXYZ(p+3,u+o+m,d+r,f+s)}),t.needsUpdate=!0}if(this.splash.visible=!!r.raining,r.raining&&(this.splashes.forEach((t,n)=>{t.t+=e*3,(t.t>=1||!t.x)&&(t.t%=1,t.x=a.x+Math.random()*34-17,t.z=a.z+Math.random()*34-17),y2.position.set(t.x,Math.max(o(t.x,t.z),r.sea)+.07,t.z),y2.rotation.set(0,0,0),y2.scale.setScalar(Math.sin(t.t*Math.PI)*(.6+t.t)),y2.updateMatrix(),this.splash.setMatrixAt(n,y2.matrix)}),this.splash.instanceMatrix.needsUpdate=!0),this.mark.visible=!!t&&!n,t){let e=t.kind===`beacon`?4:1+(t.kind===`nodes`?s[t.o.type].r||0:.2);this.mark.position.set(t.o.x,Math.max(o(t.o.x,t.o.z),r.sea)+.08,t.o.z),this.mark.scale.setScalar(e)}this.ghost.visible=!!n,n&&(this.ghost.geometry=h2(`b`+n.type,a2[n.type]),this.ghost.position.set(n.x,n.type===`skiff`?Math.max(o(n.x,n.z),r.sea):o(n.x,n.z),n.z),this.ghost.material.color.set(n.ok?`#8dffc1`:`#ff6a5a`)),this.shot.scene=this.scene,this.grade.uniforms.night.value=1-c,this.grade.uniforms.t.value=l%10,this.lens.render(e),this.keepPace(e)}pick(e,t){let n=new Sp;n.setFromCamera({x:e,y:t},this.cam);let{origin:r,direction:i}=n.ray,a=this.sim,o=a.s,c=null;for(let e=4;e<90;e+=.2){let t=r.x+i.x*e,n=r.y+i.y*e,o=r.z+i.z*e;if(n<=Math.max(a.world.height(t,o),a.sea-.6)){c={x:t,z:o};break}}if(!c)return null;let l=null,u=1,d=(e,t,r,i)=>{for(let o of t){if(Math.abs(o.x-c.x)>7||Math.abs(o.z-c.z)>7||e===`nodes`&&!o.ready)continue;let t=r(o),s=n.ray.distanceToPoint(v2.set(o.x,Math.max(a.world.height(o.x,o.z),a.sea-.5)+i(o),o.z))/t;s<u&&(u=s,l={kind:e,id:o.id,o})}};return d(`nodes`,o.nodes,e=>.75+(s[e.type].r||0)*.7,e=>e.type===`tree`?1.5:.35),d(`builds`,o.builds,()=>.9,()=>.5),d(`drops`,o.drops,()=>.65,()=>.2),d(`mobs`,o.mobs,e=>({hullback:2.6,squall:2.6,rimebell:2.2,tangle:2.4,tuskback:1.3})[e.type]||.95,e=>({hullback:1.6,squall:1.8,rimebell:2,tangle:1.7,flit:1.4})[e.type]||.7),a.home&&d(`beacon`,[{id:0,x:0,z:0}],()=>2.4,()=>1.5),d(`gates`,o.gates,()=>1.2,()=>.3),{...c,target:l}}icons(){let e=new w0({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setSize(96,96),e.toneMapping=4,e.toneMappingExposure=1.2;let t=new Co,n=new np(-1,1,1,-1,.1,20),r=new ip(`#fff3dd`,2.6),i={};r.position.set(2,4,3),t.add(r,new mf(`#fff`,`#668`,1.7)),n.position.set(3,3,5);let a=[...Object.keys(W).map(e=>[e,`i`+e,f2[e]]),...[`marl`,`tansy`,`bricket`].map(e=>[e,`k`+e,u2[e]])];for(let[r,o,s]of a){let a=new Cl(h2(o,s),this.mat);a.geometry.computeBoundingSphere();let c=a.geometry.boundingSphere;W[r]?.slot===`hand`&&(a.rotation.z=-.75);let l=c.center.clone().applyEuler(a.rotation),u=c.radius*1.02;Object.assign(n,{left:-u,right:u,top:u,bottom:-u}),n.updateProjectionMatrix(),a.position.copy(l).negate(),n.lookAt(0,0,0),t.add(a),e.render(t,n),i[r]=e.domElement.toDataURL(),t.remove(a)}return e.dispose(),e.forceContextLoss(),i}},n4=e=>Math.round(e*100),r4=e=>(e>0?`+`:``)+Math.round(e);function i4(e,t,n=null){let r=W[t],a=i.find(e=>e.id===t),c=[],l=(e,t=``)=>c.push({text:e,tone:t}),u=r.build?E(`Building`):r.eat?E(`Food`):r.slot===`body`?E(`Clothing`):r.tool?E(`Tool`):r.light?E(`Light`):r.slot?E(`Weapon`):E(`Material`);if(r.dmg&&l(E(`Damage {n}`,{n:Math.round(e.weapon(t).dmg)})),r.reach&&l(E(`Longer reach`)),r.tool&&l({axe:E(`Fells trees`),pick:E(`Breaks boulders, wrecks and seams`),rod:E(`Catches fish`),mallet:E(`Takes down buildings`),spade:E(`Digs`)}[r.tool]),r.light&&l(E(`Gives light`)),r.leech&&l(E(`Heals {n} with each hit`,{n:r.leech}),`good`),r.chill&&l(E(`Freezes small creatures`),`good`),r.ammo&&l(E(`Uses 1 {x} per shot`,{x:E(W[r.ammo].name)})),r.warms&&l(E(`Keeps you warm while held`),`good`),r.cool&&l(E(`Heat {n}`,{n:-r.cool}),`good`),r.shade&&l(E(`Keeps off {n}% of the sun`,{n:n4(r.shade)}),`good`),r.armor&&l(E(`Blocks {n}% of damage`,{n:n4(r.armor)})),r.warm&&l(E(`Keeps out {n}% of the cold`,{n:n4(r.warm)})),r.dry&&l(E(`Keeps off {n}% of the rain`,{n:n4(r.dry)})),r.fast&&l(E(`Move {n}% faster`,{n:n4(r.fast-1)}),`good`),r.eat){let n=e.eats(t);for(let[e,t]of[[n.hunger,E(`Hunger`)],[n.hp,E(`Health`)],[n.warmth,E(`Warmth`)],[n.nerve,E(`Nerve`)]])Math.round(e)&&l(`${t} ${r4(e)}`,e>0?`good`:`bad`)}r.pot&&l(E(`Goes in the stewpot`)),r.fuel&&l(E(`Burns as fuel in a fire`)),t===`mulch`&&l(E(`Feeds a berry planter`)),r.dur&&n&&l(E(`Condition {n}%`,{n:Math.ceil(n.dur/r.dur*100)}),n.dur/r.dur<.25?`bad`:``),n?.fresh!==void 0&&l(E(`Freshness {n}%`,{n:Math.ceil(n.fresh*100)}),n.fresh<.3?`bad`:``);let f=e=>[...new Set(e)].join(`, `),m=t===`jerky`?E(`Drying line`):t===`mulch`?E(`Food that has spoiled`):f([...Object.values(s).filter(e=>e.give[t]||e.luck?.some(e=>e[0]===t)).map(e=>E(e.name)),...Object.values(d).filter(e=>e.loot[t]).map(e=>E(e.name))]),h=f([...i.filter(e=>e.need[t]).map(e=>E(W[e.id].name)),...o.filter(e=>r.pot&&r.pot!==`filler`&&e.mix[r.pot]).map(e=>E(W[e.id].name)),...p.some(e=>e.need[t])?[E(`the beacon`)]:[]]),g=o.find(e=>e.id===t);return{name:E(r.name),kind:u,dish:g,text:a||g?E((a||g).hint):``,stats:c,from:m,uses:h,needs:a?Object.entries(a.need):[]}}var a4=(e,t)=>e===`dur`?Math.ceil(t/4):e===`fresh`?Math.ceil(t*12):t,Q=e=>document.querySelector(e),o4={bench:()=>E(`Needs a workbench nearby`),lathe:()=>E(`Needs a brass lathe nearby`),fire:()=>E(`Needs a lit fire nearby`)},s4=Object.fromEntries(Object.entries(Tv).map(([e,t])=>[e,t.map])),c4=e=>{let t=``;for(let n=0;n<e.length;n+=8){let r=0;for(let t=0;t<8;t++)e[n+t]&&(r|=1<<t);t+=String.fromCharCode(r)}return btoa(t)},l4=(e,t)=>{let n=new Uint8Array(t),r=atob(e);for(let e=0;e<n.length;e++)n[e]=r.charCodeAt(e>>3)>>(e&7)&1;return n},u4=class{constructor(e,t){this.icons=e,this.on=t,this.tab=`Tools`,this.crafting=!1,this.sig={},document.querySelectorAll(`[data-i18n]`).forEach(e=>{e.dataset.i18n=e.textContent}),this.relabel(),Q(`#tabs`).onclick=e=>{let t=e.target.closest(`[data-t]`);t&&(t.blur(),this.crafting=!(this.crafting&&this.tab===t.dataset.t),this.tab=t.dataset.t,this.sig.craft=null)},Q(`#recipes`).onclick=e=>{let n=e.target.closest(`button`);n&&t.craft(n.dataset.id)};let n=Q(`#pack`);n.onclick=e=>{let n=e.target.closest(`[data-i],[data-slot]`);n&&(n.dataset.slot?t.unequip(n.dataset.slot):t.use(+n.dataset.i))},Q(`#chest`).onclick=e=>{if(e.target.closest(`.shut`))return t.shut();let n=e.target.closest(`[data-pot]`);if(n)return t.pot(n.dataset.pot,n.dataset.dish);let r=e.target.closest(`[data-c]`);r&&t.unstash(+r.dataset.c)},Q(`#skills`).onclick=e=>{if(e.target.closest(`.shut`))return t.skills();let n=e.target.closest(`[data-k]`);n&&t.learn(n.dataset.k)},Q(`#cast`).onclick=()=>{Q(`#cast`).blur(),t.cast()},Q(`#skillbtn`).onclick=()=>{Q(`#skillbtn`).blur(),t.skills()},Q(`#cheats`).onclick=e=>{if(e.target.closest(`.shut`))return t.cheats();let n=e.target.closest(`[data-do]`);n&&(n.blur(),t.cheat(n.dataset.do))},n.oncontextmenu=e=>{e.preventDefault();let n=e.target.closest(`[data-i]`);n&&t.drop(+n.dataset.i)},n.ondragstart=e=>{let t=e.target.closest(`[data-i]`);t&&e.dataTransfer.setData(`text`,t.dataset.i)},n.ondragover=e=>e.preventDefault(),n.ondrop=e=>{e.preventDefault();let n=e.target.closest(`[data-i]`),r=e.dataTransfer.getData(`text`);n&&r!==``&&t.swap(+r,+n.dataset.i)},Q(`#mapcard`).onclick=t.atlas,Q(`#atlas`).onclick=e=>{e.target.closest(`.shut`)&&t.atlas()},this.handleMap(),this.at=null,addEventListener(`pointermove`,e=>{this.at=e.pointerType===`touch`?null:[e.clientX,e.clientY]}),document.documentElement.addEventListener(`pointerleave`,()=>{this.at=null}),document.addEventListener(`keydown`,e=>{e.code===`Space`&&e.target.tagName===`BUTTON`&&e.target.blur()})}handleMap(){let e=Q(`#bigmap`),t=this.pan={z:1,x:0,y:0},n=null,r=t=>{let n=e.getBoundingClientRect();return[(t.clientX-n.left)/n.width*e.width,(t.clientY-n.top)/n.height*e.height]},i=()=>{let n=e.width*(1-t.z);t.x=Math.min(0,Math.max(n,t.x)),t.y=Math.min(0,Math.max(n,t.y)),this.mapT=0};e.onpointerdown=i=>{i.button||(n={p:r(i),x:t.x,y:t.y,far:!1},e.setPointerCapture(i.pointerId))},e.onpointermove=e=>{if(!n)return;let[a,o]=r(e),s=a-n.p[0],c=o-n.p[1];Math.hypot(s,c)>8&&(n.far=!0),n.far&&(t.x=n.x+s,t.y=n.y+c,i())},e.onpointerup=i=>{let a=n;if(n=null,!a||a.far)return;let[o,s]=r(i),c=e.width/this.N/this.step*t.z;this.on.warp((o-t.x)/c-this.HALF,(s-t.y)/c-this.HALF),this.mapT=0},e.oncontextmenu=n=>{n.preventDefault();let[i,a]=r(n),o=e.width/this.N/this.step*t.z,s={x:Math.round((i-t.x)/o-this.HALF),z:Math.round((a-t.y)/o-this.HALF)},c=this.sim.s,l=(c.pins||={})[c.layer]||=[],u=l.findIndex(e=>Math.hypot(e.x-s.x,e.z-s.z)*o<24);u>=0?l.splice(u,1):l.length<40&&l.push(s),this.mapT=0},e.onpointercancel=()=>{n=null},e.addEventListener(`wheel`,e=>{e.preventDefault();let[n,a]=r(e),o=Math.min(this.N*this.step/27,Math.max(1,t.z*Math.exp(-e.deltaY*.0015))),s=o/t.z;t.x=n-(n-t.x)*s,t.y=a-(a-t.y)*s,t.z=o,i()},{passive:!1})}relabel(){this.sig={},Q(`#log`).innerHTML=``,document.querySelectorAll(`[data-i18n]`).forEach(e=>{e.textContent=E(e.dataset.i18n)}),Q(`#tabs`).innerHTML=[[`Tools`,E(`Tools`)],[`Fight`,E(`Fight`)],[`Camp`,E(`Camp`)],[`Food`,E(`Food`)],[`Sea`,E(`Sea`)]].map(([e,t])=>`<button data-t="${e}"><img src="${this.icons[i.find(t=>t.tab===e).id]}" alt=""><span>${t}</span></button>`).join(``)}potPanel(e,t){let n=t.cook,r=!n&&e.potDish(t),i=e=>E(W[e].name),a=n=>e.count(n)+t.inv.filter(e=>e?.id===n).length,s=n?`<div class="slot full" data-tip="${n.id}"><img src="${this.icons[n.id]}" alt="${i(n.id)}"></div><div class="state"><strong>${i(n.id)}</strong>${n.t>0?`<span>${E(`Cooking: {n}s left`,{n:Math.ceil(n.t)})}</span><div class="bar"><i style="width:${(1-n.t/n.total)*100}%"></i></div>`:`<button class="go" data-pot="take">${E(`Take it`)}</button>`}</div>`:`${t.inv.map((e,t)=>this.slot(e,`data-c="${t}"`)).join(``)}<div class="state"><span>${r?E(`Makes: {x}`,{x:i(r)}):E(`Add any four ingredients from your pack.`)}</span></div><div class="state two"><button class="go" data-pot="cook" ${r?``:`disabled`}>${E(`Cook`)}</button><button data-pot="empty" ${t.inv.some(Boolean)?``:`disabled`}>${E(`Empty`)}</button></div>`;return`<header><strong>${E(`Stewpot`)}</strong><button class="shut">${E(`Close`)}</button></header>${s}<h2>${E(`Dishes`)}</h2><div class="dishes">${o.filter(e=>e.id!==`mush`).map(e=>`<button data-pot="fill" data-dish="${e.id}" data-tip="${e.id}" class="${!n&&v(e.id,a)?`ok`:``}"><img src="${this.icons[e.id]}" alt=""><span><strong>${i(e.id)}</strong><em>${this.mix(e)}</em></span></button>`).join(``)}</div>`}mix(e){let t=4-Object.values(e.mix).reduce((e,t)=>e+t,0);return Object.entries(e.mix).map(([e,t])=>`${E(W[a[e]].name)} ${t}`).join(`, `)+(t?`, `+E(`any {n} more`,{n:t}):``)}reveal(){this.seen.fill(1),this.mapT=this.baseAt=0}cheatPanel(e){let t=e.cheat,n=(e,n)=>`<button data-do="${e}" ${e in t?`aria-pressed="${t[e]}"`:``}>${n}</button>`;return`<header><strong>${E(`Test mode`)} (T)</strong><button class="shut">${E(`Close`)}</button></header>
      <h2>${E(`Powers`)}</h2><div class="grid">${n(`god`,E(`Never get hurt`))}${n(`strong`,E(`One-hit kills`))}${n(`free`,E(`Free crafting`))}${n(`fast`,E(`Move fast`))}</div>
      <h2>${E(`Boss and creatures`)}</h2><div class="grid">${Object.keys(d).filter(e=>d[e].boss).map(e=>n(`boss:`+e,E(`Summon: {x}`,{x:E(d[e].name)}))).join(``)}${n(`bossnight`,E(`Skip to boss night`))}${n(`clear`,E(`Remove all creatures`))}</div>
      <h2>${E(`Time and weather`)}</h2><div class="grid">${n(`dawn`,E(`Next dawn`))}${n(`night`,E(`Next night`))}${n(`season`,E(`Next season`))}${n(`rain`,E(`Rain on or off`))}</div>
      <h2>${E(`Travel and progress`)}</h2><div class="grid">${n(`layer`,E(`Island or caves`))}${n(`home`,E(`Go to the beacon`))}${n(`ruin`,E(`Go to a ruin`))}${n(`isles`,E(`Sail the Outer Isles`))}${n(`reveal`,E(`Show whole map`))}${n(`stage`,E(`Finish beacon stage`))}${n(`points`,E(`Add 6 skill points`))}${n(`heal`,E(`Refill everything`))}</div>
      <h2>${E(`Items`)}</h2><div class="grid">${n(`gear`,E(`Best weapon and armour`))}</div><div class="items">${Object.keys(W).map(e=>`<button data-do="item:${e}" data-tip="${e}"><img src="${this.icons[e]}" alt="${E(W[e].name)}"></button>`).join(``)}</div>`}settings(e,t,n){this.menu(E(`Settings`),``,[[E(`Back`),n]]);let r=Q(`#menu .opts`);r.hidden=!1,Q(`#menu`).classList.add(`plain`),r.innerHTML=`<div class="row"><span>${E(`Language`)}</span><div class="langs">${Object.entries(y).map(([t,n])=>`<button lang="${t}" data-lang="${t}" aria-pressed="${t===e.lang}">${n}</button>`).join(``)}</div></div>`+[[`master`,E(`Master volume`)],[`music`,E(`Music`)],[`effects`,E(`Effects`)],[`ambience`,E(`Sea and weather`)]].map(([t,n])=>`<label class="row"><span>${n}</span><input type="range" min="0" max="100" step="5" value="${e[t]}" data-vol="${t}"><output>${e[t]}</output></label>`).join(``),r.onclick=e=>{let n=e.target.dataset.lang;n&&t(`lang`,n)},r.oninput=e=>{let n=e.target.dataset.vol;n&&(e.target.nextElementSibling.textContent=e.target.value,t(n,+e.target.value))}}load(e){this.sim=e,this.sig={},Q(`#log`).innerHTML=``,this.map=document.createElement(`canvas`),this.maps={},this.travel(),this.mapT=0}travel(){let e=this.step=this.sim.world.size>700?2:1,t=this.sim.world.size/e+1;this.N=t,this.HALF=this.sim.world.size/2,this.map.width=this.map.height=t,this.pic=null;let n=this.maps[this.sim.s.layer]||={seen:this.sim.s.seen?.[this.sim.s.layer]?l4(this.sim.s.seen[this.sim.s.layer],t*t):new Uint8Array(t*t),land:new Uint32Array(t*t)};this.seen=n.seen,this.land=n.land,this.mapT=this.baseAt=0}remember(){let e=this.sim.s.seen||={};for(let t in this.maps)e[t]=c4(this.maps[t].seen)}say(e){let t=document.createElement(`p`);for(t.textContent=e,Q(`#log`).append(t);Q(`#log`).children.length>3;)Q(`#log`).firstChild.remove();setTimeout(()=>t.remove(),7e3)}float(e){let t=document.createElement(`div`);t.className=`gain`,t.innerHTML=`<img src="${this.icons[e.id]}" alt="">+${e.n} ${E(W[e.id].name)}`,Q(`#gains`).append(t),setTimeout(()=>t.remove(),1800)}put(e,t,n,r){this.sig[e]!==t&&(this.sig[e]=t,Q(n).innerHTML=r())}slot(e,t,n=``){if(!e)return`<div class="slot" ${t}><small>${n}</small></div>`;let r=W[e.id],i=r.dur?Math.ceil(e.dur/r.dur*100):0;return`<div class="slot full" draggable="true" ${t} data-tip="${e.id}"><img src="${this.icons[e.id]}" alt="${E(r.name)}" draggable="false">${e.n>1?`<b>${e.n}</b>`:``}${r.dur?`<i style="width:${i}%"></i>`:``}${e.fresh===void 0?``:`<i class="fresh" style="width:${Math.ceil(e.fresh*100)}%;background:hsl(${Math.round(e.fresh*110)} 55% 60%)"></i>`}</div>`}info(e){let t=Q(`#info`),n=this.at&&document.elementFromPoint(...this.at)?.closest?.(`[data-tip]`);if(t.hidden=!n,!n)return!1;let r=this.sim,a=r.s.player,o=n.dataset.tip,s=W[o],{i:c,slot:l,c:u}=n.dataset,d=l?a[l]:c===void 0?u===void 0?null:e?.inv[u]:a.inv[c],f=n.dataset.id&&i.find(e=>e.id===o),p=i4(r,o,d),m=l?E(`Click to take off`):u===void 0?c===void 0?n.dataset.do?E(`Click to add`):n.dataset.dish?n.classList.contains(`ok`)?E(`Click to fill the pot`):e?.cook?``:E(`Missing ingredients`):f?r.canCraft(f)?E(`Click to craft`):r.station(f.at)?E(`Missing materials`):o4[f.at]():``:e?.type===`pot`?s.pot?E(`Click to add`):``:e?E(`Click to store`):s.eat?E(`Click to eat`):s.slot?E(`Click to equip`):s.build?E(`Click to place`):``:E(`Click to take`),h=(e,t)=>t?`<p><b>${e}</b> ${t}</p>`:``,g=`<header><img src="${this.icons[o]}" alt=""><div><strong>${p.name}</strong><em>${p.kind}</em></div></header>${p.text?`<p>${p.text}</p>`:``}${p.stats.length?`<ul>${p.stats.map(e=>`<li class="${e.tone}">${e.text}</li>`).join(``)}</ul>`:``}${f?h(E(`Made from:`),p.needs.map(([e,t])=>`${E(W[e].name)} ${t}`).join(`, `)):``}${p.dish?h(E(`Stewpot mix:`),p.dish.id===`mush`?E(`anything that fits no other dish`):this.mix(p.dish)):``}${h(E(`Found:`),p.from)}${h(E(`Used for:`),p.uses)}${m||c!==void 0?`<footer>${[m,c===void 0?``:E(`Right-click to drop`)].filter(Boolean).join(`. `)}</footer>`:``}`;this.put(`info`,g,`#info`,()=>g);let[_,v]=this.at,y=t.offsetWidth,b=t.offsetHeight,x=innerHeight-v<b+24;return t.style.transform=`translate(${_+18+y>innerWidth-8?Math.max(8,_-y-14):_+18}px,${Math.max(8,x?Math.min(v-b-12,innerHeight-b-8):v+16)}px)`,!0}frame(e,t,n,r,a,o){if(Q(`#atlas`).hidden===!!o&&(Q(`#atlas`).hidden=!o,Object.assign(this.pan,{z:1,x:0,y:0}),this.mapT=0),o){let e=this.sim.cheat.god?E(`Click to go there. Right-click pins a place. Drag to move, scroll to zoom.`):E(`Right-click pins a place. Drag to move, scroll to zoom.`);Q(`#maphint`).textContent!==e&&(Q(`#maphint`).textContent=e),Q(`#bigmap`).classList.toggle(`go`,this.sim.cheat.god)}let s=this.sim,c=s.s,l=c.player;for(let e of[`hp`,`hunger`,`warmth`,`nerve`]){let t=Q(`#`+e),n=Math.round(l[e]);this.sig[e]!==n&&(this.sig[e]=n,t.style.setProperty(`--v`,(e===`hp`?n/s.keeper.hp*100:n)+`%`),t.querySelector(`b`).textContent=n,t.setAttribute(`aria-label`,`${t.querySelector(`span`).textContent} ${n}`),t.classList.toggle(`low`,n<25))}Q(`#wet`).hidden=l.wet<1;let u={n:Math.round(l.wet)};if(Q(`#wet`).textContent={sea:E(`Wet {n}%: standing in the sea`,u),rain:E(`Wet {n}%: rain`,u),drying:E(`Wet {n}%: drying off`,u)}[s.wetFrom],Q(`#hull`).hidden=!l.boat,l.boat){let e=Math.ceil(l.boat.hp/f.skiff.hull*100);Q(`#hull`).textContent=E(`Skiff hull {n}%`,{n:e}),Q(`#hull`).classList.toggle(`bad`,e<25)}Q(`#heat`).hidden=l.heat<5,Q(`#heat`).textContent=E(`Heat {n}%`,{n:Math.round(l.heat)}),Q(`#heat`).classList.toggle(`bad`,l.heat>=70),this.put(`pack`,JSON.stringify([l.inv,l.hand,l.body],a4),`#pack`,()=>this.slot(l.hand,`data-slot="hand"`,E(`hand`))+this.slot(l.body,`data-slot="body"`,E(`body`))+`<span></span>`+l.inv.map((e,t)=>this.slot(e,`data-i="${t}" style="grid-area:${t<9?1:2}/${t%9+4}"`,t<9?t+1:``)).join(``)),Q(`#pack`).classList.toggle(`two`,l.inv.slice(9).some(Boolean)||!!n),Q(`#chest`).hidden=!n,Q(`#chest`).classList.toggle(`pot`,n?.type===`pot`),n?.type===`pot`?this.put(`chest`,JSON.stringify([n.id,n.inv,n.cook&&[n.cook.id,Math.ceil(n.cook.t*4)],l.inv.map(e=>e&&[e.id,e.n])],a4),`#chest`,()=>this.potPanel(s,n)):n&&this.put(`chest`,n.id+JSON.stringify(n.inv,a4),`#chest`,()=>`<header><strong>${E(W[n.type].name)}</strong><button class="shut">${E(`Close`)}</button></header>${n.inv.map((e,t)=>this.slot(e,`data-c="${t}"`)).join(``)}<em>${E(`Click items to move them in or out.`)}</em>`);let m=s.ability,g=h[c.who],_=g.paths.some(e=>e.skills.some(e=>s.canLearn(e.id)));this.put(`cast`,m.id+Math.ceil(l.ability),`#cast`,()=>`<b>R</b><span>${E(m.name)}</span>${l.ability>0?`<em>${Math.ceil(l.ability)}s</em>`:`<em>${E(`Ready`)}</em>`}`),Q(`#cast`).title=E(m.name),Q(`#skillbtn`).title=E(`Skills`),Q(`#cast`).classList.toggle(`ready`,!(l.ability>0)),Q(`#cast`).style.setProperty(`--v`,(1-l.ability/m.cool)*100+`%`),this.put(`skillbtn`,_+``+c.points,`#skillbtn`,()=>`<b>K</b><span>${E(`Skills`)}</span>${_?`<em>${E(`{n} to spend`,{n:c.points})}</em>`:``}`),Q(`#skillbtn`).classList.toggle(`ready`,_),Q(`#skills`).hidden=!r,r&&this.put(`skills`,c.who+c.points+c.skills,`#skills`,()=>`<header><img src="${this.icons[c.who]}" alt=""><div><strong>${s.keeper.name}, ${D(s.keeper.role)}</strong><em>${E(m.name)} (R): ${E(m.text)}</em></div><button class="shut">${E(`Close`)}</button></header><p>${E(`Skill points: {n}. Earn 1 each dawn and each beacon stage, 2 for each boss.`,{n:c.points})}</p>${g.paths.map(e=>`<div class="path"><h2>${E(e.name)}</h2>${e.skills.map(e=>`<button data-k="${e.id}" class="${s.knows(e.id)?`has`:s.canLearn(e.id)?`can`:``}"><strong>${E(e.name)}</strong><em>${E(e.text)}</em><small>${s.knows(e.id)?E(`Learned`):s.canLearn(e.id)?E(`Learn for 1 point`):E(`Locked`)}</small></button>`).join(``)}</div>`).join(``)}`),Q(`#cheats`).hidden=!a,a&&this.put(`cheats`,JSON.stringify(s.cheat),`#cheats`,()=>this.cheatPanel(s));let v=c.mobs.find(e=>d[e.type].boss);if(Q(`#boss`).hidden=!v,v){let e=E(d[v.type].name);this.sig.boss!==e&&(this.sig.boss=e,Q(`#boss strong`).textContent=e),v.top=Math.max(v.top||0,v.hp),Q(`#boss`).style.setProperty(`--v`,v.hp/v.top*100+`%`)}let y=s.deep?E(`The Hollows`):l.boat?E(`Open water`):s.home&&Math.hypot(l.x,l.z)<6?E(`Beacon Hill`):s.world.height(l.x,l.z)<1.3?E(`The Flats`):E(ld[s.world.biome(l.x,l.z)].name);if(this.sig.place!==y){this.sig.place=y,Q(`#place`).textContent=y;let e=!s.deep&&!l.boat&&s.world.height(l.x,l.z)>=1.3&&s.world.biome(l.x,l.z),t=Tv[e]?.ui||``;if(Q(`#hud`).style.setProperty(`--land`,t||`#d9b26a`),t&&this.lastLand!==e){this.lastLand=e;let t=Q(`#landname`);t.textContent=y,t.classList.remove(`show`),t.offsetWidth,t.classList.add(`show`)}}document.body.classList.toggle(`dread`,l.nerve<25);let b=i.filter(e=>e.tab===this.tab),x={};for(let e in o4)x[e]=s.station(e);this.put(`craft`,this.crafting+this.tab+b.map(e=>[c.cheat?.free,e.at&&x[e.at],...Object.keys(e.need).map(e=>s.count(e))]).join(),`#recipes`,()=>(document.querySelectorAll(`#tabs button`).forEach(e=>e.classList.toggle(`on`,this.crafting&&e.dataset.t===this.tab)),Q(`#recipes`).hidden=!this.crafting,b.map(e=>`<button data-id="${e.id}" data-tip="${e.id}" class="${s.canCraft(e)?`ok`:``}"><img src="${this.icons[e.id]}" alt=""><span><strong>${E(W[e.id].name)}</strong><em>${E(e.hint)}</em><span class="need">${Object.entries(e.need).map(([e,t])=>`<u class="${s.count(e)>=t?`y`:``}" data-tip="${e}"><img src="${this.icons[e]}" alt="${E(W[e].name)}">${Math.min(99,s.count(e))}/${t}</u>`).join(``)}</span>${e.at&&!x[e.at]?`<em class="at">${o4[e.at]()}</em>`:``}</span></button>`).join(``)+(this.tab===`Food`?`<p class="note">${E(`For full meals, build a Stewpot (Camp tab) and put four ingredients in it.`)}</p>`:``)));let S=c.beacon,C=p[S.stage];if(this.put(`goal`,JSON.stringify(S),`#goal`,()=>C?`<strong>${E(`Beacon {n}/5: {x}`,{n:S.stage+1,x:E(C.name)})}</strong>${Object.entries(C.need).map(([e,t])=>`<u class="${(S.have[e]||0)>=t?`y`:``}" data-tip="${e}"><img src="${this.icons[e]}" alt="${E(W[e].name)}">${S.have[e]||0}/${t}</u>`).join(``)}`:`<strong>${E(`The beacon is lit`)}</strong>`),this.sig.tide!==s.season.id){this.sig.tide=s.season.id;let e=``;for(let t=0;t<=60;t++)e+=`${t?`L`:`M`}${t*3.6+2} ${46-(s.tideAt(t/60)+.35)*18}`;Q(`#curve`).setAttribute(`d`,e),Q(`#fill`).setAttribute(`d`,e+`L218 60L2 60Z`)}Q(`#now`).setAttribute(`transform`,`translate(${s.phase*216+2} ${46-(s.sea+.35)*18})`);let w=s.phase;Q(`#date`).textContent=E(`Day {n}, {x}`,{n:s.day+1,x:E(s.season.name)}),Q(`#tide`).textContent=E(w<.5?`Low tide`:w<.72?`Tide rising`:w<.92?`High tide`:`Tide falling`),this.info(n)&&(t=null);let T=Q(`#tip`);T.hidden=!t,t&&(T.textContent=t.text,T.style.transform=`translate(${t.x+18}px,${t.y+14}px)`),document.body.classList.toggle(`hurt`,l.hp<25&&!c.dead),(this.mapT-=e)<0&&(this.mapT=.4,this.drawMap(Q(`#map`)),o&&this.drawMap(Q(`#bigmap`),!0))}drawMap(e,t=!1){let{N:n,HALF:r,step:i}=this,a=n*i,o=this.sim,s=o.cheat.god,c=o.s.player,l=Math.round((c.x+r)/i),u=Math.round((c.z+r)/i),d=a>1e3?18:a>200?27/i:17,f=o.world,p=f.grid;for(let e=-d;e<=d;e++)for(let t=-d;t<=d;t++)if(t*t+e*e<d*d){let r=l+t,i=u+e;r>=0&&i>=0&&r<n&&i<n&&(this.seen[i*n+r]=1)}if(e.id===`map`&&performance.now()>(this.baseAt||0)){this.baseAt=performance.now()+400;let e=this.map.getContext(`2d`),t=this.pic||=e.createImageData(n,n),a=new Uint32Array(t.data.buffer),c=([e,t,n])=>(255<<24|n<<16|t<<8|e)>>>0,l=c([13,20,38]),u=c([30,42,66]),d=[c([58,124,134]),c([40,98,116]),c([29,74,98]),c([21,54,80])],m=c([44,34,40]),h=c([24,22,42]),g=e=>e<-3?3:e<-1.9?2:+(e<-.8),_=o.sea,v=this.land,y=o.world.size+1,b=45e3;for(let e=0;e<n*n;e++){if(!this.seen[e]&&!s){a[e]=this.seen[e-1]||this.seen[e+1]||this.seen[e-n]||this.seen[e+n]?u:l;continue}let t=i===1?e:Math.floor(e/n)*i*y+e%n*i;if(!v[e]){if(p[t]<-.6&&!o.deep){a[e]=d[g(p[t])];continue}if(b--<=0){a[e]=l,this.mapT=this.baseAt=0;continue}let s=e%n*i-r,u=Math.floor(e/n)*i-r,_=p[t],x=!o.deep||f.open(s,u),S=p[t-i]??_,C=p[t-i*y]??_,w=Math.min(1.28,Math.max(.62,1+(_-S+(_-C))/i*.42))*(.93+e*7919%97/97*.13),T=o.deep?[112,100,152]:f.road&&_>.3&&f.road(s,u)<1.6?[92,66,52]:_<1.2?[205,178,132]:s4[f.biome(s,u)],E=!o.deep&&_>.1&&Math.min(S,C,p[t+i]??_,p[t+i*y]??_)<.1;v[e]=x?E?m:c(T.map(e=>Math.min(255,e*w))):h}a[e]=p[t]<_&&v[e]!==h&&v[e]!==m?d[g(p[t]-_)]:v[e]}e.putImageData(t,0,0)}let m=e.getContext(`2d`),h=a/165,g=t?this.pan:{z:h,x:0,y:0},_=e.width/a*g.z;if(!t&&h>1.1){let t=e.width*(1-h);g.x=Math.min(0,Math.max(t,e.width/2-(c.x+r)*_)),g.y=Math.min(0,Math.max(t,e.height/2-(c.z+r)*_))}else t||(g.z=1);m.imageSmoothingEnabled=!0,m.imageSmoothingQuality=`high`,m.fillStyle=`#0d1426`,m.fillRect(0,0,e.width,e.height),m.drawImage(this.map,g.x,g.y,a*_,a*_);let v=t?1.8:1.5,y=e=>s||this.seen[Math.round((e.z+r)/i)*n+Math.round((e.x+r)/i)],b=(e,t,n,i)=>{m.fillStyle=i,m.beginPath(),m.arc((e+r)*_+g.x,(t+r)*_+g.y,n*v,0,7),m.fill()},x=[],S=new Set,C=(n,i)=>{if(!t||a>200&&g.z<a/320&&S.has(i))return;S.add(i),m.font=`italic 600 24px Iowan Old Style, Palatino, Georgia, serif`,m.textAlign=`center`,m.lineWidth=5,m.lineJoin=`round`,m.strokeStyle=`#1a1626cc`,m.fillStyle=`#ffe9bd`;let o=Math.min(e.width-90,Math.max(90,(n.x+r)*_+g.x)),s=m.measureText(i).width/2+6,c=(n.z+r)*_+g.y,l=Math.abs((n.x+r)*_+g.x-e.width/2)>e.width/2||c<0||c>e.height,u=[-16,32,-42,58,-68,84].map(e=>c+e).find(t=>!l&&t>20&&t<e.height-6&&!x.some(e=>Math.abs(e.a-o)<e.w+s&&Math.abs(e.b-t)<25));u&&(x.push({a:o,b:u,w:s}),m.strokeText(i,o,u),m.fillText(i,o,u))};t&&this.sketch(m,e,g,_,y);let w=()=>{if(!o.deep)for(let e of o.world.sites)y(e)&&o.world.height(e.x,e.z)>1.3&&C(e,E(ld[e.id].name))};if(o.home){b(0,0,4,`#ffcf6b`),C({x:0,z:0},E(`Beacon Hill`));for(let e of o.s.ruins||[])y(e)&&(b(e.x,e.z,4,`#7fe0ff`),C(e,E(`Sunken court`)));for(let e of o.s.nodes)e.type===`waylamp`&&y(e)&&b(e.x,e.z,e.ready?2:3,e.ready?`#e8dcc0`:`#ff9f52`)}for(let e of o.s.gates)y(e)&&(b(e.x,e.z,4,`#c9a8ff`),C(e,o.deep?E(`Way up`):E(`Sinkhole`)));w();for(let e of o.s.builds)e.type===`skiff`?b(e.x,e.z,3.5,`#fff0c0`):(e.fuel>0||e.type===`bench`)&&b(e.x,e.z,3,`#ff9f52`);for(let e of o.s.pins?.[o.s.layer]||[])this.flag(m,(e.x+r)*_+g.x,(e.z+r)*_+g.y,v);let T=this.face(o.s.who),D=(c.x+r)*_+g.x,O=(c.z+r)*_+g.y,k=9*v;m.save(),m.shadowColor=`#ffcf6b`,m.shadowBlur=14*v,b(c.x,c.z,10,`#ffcf6b`),m.restore(),b(c.x,c.z,8.6,`#1d2740`),T&&m.drawImage(T,D-k,O-k,k*2,k*2),t&&this.gild(m,e)}face(e){let t=this.faces||={};return t[e]||(t[e]=new Image,t[e].src=this.icons[e]||``),t[e].complete&&t[e].naturalWidth?t[e]:null}flag(e,t,n,r){e.lineWidth=1.6*r,e.strokeStyle=`#2a1c22`,e.fillStyle=`#ff6b5a`,e.beginPath(),e.moveTo(t,n),e.lineTo(t,n-13*r),e.lineTo(t+9*r,n-9.5*r),e.lineTo(t,n-6*r),e.stroke(),e.fill()}sketch(e,t,n,r,i){let a=this.sim,o=a.world,s=this.HALF;if(a.deep)return;let c=Math.max(5,2**Math.ceil(Math.log2(34/r))),l=Math.floor((-n.x/r-s)/c),u=Math.floor((-n.y/r-s)/c),d=Math.ceil(t.width/r/c)+1;e.lineWidth=1.7,e.lineCap=`round`,e.lineJoin=`round`;for(let t=u;t<=u+d;t++)for(let a=l;a<=l+d;a++){let l=Math.abs(Math.sin(a*127.1+t*311.7)*43758.5)%1,u={x:(a+.2+l*.6)*c,z:(t+.2+l*7%1*.6)*c};if(Math.abs(u.x)>s-2||Math.abs(u.z)>s-2||!i(u))continue;let d=o.height(u.x,u.z),f=(u.x+s)*r+n.x,p=(u.z+s)*r+n.y;if(d<-3){l<.2&&(e.strokeStyle=`#8fd0d655`,e.beginPath(),e.moveTo(f-9,p),e.quadraticCurveTo(f-5,p-5,f,p),e.quadraticCurveTo(f+5,p-5,f+9,p),e.stroke());continue}if(d<1.5||o.road&&o.road(u.x,u.z)<5/Math.min(1,r)||l>.8)continue;let m=(...t)=>{e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(f+t,p+n):e.moveTo(f+t,p+n)),e.stroke()};switch(e.strokeStyle=`#1f1a26b0`,o.biome(u.x,u.z)){case`bellwood`:e.fillStyle=`#2c6a58`,m([0,6],[0,0]),e.beginPath(),e.arc(f,p-4,5.5,0,7),e.fill(),e.stroke();break;case`scar`:e.fillStyle=`#b9aca8`,e.beginPath(),e.moveTo(f-8,p+5),e.lineTo(f-1,p-8),e.lineTo(f+8,p+5),e.fill(),e.stroke(),m([-1,-8],[1,-2],[-1,2]);break;case`kiln`:e.fillStyle=`#ffb05c`,e.beginPath(),e.moveTo(f,p-9),e.quadraticCurveTo(f+8,p+1,f,p+5),e.quadraticCurveTo(f-8,p+1,f,p-9),e.fill(),e.stroke();break;case`fen`:e.fillStyle=`#9ff0ff`,m([0,5],[0,-2]),e.beginPath(),e.arc(f,p-2,5,Math.PI,0),e.closePath(),e.fill(),e.stroke();break;case`sump`:m([-5,4],[-6,-5]),m([0,5],[0,-7]),m([5,4],[6,-4]);break;case`coral`:e.strokeStyle=`#7a2f4cc0`,m([0,6],[0,-6]),m([0,1],[-5,-4]),m([0,2],[5,-3]);break;case`pearl`:e.fillStyle=`#ffffff`,e.beginPath(),e.arc(f,p,3.2,0,7),e.fill(),e.stroke();break;default:m([-4,4],[-5,-2]),m([0,4],[0,-4]),m([4,4],[5,-2])}}}gild(e,t){let n=t.width,r=e.createRadialGradient(n/2,n/2,n*.42,n/2,n/2,n*.74);r.addColorStop(0,`#0a102000`),r.addColorStop(1,`#0a1020e0`),e.fillStyle=r,e.fillRect(0,0,n,n),e.strokeStyle=`#d9b26a`,e.lineWidth=3,e.strokeRect(12,12,n-24,n-24),e.lineWidth=1,e.strokeRect(20,20,n-40,n-40);for(let[t,r]of[[12,12],[n-12,12],[12,n-12],[n-12,n-12]])e.fillStyle=`#d9b26a`,e.beginPath(),e.moveTo(t,r-9),e.lineTo(t+9,r),e.lineTo(t,r+9),e.lineTo(t-9,r),e.fill();let i=n-92,a=n-92;e.fillStyle=`#0d1426b8`,e.beginPath(),e.arc(i,a,52,0,7),e.fill(),e.stroke(),e.beginPath(),e.arc(i,a,44,0,7),e.stroke();for(let t=0;t<8;t++){let n=t*Math.PI/4,r=t%2?24:40;for(let t of[-1,1])e.fillStyle=t<0?`#f2d393`:`#94713c`,e.beginPath(),e.moveTo(i,a),e.lineTo(i+Math.sin(n)*r,a-Math.cos(n)*r),e.lineTo(i+Math.sin(n+t*.39)*10,a-Math.cos(n+t*.39)*10),e.fill()}e.fillStyle=`#7ff0e4`,e.beginPath(),e.arc(i,a,5,0,7),e.fill(),e.fillStyle=`#0d1426`,e.beginPath(),e.arc(i+2.2,a-1,4,0,7),e.fill()}menu(e,t,n){Q(`#info`).hidden=!0,Q(`#menu .opts`).hidden=!0,Q(`#menu`).classList.remove(`plain`),Q(`#menu h1`).textContent=e,Q(`#menu .text`).textContent=t,Q(`#menu .btns`).innerHTML=``;for(let[e,t,r]of n){let n=document.createElement(`button`);r?(n.className=`who`,n.innerHTML=`<img src="${this.icons[r.id]}" alt=""><strong>${r.name}</strong><span>${E(r.role)}</span><em>${E(r.text)}</em><small>${E(h[r.id].ability.name)}: ${E(h[r.id].ability.text)}</small>`):n.textContent=e,n.onclick=t,Q(`#menu .btns`).append(n)}Q(`#menu`).hidden=!1}close(){Q(`#menu`).hidden=!0}},d4=class{start(){if(this.c)return this.c.resume();let e=this.c=new AudioContext;this.out=e.createGain(),this.out.connect(e.destination);for(let t of[`music`,`effects`,`ambience`])this[t]=e.createGain(),this[t].connect(this.out);this.levels(0);let t=this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;let r=(n,r)=>{let i=e.createBufferSource(),a=e.createBiquadFilter(),o=e.createGain();return i.buffer=t,i.loop=!0,a.type=n,a.frequency.value=r,o.gain.value=0,i.connect(a).connect(o).connect(this.ambience),i.start(),o};this.surf=r(`lowpass`,420),this.rain=r(`highpass`,2600),this.fire=r(`bandpass`,700),this.next=0}mute(){return this.muted=!this.muted,this.levels(),this.muted}volumes({master:e,music:t,effects:n,ambience:r}){this.vol={master:e,music:t,effects:n,ambience:r},this.levels()}levels(e=.03){if(!this.c)return;let t=this.vol,n=this.c.currentTime,r=(t,r)=>e?t.gain.setTargetAtTime(r,n,e):t.gain.value=r;r(this.out,this.muted?0:.5*(t.master/70)**2);for(let e of[`music`,`effects`,`ambience`])r(this[e],(t[e]/80)**2)}preview(e){let t=performance.now();t-(this.last||0)<140||(this.last=t,e===`ambience`?this.surf&&this.surf.gain.setTargetAtTime(.25,this.c.currentTime,.05):this.tone(e===`music`?392:587,.25,`triangle`,.2,e===`music`?392:700,0,e===`music`?this.music:this.effects))}tone(e,t=.15,n=`triangle`,r=.2,i=e,a=0,o=this.effects){if(!this.c)return;let s=this.c.currentTime+a,c=this.c.createOscillator(),l=this.c.createGain();c.type=n,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(i,s+t),l.gain.setValueAtTime(1e-4,s),l.gain.exponentialRampToValueAtTime(r,s+.012),l.gain.exponentialRampToValueAtTime(1e-4,s+t),c.connect(l).connect(o),c.start(s),c.stop(s+t+.05)}hiss(e,t,n){if(!this.c)return;let r=this.c.currentTime,i=this.c.createBufferSource(),a=this.c.createBiquadFilter(),o=this.c.createGain();i.buffer=this.noise,a.type=`bandpass`,a.frequency.value=e,o.gain.setValueAtTime(n,r),o.gain.exponentialRampToValueAtTime(1e-4,r+t),i.connect(a).connect(o).connect(this.effects),i.start(r,Math.random()*2,t)}on(e){let t=(...e)=>this.tone(...e);({hit:()=>{this.hiss(e.what===`boulder`||e.what===`wreck`?2400:900,.12,.5),t(e.what===`boulder`?520:190,.09,`triangle`,.2,120)},gain:()=>t(520,.09,`sine`,.12,780),craft:()=>{t(392,.12),t(587,.18,`triangle`,.2,587,.09)},build:()=>{this.hiss(300,.2,.7),t(196,.2)},dish:()=>[523,659,880].forEach((e,n)=>t(e,.35,`triangle`,.2,e,n*.11)),eat:()=>{this.hiss(1300,.08,.4),t(260,.12,`sine`,.15,330)},equip:()=>this.hiss(1800,.07,.3),swing:()=>this.hiss(1100,.12,.35),strike:()=>t(170,.12,`square`,.1,70),ouch:()=>t(240,.25,`sawtooth`,.14,90),windup:()=>t(300,.35,`sine`,.13,520),die:()=>t(330,.4,`triangle`,.18,80),ability:()=>{e.id===`breaker`?(this.hiss(160,.6,1),t(110,.5,`square`,.16,40)):[440,660,880].forEach((n,r)=>t(n,.9,`sine`,.17,e.id===`pulse`?n*.5:n*1.2,r*.07))},learn:()=>[440,554,659].forEach((e,n)=>t(e,.4,`triangle`,.18,e,n*.09)),blast:()=>{e.what===`bolt`?(this.hiss(2600,.25,.9),t(90,.7,`sawtooth`,.16,38)):e.what===`ice`?(this.hiss(3400,.2,.35),t(1200,.2,`triangle`,.08,700)):(this.hiss(260,.3,.7),t(110,.25,`square`,.1,55))},chime:()=>[523,784,1175].forEach((e,n)=>t(e,1.8,`sine`,.13,e*.98,n*.06)),wake:()=>{this.hiss(420,.4,.9),t(130,.35,`square`,.12,60)},travel:()=>{this.hiss(240,1.1,.6),t(e.to===`deep`?260:130,1,`sine`,.2,e.to===`deep`?90:330)},boss:()=>{this.hiss(180,1.6,.9),t(62,1.8,`sawtooth`,.22,44),t(93,1.6,`triangle`,.2,58,.25)},rise:()=>{this.hiss(500,.7,.5),t(90,.8,`sine`,.25,160)},fuel:()=>this.hiss(800,.35,.5),fireout:()=>this.hiss(3200,.9,.35),break:()=>this.hiss(2e3,.2,.6),dead:()=>[330,262,196,131].forEach((e,n)=>t(e,.7,`triangle`,.22,e,n*.28)),stage:()=>[294,370,440,587].forEach((e,n)=>t(e,.6,`triangle`,.2,e,n*.13)),win:()=>[294,440,587,740,880].forEach((e,n)=>t(e,1.6,`sine`,.18,e,.6+n*.2)),newday:()=>{t(440,.8,`sine`,.12),t(660,1,`sine`,.1,660,.2)}})[e.type]?.()}frame(e,t){if(!this.c)return;let n=this.c.currentTime,r=(e,t)=>e.gain.setTargetAtTime(t,n,.8);if(r(this.surf,(.1+Math.max(0,e.sea)*.14)*(.8+.3*Math.sin(n*.5))),r(this.rain,e.raining?.09:0),r(this.fire,t?.07:0),n>this.next){let t=e.daylight>.5,r=t?[294,330,392,440,494,587]:[147,175,196,233,262],i=r[Math.floor(Math.random()*r.length)];this.tone(i,t?1.8:3.4,t?`triangle`:`sine`,.055,i,0,this.music),Math.random()<.4&&this.tone(i*1.5,2.2,`sine`,.03,i*1.5,.3,this.music),this.next=n+(t?1.1:2)+Math.random()*2.6}}},f4=`tidewick-settings`,p4=[`master`,`music`,`effects`,`ambience`],m4={lang:t(),master:70,music:80,effects:80,ambience:80};try{let e=JSON.parse(localStorage.getItem(f4))||{};y[e.lang]&&(m4.lang=e.lang);for(let t of p4)Number.isFinite(e[t])&&(m4[t]=Math.min(100,Math.max(0,e[t])))}catch{}var h4=()=>{try{localStorage.setItem(f4,JSON.stringify(m4))}catch{}};w(m4.lang),document.documentElement.lang=m4.lang;var g4=`tidewick-save`,_4=document.querySelector(`#game`),v4=new t4(_4),y4=new d4,$,b4=!0,x4=null,S4=null,C4=!1,w4=!1,T4=!1,E4=null,e3=null,t3=!1,n3=0,r3=0,i3=new Set,a3=()=>{try{let e=JSON.parse(localStorage.getItem(g4));return e?.v===2&&!e.dead?e:null}catch{return null}},o3=()=>{try{s3.remember(),localStorage.setItem(g4,$.store())}catch{}},s3=new u4(v4.icons(),{craft:e=>{b4||$.craft(e)},warp:(e,t)=>{!b4&&$.warp(e,t)&&(S4=x4=null)},atlas:()=>{b4||(T4=!T4)},cheats:()=>{w4=!w4},cheat:e=>{b4||(e===`reveal`?s3.reveal():$.runCheat(e))},skills:()=>{C4=!C4},learn:e=>{b4||$.learn(e)},cast:()=>{b4||$.useAbility()},use:e=>b4||!S4?l3(e):S4.type===`pot`?$.addToPot(S4,e):$.shift($.s.player.inv,e,S4.inv),pot:(e,t)=>{b4||S4?.type!==`pot`||(e===`fill`?$.fillPot(S4,t):e===`cook`?$.cook(S4):e===`take`?$.collect(S4):$.emptyPot(S4))},unstash:e=>{!b4&&S4&&$.shift(S4.inv,e,$.s.player.inv)},shut:()=>{S4=null},drop:e=>{b4||$.dropSlot(e)},swap:(e,t)=>$.swap(e,t),unequip:e=>$.unequip(e)}),c3=e=>e&&x4&&f[x4.type].wall?{x:Math.round(e.x),z:Math.round(e.z)}:e;function l3(e){if(b4)return;let t=$.use(e);x4=t?.place&&x4?.type!==t.place?{type:t.place,x:$.s.player.x,z:$.s.player.z,ok:!1}:null}function u3(e,t,n){$=new Se(Math.floor(Math.random()*1e9),e,t,n),v4.load($),s3.load($),x4=E4=S4=null,C4=T4=!1,i3.clear(),window.tidewick={sim:$,view:v4,ui:s3}}y4.volumes(m4);function d3(e){s3.settings(m4,(t,n)=>{m4[t]=n,h4(),t===`lang`?(w(n),document.documentElement.lang=n,s3.relabel(),d3(e)):(y4.start(),y4.volumes(m4),y4.preview(t))},e)}var f3=()=>s3.menu(E(`Who washes ashore?`),E(`Each keeper survives differently.`),Object.entries(T).map(([e,t])=>[t.name,()=>p3(null,e),{id:e,...t}]));function p3(e,t){u3(e,t),b4=!1,s3.close(),y4.start(),document.body.classList.add(`playing`)}function m3(){let e=a3();s3.menu(`Tidewick`,E(`The beacon went dark, and every night the sea climbs a little higher to look for it. Gather on the flats while the tide is out. Be somewhere bright when it comes back.`),[...e?[[E(`Continue`),()=>p3(e)]]:[],[E(`New island`),f3],[E(`Settings`),()=>d3(m3)]])}var h3=()=>s3.menu(E(`Paused`),E(`Your island is saved.`),[[E(`Resume`),g3],[E(`Settings`),()=>d3(h3)],[E(`Test mode`),()=>{g3(),w4=!0}],[E(`New island`),f3]]);function g3(){$.s.dead||((b4=!b4)?(o3(),h3()):s3.close())}addEventListener(`keydown`,e=>{e.repeat||e.metaKey||e.ctrlKey||(i3.add(e.code),[`Space`,`Tab`,`ArrowUp`,`ArrowDown`].includes(e.code)&&!b4&&e.preventDefault(),e.code===`KeyN`&&s3.say(y4.mute()?E(`Sound off.`):E(`Sound on.`)),document.body.classList.contains(`playing`)&&((e.code===`Escape`||e.code===`KeyP`)&&(x4?x4=null:T4?T4=!1:w4?w4=!1:C4?C4=!1:S4?S4=null:s3.crafting?s3.crafting=!1:g3()),b4||((e.code===`KeyM`||e.code===`Tab`)&&(T4=!T4),e.code===`KeyH`&&document.body.classList.toggle(`bare`),e.code===`KeyT`&&(w4=!w4),e.code===`KeyK`&&(C4=!C4),e.code===`KeyR`&&$.useAbility(),e.code===`KeyQ`&&(v4.yawTo-=Math.PI/4),e.code===`KeyE`&&(v4.yawTo+=Math.PI/4),/^Digit[1-9]$/.test(e.code)&&l3(e.code[5]-1))))}),addEventListener(`keyup`,e=>i3.delete(e.code)),addEventListener(`blur`,()=>{i3.clear(),t3=!1}),addEventListener(`beforeunload`,()=>{$&&document.body.classList.contains(`playing`)&&($.s.dead?localStorage.removeItem(g4):o3())}),_4.addEventListener(`pointermove`,e=>{e3={x:e.clientX,y:e.clientY}}),_4.addEventListener(`pointerleave`,()=>{e3=null}),_4.addEventListener(`wheel`,e=>{e.preventDefault(),v4.zoom=Math.min(32,Math.max(12,v4.zoom+e.deltaY*.015))},{passive:!1}),_4.addEventListener(`contextmenu`,e=>{e.preventDefault(),x4=null}),_4.addEventListener(`pointerdown`,e=>{if(e.button||b4)return;e3={x:e.clientX,y:e.clientY};let t=_3();if(x4){let e=c3(t),n=x4.type;e&&$.place(n,e.x,e.z)?f[n].wall&&$.count(n)||(x4=null):s3.say(E(`It will not fit there.`))}else t3=!0,t&&$.target(t.target&&$.usable(t.target.kind,t.target.o)?{kind:t.target.kind,id:t.target.id}:{kind:`ground`,x:t.x,z:t.z})}),addEventListener(`pointerup`,()=>{t3=!1});var _3=()=>e3&&v4.pick(e3.x/innerWidth*2-1,1-e3.y/innerHeight*2);function v3(){let e=(...e)=>+!!e.some(e=>i3.has(e)),t=e(`KeyD`,`ArrowRight`)-e(`KeyA`,`ArrowLeft`),n=e(`KeyW`,`ArrowUp`)-e(`KeyS`,`ArrowDown`),r=Math.sin(v4.yaw),i=Math.cos(v4.yaw);return{x:t*i-n*r,z:-t*r-n*i,act:e(`Space`),attack:e(`KeyF`)}}var y3=1/30,b3=performance.now();function x3(e){requestAnimationFrame(x3);let t=Math.min(.1,(e-b3)/1e3);if(b3=e,!b4){for(r3+=t;r3>=y3;)$.step(y3,v3()),r3-=y3;let e=_3();if(x4){let t=c3(e);t&&Object.assign(x4,{x:t.x,z:t.z,ok:$.canPlace(x4.type,t.x,t.z)}),E4=null}else E4=e?.target||null,t3&&e&&!e.target&&$.s.player.intent?.kind===`ground`&&$.target({kind:`ground`,x:e.x,z:e.z});(n3+=t)>15&&!$.s.dead&&(n3=0,o3())}for(let e of $.drain())v4.onEvent(e),y4.on(e),e.type===`travel`&&(S4=E4=x4=null,v4.load($),s3.travel(),_4.animate([{opacity:0},{opacity:1}],800)),e.type===`open`&&(S4=$.find(`builds`,e.id)),e.type===`say`&&s3.say(e.text),e.type===`gain`&&s3.float(e),e.type===`newday`&&s3.say(E(`Dawn of day {n}. The flats are open.`,{n:e.day+1})),e.type===`season`&&s3.say(E(`The season turns: {x}.`,{x:E(e.name)})),e.type===`dead`&&(localStorage.removeItem(g4),setTimeout(()=>s3.menu(E(`The sea keeps you`),{hunger:E(`Hunger ended your watch on day {n}.`,{n:e.day}),cold:E(`The cold ended your watch on day {n}.`,{n:e.day}),heat:E(`The heat ended your watch on day {n}.`,{n:e.day}),sea:E(`Deep water ended your watch on day {n}.`,{n:e.day}),mob:E(`A creature ended your watch on day {n}.`,{n:e.day})}[e.why],[[E(`New island`),f3]]),1400)),e.type===`win`&&(b4=!0,setTimeout(()=>s3.menu(E(`The beacon burns`),E(`You relit it on day {n}. Damplings will keep clear of its light from now on.`,{n:$.day+1}),[[E(`Stay a while`),()=>{b4=!1,s3.close()}],[E(`New island`),f3]]),1500));S4&&Math.hypot(S4.x-$.s.player.x,S4.z-$.s.player.z)>4&&(S4=null),v4.frame(t,E4,x4),s3.frame(t,E4&&e3?{x:e3.x,y:e3.y,text:$.label(E4.kind,E4.o)}:null,S4,C4,w4,T4),y4.frame($,$.station(`fire`))}u3(null,void 0,160),m3(),requestAnimationFrame(x3);