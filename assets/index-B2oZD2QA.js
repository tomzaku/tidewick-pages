(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var b=[{id:`calm`,boss:`hullback`,name:`Calm`,tide:0,cold:0,rain:.12,regrow:1},{id:`gale`,boss:`squall`,name:`Gale`,tide:.45,cold:.12,rain:.6,regrow:1},{id:`frost`,boss:`rimebell`,name:`Frost`,tide:-.1,cold:.75,rain:0,regrow:.4},{id:`bloom`,boss:`tangle`,name:`Bloom`,tide:.2,cold:0,rain:.3,regrow:2},{id:`glare`,boss:null,name:`Glare`,tide:-.15,cold:0,heat:.6,rain:.04,regrow:.7}],E={marl:{name:`Marl`,role:`The diver`,text:`Steady all round. Dries off twice as fast and starts with a torch.`,hp:100,hunger:1,dmg:1,wear:1,dry:2,start:{torch:1},story:`Marl went down to mend the harbour bell on the night the star went out. The rope was cut, the harbour drowned, and Marl walked home along the sea bed with the helmet still on. Nobody has seen it come off since. At high tide the bell still rings down there, and Marl always stops to answer it.`,gauge:{name:`Pressure`,text:`Rises in the sea and in the rain. Falls slowly on dry land.`,high:`Your lights reach a quarter further and you hit a quarter harder.`,low:`Depth Pulse returns at half the speed.`}},tansy:{name:`Tansy`,role:`The gardener`,text:`Gathers one extra from every plant. Nerve holds longer, but less health.`,hp:75,hunger:1,dmg:1,wear:1,dry:1,nerve:.6,green:1,start:{berry:4,seeds:3},story:`Tansy kept the castle garden, where every flower opened by starlight. When the light failed they closed, one bed a night. Tansy saved a pocketful of seeds, stitched the last rose into a hat brim and followed the tide out. The rose has not wilted. Lately it has begun to whisper which way to walk.`,gauge:{name:`Bloom`,text:`Rises when you gather plants, tend crops and eat what grows. Fades slowly, and faster when you are hurt.`,high:`You move faster and heal slowly.`,low:`Your nerve falls half again as fast.`}},bricket:{name:`Bricket`,role:`The shipbreaker`,text:`Hits harder and tools last twice as long. Always hungry.`,hp:125,hunger:1.45,dmg:1.3,wear:.5,dry:1,start:{shard:2},story:`Bricket broke up old ships for a living and never asked where they came from. Then one came in with its lamps lit and nobody aboard, and a name on the bow that Bricket had painted as a child. The soup pot is all that is left of that ship. Bricket wears it, and is still looking for the crew.`,gauge:{name:`Steam`,text:`Rises when you fight, chop and mine. Falls when you rest, and twice as fast when you are hungry.`,high:`You hit half again as hard and every swing of a tool counts twice.`,low:`You hit a quarter softer.`}}},j={bellwood:{name:`The Bellwood`,tint:`#5fa552`,likes:[`tree`]},meadow:{name:`Lowing Meadow`,tint:`#c2cc58`,likes:[`bush`]},fen:{name:`Glowfen`,tint:`#4f5fb0`,likes:[`glowcaps`]},scar:{name:`The Scar`,tint:`#82759c`,likes:[`boulder`,`rubble`]},kiln:{name:`The Kiln`,tint:`#c98260`,likes:[`dewpod`,`cinder`],heat:.4},sump:{name:`The Sump`,tint:`#66793f`,likes:[`bog`],slow:.78},coral:{name:`Coral Steps`,tint:`#f2a0b4`,likes:[`coral`],far:!0},pearl:{name:`Pearl Banks`,tint:`#cfd8ea`,likes:[`oyster`],far:!0}},U={wood:{name:`Driftwood`,fuel:45},reed:{name:`Saltreed`,fuel:15,pot:`filler`,cost:0},timber:{name:`Bellwood timber`,fuel:90},stone:{name:`Stone`},shard:{name:`Black shard`},brass:{name:`Salvaged brass`},shell:{name:`Scuttler shell`,soil:{chalk:25}},hide:{name:`Tuskback hide`},ooze:{name:`Lamp ooze`,fuel:120},berry:{name:`Brineberries`,eat:[9,1,0],spoil:4,pot:`fruit`,cost:1},glowcap:{name:`Glowcap`,eat:[6,-4,10,12],spoil:5,pot:`cap`,cost:2},clam:{name:`Raw clam`,eat:[8,-3,0,-6],spoil:2,pot:`fish`,cost:2},meat:{name:`Raw meat`,eat:[12,-6,0,-10],spoil:2.5,pot:`meat`,cost:3},bakedclam:{name:`Baked clam`,eat:[18,4,8,2],spoil:4,pot:`fish`,cost:5},roast:{name:`Roast`,eat:[30,6,12,4],spoil:4,pot:`meat`,cost:6},chowder:{name:`Clam chowder`,eat:[48,18,40,18],spoil:7},stew:{name:`Keeper stew`,eat:[75,25,40,25],spoil:8},feast:{name:`Tidekeeper's feast`,eat:[100,60,50,50],spoil:6},skewer:{name:`Salt skewer`,eat:[38,10,15,8],spoil:5},preserve:{name:`Brine preserve`,eat:[32,8,5,15],spoil:20},mush:{name:`Grey mush`,eat:[12,0,0,-8],spoil:3},poultice:{name:`Ooze poultice`,eat:[0,40,0]},crystal:{name:`Lumen crystal`},silk:{name:`Flitsilk`},emberroot:{name:`Emberroot`,eat:[14,2,30,5],spoil:6,pot:`root`,cost:3},emberbroth:{name:`Ember broth`,eat:[42,12,90,20],spoil:8},lantern:{name:`Lumen lantern`,slot:`hand`,dmg:12,light:7,cold:!0,burn:700,dur:700},lumenpick:{name:`Lumen pick`,slot:`hand`,tool:`pick`,dmg:26,dur:190},silkcoat:{name:`Silk coat`,slot:`body`,armor:.35,warm:.55,dry:.5,dur:1100},mulch:{name:`Mulch`,fuel:12,soil:{leaf:20}},ash:{name:`Hearth ash`,soil:{ash:22}},brew:{name:`Garden brew`,soil:{leaf:25,chalk:25,ash:25}},treeseed:{name:`Tree seed`,build:!0},seeds:{name:`Mystery seeds`,grows:`?`},turnip:{name:`Moon turnip`,eat:[14,2,0,2],spoil:8,pot:`veg`,cost:2},cabbage:{name:`Rose cabbage`,eat:[12,4,0,4],spoil:6,pot:`veg`,cost:2},leek:{name:`Frost leek`,eat:[12,2,12,0],spoil:8,pot:`veg`,cost:2},bean:{name:`Giant's bean`,eat:[16,2,0,0],spoil:12,pot:`veg`,cost:2},pumpkin:{name:`Carriage pumpkin`,eat:[26,4,0,4],spoil:10,pot:`gourd`,cost:4},pepper:{name:`Dragon pepper`,eat:[8,-4,40,0],spoil:8,pot:`spice`,cost:3},melon:{name:`Sun melon`,eat:[16,4,-6,6],cool:35,spoil:5,pot:`fruit`,cost:2},turnipseed:{name:`Moon turnip seeds`,grows:`turnip`},cabbageseed:{name:`Rose cabbage seeds`,grows:`cabbage`},leekseed:{name:`Frost leek seeds`,grows:`leek`},beanseed:{name:`Giant's bean seeds`,grows:`bean`},pumpkinseed:{name:`Carriage pumpkin seeds`,grows:`pumpkin`},pepperseed:{name:`Dragon pepper seeds`,grows:`pepper`},melonseed:{name:`Sun melon seeds`,grows:`melon`},soup:{name:`Stone soup`,eat:[45,12,30,12],spoil:8},pie:{name:`Carriage pie`,eat:[60,15,15,35],spoil:8},curry:{name:`Dragon's supper`,eat:[70,25,100,20],spoil:8},hoe:{name:`Shard hoe`,slot:`hand`,tool:`hoe`,dmg:12,dur:60},can:{name:`Watering can`,slot:`hand`,tool:`can`,dmg:6,water:!0,dur:16},plot:{name:`Garden plot`,build:!0},heartwick:{name:`Heartwick`},stormfin:{name:`Stormfin`},rimeheart:{name:`Rimeheart`},queenseed:{name:`Queen seed`},galecloak:{name:`Gale cloak`,slot:`body`,armor:.2,dry:.9,warm:.3,fast:1.2,dur:1800},rimeblade:{name:`Rimeblade`,slot:`hand`,dmg:46,chill:.7,dur:220},bloomstaff:{name:`Bloomstaff`,slot:`hand`,dmg:30,reach:.8,leech:4,dur:220},everlamp:{name:`Everlamp`,slot:`hand`,dmg:30,light:8,dur:400},fish:{name:`Tidefin`,eat:[10,-2,0,-5],spoil:1.5,pot:`fish`,cost:2},bakedfish:{name:`Baked tidefin`,eat:[24,6,8,3],spoil:3,pot:`fish`,cost:5},jerky:{name:`Salt-dried strip`,eat:[22,5,0,8],spoil:18},dewpod:{name:`Dewpod`,eat:[8,2,-6,3],cool:45,spoil:5,pot:`fruit`,cost:2},peat:{name:`Sump peat`,fuel:150},cinderstone:{name:`Cinderstone`},drownstone:{name:`Drownstone`},coralite:{name:`Coralite`},pearl:{name:`Tide pearl`},coralmail:{name:`Coral mail`,slot:`body`,armor:.72,dur:420},draught:{name:`Pearl draught`,eat:[0,15,0,60]},skiff:{name:`Skiff`,build:!0},spade:{name:`Shard spade`,slot:`hand`,tool:`spade`,dmg:13,dur:45},cinderbrand:{name:`Cinderbrand`,slot:`hand`,dmg:36,light:4.5,warms:.5,dur:240},homeshell:{name:`Homing shell`,recall:!0},rod:{name:`Reed rod`,slot:`hand`,tool:`rod`,dmg:8,dur:45},mallet:{name:`Mallet`,slot:`hand`,tool:`mallet`,dmg:12,dur:60},sling:{name:`Shard sling`,slot:`hand`,dmg:22,reach:6,ammo:`stone`,dur:90},mantle:{name:`Reed mantle`,slot:`body`,shade:.6,dry:.3,dur:900},lathe:{name:`Brass lathe`,build:!0},locker:{name:`Lumen locker`,build:!0},rack:{name:`Drying line`,build:!0},fence:{name:`Timber stakes`,build:!0},wall:{name:`Stone bank`,build:!0},door:{name:`Reed gate`,build:!0},mast:{name:`Storm mast`,build:!0},bell:{name:`Tide bell`,build:!0},chest:{name:`Sea chest`,build:!0},axe:{name:`Shard axe`,slot:`hand`,tool:`axe`,dmg:15,dur:70},pick:{name:`Shard pick`,slot:`hand`,tool:`pick`,dmg:14,dur:55},spear:{name:`Reed spear`,slot:`hand`,dmg:25,reach:.8,dur:60},harpoon:{name:`Brass harpoon`,slot:`hand`,dmg:42,reach:1.1,dur:140},torch:{name:`Wick torch`,slot:`hand`,dmg:9,light:5.5,burn:110,dur:110},backpack:{name:`Reed backpack`,slot:`back`,holds:9},oilskin:{name:`Oilskin`,slot:`body`,dry:.75,warm:.6,dur:1400},shellguard:{name:`Shellguard`,slot:`body`,armor:.55,dur:220},campfire:{name:`Campfire`,build:!0},brazier:{name:`Stone brazier`,build:!0},bench:{name:`Workbench`,build:!0},pot:{name:`Stewpot`,build:!0},planter:{name:`Berry planter`,build:!0},bedroll:{name:`Bedroll`,build:!0},glowpost:{name:`Glow post`,build:!0}},i=[{id:`axe`,tab:`Tools`,need:{wood:1,shard:1},hint:`Fells bellwood trees`},{id:`pick`,tab:`Tools`,need:{wood:2,shard:1},hint:`Breaks boulders and wrecks`},{id:`torch`,tab:`Tools`,need:{wood:1,reed:2},hint:`Carried light. Keeps damplings back`},{id:`spear`,tab:`Fight`,need:{wood:2,shard:1,reed:2},hint:`A longer, harder hit`},{id:`harpoon`,tab:`Fight`,at:`bench`,need:{timber:2,brass:2,reed:3},hint:`Hits hard from a safe distance`},{id:`everlamp`,tab:`Fight`,at:`bench`,need:{heartwick:1,brass:2,ooze:3},hint:`A weapon that shines and never burns down`},{id:`galecloak`,tab:`Tools`,at:`bench`,need:{stormfin:1,hide:3,reed:4},hint:`Run a fifth faster and shrug off rain`},{id:`rimeblade`,tab:`Fight`,at:`bench`,need:{rimeheart:1,timber:2,brass:2},hint:`Hits hardest of all and freezes small creatures`},{id:`bloomstaff`,tab:`Fight`,at:`bench`,need:{queenseed:1,timber:2,ooze:2},hint:`Every hit heals you`},{id:`lantern`,tab:`Tools`,at:`bench`,need:{crystal:3,brass:1,ooze:1},hint:`Cold light. Lasts for days and lampflits ignore it`},{id:`lumenpick`,tab:`Tools`,at:`bench`,need:{crystal:3,timber:2},hint:`Outlasts three shard picks`},{id:`silkcoat`,tab:`Fight`,at:`bench`,need:{silk:5,hide:2},hint:`Warm, dry and hard to bite through`},{id:`backpack`,tab:`Tools`,at:`bench`,need:{reed:8,wood:4},hint:`Nine more slots, worn on your back over armour or a coat`},{id:`oilskin`,tab:`Tools`,at:`bench`,need:{hide:3,reed:4},hint:`Keeps out rain and cold`},{id:`shellguard`,tab:`Fight`,at:`bench`,need:{shell:5,reed:4},hint:`Soaks up more than half of each hit`},{id:`plot`,tab:`Garden`,need:{wood:4,reed:4},hint:`Good earth for nine plants. Lay it on level ground above the tide`},{id:`hoe`,tab:`Garden`,need:{wood:2,shard:1,reed:1},hint:`Digs planting holes in a garden plot`},{id:`can`,tab:`Garden`,need:{shell:2,reed:2,wood:1},hint:`Fills in the shallows and sweetens the water. Empty it over a plot`},{id:`ash`,tab:`Garden`,at:`fire`,need:{reed:3},hint:`Puts ash back into tired soil`},{id:`brew`,tab:`Garden`,need:{fish:1,mulch:2,shell:1},hint:`Puts a little of everything back into tired soil`},{id:`campfire`,tab:`Camp`,need:{wood:3,reed:2},hint:`Warmth, light and cooking. Build it above the tide line`},{id:`bench`,tab:`Camp`,need:{timber:3,stone:3},hint:`Unlocks better recipes nearby`},{id:`chest`,tab:`Camp`,at:`bench`,need:{timber:4,reed:2},hint:`Twelve slots. Food keeps longer inside`},{id:`brazier`,tab:`Camp`,at:`bench`,need:{stone:8,timber:2},hint:`Holds more fuel and throws more light`},{id:`pot`,tab:`Camp`,at:`bench`,need:{stone:5,brass:1,timber:2},hint:`Cook any four ingredients into a meal`},{id:`planter`,tab:`Camp`,at:`bench`,need:{timber:3,berry:4,reed:2},hint:`Grows brineberries at home`},{id:`bedroll`,tab:`Camp`,at:`bench`,need:{hide:2,reed:6},hint:`Sleep through a lit night`},{id:`glowpost`,tab:`Camp`,at:`bench`,need:{timber:1,ooze:2,shell:1},hint:`A small light that never goes out`},{id:`skiff`,tab:`Sea`,at:`bench`,need:{timber:8,reed:8,hide:2},hint:`Reaches the islands offshore. Place it on water at least knee deep`},{id:`coralmail`,tab:`Fight`,at:`lathe`,need:{coralite:5,hide:2,silk:2},hint:`The toughest armour there is`},{id:`draught`,tab:`Food`,need:{pearl:1,reed:1},hint:`Steadies the worst of nerves`},{id:`spade`,tab:`Tools`,need:{wood:2,shard:2},hint:`Digs peat from the Sump and caches from odd sand`},{id:`homeshell`,tab:`Tools`,at:`lathe`,need:{drownstone:1,shell:3},hint:`Crush it to be carried back to the beacon`},{id:`cinderbrand`,tab:`Fight`,at:`lathe`,need:{cinderstone:2,brass:2,timber:1},hint:`A glowing blade that keeps its holder warm`},{id:`rod`,tab:`Sea`,need:{wood:2,reed:3},hint:`Catches tidefins where the shallows ripple`},{id:`mallet`,tab:`Tools`,need:{wood:2,stone:2},hint:`Takes buildings down and returns half the materials`},{id:`mantle`,tab:`Tools`,need:{reed:8},hint:`Your own shade for the Glare`},{id:`sling`,tab:`Fight`,at:`bench`,need:{hide:1,reed:3,timber:1},hint:`Throws stones from a safe distance`},{id:`lathe`,tab:`Camp`,at:`bench`,need:{timber:4,brass:3,crystal:2},hint:`Unlocks the finest camp gear nearby`},{id:`fence`,tab:`Camp`,need:{wood:2,reed:1},hint:`A quick barrier. Creatures must break it to pass`},{id:`door`,tab:`Camp`,need:{timber:1,reed:3},hint:`You can walk through it. Creatures cannot`},{id:`wall`,tab:`Camp`,at:`bench`,need:{stone:3},hint:`Takes three times the beating of stakes`},{id:`rack`,tab:`Camp`,at:`bench`,need:{timber:2,reed:4},hint:`Dries three raw meats or fish so they keep for weeks`},{id:`mast`,tab:`Camp`,at:`lathe`,need:{brass:3,timber:3},hint:`Draws lightning away from you`},{id:`locker`,tab:`Camp`,at:`lathe`,need:{crystal:4,brass:2,timber:3},hint:`Nine cold slots. Food barely ages inside`},{id:`bell`,tab:`Camp`,at:`lathe`,need:{brass:4,ooze:4,silk:2},hint:`If you fall, it rings once and calls you back`},{id:`bakedfish`,tab:`Food`,at:`fire`,need:{fish:1},hint:`Crisp skin, no bones`},{id:`bakedclam`,tab:`Food`,at:`fire`,need:{clam:1},hint:`Safe to eat once cooked`},{id:`roast`,tab:`Food`,at:`fire`,need:{meat:1},hint:`Hot and filling`},{id:`poultice`,tab:`Food`,need:{ooze:1,reed:2},hint:`Restores 40 health`}],a={meat:`meat`,fish:`clam`,root:`emberroot`,cap:`glowcap`,fruit:`berry`,veg:`turnip`,gourd:`pumpkin`,spice:`pepper`,filler:`reed`},o=[{id:`feast`,mix:{meat:1,fish:1,root:1,cap:1},time:40,hint:`One of everything. The best meal there is`},{id:`curry`,mix:{spice:1,meat:1,veg:1},filler:1,time:35,hint:`Hot enough to wade through Frost`},{id:`pie`,mix:{gourd:1,fruit:1},filler:1,time:30,hint:`Sweet, golden, and good for the nerves`},{id:`emberbroth`,mix:{root:2},filler:1,time:25,hint:`The cure for a freezing night`},{id:`stew`,mix:{meat:2},filler:1,time:30,hint:`A full day of food`},{id:`chowder`,mix:{fish:2},filler:1,time:25,hint:`Warms you right through`},{id:`skewer`,mix:{meat:1,filler:1},time:15,hint:`Makes one piece of meat go further`},{id:`soup`,mix:{veg:2},filler:2,time:20,hint:`Everyone brings something. Nobody eats the stone`},{id:`preserve`,mix:{fruit:3},time:20,hint:`Keeps for weeks`},{id:`mush`,mix:{},time:10,hint:`It is food, just about`}],s={driftwood:{name:`Driftwood`,verb:`Gather`,zone:[0,1.5],count:110,hits:1,give:{wood:2},days:1.6},reeds:{name:`Saltreeds`,verb:`Cut`,zone:[0,1.5],count:110,hits:1,give:{reed:2},luck:[[`seeds`,1,.15]],days:1.6},clams:{name:`Clam bed`,verb:`Dig`,zone:[0,.75],count:45,hits:2,give:{clam:2},days:1},rubble:{name:`Shard rubble`,verb:`Gather`,zone:[.4,6],count:55,hits:1,give:{shard:1,stone:1},days:3},bush:{name:`Brineberry bush`,verb:`Pick`,zone:[1,5],count:55,hits:1,give:{berry:3},luck:[[`seeds`,1,.35]],days:2},glowcaps:{name:`Glowcaps`,verb:`Pick`,zone:[1.8,6],count:32,hits:1,give:{glowcap:2},days:2.5},tree:{name:`Bellwood`,verb:`Fell`,tool:`axe`,zone:[1.5,6],count:130,hits:5,give:{timber:2,wood:1},days:4,r:.45},boulder:{name:`Boulder`,verb:`Break`,tool:`pick`,zone:[1.2,6],count:48,hits:5,give:{stone:4,shard:2},days:5,r:.85},wreck:{name:`Shipwreck`,verb:`Salvage`,tool:`pick`,zone:[.05,.9],count:9,hits:6,give:{brass:3,wood:3},days:0,r:1.3,gap:14},waylamp:{name:`Way lamp`,verb:`Light`,way:!0,zone:[1.4,6],count:0,hits:1,give:{},days:.6,r:.35},dewpod:{name:`Dewpod plant`,verb:`Pick`,only:`kiln`,zone:[1.3,6],count:14,hits:1,give:{dewpod:2},days:2.5},cinder:{name:`Cinder rock`,verb:`Break`,tool:`pick`,only:`kiln`,zone:[1.3,6],count:6,hits:6,give:{cinderstone:1,stone:2},days:10,r:.7,gap:5},bog:{name:`Peat mound`,verb:`Dig`,tool:`spade`,only:`sump`,zone:[1.3,6],count:14,hits:3,give:{peat:2},days:3},cache:{name:`Odd sand`,verb:`Dig`,tool:`spade`,zone:[.1,1.2],count:9,hits:4,give:{brass:1},luck:[[`shard`,3,.6],[`crystal`,2,.4],[`silk`,2,.3],[`drownstone`,1,.2],[`cinderstone`,1,.2]],days:0,gap:14},coral:{name:`Coral stand`,verb:`Break`,tool:`pick`,only:`coral`,far:!0,zone:[.2,6],count:12,hits:4,give:{coralite:2},days:6,r:.55},oyster:{name:`Oyster bed`,verb:`Open`,only:`pearl`,far:!0,zone:[0,1.4],count:12,hits:3,give:{clam:1},luck:[[`pearl`,1,.6]],days:2.5},pillar:{name:`Court pillar`,verb:`Break`,tool:`pick`,ruin:!0,zone:[1,6],count:14,hits:8,give:{stone:3},days:0,r:.5},vault:{name:`Tide vault`,verb:`Open`,ruin:!0,night:!0,zone:[1,6],count:2,hits:1,give:{drownstone:2,brass:2},luck:[[`crystal`,3,.5],[`heartwick`,1,.1],[`cinderstone`,1,.3]],days:6,r:.9},shoal:{name:`Rippling shoal`,verb:`Fish`,tool:`rod`,zone:[-.6,-.3],count:14,hits:4,give:{fish:2},days:1.2},lumen:{name:`Lumen cluster`,verb:`Break`,tool:`pick`,deep:!0,zone:[.3,5],count:30,hits:4,give:{crystal:2},days:6,r:.6},seam:{name:`Brass seam`,verb:`Mine`,tool:`pick`,deep:!0,zone:[.3,5],count:12,hits:6,give:{brass:2,stone:1},days:9,r:.8,gap:7},emberroots:{name:`Emberroot`,verb:`Pull`,deep:!0,zone:[1.3,5],count:24,hits:1,give:{emberroot:1},days:3}},c=[{name:`Young bellwood`,left:2.5,size:.42,hits:2,give:{timber:1},seed:0},{name:`Half-grown bellwood`,left:1.25,size:.72,hits:4,give:{timber:1,wood:1},seed:1},{name:`Bellwood`,left:0,size:1,hits:5,give:{timber:2,wood:1},seed:1.5}],l=3.5,u=e=>e.t>0?+(e.t<=c[1].left*360):2,d={seam:12,lumen:30,boulder:14,emberroots:24,glowcaps:20,rubble:16},f={wreck:4,coral:12,oyster:12,boulder:8,tree:16,bush:10,cache:5,clams:8,rubble:10,driftwood:22,reeds:22,shoal:10},p={...f,dewpod:3,cinder:1,bog:3},m={scuttler:{name:`Scuttler`,hp:24,speed:4.1,dmg:0,loot:{shell:1,meat:1},max:16,zone:[.05,1.4]},tuskback:{name:`Tuskback`,hp:110,speed:4.3,dmg:19,range:2,loot:{meat:3,hide:2},max:9,zone:[1.5,5]},dampling:{name:`Dampling`,hp:55,speed:3.7,dmg:13,range:1.6,loot:{ooze:1}},lurk:{name:`Stonelurk`,deep:!0,hp:95,speed:4,dmg:22,range:1.9,loot:{crystal:1,meat:1,stone:1},max:9,zone:[1.2,5]},flit:{name:`Lampflit`,deep:!0,hp:16,speed:4.5,dmg:5,range:1.3,loot:{silk:1},max:14,zone:[.3,5]},squall:{name:`The Squallkite`,boss:!0,windup:.8,hp:480,speed:6,dmg:26,range:2,r:1.5,loot:{stormfin:1,hide:3,brass:3},text:`The Squallkite rides in on the storm. Leave the marked ground, and strike when it crashes after a dive.`},rimebell:{name:`The Rimebell`,boss:!0,windup:.95,hp:600,speed:2.3,dmg:30,range:3.1,r:1.4,loot:{rimeheart:1,crystal:4,ooze:3},text:`The Rimebell drifts ashore. Its cold kills fires. Keep warm and stay off the ice marks.`},tangle:{name:`Mother Tangle`,boss:!0,windup:.8,hp:660,speed:0,dmg:28,range:3.3,r:1.5,loot:{queenseed:1,berry:8,timber:4},text:`Mother Tangle has taken root. Keep moving: her roots strike where you stand.`},mudmaw:{name:`Mudmaw`,home:`sump`,hp:70,speed:3.9,dmg:14,range:1.7,loot:{hide:1,meat:1},max:5,zone:[1.3,6]},strider:{name:`Kiln strider`,home:`kiln`,hp:30,speed:5,dmg:0,loot:{meat:2},max:5,zone:[1.3,6]},warden:{name:`Court warden`,hp:140,speed:3.1,dmg:24,range:2,loot:{stone:3,drownstone:1}},keelbiter:{name:`Keelbiter`,swim:!0,hp:80,speed:5,dmg:24,range:2.1,loot:{meat:2,hide:1},max:2,zone:[-4,-1.2]},shellcart:{name:`Shellcart`,hp:120,speed:1.7,dmg:16,range:2,loot:{shell:3,meat:2},max:5,zone:[.3,5]},echo:{name:`Drowned echo`,hp:34,speed:3.3,dmg:9,range:1.5,loot:{}},sprig:{name:`Sprig`,hp:18,speed:4,dmg:7,range:1.3,loot:{reed:1}},hullback:{name:`The Hullback`,boss:!0,windup:.95,text:`The Hullback has come ashore. Light will not stop it. Step aside when it rears.`,hp:520,speed:2.7,dmg:36,range:3.4,r:1.7,loot:{heartwick:1,brass:4,hide:3,meat:4}}},h={leaf:{name:`Leaf`},chalk:{name:`Chalk`},ash:{name:`Ash`}},g={turnip:{seasons:[`calm`,`gale`,`frost`],soil:{leaf:-4,chalk:2,ash:2},drink:1},cabbage:{seasons:[`gale`,`bloom`],soil:{leaf:-2,chalk:-2,ash:4},drink:1.3},leek:{seasons:[`calm`,`frost`],soil:{chalk:-4,leaf:2,ash:2},drink:.8},bean:{seasons:[`calm`,`bloom`],soil:{ash:-4,leaf:4},drink:1},pumpkin:{seasons:[`calm`,`gale`],soil:{leaf:-3,ash:-3,chalk:6},drink:1.4},pepper:{seasons:[`bloom`,`glare`],soil:{ash:-4,chalk:4},drink:.7},melon:{seasons:[`bloom`,`glare`],soil:{chalk:-4,leaf:2,ash:2},drink:1.6}},_={campfire:{fire:!0,fuel:150,max:240,light:7,r:.4},brazier:{fire:!0,fuel:180,max:600,light:9.5,r:.6},treeseed:{r:.7,sows:`tree`},plot:{r:0,half:2},mound:{r:0},bench:{r:.8},chest:{r:.55,slots:12},pot:{r:.6,slots:4},planter:{r:.8},bedroll:{r:0},glowpost:{light:5,r:.25},lathe:{r:.8},locker:{r:.6,slots:9,keep:.1},rack:{r:.7},mast:{r:.3},skiff:{r:.8,boat:!0,hull:220,mend:`timber`},bell:{r:.6},fence:{r:.45,wall:90,mend:`wood`},wall:{r:.45,wall:280,mend:`stone`},door:{r:.45,wall:110,mend:`reed`,door:!0}},v=[{name:`Clear the footing`,need:{stone:10,wood:10}},{name:`Raise the frame`,need:{timber:12,reed:10}},{name:`Mend the gearwork`,need:{brass:8,timber:6}},{name:`Set the lens`,need:{shell:6,brass:4,stone:10}},{name:`Light the wick`,need:{ooze:8,glowcap:8}}],y=.22,e=(e,t,n,r,i)=>({id:e,name:t,text:n,...r&&{after:r},...i&&{side:i}}),x={marl:{ability:{id:`pulse`,name:`Depth Pulse`,text:`Ring out a wave of light that throws sea creatures back and stuns them.`,cool:45},paths:[{name:`Diver`,skills:[e(`sealegs`,`Sea Legs`,`Shallow water no longer slows you, and you can wade deeper.`),e(`warmcore`,`Warm Core`,`Lose warmth a third slower.`,`sealegs`),e(`salvager`,`Wreck Sense`,`Shipwrecks give 2 more brass.`,`sealegs`),e(`lungs`,`Deep Lungs`,`Pressure falls half as fast.`,`warmcore`),e(`pearler`,`Gift of the Sea`,`Clams, oysters, coral and shoals give 1 more.`,`salvager`)]},{name:`Lampkeeper`,skills:[e(`longwick`,`Long Wick`,`Torches burn twice as long.`),e(`brightglass`,`Bright Glass`,`All your lights reach a fifth further.`,`longwick`),e(`steadyflame`,`Steady Flame`,`Fuel you add to a fire lasts half as long again.`,`longwick`),e(`duskeyes`,`Old Friend Dark`,`The Hush takes twice as long to find you.`,`brightglass`),e(`nightwatch`,`Night Watch`,`Your nerve recovers twice as fast beside a fire.`,`steadyflame`)]},{name:`Bellringer`,skills:[e(`widetoll`,`Wide Toll`,`Depth Pulse reaches half as far again.`),e(`deeptoll`,`Deep Toll`,`Depth Pulse deals 35 damage and returns 15 seconds sooner.`,`widetoll`),e(`mendtoll`,`Mending Toll`,`Depth Pulse gives 15 health and 10 nerve to you and every friend it reaches.`,`widetoll`),e(`harpooner`,`Harpooner`,`Spears and harpoons hit a quarter harder.`,`deeptoll`),e(`calltide`,`Call the Tide`,`Depth Pulse builds 25 Pressure.`,`mendtoll`)]},{name:`Star or Deep`,skills:[e(`starlit`,`Starlit Helm`,`Your helmet shines with a small light that never goes out.`,``,`star`),e(`morningstar`,`Morning Star`,`Depth Pulse burns creatures of the dark for 60 damage.`,`starlit`,`star`),e(`kin`,`Drowned Kin`,`Damplings leave you alone unless you strike them, and no longer fray your nerve.`,``,`deep`),e(`undertow`,`Undertow`,`Hit two fifths harder at night and in the Hollows.`,`kin`,`deep`)]}]},tansy:{ability:{id:`quickgrow`,name:`Quickgrow`,text:`Ripen every picked plant and planter close to you, and bring crops on a stage.`,cool:90},paths:[{name:`Forager`,skills:[e(`lightfoot`,`Light Foot`,`Move a tenth faster.`),e(`larder`,`Cool Larder`,`Food spoils much more slowly.`,`lightfoot`),e(`gleaner`,`Gleaner`,`One plant in five gives twice as much.`,`lightfoot`),e(`hearty`,`Hearty Helpings`,`Food fills you a quarter more.`,`larder`),e(`softstep`,`Soft Step`,`Scuttlers and striders no longer run from you.`,`gleaner`)]},{name:`Rootwise`,skills:[e(`calm`,`Slow Breath`,`Lose nerve at half the rate.`),e(`herbal`,`Herbalist`,`Food and poultices heal half as much again.`,`calm`),e(`greenthumb`,`Green Thumb`,`Every crop you harvest gives 1 more.`,`calm`),e(`tea`,`Tea and Comfort`,`Food restores half as much nerve again.`,`herbal`),e(`longsummer`,`Long Summer`,`Bloom fades half as fast.`,`greenthumb`)]},{name:`Briar`,skills:[e(`wildgrow`,`Wild Growth`,`Quickgrow reaches half as far again.`),e(`snare`,`Snareroot`,`Quickgrow also roots creatures in place for 5 seconds.`,`wildgrow`),e(`thorns`,`Coat of Thorns`,`Creatures that hit you take 15 damage.`,`wildgrow`),e(`thicket`,`Thicket`,`Quickgrow also deals 40 damage to creatures.`,`snare`),e(`evergreen`,`Evergreen`,`Quickgrow returns 30 seconds sooner.`,`thorns`)]},{name:`Star or Deep`,skills:[e(`sunfed`,`Fed by the Sun`,`Daylight heals you slowly and builds Bloom.`,``,`star`),e(`sunburst`,`Sunburst`,`Quickgrow gives 35 health to you and every friend it reaches.`,`sunfed`,`star`),e(`nightgarden`,`Night Garden`,`Plants picked at night and in the Hollows give 1 more.`,``,`deep`),e(`nightshade`,`Nightshade`,`Every creature you kill restores 10 health.`,`nightgarden`,`deep`)]}]},bricket:{ability:{id:`breaker`,name:`Breaker`,text:`Leap and slam. Hurts creatures and shatters trees, boulders and wrecks around you.`,cool:60},paths:[{name:`Bruiser`,skills:[e(`heavy`,`Heavy Hands`,`Hit a fifth harder.`),e(`thick`,`Thick Hide`,`Take a fifth less damage from creatures.`,`heavy`),e(`brawler`,`Brawler`,`Your bare fists hit three times as hard.`,`heavy`),e(`laststand`,`Last Stand`,`Hit a third harder while you have less than 45 health.`,`thick`),e(`gianthunter`,`Giant Hunter`,`Hit season bosses a quarter harder.`,`brawler`)]},{name:`Scrapper`,skills:[e(`lunch`,`Packed Lunch`,`Hunger falls a quarter slower.`),e(`strip`,`Strip Clean`,`Trees give 1 more timber, boulders 1 more stone.`,`lunch`),e(`knack`,`The Knack`,`One swing in ten finishes the job at once.`,`lunch`),e(`mend`,`Field Mending`,`Tools last half as long again.`,`strip`),e(`knack2`,`The Knack II`,`One swing in five finishes the job at once.`,`knack`)]},{name:`Boiler Room`,skills:[e(`banked`,`Banked Fire`,`Steam falls half as fast.`),e(`aftershock`,`Aftershock`,`Breaker reaches half as far again.`,`banked`),e(`stoker`,`Stoker`,`Build Steam half as fast again.`,`banked`),e(`shortfuse`,`Short Fuse`,`Breaker returns 20 seconds sooner.`,`aftershock`),e(`whistle`,`Steam Whistle`,`Breaker gives 15 nerve to everyone it reaches, and they hit a fifth harder for 20 seconds.`,`stoker`)]},{name:`Star or Deep`,skills:[e(`forged`,`Starforged`,`Every blow deals 8 more damage.`,``,`star`),e(`comet`,`Falling Star`,`Breaker deals twice the damage.`,`forged`,`star`),e(`ballast`,`Ballast`,`Take a quarter less damage at night and in the Hollows.`,``,`deep`),e(`leviathan`,`Leviathan`,`At high Steam, every blow heals you 3.`,`ballast`,`deep`)]}]}},S=Object.keys(U).filter(e=>U[e].pot);function C(e){if(e.length!==4||e.some(e=>!U[e]?.pot)||e.every(e=>U[e].pot===`filler`))return null;let t={};for(let n of e)t[U[n].pot]=(t[U[n].pot]||0)+1;return o.find(e=>Object.entries(e.mix).every(([e,n])=>(t[e]||0)>=n)&&(t.filler||0)<=(e.filler??4)).id}function w(e,t){let n=S.filter(e=>t(e)>0),r=null,i=1/0,a=(o,s,c)=>{if(!(c>=i)){if(s.length===4)C(s)===e&&(r=[...s],i=c);else for(let e=o;e<n.length;e++){let r=n[e];s.filter(e=>e===r).length<t(r)&&a(e,[...s,r],c+U[r].cost)}}};return a(0,[],0),r}var T={en:`English`,vi:`Tiếng Việt`,es:`Español`},t=Object.keys(T),D=`Clear the footing | Dọn nền móng | Despejar la base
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
Young bellwood | Cây chuông non | Árbol campana joven
Half-grown bellwood | Cây chuông đang lớn | Árbol campana a medio crecer
Tree seed | Hạt giống cây | Semilla de árbol
Plant it on open ground above the tide | Trồng ở chỗ đất trống, cao hơn mực triều | Plántala en terreno despejado, por encima de la marea
A full tree in about {n} days | Thành cây lớn sau khoảng {n} ngày | Un árbol grande en unos {n} días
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
Reed backpack | Ba lô sậy | Mochila de junco
Backpack | Ba lô | Mochila
Adds {n} slots to your pack | Thêm {n} ô chứa đồ | Añade {n} huecos a tu equipaje
Your backpack is on the ground with everything still in it. | Ba lô nằm dưới đất, đồ bên trong vẫn còn nguyên. | Tu mochila está en el suelo con todo dentro.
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
Ripen every picked plant and planter close to you, and bring crops on a stage. | Làm chín mọi cây đã hái và chậu trồng ở gần bạn, và giúp cây trồng lớn thêm một giai đoạn. | Madura las plantas recogidas y jardineras cercanas, y adelanta una etapa los cultivos.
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
back | lưng | espalda
Nine more slots, worn on your back over armour or a coat | Thêm chín ô, đeo trên lưng cùng với giáp hoặc áo khoác | Nueve huecos más; se lleva a la espalda, junto con armadura o abrigo
A loaded backpack has to go on your back. Take off the one you are wearing first. | Ba lô có đồ phải đeo trên lưng. Hãy cởi ba lô đang đeo trước. | Una mochila cargada va a la espalda. Quítate antes la que llevas puesta.
Marl went down to mend the harbour bell on the night the star went out. The rope was cut, the harbour drowned, and Marl walked home along the sea bed with the helmet still on. Nobody has seen it come off since. At high tide the bell still rings down there, and Marl always stops to answer it. | Đêm ngôi sao vụt tắt, Marl đang lặn xuống sửa chuông bến cảng. Dây bị cắt, bến cảng chìm, và Marl đi bộ về nhà dưới đáy biển, mũ lặn vẫn đội trên đầu. Từ đó chưa ai thấy chiếc mũ được tháo ra. Mỗi khi triều lên, chuông vẫn ngân dưới ấy, và Marl luôn dừng lại đáp lời. | Marl bajó a reparar la campana del puerto la noche en que se apagó la estrella. La cuerda se cortó, el puerto se hundió y Marl volvió a casa andando por el fondo del mar, sin quitarse el casco. Nadie se lo ha visto quitar desde entonces. Con la marea alta la campana aún suena allá abajo, y Marl siempre se detiene a responderle.
Tansy kept the castle garden, where every flower opened by starlight. When the light failed they closed, one bed a night. Tansy saved a pocketful of seeds, stitched the last rose into a hat brim and followed the tide out. The rose has not wilted. Lately it has begun to whisper which way to walk. | Tansy trông coi khu vườn lâu đài, nơi mọi bông hoa đều nở nhờ ánh sao. Khi ánh sáng tắt, hoa khép lại, mỗi đêm một luống. Tansy giữ lại một túi hạt giống, khâu bông hồng cuối cùng lên vành mũ rồi đi theo con nước. Bông hồng chưa hề héo. Dạo này nó bắt đầu thì thầm chỉ đường. | Tansy cuidaba el jardín del castillo, donde cada flor se abría con la luz de la estrella. Cuando faltó la luz se fueron cerrando, un arriate cada noche. Tansy guardó un puñado de semillas, cosió la última rosa al ala del sombrero y siguió a la marea. La rosa no se ha marchitado. Últimamente le susurra por dónde caminar.
Bricket broke up old ships for a living and never asked where they came from. Then one came in with its lamps lit and nobody aboard, and a name on the bow that Bricket had painted as a child. The soup pot is all that is left of that ship. Bricket wears it, and is still looking for the crew. | Bricket sống bằng nghề phá tàu cũ và chưa từng hỏi chúng từ đâu tới. Rồi một con tàu dạt vào, đèn còn sáng mà không một bóng người, trên mũi là cái tên chính tay Bricket đã sơn hồi nhỏ. Chiếc nồi súp là tất cả những gì còn lại của con tàu ấy. Bricket đội nó lên đầu, và vẫn đang đi tìm thủy thủ đoàn. | Bricket vivía de desguazar barcos viejos y nunca preguntaba de dónde venían. Un día llegó uno con las lámparas encendidas y nadie a bordo, y en la proa un nombre que Bricket había pintado en su infancia. La olla de sopa es lo único que queda de aquel barco. Bricket la lleva puesta y aún busca a la tripulación.
Pressure | Áp suất | Presión
Rises in the sea and in the rain. Falls slowly on dry land. | Tăng khi ở dưới biển và dưới mưa. Giảm dần khi ở trên cạn. | Sube en el mar y bajo la lluvia. Baja poco a poco en tierra firme.
Your lights reach a quarter further and you hit a quarter harder. | Ánh sáng của bạn chiếu xa hơn và bạn đánh mạnh hơn một phần tư. | Tus luces llegan una cuarta parte más lejos y golpeas una cuarta parte más fuerte.
Depth Pulse returns at half the speed. | Sóng Biển Sâu hồi chậm bằng một nửa. | Pulso Abisal se recarga a la mitad de velocidad.
Rises when you gather plants, tend crops and eat what grows. Fades slowly, and faster when you are hurt. | Tăng khi bạn hái cây, chăm vườn và ăn rau quả. Phai dần, và nhanh hơn khi bạn bị thương. | Sube al recoger plantas, cuidar cultivos y comer lo que crece. Se apaga poco a poco, y más si te hieren.
You move faster and heal slowly. | Bạn di chuyển nhanh hơn và hồi máu từ từ. | Te mueves más rápido y te curas poco a poco.
Your nerve falls half again as fast. | Bạn mất bình tĩnh nhanh gấp rưỡi. | Pierdes el temple la mitad más rápido.
Steam | Hơi nước | Vapor
Rises when you fight, chop and mine. Falls when you rest, and twice as fast when you are hungry. | Tăng khi bạn chiến đấu, đốn cây và đào đá. Giảm khi nghỉ, và nhanh gấp đôi khi bạn đói. | Sube al luchar, talar y picar. Baja al descansar, y el doble de rápido si tienes hambre.
You hit half again as hard and every swing of a tool counts twice. | Bạn đánh mạnh gấp rưỡi và mỗi nhát dụng cụ tính bằng hai. | Golpeas la mitad más fuerte y cada golpe de herramienta cuenta doble.
You hit a quarter softer. | Bạn đánh yếu hơn một phần tư. | Golpeas una cuarta parte más flojo.
{x} is high. | {x} đang cao. | {x}: nivel alto.
Deep Lungs | Phổi Sâu | Pulmones Hondos
Pressure falls half as fast. | Áp suất giảm chậm bằng một nửa. | La Presión baja a la mitad de velocidad.
Gift of the Sea | Quà Của Biển | Regalo del Mar
Clams, oysters, coral and shoals give 1 more. | Nghêu, hàu, san hô và đàn cá cho thêm 1. | Almejas, ostras, coral y bancos de peces dan 1 más.
Steady Flame | Lửa Bền | Llama Firme
Fuel you add to a fire lasts half as long again. | Nhiên liệu bạn thêm vào lửa cháy lâu gấp rưỡi. | El combustible que añades al fuego dura la mitad más.
Old Friend Dark | Bạn Cũ Bóng Tối | Vieja Amiga Oscuridad
The Hush takes twice as long to find you. | Kẻ Lặng Câm mất gấp đôi thời gian để tìm ra bạn. | El Susurro tarda el doble en encontrarte.
Night Watch | Gác Đêm | Guardia Nocturna
Your nerve recovers twice as fast beside a fire. | Bạn lấy lại bình tĩnh nhanh gấp đôi khi ở cạnh lửa. | Recuperas el temple el doble de rápido junto al fuego.
Bellringer | Người Rung Chuông | Campanas
Wide Toll | Hồi Chuông Rộng | Tañido Amplio
Depth Pulse reaches half as far again. | Sóng Biển Sâu lan xa gấp rưỡi. | Pulso Abisal alcanza la mitad más lejos.
Mending Toll | Hồi Chuông Lành | Tañido Curativo
Depth Pulse gives 15 health and 10 nerve to you and every friend it reaches. | Sóng Biển Sâu cho bạn và mọi người bạn trong tầm 15 máu và 10 bình tĩnh. | Pulso Abisal te da 15 de salud y 10 de temple, a ti y a los amigos que alcance.
Harpooner | Tay Lao | Arponazo
Spears and harpoons hit a quarter harder. | Giáo và lao đánh mạnh hơn một phần tư. | Lanzas y arpones golpean una cuarta parte más fuerte.
Call the Tide | Gọi Triều | Llamar a la Marea
Depth Pulse builds 25 Pressure. | Sóng Biển Sâu tăng 25 Áp suất. | Pulso Abisal suma 25 de Presión.
Star or Deep | Sao hay Biển Sâu | Estrella o Abismo
The Star | Ngôi Sao | La Estrella
The Deep | Biển Sâu | El Abismo
Starlit Helm | Mũ Ánh Sao | Yelmo Estelar
Your helmet shines with a small light that never goes out. | Mũ lặn của bạn tỏa ánh sáng nhỏ không bao giờ tắt. | Tu casco brilla con una pequeña luz que nunca se apaga.
Morning Star | Sao Mai | Lucero del Alba
Depth Pulse burns creatures of the dark for 60 damage. | Sóng Biển Sâu thiêu đốt sinh vật bóng tối, gây 60 sát thương. | Pulso Abisal quema a las criaturas de la oscuridad: 60 de daño.
Drowned Kin | Họ Hàng Dưới Nước | Parentela Ahogada
Damplings leave you alone unless you strike them, and no longer fray your nerve. | Ma ẩm để bạn yên trừ khi bạn đánh chúng, và không còn làm bạn mất bình tĩnh. | Los humedales te dejan en paz si no los golpeas, y ya no te quitan temple.
Undertow | Sóng Ngầm | Resaca
Hit two fifths harder at night and in the Hollows. | Đánh mạnh hơn hai phần năm vào ban đêm và trong Hang Rỗng. | Golpeas dos quintas partes más fuerte de noche y en las Oquedades.
Gleaner | Mót Lượm | Rebusca
One plant in five gives twice as much. | Cứ năm cây thì một cây cho gấp đôi. | Una de cada cinco plantas da el doble.
Soft Step | Bước Êm | Paso Suave
Scuttlers and striders no longer run from you. | Cua lủi và chim chạy không còn bỏ chạy khỏi bạn. | Correteadores y zancudos ya no huyen de ti.
Green Thumb | Mát Tay | Buena Mano
Every crop you harvest gives 1 more. | Mỗi cây trồng bạn thu hoạch cho thêm 1. | Cada cultivo que cosechas da 1 más.
Tea and Comfort | Trà Ấm Lòng | Té y Consuelo
Food restores half as much nerve again. | Thức ăn hồi bình tĩnh nhiều gấp rưỡi. | La comida devuelve la mitad más de temple.
Long Summer | Mùa Hè Dài | Verano Largo
Bloom fades half as fast. | Mùa Hoa phai chậm bằng một nửa. | La Floración se apaga a la mitad de velocidad.
Briar | Bụi Gai | Zarza
Wild Growth | Mọc Hoang | Brote Salvaje
Quickgrow reaches half as far again. | Lớn Nhanh lan xa gấp rưỡi. | Brote Veloz alcanza la mitad más lejos.
Coat of Thorns | Áo Gai | Manto de Espinas
Creatures that hit you take 15 damage. | Sinh vật đánh bạn sẽ chịu 15 sát thương. | Las criaturas que te golpean reciben 15 de daño.
Thicket | Bụi Rậm | Espesura
Quickgrow also deals 40 damage to creatures. | Lớn Nhanh còn gây 40 sát thương cho sinh vật. | Brote Veloz también causa 40 de daño a las criaturas.
Evergreen | Thường Xanh | Hoja Perenne
Quickgrow returns 30 seconds sooner. | Lớn Nhanh hồi sớm hơn 30 giây. | Brote Veloz vuelve 30 segundos antes.
Fed by the Sun | Nuôi Bằng Nắng | Hija del Sol
Daylight heals you slowly and builds Bloom. | Ánh ngày hồi máu cho bạn từ từ và tăng Mùa Hoa. | La luz del día te cura poco a poco y suma Floración.
Sunburst | Nắng Bừng | Estallido Solar
Quickgrow gives 35 health to you and every friend it reaches. | Lớn Nhanh cho bạn và mọi người bạn trong tầm 35 máu. | Brote Veloz te da 35 de salud, a ti y a los amigos que alcance.
Night Garden | Vườn Đêm | Jardín Nocturno
Plants picked at night and in the Hollows give 1 more. | Cây hái ban đêm và trong Hang Rỗng cho thêm 1. | Las plantas recogidas de noche y en las Oquedades dan 1 más.
Nightshade | Cà Độc Dược | Belladona
Every creature you kill restores 10 health. | Mỗi sinh vật bạn hạ gục hồi 10 máu. | Cada criatura que matas te devuelve 10 de salud.
Brawler | Tay Đấm | Pelea a Puños
Your bare fists hit three times as hard. | Nắm đấm tay không của bạn mạnh gấp ba. | Tus puños desnudos golpean el triple de fuerte.
Last Stand | Trụ Đến Cùng | Última Defensa
Hit a third harder while you have less than 45 health. | Đánh mạnh hơn một phần ba khi còn dưới 45 máu. | Golpeas un tercio más fuerte con menos de 45 de salud.
Giant Hunter | Thợ Săn Khổng Lồ | Caza de Gigantes
Hit season bosses a quarter harder. | Đánh trùm mùa mạnh hơn một phần tư. | Golpeas una cuarta parte más fuerte a los jefes de estación.
The Knack | Khéo Tay | El Truco
One swing in ten finishes the job at once. | Cứ mười nhát thì một nhát xong việc ngay. | Uno de cada diez golpes termina el trabajo al instante.
The Knack II | Khéo Tay II | El Truco II
One swing in five finishes the job at once. | Cứ năm nhát thì một nhát xong việc ngay. | Uno de cada cinco golpes termina el trabajo al instante.
Boiler Room | Buồng Nồi Hơi | Sala de Calderas
Banked Fire | Ủ Lửa | Fuego Cubierto
Steam falls half as fast. | Hơi nước giảm chậm bằng một nửa. | El Vapor baja a la mitad de velocidad.
Stoker | Thợ Đốt Lò | Fogonero
Build Steam half as fast again. | Tăng Hơi nước nhanh gấp rưỡi. | Acumulas Vapor la mitad más rápido.
Short Fuse | Ngòi Ngắn | Mecha Corta
Breaker returns 20 seconds sooner. | Phá Tan hồi sớm hơn 20 giây. | Rompeolas vuelve 20 segundos antes.
Steam Whistle | Còi Hơi | Silbato de Vapor
Breaker gives 15 nerve to everyone it reaches, and they hit a fifth harder for 20 seconds. | Phá Tan cho mọi người trong tầm 15 bình tĩnh, và họ đánh mạnh hơn một phần năm trong 20 giây. | Rompeolas da 15 de temple a todos los que alcanza, y golpean una quinta parte más fuerte durante 20 segundos.
Starforged | Rèn Từ Sao | Forja Estelar
Every blow deals 8 more damage. | Mỗi đòn gây thêm 8 sát thương. | Cada golpe causa 8 de daño más.
Falling Star | Sao Rơi | Estrella Fugaz
Breaker deals twice the damage. | Phá Tan gây sát thương gấp đôi. | Rompeolas causa el doble de daño.
Ballast | Vật Dằn Tàu | Lastre
Take a quarter less damage at night and in the Hollows. | Nhận ít hơn một phần tư sát thương từ sinh vật vào ban đêm và trong Hang Rỗng. | Recibes una cuarta parte menos de daño de noche y en las Oquedades.
Leviathan | Thủy Quái | Leviatán
At high Steam, every blow heals you 3. | Khi Hơi nước cao, mỗi đòn hồi cho bạn 3 máu. | Con el Vapor alto, cada golpe te cura 3.
Learned {n} of {m} | Đã học {n} trên {m} | Aprendidas {n} de {m}
Earn another skill point first | Cần có thêm điểm kỹ năng | Consigue antes otro punto de habilidad
You have learned all you can | Bạn đã học hết mức có thể | Ya no puedes aprender más
Bring down a season boss first | Hãy hạ một trùm mùa trước | Derrota antes a un jefe de estación
Closed: you chose the other side | Đã đóng: bạn đã chọn phía bên kia | Cerrada: elegiste el otro lado
Learn {x} first | Hãy học {x} trước | Aprende antes {x}
You earn 1 skill point each dawn and each beacon stage, and 2 for each boss. Choose with care: what you learn stays learned. | Bạn nhận 1 điểm kỹ năng mỗi bình minh và mỗi giai đoạn hải đăng, 2 điểm cho mỗi trùm. Hãy chọn kỹ: đã học thì không đổi lại được. | Ganas 1 punto de habilidad cada amanecer y cada fase del faro, y 2 por cada jefe. Elige con cuidado: lo aprendido no se cambia.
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
Pick an item to move it in or out. | Chọn vật phẩm để cất hoặc lấy ra. | Elige un objeto para guardarlo o sacarlo.
Ready | Sẵn sàng | Listo
Skills | Kỹ năng | Habilidades
{n} to spend | Còn {n} điểm | {n} por gastar
Learned | Đã học | Aprendida
Learn for 1 point | Học với 1 điểm | Aprender por 1 punto
Needs a workbench nearby | Cần bàn chế tác ở gần | Requiere un banco de trabajo cerca
Needs a lit fire nearby | Cần lửa đang cháy ở gần | Requiere un fuego encendido cerca
Beacon {n}/5: {x} | Hải đăng {n}/5: {x} | Faro {n}/5: {x}
Day {n}, {x} | Ngày {n}, {x} | Día {n}, {x}
Day. Dark in {t} | Ban ngày. Trời tối sau {t} | Día. Oscurece en {t}
Dusk. Dark in {t} | Hoàng hôn. Trời tối sau {t} | Ocaso. Oscurece en {t}
Night. Dawn in {t} | Ban đêm. Bình minh sau {t} | Noche. Amanece en {t}
Dawn. The dark is over | Bình minh. Bóng tối đã qua | Amanecer. Pasó la oscuridad
Low tide | Triều thấp | Marea baja
Tide rising | Triều đang lên | Sube la marea
High tide | Triều cao | Marea alta
Tide falling | Triều đang rút | Baja la marea
Health | Máu | Salud
Hunger | Độ no | Hambre
Warmth | Hơi ấm | Calor
Nerve | Bình tĩnh | Temple
Who is this tale about? | Câu chuyện này kể về ai? | ¿De quién trata este cuento?
Each keeper survives differently. | Mỗi người gác đèn có cách sinh tồn riêng. | Cada guardián sobrevive a su manera.
Once upon a tide, the star above the castle went out. Now the sea climbs higher every night to look for it. | Ngày xửa ngày xưa, ngôi sao trên đỉnh lâu đài vụt tắt. Từ đó, đêm nào biển cũng dâng cao hơn để đi tìm nó. | Érase una vez una marea en que se apagó la estrella del castillo. Desde entonces, el mar sube más cada noche para buscarla.
Gather by day. Keep a light by night. Wake the star. | Ngày đi nhặt nhạnh. Đêm giữ ánh đèn. Hãy đánh thức ngôi sao. | Recolecta de día. Guarda una luz de noche. Despierta a la estrella.
Continue | Tiếp tục | Continuar
Begin the tale | Bắt đầu câu chuyện | Empezar el cuento
Settings | Cài đặt | Ajustes
Paused | Tạm dừng | En pausa
Your island is saved. | Đảo của bạn đã được lưu. | Tu isla está guardada.
Resume | Chơi tiếp | Reanudar
Sound off. | Đã tắt tiếng. | Sonido desactivado.
Sound on. | Đã bật tiếng. | Sonido activado.
It will not fit there. | Không đặt được ở đó. | Ahí no cabe.
Dawn of day {n}. The flats are open. | Bình minh ngày {n}. Bãi triều đã lộ ra. | Amanece el día {n}. La marisma está abierta.
The season turns: {x}. | Chuyển mùa: {x}. | Cambia la estación: {x}.
So ends this telling | Câu chuyện dừng ở đây | Aquí termina este relato
Hunger ended your watch on day {n}. | Cơn đói đã kết thúc phiên gác của bạn vào ngày {n}. | El hambre puso fin a tu guardia el día {n}.
The cold ended your watch on day {n}. | Cái lạnh đã kết thúc phiên gác của bạn vào ngày {n}. | El frío puso fin a tu guardia el día {n}.
Deep water ended your watch on day {n}. | Nước sâu đã kết thúc phiên gác của bạn vào ngày {n}. | El agua profunda puso fin a tu guardia el día {n}.
A creature ended your watch on day {n}. | Một sinh vật đã kết thúc phiên gác của bạn vào ngày {n}. | Una criatura puso fin a tu guardia el día {n}.
And the star awoke | Và ngôi sao bừng tỉnh | Y la estrella despertó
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
WASD or click to move. Space to gather and use. F to attack, R for your ability, K for skills. 1 to 9 to use items. Q and E turn the camera, scroll zooms. M opens the map, N mutes, Esc pauses. H hides the panels. With friends, Enter to chat and hold V to talk. | WASD hoặc nhấp chuột để di chuyển. Space để nhặt và sử dụng. F để tấn công, R dùng tuyệt kỹ, K mở kỹ năng. 1 đến 9 dùng vật phẩm. Q và E xoay camera, cuộn chuột để thu phóng. M mở bản đồ, N tắt tiếng, Esc tạm dừng. H ẩn các bảng. Chơi cùng bạn bè: Enter để nhắn tin, giữ V để nói. | WASD o clic para moverte. Espacio para recoger y usar. F para atacar, R para tu poder, K para habilidades. Del 1 al 9 para usar objetos. Q y E giran la cámara y la rueda acerca o aleja. M abre el mapa, N silencia, Esc pausa. H oculta los paneles. Con amigos: Intro para chatear y mantén V para hablar.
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
You are afloat. Steer into a beach to land, or press Space (on a phone, the hand). There are islands off every coast, and more past the edge of the map. | Bạn đang nổi trên nước. Lái vào bãi biển để lên bờ, hoặc nhấn Space (trên điện thoại là nút bàn tay). Ngoài khơi mọi bờ biển đều có đảo, và ngoài rìa bản đồ còn nhiều hơn. | Estás a flote. Dirígete a una playa para desembarcar, o pulsa Espacio (en el móvil, la mano). Hay islas frente a cada costa, y más allá del borde del mapa.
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
Sea | Biển | Mar
Garden | Vườn | Huerto
Hearth ash | Tro bếp | Ceniza de hogar
Garden brew | Nước bón vườn | Caldo de huerto
Mystery seeds | Hạt giống bí ẩn | Semillas misteriosas
Moon turnip | Củ cải trăng | Nabo lunar
Rose cabbage | Bắp cải hồng | Col rosa
Frost leek | Tỏi tây sương | Puerro de escarcha
Giant's bean | Đậu người khổng lồ | Judía de gigante
Carriage pumpkin | Bí ngô cỗ xe | Calabaza carroza
Dragon pepper | Ớt rồng | Pimiento de dragón
Sun melon | Dưa mặt trời | Melón solar
Moon turnip seeds | Hạt củ cải trăng | Semillas de nabo lunar
Rose cabbage seeds | Hạt bắp cải hồng | Semillas de col rosa
Frost leek seeds | Hạt tỏi tây sương | Semillas de puerro de escarcha
Giant's bean seeds | Hạt đậu người khổng lồ | Semillas de judía de gigante
Carriage pumpkin seeds | Hạt bí ngô cỗ xe | Semillas de calabaza carroza
Dragon pepper seeds | Hạt ớt rồng | Semillas de pimiento de dragón
Sun melon seeds | Hạt dưa mặt trời | Semillas de melón solar
Stone soup | Súp đá | Sopa de piedra
Carriage pie | Bánh bí cỗ xe | Tarta de carroza
Dragon's supper | Bữa tối của rồng | Cena del dragón
Shard hoe | Cuốc mảnh đá | Azada de esquirla
Watering can | Bình tưới | Regadera
Garden plot | Luống vườn | Bancal
Good earth for nine plants. Lay it on level ground above the tide | Đất tốt cho chín cây. Đặt trên nền bằng phẳng cao hơn mực triều | Buena tierra para nueve plantas. Ponlo en suelo llano por encima de la marea
Digs planting holes in a garden plot | Đào hố trồng trong luống vườn | Cava hoyos de siembra en un bancal
Fills in the shallows and sweetens the water. Empty it over a plot | Múc đầy ở chỗ nước nông và làm ngọt nước. Tưới lên luống vườn | Se llena en la orilla y endulza el agua. Vacíala sobre un bancal
Puts ash back into tired soil | Trả lại tro cho đất bạc màu | Devuelve ceniza a la tierra cansada
Puts a little of everything back into tired soil | Trả lại mỗi thứ một ít cho đất bạc màu | Devuelve un poco de todo a la tierra cansada
Hot enough to wade through Frost | Đủ nóng để lội qua mùa Sương Giá | Tan picante que atraviesas la Escarcha
Sweet, golden, and good for the nerves | Ngọt, vàng ươm, và tốt cho tinh thần | Dulce, dorada y buena para los nervios
Everyone brings something. Nobody eats the stone | Ai cũng góp một thứ. Không ai ăn hòn đá | Todos traen algo. Nadie se come la piedra
Leaf | Lá | Hoja
Chalk | Vôi | Cal
Ash | Tro | Ceniza
Mystery sprout | Mầm bí ẩn | Brote misterioso
wrong season | trái mùa | fuera de temporada
thirsty | khát nước | con sed
poor soil | đất nghèo | tierra pobre
lonely | cô đơn | sin compañía
weeds nearby | có cỏ dại | hay malas hierbas
wants a song | muốn nghe hát | quiere una canción
growing happily | đang lớn vui vẻ | crece feliz
Dig a hole | Đào hố | Cavar un hoyo
Water the plot | Tưới luống | Regar el bancal
Feed the soil with {x} | Bón đất bằng {x} | Abonar la tierra con {x}
Water {n}% | Nước {n}% | Agua {n}%
Pull up the hexweed | Nhổ cỏ phù thủy | Arrancar la hierba embrujada
Plant {x} | Trồng {x} | Plantar {x}
Empty hole. Needs seeds | Hố trống. Cần hạt giống | Hoyo vacío. Necesita semillas
Clear away the rotten {x} | Dọn {x} thối | Retirar {x} podrido
Harvest the giant {x} | Thu hoạch {x} khổng lồ | Cosechar {x} gigante
Harvest the {x} | Thu hoạch {x} | Cosechar {x}
Sing to it | Hát cho cây nghe | Cántale
The watering can is empty. Wade into the shallows to fill it. | Bình tưới đã cạn. Hãy lội ra chỗ nước nông để múc đầy. | La regadera está vacía. Entra en la orilla para llenarla.
The watering can is full. | Bình tưới đã đầy. | La regadera está llena.
A giant {x}! The whole plot was kind to it. | Một {x} khổng lồ! Cả luống vườn đã chăm nó thật tốt. | ¡{x} gigante! Todo el bancal lo cuidó bien.
Seeds need a hole in a garden plot. Dig one with a hoe. | Hạt giống cần một hố trong luống vườn. Hãy đào bằng cuốc. | Las semillas necesitan un hoyo en un bancal. Cávalo con una azada.
Something is breathing in the dark. It is the Hush. Get to a light! | Có thứ gì đó đang thở trong bóng tối. Là Kẻ Lặng Câm. Chạy tới chỗ sáng ngay! | Algo respira en la oscuridad. Es el Susurro. ¡Corre a una luz!
The Hush clawed you! It cannot follow you into the light. | Kẻ Lặng Câm vừa cào bạn! Nó không thể theo bạn vào vùng sáng. | ¡El Susurro te ha arañado! No puede seguirte hasta la luz.
The Hush took you on day {n}. It never comes near a light. | Kẻ Lặng Câm đã bắt bạn vào ngày {n}. Nó không bao giờ đến gần ánh sáng. | El Susurro te llevó el día {n}. Nunca se acerca a una luz.
Seeds | Hạt giống | Semillas
Digs holes in a plot | Đào hố trong luống | Cava hoyos en un bancal
Waters a plot | Tưới luống vườn | Riega un bancal
Feeds soil: {x} | Bón đất: {x} | Abona la tierra: {x}
You find out what it is once it sprouts | Khi nảy mầm bạn mới biết là cây gì | Sabrás qué es cuando brote
Loves: {x} | Thích: {x} | Le gusta: {x}
Takes from soil: {x} | Lấy từ đất: {x} | Toma de la tierra: {x}
Gives to soil: {x} | Trả cho đất: {x} | Da a la tierra: {x}
Harvesting a well kept crop | Thu hoạch cây được chăm tốt | Cosechar un cultivo bien cuidado
Click to plant | Bấm để trồng | Clic para plantar
{x} has joined you. | {x} đã đến với bạn. | {x} se ha unido a ti.
{x} has left. | {x} đã rời đi. | {x} se ha ido.
You are a ghost now. Your pack lies where you fell. A living friend can bring you back. | Bạn đã thành hồn ma. Túi đồ nằm lại nơi bạn ngã xuống. Một người bạn còn sống có thể cứu bạn. | Ahora eres un fantasma. Tu mochila está donde caíste. Un amigo vivo puede traerte de vuelta.
{x} has fallen. Go to their ghost and tap it, or press Space, to bring them back. | {x} đã gục ngã. Hãy đến chỗ hồn ma rồi chạm vào, hoặc nhấn Space, để cứu. | {x} ha caído. Ve hasta su fantasma y tócalo, o pulsa Espacio, para traerlo de vuelta.
You are too hurt to share your strength. | Bạn bị thương quá nặng để chia sẻ sức lực. | Estás demasiado herido para compartir tu fuerza.
{x} brought you back. Your pack is where you fell. | {x} đã cứu bạn. Túi đồ vẫn ở nơi bạn ngã xuống. | {x} te ha traído de vuelta. Tu mochila está donde caíste.
Bring {x} back for {n} health | Cứu {x}, mất {n} máu | Traer de vuelta a {x} por {n} de salud
{n} of {m} in bed. The night passes once everyone is. | {n}/{m} người đã nằm ngủ. Đêm sẽ qua khi mọi người cùng ngủ. | {n} de {m} en la cama. La noche pasará cuando lo estén todos.
Ghost | Hồn ma | Fantasma
Outer Isles | Quần đảo xa | Islas Exteriores
The island | Hòn đảo | La isla
Join a friend | Vào đảo của bạn bè | Unirse a un amigo
Invite friends | Mời bạn bè | Invitar amigos
Menu | Trình đơn | Menú
The others play on while this is open. | Mọi người vẫn đang chơi khi bảng này mở. | Los demás siguen jugando mientras esto está abierto.
Leave | Rời đi | Salir
Could not reach the meeting place. Check your connection. | Không kết nối được tới điểm hẹn. Hãy kiểm tra mạng của bạn. | No se pudo llegar al punto de encuentro. Revisa tu conexión.
No island answers to that code. Is your friend still playing? | Không có đảo nào dùng mã đó. Bạn của bạn còn đang chơi không? | Ninguna isla responde a ese código. ¿Tu amigo sigue jugando?
Found the island, but the two networks will not connect. Try another network, such as home Wi-Fi. | Đã tìm thấy đảo, nhưng hai mạng không kết nối được với nhau. Hãy thử mạng khác, ví dụ Wi-Fi ở nhà. | Se encontró la isla, pero las dos redes no logran conectarse. Prueba otra red, como el Wi-Fi de casa.
That island is full. | Đảo đó đã đủ người. | Esa isla está llena.
One of you has an older version of the game. Reload the page on both sides. | Một trong hai bạn đang dùng bản cũ của trò chơi. Hãy tải lại trang ở cả hai máy. | Uno de los dos tiene una versión antigua del juego. Recargad la página en ambos lados.
Your friend has closed the island. | Bạn của bạn đã đóng đảo. | Tu amigo ha cerrado la isla.
The connection was lost. | Đã mất kết nối. | Se perdió la conexión.
The connection was lost. Looking for the island again. | Đã mất kết nối. Đang tìm lại hòn đảo. | Se perdió la conexión. Buscando la isla otra vez.
Up to five friends can join you. They bring their own keeper, and can come and go as they like. | Tối đa năm người bạn có thể vào cùng. Mỗi người có nhân vật riêng và có thể ra vào tùy ý. | Hasta cinco amigos pueden unirse. Cada uno trae su propio guardián y puede ir y venir cuando quiera.
Your name | Tên của bạn | Tu nombre
Open the island | Mở đảo | Abrir la isla
Opening the island | Đang mở đảo | Abriendo la isla
Try again | Thử lại | Reintentar
Invite link copied. | Đã chép liên kết mời. | Enlace de invitación copiado.
Your island is open | Đảo của bạn đã mở | Tu isla está abierta
Send your friends this code or the link. Keep this tab open while they play. | Gửi mã này hoặc liên kết cho bạn bè. Hãy giữ thẻ này mở trong khi họ chơi. | Envía a tus amigos este código o el enlace. Mantén esta pestaña abierta mientras juegan.
Copy invite link | Chép liên kết mời | Copiar enlace
To host instead, begin a tale and choose Invite friends in the menu. | Nếu muốn làm chủ đảo, hãy bắt đầu chơi rồi chọn Mời bạn bè trong trình đơn. | Si prefieres ser anfitrión, empieza una partida y elige Invitar amigos en el menú.
Island code | Mã đảo | Código de la isla
Next | Tiếp | Siguiente
If you have been on this island before, your old keeper is waiting for you. | Nếu bạn từng ở đảo này, nhân vật cũ đang chờ bạn. | Si ya has estado en esta isla, tu antiguo guardián te espera.
Looking for the island | Đang tìm hòn đảo | Buscando la isla
Write a message | Nhập tin nhắn | Escribe un mensaje
Chat (Enter) | Nhắn tin (Enter) | Chat (Intro)
Hold V to talk, or click to keep the microphone on. | Giữ V để nói, hoặc bấm để bật micro liên tục. | Mantén V para hablar, o haz clic para dejar el micrófono encendido.
Microphone on. Click to turn it off. | Micro đang bật. Bấm để tắt. | Micrófono encendido. Haz clic para apagarlo.
Press Enter to chat, or hold V to talk. The buttons at the bottom left do the same. | Nhấn Enter để nhắn tin, hoặc giữ V để nói. Các nút ở góc dưới bên trái cũng làm được như vậy. | Pulsa Intro para chatear o mantén V para hablar. Los botones de abajo a la izquierda hacen lo mismo.
Use the buttons at the bottom left to chat and talk. | Dùng các nút ở góc dưới bên trái để nhắn tin và nói chuyện. | Usa los botones de abajo a la izquierda para chatear y hablar.
The microphone is ready. Hold V to talk. | Micro đã sẵn sàng. Giữ V để nói. | El micrófono está listo. Mantén V para hablar.
The browser is blocking the microphone. Allow it for this page, then try again. | Trình duyệt đang chặn micro. Hãy cho phép micro ở trang này rồi thử lại. | El navegador está bloqueando el micrófono. Permítelo en esta página e inténtalo de nuevo.
No microphone was found. | Không tìm thấy micro. | No se encontró ningún micrófono.
Mute {x} | Tắt tiếng {x} | Silenciar a {x}
Unmute {x} | Bật lại tiếng {x} | Volver a oír a {x}
Friends talking | Giọng nói của bạn bè | Voces de los amigos
Tap to walk, gather and fight, or hold and drag to keep walking. Pinch to zoom, turn two fingers to turn the camera. Hold a finger on an item to read about it. Drag it to move it, or out of the pack to drop it. | Chạm để đi, nhặt đồ và chiến đấu, hoặc giữ rồi kéo để đi liên tục. Chụm hai ngón để thu phóng, xoay hai ngón để xoay camera. Giữ ngón tay trên vật phẩm để xem thông tin. Kéo để đổi chỗ, hoặc kéo ra khỏi túi đồ để bỏ xuống. | Toca para caminar, recoger y luchar, o mantén y arrastra para seguir caminando. Pellizca para acercar o alejar y gira dos dedos para girar la cámara. Mantén el dedo sobre un objeto para leer sobre él. Arrástralo para moverlo, o fuera de la mochila para soltarlo.
Gather and use | Nhặt và sử dụng | Recoger y usar
Attack | Tấn công | Atacar
Show or hide the rest of the pack | Hiện hoặc ẩn phần còn lại của túi đồ | Mostrar u ocultar el resto de la mochila
Drag it out of the pack to drop it | Kéo ra khỏi túi đồ để bỏ xuống | Arrástralo fuera de la mochila para soltarlo
Touch the ground where it should go, and lift your finger to place it. Tap the item again to cancel. | Chạm vào chỗ muốn đặt rồi nhấc ngón tay để đặt xuống. Chạm lại vật phẩm để hủy. | Toca el suelo donde quieras ponerlo y levanta el dedo para colocarlo. Toca el objeto otra vez para cancelar.
Hold a finger down to pin a place. Drag to move, pinch to zoom. | Giữ ngón tay để ghim. Kéo để di chuyển, chụm hai ngón để thu phóng. | Mantén el dedo para marcar un lugar. Arrastra para mover, pellizca para acercar o alejar.
Tap to go there. Hold a finger down to pin a place. Drag to move, pinch to zoom. | Chạm để đến đó. Giữ ngón tay để ghim. Kéo để di chuyển, chụm hai ngón để thu phóng. | Toca para ir allí. Mantén el dedo para marcar un lugar. Arrastra para mover, pellizca para acercar o alejar.
Full screen | Toàn màn hình | Pantalla completa
Leave full screen | Thoát toàn màn hình | Salir de pantalla completa`.split(`
`).map(e=>e.split(` | `).map(e=>e.trim())),O=Object.fromEntries(t.map((e,t)=>[e,new Map(D.map(e=>[e[0],e[t]]))])),k=`en`,A=e=>(O[e]&&(k=e),k),n=()=>{let e=(globalThis.navigator?.language||`en`).slice(0,2);return O[e]?e:`en`},M=(e,t)=>{let n=O[k].get(e)||e;return t?n.replace(/\{(\w+)\}/g,(e,n)=>t[n]??e):n},N=e=>M(e).toLowerCase(),ee=540,te=[-1.25,0,1.25].flatMap(e=>[-1.25,0,1.25].map(t=>[t,e])),ne=162,re=3,ie=Object.keys(h),ae=e=>Math.min(100,Math.max(0,e)),oe=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),se=e=>e+`seed`,ce=(e,t)=>e.s.builds.filter(e=>e.type===`mound`&&e.plot===t.id),le=(e,t)=>e.s.builds.find(e=>e.id===t.plot),ue=e=>!!e.crop&&e.stage>=4,de=e=>ue(e)&&e.t>ee,fe=e=>ue(e)&&e.stress<=1,pe=(e,t)=>g[e].seasons.includes(t),me=(e,t)=>{let n=ce(e,t),r=e.s.player;return te.map(([e,n])=>({x:t.x+e,z:t.z+n})).filter(e=>!n.some(t=>oe(t,e)<.4)).sort((e,t)=>oe(e,r)-oe(t,r))},he=e=>{let t=e.s.player.inv,n=t.findIndex(t=>t&&t.id===e.s.player.sow);return n>=0?t[n]:t.find(e=>e&&U[e.id].grows)},ge=e=>{let t=e.s.player;return[t.hand,...t.inv].find(e=>e&&U[e.id].water&&e.dur>0)},_e=(e,t)=>{for(let n of ie.filter(e=>t.soil[e]<75).sort((e,n)=>t.soil[e]-t.soil[n])){let t=[`mulch`,`shell`,`ash`,`brew`].find(t=>U[t].soil[n]&&e.count(t));if(t)return t}return null};function ve(e,t){let n=e.s.player.hand,r=n&&U[n.id].tool,i=()=>e.toolFor(`hoe`)&&me(e,t).length,a=n=>ge(e)&&t.wet<n;return r===`hoe`&&i()?`dig`:r===`can`&&a(90)||a(35)?`water`:i()?`dig`:_e(e,t)?`feed`:a(65)?`water`:null}var ye=(e,t)=>{let n=e.s.player.hand;return!t.weed&&!ue(t)&&!!n&&U[n.id].water&&ve(e,le(e,t))===`water`},be=e=>e.mystery&&e.stage<2?M(`Mystery sprout`):M(U[e.crop].name);function xe(e,t){if(t.type===`plot`){let n={dig:M(`Dig a hole`),water:M(`Water the plot`),feed:()=>M(`Feed the soil with {x}`,{x:N(U[_e(e,t)].name)})}[ve(e,t)],r=[M(`Water {n}%`,{n:Math.round(t.wet)}),...ie.map(e=>`${M(h[e].name)} ${Math.round(t.soil[e])}`)].join(`, `);return`${typeof n==`function`?n():n||M(`Garden plot`)}. ${r}`}if(t.weed)return M(`Pull up the hexweed`);if(ye(e,t))return xe(e,le(e,t));if(!t.crop){let t=he(e);return t?M(`Plant {x}`,{x:N(U[t.id].name)}):M(`Empty hole. Needs seeds`)}if(de(t))return M(`Clear away the rotten {x}`,{x:be(t).toLowerCase()});if(ue(t))return fe(t)?M(`Harvest the giant {x}`,{x:be(t).toLowerCase()}):M(`Harvest the {x}`,{x:be(t).toLowerCase()});let n=function(e,t){let n=le(e,t),r=ce(e,n),i=[],a=g[t.crop];return pe(t.crop,e.season.id)||i.push(M(`wrong season`)),n.wet<=0&&i.push(M(`thirsty`)),ie.some(e=>n.soil[e]<-(a.soil[e]||0))&&i.push(M(`poor soil`)),r.filter(e=>e.crop===t.crop).length<re&&i.push(M(`lonely`)),r.some(e=>e.weed)&&i.push(M(`weeds nearby`)),t.sung||i.push(M(`wants a song`)),i}(e,t);return`${be(t)} ${Math.floor((t.stage+t.t/ne)/4*100)}%. ${n.length?n.join(`, `):M(`growing happily`)}${t.sung?``:`. ${M(`Sing to it`)}`}`}var Se=e=>{let t=Object.keys(g),n=t.filter(t=>pe(t,e.season.id)),r=e.rand()<.7?n:t;return r[Math.floor(e.rand()*r.length)]},Ce=e=>Object.assign(e,{crop:null,weed:!1,mystery:!1,stage:0,t:0,dry:0,sung:!1,stress:0}),we=(e,t,n)=>Ce({id:e.s.nextId++,type:`mound`,plot:t.id,x:n.x,z:n.z,fuel:0});function P(e,t){let n=e.s.player;if(t.type===`plot`){let r=ve(e,t);if(!r)return!0;if(r===`dig`){(function(e,t){let n=e.s.player;if(n.hand&&U[n.hand.id].tool===t)return;let r=n.inv.findIndex(e=>e&&U[e.id].tool===t);r>=0&&e.use(r)})(e,`hoe`);let n=we(e,t,me(e,t)[0]);return e.s.builds.push(n),e.wear(`hand`),e.emit(`dig`,{x:n.x,z:n.z}),!me(e,t).length}if(r===`water`){if(!(n.hand&&U[n.hand.id].water&&n.hand.dur>0)){let t=n.inv.findIndex(e=>e&&U[e.id].water&&e.dur>0);t>=0&&e.use(t)}return n.hand.dur--,t.wet=ae(t.wet+25),e.emit(`pour`,{x:t.x,z:t.z}),n.hand.dur||e.emit(`say`,{text:M(`The watering can is empty. Wade into the shallows to fill it.`)}),!0}let i=_e(e,t),a=U[i].soil;e.take(i,1);for(let e in a)t.soil[e]=ae(t.soil[e]+a[e]);return e.emit(`dig`,{x:t.x,z:t.z}),!0}if(ye(e,t))return P(e,le(e,t));if(t.weed)return Ce(t),e.give(`mulch`,1,t),e.emit(`dig`,{x:t.x,z:t.z}),!0;if(de(t))return Ce(t),e.give(`mulch`,2,t),!0;if(ue(t)){let r=fe(t),i=t.crop,a=t.stress<=9?2:+(t.stress<=15);return e.give(i,(r?3:1)+ +!!e.keeper.green+ +!!e.knows(`greenthumb`),t),a&&e.give(se(i),a,t),Ce(t),e.emit(`reap`,{x:t.x,z:t.z,big:r}),r&&(n.nerve=ae(n.nerve+10),e.emit(`say`,{text:M(`A giant {x}! The whole plot was kind to it.`,{x:N(U[i].name)})})),!0}if(t.crop){for(let n of e.s.builds)n.type===`mound`&&n.crop&&!ue(n)&&!n.sung&&oe(n,t)<2.1&&(n.sung=!0,e.emit(`song`,{x:n.x,z:n.z}));return!0}let r=he(e);if(!r)return!0;let i=U[r.id].grows;return e.take(r.id,1),Object.assign(Ce(t),{crop:i===`?`?Se(e):i,mystery:i===`?`}),e.emit(`dig`,{x:t.x,z:t.z}),!0}function Te(e,t,n){let r=g[t.crop],i=ce(e,n),a=0;pe(t.crop,e.season.id)||a++,t.dry>.35&&a++,t.sung||a++,i.some(e=>e.weed)&&a++,i.filter(e=>e.crop===t.crop).length<re&&a++,ie.some(e=>n.soil[e]<-(r.soil[e]||0))&&a++;for(let e in r.soil)n.soil[e]=ae(n.soil[e]+r.soil[e]);t.stress+=a,t.stage++,t.t=0,t.dry=0,t.sung=!1}function Ee(e,t){t.crop&&!ue(t)&&(t.sung=!0,t.dry=0,Te(e,t,le(e,t)))}function et(e,t){let n=e.s.builds.filter(e=>e.type===`plot`);if(!n.length)return;let r=e.season;for(let i of n){let n=ce(e,i);for(let a=t;a>0;a-=20){let t=Math.min(20,a),o=.05;for(let a of n)if(a.weed){o+=.03;for(let e of ie)i.soil[e]=ae(i.soil[e]-t*.004)}else a.crop?ue(a)?a.t+=t:(o+=.018*g[a.crop].drink,i.wet<=0&&(a.dry+=t/ne),a.t+=t*(pe(a.crop,r.id)?1:r.id===`frost`?.35:.6)*(i.wet>0?1:.5),a.t>=ne&&Te(e,a,i)):(a.t+=t,a.t>360*.7&&e.rand()<t/720&&(a.weed=!0));i.wet=ae(i.wet+t*((e.raining?1.2:0)-o*(r.heat?1.6:1)))}}}var F=1440,tt={160:{many:1,gap:1,far:0,count:1,countGap:1,wild:1},320:{many:4,gap:4,far:0,count:4,countGap:4,wild:3},480:{many:7,gap:4,far:2,count:5,countGap:3,wild:5},640:{many:7,gap:4,far:2,count:5,countGap:3,wild:5},960:{many:7,gap:4,far:2,count:17,countGap:11,wild:12},1440:{many:33,gap:17,far:5,count:5,countGap:3,wild:18}},I=80,nt=161;function rt(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var it=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function at(e){let t=(t,n)=>{let r=Math.imul(t,374761393)+Math.imul(n,668265263)+Math.imul(e,0x4bf19f61);return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296};return(e,n)=>{let r=Math.floor(e),i=Math.floor(n),a=it(0,1,e-r),o=it(0,1,n-i);return(t(r,i)*(1-a)+t(r+1,i)*a)*(1-o)+(t(r,i+1)*(1-a)+t(r+1,i+1)*a)*o}}function ot(e,t=160){let n=t/2,r=t+1;return(i,a)=>{let o=Math.min(t-.001,Math.max(0,i+n)),s=Math.min(t-.001,Math.max(0,a+n)),c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=l*r+c,p=e[f],m=e[f+1],h=e[f+r],g=e[f+r+1];return u+d<1?p+u*(m-p)+d*(h-p):g+(1-u)*(h-g)+(1-d)*(m-g)}}var st=e=>e<=1.5?e:1.5+.65*(1-Math.exp((1.5-e)/.3))+.14*(e-1.5);function ct(e,t=6,n=160,r=!1){let i=n/2,a=n+1,o=n>=F,s=o?540:240,c=n>160?s/80:1,l=c>1?1.35:1,u=o?5:c>1?2.4:1,d=at(e),f=new Float32Array(a*a);for(let e=0;e<a;e++)for(let t=0;t<a;t++){let n=t-i,s=e-i,p=Math.hypot(n,s);if(o&&p>625){f[e*a+t]=-4;continue}let m=d(n/(23*l)+50,s/(23*l)+50)*.62+d(n/10+90,s/10)*.26+d(n/4,s/4+70)*.12,h=p/(72*c)+(d(n/(17*u)+9,s/(17*u)+31)-.5)*.35,g=(m-.5)*6.5+1.75-5.5*it(.62,1.12,h);r&&c>1&&(g+=.6*(1-it(.55,.85,h))),g>.2&&g<1.2&&(g=.2+(g-.2)*.75),g=st(g),g+=(4.6-g)*(1-it(6,17,p)),f[e*a+t]=Math.max(-4,g-6*(o?it(590,625,p):it(i-8,i,p)))}let p=ot(f,n);if(c>1){let c={seed:e,size:n,land:s,coast:o?560:238,grid:f,height:p,...function(e,t,n,r,i){let a=rt(e^45326),o=Object.keys(j).slice(0,i),s=[],c={},l=r>240,u=l?24e3:6e3;for(let e=0;e<u&&s.length<(l?90:30);e++){let t=a()*6.28,i=24+Math.sqrt(a())*(r-64),u={x:Math.cos(t)*i,z:Math.sin(t)*i};if(s.some(t=>Math.hypot(t.x-u.x,t.z-u.z)<(l?e<18e3?64:48:e<4e3?48:36))||n(u.x,u.z)<1.4)continue;let d=[...s].sort((e,t)=>Math.hypot(e.x-u.x,e.z-u.z)-Math.hypot(t.x-u.x,t.z-u.z)).slice(0,2).map(e=>e.id);u.id=o.map(e=>[(c[e]||0)+(d.includes(e)?2.5:0)+a()*.5,e]).sort((e,t)=>e[0]-t[0])[0][1],c[u.id]=(c[u.id]||0)+1,s.push(u)}let d=(e,n)=>{let r=e+(t(e/16,n/16)-.5)*26,i=n+(t(e/16+40,n/16)-.5)*26,a=null,o=1e9;for(let t of p(e,n)){let e=(t.x-r)**2+(t.z-i)**2;e<o&&(o=e,a=t.id)}return a},f=new Map,p=(e,t)=>{let n=Math.floor(e/32),r=Math.floor(t/32),i=n*1e3+r,a=f.get(i);if(!a){let e=n*32+16,t=r*32+16,o=s.map(n=>Math.hypot(n.x-e,n.z-t)),c=Math.min(...o)+84;a=s.filter((e,t)=>o[t]<=c),f.set(i,a)}return a},m=(e,t,n,r)=>{let i=t.x-e.x,a=t.z-e.z,o=Math.min(1,Math.max(0,((n-e.x)*i+(r-e.z)*a)/(i*i+a*a)));return Math.hypot(n-e.x-i*o,r-e.z-a*o)},h=new Map,g=(e,t)=>{let n=Math.floor(e/32),r=Math.floor(t/32),i=n*1e3+r,a=h.get(i);return a||(a=y.filter(e=>m(e[0],e[1],n*32+16,r*32+16)<46),h.set(i,a)),a},_=[{x:0,z:0}],v=[...s],y=[];for(;v.length;){let e=[1e9];for(let t of _)for(let n of v){let r=Math.hypot(t.x-n.x,t.z-n.z);r<e[0]&&(e=[r,t,n])}y.push([e[1],e[2]]),_.push(e[2]),v.splice(v.indexOf(e[2]),1)}return{biome:d,sites:s,road:(e,n)=>{let r=e+(t(e/14+7,n/14)-.5)*11,i=n+(t(e/14,n/14+7)-.5)*11,a=99;for(let[t,o]of g(e,n))a=Math.min(a,m(t,o,r,i));return a},roads:y}}(e,d,p,s,t)};for(let e=0;e<a;e++)for(let t=0;t<a;t++){let n=f[e*a+t];if(n<.4&&Math.hypot(t-i,e-i)<s-4){let r=c.road(t-i,e-i);r<3.5&&(f[e*a+t]=n+(.4-n)*(1-it(2,3.5,r)))}}if(r&&function(e,t){let{grid:n,size:r,height:i,land:a}=e,o=r/2,s=r+1,c=rt(t^990749),l=e.fields=[],u=new Map,d=(e,t)=>Math.floor(e/32)*1e3+Math.floor(t/32),f=(t,n,r)=>{for(let o=0;o<80;o++){let o=c()*6.28,s=n+c()*(r-n),u=t.x+Math.cos(o)*s,d=t.z+Math.sin(o)*s;if(!(Math.hypot(u,d)>a*.8||Math.hypot(u,d)<26||i(u,d)<1.2||e.road(u,d)<12||l.some(e=>Math.hypot(e.x-u,e.z-d)<30))){l.push({x:u,z:d});return}}};for(let e=0;e<3;e++)f({x:0,z:0},27,62);for(let t of e.sites)f(t,13,30);for(let e of l){for(let t=Math.floor(e.z+o)-16;t<=e.z+o+16;t++)for(let r=Math.floor(e.x+o)-16;r<=e.x+o+16;r++){let i=t*s+r;n[i]+=(2.15-n[i])*(1-it(9,15,Math.hypot(r-o-e.x,t-o-e.z)))}for(let t of[-1,0,1])for(let n of[-1,0,1]){let r=d(e.x+t*32,e.z+n*32);u.set(r,[...u.get(r)||[],e])}}e.field=(e,t)=>!!u.get(d(e,t))?.some(n=>Math.hypot(n.x-e,n.z-t)<9.5)}(c,e),n>480){let t=rt(e^4085),r=[`coral`,`pearl`,`kiln`,`pearl`,`coral`,`bellwood`],i=t()*6.28,a=Array.from({length:o?28:12},(e,n)=>{let a=i+(n+t()*.4)*(o?.2244:.5236),s=o?616+t()*48:264+t()*16;return{x:Math.cos(a)*s,z:Math.sin(a)*s,r:o?17+t()*16:15+t()*9,id:r[n%6],isle:!0}});lt(f,n,a,d,c.coast),c.sites.push(...a)}return c}let m=rt(e^45326),h=Object.keys(j).slice(0,t),g=m()*6.28,_=Array.from({length:12},(e,n)=>{let r=g+n*.5236*2+m()*.5,i=n<6?14+m()*12:40+m()*16;return{x:Math.cos(r)*i,z:Math.sin(r)*i,id:h[(n+(n>=6?t>4?3:2:0))%h.length]}});return{seed:e,size:n,grid:f,height:p,biome:(e,t)=>{let n=e+(d(e/7,t/7)-.5)*9,r=t+(d(e/7+40,t/7)-.5)*9,i=null,a=1e9;for(let e of _){let t=Math.hypot(e.x-n,e.z-r);t<a&&(a=t,i=e.id)}return i},sites:_}}function lt(e,t,n,r,i){let a=t/2,o=t+1;for(let s of n)for(let n=Math.max(0,Math.floor(s.z+a-s.r*1.9));n<=Math.min(t,s.z+a+s.r*1.9);n++)for(let c=Math.max(0,Math.floor(s.x+a-s.r*1.9));c<=Math.min(t,s.x+a+s.r*1.9);c++){let t=c-a,l=n-a,u=Math.hypot(t,l),d=-3+6.4*it(-.55,.75,1-Math.hypot(t-s.x,l-s.z)/s.r+(r(t/6,l/6)-.5)*.45)+(r(t/4,l/4)-.5)*.5;(!i||u>i)&&(e[n*o+c]=Math.max(-4,e[n*o+c],d-(i?5*(1-it(i,i+8,u)):0)))}}function ut(e,t=160){let n=t/2,r=t+1,i=t>160,a=at(e^30634),o=rt(e^51838),s=[{x:0,z:0,r:10}],c=[];for(let e=0;e<(i?6e3:900)&&s.length<(i?44:12);e++){let e=o()*6.28,t=18+(i?Math.sqrt(o())*(n-38):o()*42),r={x:Math.cos(e)*t,z:Math.sin(e)*t,r:6.5+o()*4.5};if(s.some(e=>Math.hypot(e.x-r.x,e.z-r.z)<19))continue;let a=[...s].sort((e,t)=>Math.hypot(e.x-r.x,e.z-r.z)-Math.hypot(t.x-r.x,t.z-r.z));c.push([a[0],r]),a[1]&&o()<.35&&c.push([a[1],r]),s.push(r)}let l=(e,t)=>{let n=(a(e/5,t/5)-.5)*3,r=1e9;for(let i of s)r=Math.min(r,Math.hypot(e-i.x,t-i.z)-i.r+n);for(let[i,a]of c){let o=a.x-i.x,s=a.z-i.z,c=Math.min(1,Math.max(0,((e-i.x)*o+(t-i.z)*s)/(o*o+s*s)));r=Math.min(r,Math.hypot(e-i.x-o*c,t-i.z-s*c)-2.6+n*.3)}return r},u=new Float32Array(r*r);for(let e=0;e<r;e++)for(let t=0;t<r;t++){let i=t-n,o=e-n,s=l(i,o);u[e*r+t]=.9+a(i/15+20,o/15)*2.1+a(i/4,o/4)*.25+it(-.2,1.5,s)*(2.3+a(i/6,o/6+9)*.9)}return{seed:e,size:t,grid:u,height:ot(u,t),deep:!0,rooms:s,open:(e,t)=>l(e,t)<-.35,biome:()=>`deep`}}function dt(e,t=160){if(t>160){let n=at(e^5605),r=rt(e^64018),i=[],a=[`coral`,`pearl`,`kiln`,`sump`,`pearl`,`coral`,`bellwood`,`scar`],o=new Float32Array((t+1)**2).fill(-3.4);for(let e=0;e<(t>480?4e4:9e3)&&i.length<(t>480?70:20);e++){let e=r()*6.28,n=12+Math.sqrt(r())*(t/2-58),o={x:Math.cos(e)*n,z:Math.sin(e)*n,r:15+r()*15,id:a[i.length%8]};i.some(e=>Math.hypot(e.x-o.x,e.z-o.z)<e.r+o.r+14)||i.push(o)}return lt(o,t,i,n,!1),{seed:e,size:t,grid:o,height:ot(o,t),biome:(e,t)=>{let n=`coral`,r=1e9;for(let a of i){let i=Math.hypot(a.x-e,a.z-t)-a.r;i<r&&(r=i,n=a.id)}return n},sites:i,isles:!0}}let n=at(e^5605),r=rt(e^64018),i=[],a=[`coral`,`pearl`],o=new Float32Array(25921);for(let e=0;e<4e3&&i.length<7;e++){let e=r()*6.28,t=8+r()*46,n={x:Math.cos(e)*t,z:Math.sin(e)*t,r:11+r()*5,id:a[i.length%2]};i.some(e=>Math.hypot(e.x-n.x,e.z-n.z)<e.r+n.r+3)||i.push(n)}for(let e=0;e<nt;e++)for(let t=0;t<nt;t++){let r=t-I,a=e-I,s=-9;for(let e of i)s=Math.max(s,1-Math.hypot(r-e.x,a-e.z)/e.r);o[e*nt+t]=Math.max(-4,-3+6.4*it(-.55,.75,s+(n(r/6,a/6)-.5)*.45)+(n(r/4,a/4)-.5)*.5)}return{seed:e,size:t,grid:o,height:ot(o),biome:(e,t)=>i.reduce((n,r)=>{let i=Math.hypot(r.x-e,r.z-t)-r.r;return i<n[0]?[i,r.id]:n},[1e9,`coral`])[1],sites:i,isles:!0}}function ft(e,t,[n,r],i=60){for(let a=0;a<i;a++){let i=t()*Math.PI*2,a=Math.sqrt(t())*(e.size/2-6),o=Math.cos(i)*a,s=Math.sin(i)*a,c=e.height(o,s);if(c>=n&&c<=r&&(!e.open||e.open(o,s)))return{x:o,z:s}}return null}function pt(e,t,n=null){let r=tt[e.size],i=r.many,a=new Map,o=(e,t)=>Math.floor(e/15)*1e3+Math.floor(t/15),c=[],l=new Set(Object.values(j).flatMap(e=>e.likes)),u=e=>i>1?Math.round(e*100)/100:e,d=(e,t)=>{let n=o(t.x,t.z);a.has(n)||a.set(n,[]),a.get(n).push(t),t.type=e,f(e,t)},f=(e,n)=>c.push({id:c.length+1,type:e,x:u(n.x),z:u(n.z),hits:s[e].hits,ready:!0,t:0,rot:u(t()*6.28),s:u(.85+t()*.35)});for(let c of n?Object.keys(n):[`wreck`,`boulder`,`tree`,`bush`,`glowcaps`,`clams`,`rubble`,`driftwood`,`reeds`,`shoal`,`dewpod`,`cinder`,`bog`,`cache`,...i>1?[`coral`,`oyster`]:[]]){let f=s[c],p=n?n[c]*(f.gap?r.countGap:r.count):f.count*(f.far?r.far:f.gap?r.gap:i);for(let r=0,i=0;r<p&&i<p*(n||f.only?400:160);i++){let n=ft(e,t,f.zone,8);if(!n||Math.hypot(n.x,n.z)<7||f.only&&e.biome(u(n.x),u(n.z))!==f.only||!e.deep&&!e.isles&&l.has(c)&&!j[e.biome(n.x,n.z)].likes.includes(c)&&t()>.13||e.field?.(n.x,n.z)||e.road&&e.road(n.x,n.z)<1.9+(f.r||0))continue;let i=[];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let r=a.get(o(n.x+e*15,n.z+t*15));r&&i.push(...r)}i.some(e=>{let t=e.type===c&&f.gap?f.gap:1.1+(f.r||.3)+(s[e.type].r||.3);return Math.hypot(e.x-n.x,e.z-n.z)<t})||(d(c,n),r++)}}return c}var mt=30,ht=6,gt=4,_t=55,vt=.68,yt=.95,bt=e=>e.type===`plot`||e.type===`mound`,xt=[`reeds`,`bush`,`glowcaps`,`emberroots`],St=[`clams`,`oyster`,`coral`,`shoal`],Ct=[`dampling`,`echo`,`lurk`,`flit`],wt=18,Tt=20,Et=1.7,L=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),en=e=>!!m[e.type].boss,tn=288,nn={axe:()=>[M(`needs an axe`),M(`You need an axe for that.`)],pick:()=>[M(`needs a pick`),M(`You need a pick for that.`)],rod:()=>[M(`needs a rod`),M(`You need a rod for that.`)],spade:()=>[M(`needs a spade`),M(`You need a spade for that.`)]},rn=[`scuttler`,`tuskback`,`mudmaw`,`strider`,`keelbiter`],an={top:rn,deep:[`lurk`,`flit`],far:[`scuttler`,`shellcart`,`keelbiter`]},on=(e,t=0,n=100)=>Math.min(n,Math.max(t,e)),sn=e=>{let t=[...new Set(e.map(e=>e.type))];return{types:t,data:e.map(e=>[e.id,t.indexOf(e.type),e.x,e.z,e.rot,e.s,...e.ready&&e.hits===s[e.type].hits&&!e.t?[]:[e.hits,+!!e.ready,Math.round(e.t*10)/10,...e.sown?[1]:[]]].join()).join(`;`)}},cn=e=>e.data?e.data.split(`;`).map(t=>{let[n,r,i,a,o,c,l,u,d,f]=t.split(`,`).map(Number),p=e.types[r];return{id:n,type:p,x:i,z:a,hits:l??s[p].hits,ready:u!==0,t:d||0,rot:o,s:c,...f&&{sown:!0}}}):[],ln=new Map,un=(e,...t)=>{let n=e.name+t.join(),r=ln.get(n);return r||(r=e(...t),ln.size>=6&&ln.delete(ln.keys().next().value),ln.set(n,r)),r},dn=class{constructor(e=1,t=null,n=`marl`,r=F){if(this.events=[],t){t.hazards=[];for(let e of[t,...Object.values(t.layers||{})])e.nodes?.types&&(e.nodes=cn(e.nodes))}let i=r>160,a=t?t.seed:e;if(this.worlds={top:un(ct,a,t?t.regions||4:6,t?t.size||160:r,!t||!!t.fields),deep:un(ut,a,t?t.deepSize||160:i?320:160),far:un(dt,a,t?t.farSize||160:i?960:160)},this.world=this.worlds[t?.layer||`top`],this.rand=rt((t?t.seed+Math.floor(t.time):e)^20973),t){if(this.s=t,this.muster(),t.mirror)return;t.player.intent=t.player.work=null,t.skills??=[],t.points??=1+this.day,t.layers||this.digHollows(),t.layer!==`far`&&(t.layers.far??=this.chartIsles());for(let e of[t,...Object.values(t.layers)])for(let t of e.builds||[])t.type===`pot`&&(t.inv||=[,,,,].fill(null));t.player.heat??=0;for(let e of[t.player,...Object.values(t.party||{}).map(e=>e.player)])e.trait??=50,e.back??=null,e.body&&U[e.body.id].holds&&(e.back=e.body,e.body=null);t.player.dark??=0;let e=t.layers.top||t;e.nodes.some(e=>e.type===`shoal`)||e.nodes.push(...pt(this.worlds.top,this.rand,{shoal:s.shoal.count}).map(e=>({...e,id:e.id+9e4})))}else{this.s={v:2,regions:6,fields:!0,size:r,farSize:i?960:160,deepSize:i?320:160,who:n,seed:e,time:28.8,nextId:1e5,nodes:pt(this.world,this.rand),builds:[],mobs:[],drops:[],beacon:{stage:0,have:{}},skills:[],points:1,hazards:[],rain:0,rainT:288,spawnT:0,won:!1,dead:!1,player:this.newKeeper(n)},this.muster(),this.raiseRuins(),this.standLamps();for(let e of rn)for(let t=0;t<this.cap(e);t++)this.spawnWild(e);this.digHollows(),this.s.layers.far=this.chartIsles();for(let e in this.keeper.start)this.give(e,this.keeper.start[e]);this.events=[],this.emit(`say`,{text:M(`The sea is out. Gather driftwood, reeds and shards from the flats before dusk.`)})}}emit(e,t={}){this.events.push({type:e,...t,by:this.actor.id,layer:this.s.layer})}drain(){let e=this.events;return this.events=[],e}save(){return JSON.stringify(this.s)}store(){let e=this.s,t=e=>({...e,nodes:sn(e.nodes)});return JSON.stringify({...t(e),dead:this.over,layers:Object.fromEntries(Object.entries(e.layers).map(([e,n])=>[e,t(n)]))})}muster(){let e=this.s;this.seq=0,this.stale=new Set,this.me=this.actor={id:`host`,name:``,input:{}},this.all=[this.me],e.player.id=`host`,this.sync(),e.party??={},!e.dead&&e.player.ghost&&this.stand(e.player)}sync(){let e=this.actor,t=this.s;e.player=t.player,e.who=t.who,e.skills=t.skills,e.points=t.points,e.dead=t.dead,e.layer=t.layer||`top`}load(e){let t=this.s;this.actor=e,t.player=e.player,t.who=e.who,t.skills=e.skills,t.points=e.points,t.dead=e.dead,this.mount(e.layer),A(e.lang||this.tongue)}as(e,t){if(e===this.actor)return t();let n=this.actor;n===this.me&&(this.tongue=k),this.sync(),this.load(e);try{return t()}finally{this.sync(),this.load(n)}}each(e){for(let t of[...this.all])this.as(t,()=>e(t))}tell(e,t=!1){let n=this.actor;this.each(r=>{t&&r===n||this.emit(`say`,{text:e()})})}eachLayer(e){let t=new Set;for(let n of[...this.all])this.as(n,()=>{let r=this.s.layer;t.has(r)||(t.add(r),e(n))})}get here(){return this.sync(),this.all.filter(e=>e.layer===this.s.layer)}get living(){return this.sync(),this.all.filter(e=>!e.dead)}get over(){return!this.living.length}pick(e){return e.length<2?e[0]:e[Math.floor(this.rand()*e.length)]}enlist({key:e,name:t,who:n,lang:r}){let i=this.s,a=Object.hasOwn(i.party,e)?i.party[e]:null,o=a||(i.party[e]={who:n,skills:[],points:1+this.day,dead:!1,layer:`top`,player:this.newKeeper(n)}),s=o.layer;return Object.assign(o,{id:`p`+ ++this.seq,name:t,lang:r,input:{},layer:i.layer}),o.player.id=o.id,Object.assign(o.player,{intent:null,work:null,abed:!1}),this.all.push(o),this.as(o,()=>{let e=i.player,n={x:e.x,z:e.z};if(s!==i.layer&&this.swapLayer(s,()=>n),a)!e.ghost&&this.depth(e.x,e.z)>.8&&Object.assign(e,this.landing(150)||(this.home?{x:0,z:5}:{}));else for(let e in this.keeper.start)this.give(e,this.keeper.start[e]);this.tell(()=>M(`{x} has joined you.`,{x:t}),!0)}),o}dismiss(e){this.all.includes(e)&&e!==this.me&&(this.as(e,()=>{this.moor(),this.tell(()=>M(`{x} has left.`,{x:e.name}),!0)}),e.input={},e.player.intent=e.player.work=null,this.all=this.all.filter(t=>t!==e),this.over&&!this.ended&&(this.s.dead=!1,this.stand(this.s.player),this.emit(`revive`,{x:this.s.player.x,z:this.s.player.z})))}stand(e){Object.assign(e,{hp:this.keeper.hp/2,hunger:Math.max(45,e.hunger),warmth:70,nerve:50,wet:0,heat:0,dark:0,trait:50,safe:4,ghost:!1,intent:null,work:null})}fall(e){let t=this.s.player,n=this.actor.name||this.keeper.name;this.moor(),this.spill(),Object.assign(t,{ghost:!0,intent:null,work:null,abed:!1}),this.emit(`fell`,{x:t.x,z:t.z,why:e}),this.emit(`say`,{text:M(`You are a ghost now. Your pack lies where you fell. A living friend can bring you back.`)}),this.tell(()=>M(`{x} has fallen. Go to their ghost and tap it, or press Space, to bring them back.`,{x:n}),!0)}spill(){let e=this.s.player,t=this.doff();for(let n of[...e.inv,e.hand,e.body,t])n&&this.drop(n.id,n.n,e.x,e.z,n.dur,n.fresh);e.inv.fill(null),e.hand=e.body=null}bringBack(e){let t=this.s.player,n=this.here.find(t=>t.player===e);if(!n||!e.ghost)return!0;if(t.hp<=mt)return this.emit(`say`,{text:M(`You are too hurt to share your strength.`)}),!0;t.hp-=mt;let r={x:t.x,z:t.z},i=this.actor.name||this.keeper.name;return this.as(n,()=>{this.s.dead=!1,Object.assign(e,r),this.stand(e),this.emit(`revive`,r),this.emit(`say`,{text:M(`{x} brought you back. Your pack is where you fell.`,{x:i})})}),!0}drift(e,t){let n=this.s.player,r=Math.hypot(t.x||0,t.z||0);if(n.moving=r>.01,!n.moving)return;let i=n.x+t.x/r*6*e,a=n.z+t.z/r*6*e;n.face=Math.atan2(t.x,t.z),Math.hypot(i,a)<this.edge-3&&(!this.deep||this.world.open(i,a))&&(n.x=i,n.z=a)}newKeeper(e){return{x:0,z:5,face:0,hp:E[e].hp,hunger:85,warmth:100,nerve:100,trait:50,wet:0,heat:0,inv:Array(wt).fill(null),hand:null,body:null,back:null,cool:0,ability:0,work:null,moving:!1,intent:null,stuck:0}}get deep(){return this.s.layer===`deep`}get home(){return this.s.layer===`top`}get raining(){return this.deep||this.season.id===`frost`?0:this.s.rain}get wetFrom(){let e=this.s.player;return!e.boat&&this.depth(e.x,e.z)>.15?`sea`:this.raining&&!this.station(`fire`)?`rain`:`drying`}get edge(){return this.world.size/2}cap(e){return Math.round(m[e].max*tt[this.world.size].wild)}near(e,t){let n=this.s.nodes,r=(e,t)=>(e+500)*1e3+t+500,i=Math.floor(e/8),a=Math.floor(t/8);if(this.gridOf!==n||this.gridN!==n.length){let e=(this.grids||=new WeakMap).get(n);if(this.gridOf=n,this.gridN=n.length,e?.n===n.length)Object.assign(this,e.grid);else{this.cells=new Map,this.around=new Map,this.ways=n.filter(e=>e.type===`waylamp`);for(let e of n){let t=r(Math.floor(e.x/8),Math.floor(e.z/8));this.cells.has(t)||this.cells.set(t,[]),this.cells.get(t).push(e)}this.grids.set(n,{n:n.length,grid:{cells:this.cells,around:this.around,ways:this.ways}})}}let o=r(i,a),s=this.around.get(o);if(!s){s=[];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)s.push(...this.cells.get(r(i+e,a+t))||[]);this.around.set(o,s)}return s}standLamps(){let e=this.s,t=this.world,n=7e4;if(!t.roads)return;let r=[];for(let[i,a]of t.roads)for(let o of[.5,1])for(let s=0;s<60;s++){let s=this.rand()*6.28,c=this.rand()*14,l=i.x+(a.x-i.x)*o+Math.cos(s)*c,u=i.z+(a.z-i.z)*o+Math.sin(s)*c,d=t.road(l,u);if(d<1.8||d>3.6||t.height(l,u)<1.4||Math.hypot(l,u)<14||r.some(e=>Math.hypot(e.x-l,e.z-u)<24)||e.ruins.some(e=>Math.hypot(e.x-l,e.z-u)<9))continue;e.nodes=e.nodes.filter(e=>Math.hypot(e.x-l,e.z-u)>1.6);let f={id:n++,type:`waylamp`,x:l,z:u,hits:1,ready:!0,t:0,rot:0,s:1};e.nodes.push(f),r.push(f);break}}raiseRuins(){let e=this.s,t=this.world,n=e.ruins=[],r=t.size>160,i=t.size>=F,a=i?17:5,o=i?24:r?7:2,c=8e4;for(let l=0;l<(i?6e4:16e3)&&n.length<o;l++){let o=ft(t,this.rand,[1.4,5]),u=e=>Array.from({length:7},(t,n)=>({x:o.x+Math.cos(n*.8976)*e,z:o.z+Math.sin(n*.8976)*e}));if(!o||Math.hypot(o.x,o.z)<22||n.some(e=>L(e,o)<(r?62:34))||t.road?.(o.x,o.z)<7||t.fields?.some(e=>L(e,o)<17)||r&&Math.hypot(o.x,o.z)>t.coast!=n.length>=a||u(5).some(e=>t.height(e.x,e.z)<(l<(i?5e4:9e3)?1.2:.8)))continue;n.push({x:o.x,z:o.z}),e.nodes=e.nodes.filter(e=>L(e,o)>6.6);let d=(t,n)=>e.nodes.push({id:c++,type:t,x:n.x,z:n.z,hits:s[t].hits,ready:!0,t:0,rot:this.rand()*6.28,s:.9+this.rand()*.2});d(`vault`,o),u(5).forEach(e=>d(`pillar`,e));for(let e of[.45,3.6])this.spawn(`warden`,o.x+Math.cos(e)*2.8,o.z+Math.sin(e)*2.8)}}digHollows(){let e=this.s,t=this.worlds.top,n=this.worlds.deep,r=[],i=t.size>160;e.layer=`top`;for(let n=0;n<3e4&&r.length<(t.size>=1440?14:i?5:2);n++){let n=ft(t,this.rand,[1.9,4.4]);!n||Math.hypot(n.x,n.z)<15||r.some(e=>L(e,n)<(i?80:28))||i&&Math.hypot(n.x,n.z)>(r.length?t.land*.9:60)||e.ruins?.some(e=>L(e,n)<12)||t.fields?.some(e=>L(e,n)<12)||e.nodes.some(e=>L(e,n)<2.6)||e.builds.some(e=>L(e,n)<3.5)||r.push({id:r.length+1,x:n.x,z:n.z})}e.gates=r;let a=[...n.rooms.slice(1)].sort((e,t)=>Math.hypot(t.x,t.z)-Math.hypot(e.x,e.z)),o=[n.rooms[0],...a].slice(0,r.length).map((e,t)=>({id:t+1,x:e.x,z:e.z}));e.layers={deep:{nodes:pt(n,this.rand,d).filter(e=>o.every(t=>L(t,e)>2.8)),builds:[],mobs:[],drops:[],gates:o,left:e.time,fresh:!0}}}chartIsles(){return{nodes:pt(this.worlds.far,this.rand,this.worlds.far.size>160?p:f),builds:[],mobs:[],drops:[],gates:[],left:this.s.time,fresh:!0}}goHome(){this.deep?this.travel(this.s.gates[0]):this.home||(this.moor(),this.swapLayer(`top`,()=>({x:0,z:5})))}travel(e){let t=this.deep?`top`:`deep`;this.swapLayer(t,()=>{let t=this.s.gates.find(t=>t.id===e.id)||this.s.gates[0];return{x:t.x,z:t.z+1.3}}),this.emit(`say`,{text:M(t===`deep`?`The Hollows. No daylight reaches here, and lampflits come to flame.`:`Fresh air. You are back on the island.`)})}swapLayer(e,t){let n=this.s,r=n.player,{fresh:i,left:a}=n.layers[e],o=this.all.some(t=>t!==this.actor&&t.layer===e);if(this.mount(e),Object.assign(r,t()),r.intent=r.work=null,r.lock=!0,r.cool=.4,r.dark=0,!o){if(n.hazards=[],i)for(let t of an[e])for(let e=0;e<this.cap(t);e++)this.spawnWild(t);this.catchUp(a,n.time),n.mobs=n.mobs.filter(e=>e.type!==`dampling`&&!(en(e)&&this.day>e.born)&&L(e,r)>7)}this.emit(`travel`,{to:e})}mount(e){let t=this.s,n=t.layers?.[e];e!==t.layer&&n&&(t.layers[t.layer]={nodes:t.nodes,builds:t.builds,mobs:t.mobs,drops:t.drops,gates:t.gates,hazards:t.hazards,spawnT:t.spawnT,left:t.time},delete t.layers[e],t.nodes=n.nodes,t.builds=n.builds,t.mobs=n.mobs,t.drops=n.drops,t.gates=n.gates,t.hazards=n.hazards||[],t.spawnT=n.spawnT??t.spawnT,t.layer=e,this.world=this.worlds[e])}board(e){let t=this.s,n=t.player,r=null;for(let t=0;t<11&&!r;t+=.7)for(let n=0;n<6.28&&!r;n+=.4){let i=e.x+Math.cos(n)*t,a=e.z+Math.sin(n)*t;this.depth(i,a)>.45&&(r={x:i,z:a})}return r?(t.builds.splice(t.builds.indexOf(e),1),Object.assign(n,r,{boat:{hp:e.hp},intent:null,work:null,lock:!0,cool:.4,bump:0}),this.emit(`splash`,r),t.sailed||(t.sailed=!0,this.emit(`say`,{text:M(`You are afloat. Steer into a beach to land, or press Space (on a phone, the hand). There are islands off every coast, and more past the edge of the map.`)}))):this.emit(`say`,{text:M(`The skiff is too far from the water. Wait for the tide.`)}),!0}moor(e=this.s.player.x,t=this.s.player.z){let n=this.s.player;n.boat&&=(this.s.builds.push({id:this.s.nextId++,type:`skiff`,x:e,z:t,fuel:0,t:0,hp:n.boat.hp}),null)}landing(e){let t=this.s.player;for(let n=.9;n<=e;n+=.4)for(let e=0;e<6.28;e+=.26){let r=t.x+Math.sin(t.face+(e>3.14?3.14-e:e))*n,i=t.z+Math.cos(t.face+(e>3.14?3.14-e:e))*n;if(this.depth(r,i)<.25&&!this.near(r,i).some(e=>e.ready&&s[e.type].r&&Math.hypot(e.x-r,e.z-i)<s[e.type].r+.4)&&!this.s.builds.some(e=>_[e.type].r&&Math.hypot(e.x-r,e.z-i)<_[e.type].r+.4))return{x:r,z:i}}return null}shore(e=3){let t=this.s.player,n=this.landing(e);return n?(this.moor(),Object.assign(t,n,{lock:!0,cool:.5,intent:null,work:null}),this.emit(`splash`,n),!0):!1}stepBoat(e){let t=this.s.player,n=t.boat.hp,r=Math.hypot(t.x,t.z);if(t.boat.hp-=e*(t.moving?.3:.05)*(this.raining?this.season.id===`gale`?5:2:1),n>=55&&t.boat.hp<55&&this.emit(`say`,{text:M(`Your skiff is taking on water. Land and mend it with bellwood timber.`)}),t.boat.hp<=0){t.boat=null;let e=this.landing(150);return e&&Object.assign(t,e),t.wet=100,t.nerve=on(t.nerve-20),t.intent=t.work=null,this.emit(`splash`,{x:t.x,z:t.z}),this.emit(`say`,{text:M(`The skiff breaks up. You wake on the nearest beach, half drowned.`)}),this.hurt(Math.min(30,Math.max(0,t.hp-5)),`sea`)}if(this.depth(t.x,t.z)<.2){let e=this.landing(3)||{x:t.x+1.3,z:t.z};this.moor(),Object.assign(t,e,{lock:!0,intent:null})}else if(r>this.edge-2){let e=this.home?`far`:`top`,n=Math.atan2(t.z,t.x)+Math.PI;this.swapLayer(e,()=>({x:Math.cos(n)*(this.edge-6),z:Math.sin(n)*(this.edge-6)})),t.lock=!0,this.emit(`say`,{text:M(e===`far`?`The beacon hill sinks behind you. Ahead lie the Outer Isles.`:`You know this coast. Beacon Hill rises ahead.`)})}}catchUp(e,t){let n=t-e,r=this.world.height;if(n<=0)return;this.stale.add(this.s.layer);for(let e of this.s.nodes)this.regrow(e,n*this.season.regrow);let i=-9;for(let n=e;n<=t;n+=5)i=Math.max(i,this.tideAt(n/360%1));for(let e of this.s.builds)e.type!==`mound`&&(e.t+=n),this.stepPot(e,n),bt(e)||(e.fuel=i-r(e.x,e.z)>.12?0:Math.max(0,e.fuel-n));et(this,n),this.rot(n,!1)}get cheat(){return this.s.cheat||={god:!1,free:!1,strong:!1,fast:!1}}jump(e){let t=this.s,n=t.time,r=this.day,i=this.season;t.time+=e,this.eachLayer(()=>{this.catchUp(n,t.time),t.mobs=t.mobs.filter(e=>e.type!==`dampling`&&!(en(e)&&this.day>e.born))}),this.day>r&&(this.emit(`newday`,{day:this.day}),this.each(()=>this.earn(this.day-r,M(`You made it to morning.`))),this.season!==i&&this.emit(`season`,{name:this.season.name}))}skipTo(e,t=!1){let n=this.day;for(;n+e<=this.s.time/360+1e-6||t&&(n%6!=5||!b[Math.floor(n/6)%b.length].boss);)n++;this.jump((n+e)*360-this.s.time)}warp(e,t){let n=this.s,r=n.player;if(!this.cheat.god||n.dead)return!1;let i=(e,t)=>(this.deep?this.world.open(e,t):Math.hypot(e,t)<this.edge-3&&(!this.home||Math.hypot(e,t)>3))&&this.depth(e,t)<.6&&!this.near(e,t).some(n=>n.ready&&s[n.type].r&&Math.hypot(n.x-e,n.z-t)<s[n.type].r+.5)&&!n.builds.some(n=>_[n.type].r&&Math.hypot(n.x-e,n.z-t)<_[n.type].r+.5),a=r.boat&&this.depth(e,t)>.6&&Math.hypot(e,t)<this.edge-3,o=a?{x:e,z:t}:null;for(let n=0;n<500&&!o;n+=n<40?.8:3)for(let r=0,a=Math.max(1,Math.ceil(n*5));r<a&&!o;r++){let s=r/a*6.283,c={x:e+Math.cos(s)*n,z:t+Math.sin(s)*n};i(c.x,c.z)&&(o=c)}return o?(r.boat&&!a&&this.moor(),Object.assign(r,o,{intent:null,work:null,lock:!0,stuck:0}),n.hazards=[],this.emit(`warp`,o),!0):!1}runCheat(e){let t=this.s,n=t.player;if(!t.dead){if(e in this.cheat)this.cheat[e]=!this.cheat[e];else if(e===`dawn`)this.skipTo(.06);else if(e===`night`)this.skipTo(.675);else if(e===`season`)this.jump((6-this.day%6+.06)*360-t.time%360);else if(e===`bossnight`)this.goHome(),this.skipTo(.675,!0);else if(e===`boss`||e.startsWith(`boss:`)){this.goHome();let n=e.slice(5)||this.season.boss;if(!m[n]?.boss)return;t.mobs=t.mobs.filter(e=>!en(e)&&e.type!==`sprig`),t.hazards=[],this.wakeBoss(n,!0)}else if(e===`clear`)t.mobs=[],t.hazards=[];else if(e===`rain`)t.rain=+!t.rain,t.rainT=108;else if(e===`layer`){let e=this.deep;this.goHome(),this.moor(),e||this.travel(t.gates[0])}else if(e===`isles`)this.goHome(),this.moor(),this.swapLayer(`far`,()=>({x:this.edge-6,z:0})),n.boat={hp:_.skiff.hull};else if(e===`home`)this.goHome(),n.x=0,n.z=5,n.intent=n.work=null;else if(e===`ruin`){this.goHome();let e=t.ruins?.[(this.toRuin=(this.toRuin??-1)+1)%t.ruins.length];e&&(n.x=e.x+7.5,n.z=e.z,n.intent=n.work=null)}else if(e===`points`)t.points+=6,t.felled||=1;else if(e===`heal`)n.hp=this.keeper.hp,n.hunger=n.warmth=n.nerve=100,n.wet=n.heat=n.ability=0;else if(e===`stage`){let e=v[t.beacon.stage];e&&(t.beacon.have={...e.need},this.deliver())}else if(e===`gear`)for(let e of[`harpoon`,`shellguard`,`lantern`,`axe`,`lumenpick`])this.give(e);else e.startsWith(`item:`)&&U[e.slice(5)]&&this.give(e.slice(5),U[e.slice(5)].dur||U[e.slice(5)].build?1:10)}}get keeper(){return E[this.s.who]}knows(e){return this.s.skills.includes(e)}get ability(){let e=x[this.s.who].ability;return{...e,cool:e.cool-(this.knows(`deeptoll`)?15:0)-(this.knows(`evergreen`)?30:0)-(this.knows(`shortfuse`)?20:0)}}get skillTree(){return x[this.s.who].paths.flatMap(e=>e.skills)}get spare(){return Math.max(0,Math.min(this.s.points,15-this.s.skills.length))}barred(e){let t=this.skillTree,n=t.find(t=>t.id===e);return n?this.knows(e)?`known`:n.side&&t.some(e=>e.side&&e.side!==n.side&&this.knows(e.id))?`side`:n.side&&!this.s.felled?`boss`:n.after&&!this.knows(n.after)?`after`:this.s.skills.length>=15?`full`:this.s.points>0?``:`points`:`none`}canLearn(e){return!this.barred(e)}learn(e){return this.s.dead||!this.canLearn(e)?!1:(this.s.points--,this.s.skills.push(e),this.emit(`learn`,{id:e}),!0)}earn(e,t){let n=15-this.s.skills.length-this.s.points;n<=0||(this.s.points+=Math.min(e,n),this.emit(`say`,{text:`${t} ${M(`You have a skill point to spend (K).`)}`}))}get high(){return this.s.player.trait>=75}get low(){return this.s.player.trait<25}charge(e){let t=this.s.player,n=t.trait;t.trait=on(n+e*(e>0&&this.knows(`stoker`)?1.5:1));let r=this.keeper.gauge;n<75&&t.trait>=75&&!(this.s.time<(t.told||0))&&(t.told=this.s.time+60,this.emit(`surge`,{x:t.x,z:t.z}),this.emit(`say`,{text:M(`{x} is high.`,{x:M(r.name)})+` `+M(r.high)}))}stepGauge(e,t){let n=this.s.player,r=this.s.who;if(r===`marl`&&this.charge(e*(n.boat||t>.15?1.5:this.raining?.4:this.knows(`lungs`)?-.07:-.14)),r===`tansy`){let t=this.knows(`sunfed`)&&!this.deep&&this.daylight>.6;t&&this.heal(.15*e),this.charge(e*(t?.15:this.knows(`longsummer`)?-.05:-.1)),this.high&&this.heal(.3*e)}r===`bricket`&&this.charge(-e*.18*(n.hunger<25?2:1)*(this.knows(`banked`)?.5:1))}get gloomy(){return this.night||this.deep}useAbility(){let e=this.s.player;return this.s.dead||e.ability>0||e.work?.kind===`ability`?!1:(e.intent=null,e.work={kind:`ability`,t:.35},this.emit(`action`,{clip:this.ability.id}),!0)}fireAbility(){let e=this.s.player,t=this.ability,n=t=>this.s.mobs.filter(n=>L(n,e)<t+(m[n.type].r||0)),r=this.knows(`widetoll`)||this.knows(`wildgrow`)?10.5:7,i=t=>{for(let n of this.here)!n.dead&&L(n.player,e)<r&&this.as(n,()=>t(this.s.player))};if(e.ability=t.cool,t.id===`pulse`)for(let t of n(r)){let n=Math.max(.1,L(t,e)),r=en(t);if(t.daze=r?1.2:3,t.wind=0,!r)for(let r=0;r<8;r++)this.push(t,(t.x-e.x)/n*.6,(t.z-e.z)/n*.6);let i=(this.knows(`deeptoll`)?35:0)+(this.knows(`morningstar`)&&Ct.includes(t.type)?60:0);i&&this.hitMob(t,i)}if(this.knows(`mendtoll`)&&i(e=>{this.heal(15),e.nerve=on(e.nerve+10)}),this.knows(`calltide`)&&this.charge(25),t.id===`quickgrow`){for(let t of this.s.nodes)(!t.ready||t.t>0)&&[`reeds`,`bush`,`glowcaps`,`tree`,`emberroots`].includes(t.type)&&L(t,e)<r&&L(t,e)>1&&!this.bedded(t)&&(t.ready=!0,t.t=0,t.hits=s[t.type].hits,delete t.sown,this.emit(`node`,{node:t.id}));for(let t of this.s.builds)t.type===`planter`&&L(t,e)<r?t.t=540:t.type===`mound`&&L(t,e)<r&&Ee(this,t);if(this.knows(`snare`))for(let e of n(r))e.daze=en(e)?2:5,e.wind=0,this.knows(`thicket`)&&this.hitMob(e,40);this.knows(`sunburst`)&&i(()=>this.heal(35))}if(t.id===`breaker`){r=this.knows(`aftershock`)?5.4:3.6;for(let e of n(r))e.daze=.8,this.hitMob(e,this.knows(`comet`)?140:70);this.knows(`whistle`)&&i(e=>{e.nerve=on(e.nerve+15),e.rally=20});for(let t of this.s.nodes)t.ready&&s[t.type].tool&&L(t,e)<r+s[t.type].r&&(this.emit(`hit`,{node:t.id,what:t.type,x:t.x,z:t.z}),this.harvest(t))}this.emit(`ability`,{id:t.id,x:e.x,z:e.z,r})}harvest(e){let t=s[e.type],n=e.type===`tree`&&c[u(e)],r=n?n.give:t.give;for(let[n,r,i]of t.luck||[])this.rand()<i&&this.give(n,r,e);let i=xt.includes(e.type),a=i&&this.knows(`gleaner`)&&this.rand()<.2?2:1,o=(i&&this.keeper.green?1:0)+(i&&this.gloomy&&this.knows(`nightgarden`)?1:0)+(this.knows(`pearler`)&&St.includes(e.type)?1:0);if((i||e.type===`dewpod`)&&this.s.who===`tansy`&&this.charge(4),e.ready=!1,e.hits=t.hits,e.t=t.days*360,n){let t=Math.floor(n.seed+(n.seed%1&&this.rand()<.5?.5:0));t&&this.give(`treeseed`,t,e)}for(let t in r)this.give(t,(r[t]+o)*a+(this.knows(`salvager`)&&e.type===`wreck`&&t===`brass`?2:0)+(this.knows(`strip`)&&(e.type===`tree`&&t===`timber`||e.type===`boulder`&&t===`stone`)?1:0),e);this.emit(`node`,{node:e.id})}regrow(e,t,n=[]){let r=s[e.type],i=e.type===`tree`;if(!r.days||e.ready&&!(i&&e.t>0))return!1;let a=u(e);if(e.t-=t,e.ready){e.t=Math.max(0,e.t);let t=u(e);return t!==a&&(e.hits=c[t].hits,!0)}return e.t>(i?c[0].left*360:0)||!n||n.some(t=>L(e,t.player)<=2)||this.bedded(e)?!1:(e.ready=!0,e.t=i?Math.max(0,e.t):0,i&&(e.hits=c[u(e)].hits,delete e.sown),!0)}heal(e){let t=this.s.player;t.hp=on(t.hp+e,0,this.keeper.hp)}get day(){return Math.floor(this.s.time/360)}get phase(){return this.s.time/360%1}get season(){return b[Math.floor(this.day/6)%b.length]}get daylight(){if(this.deep)return 0;let e=this.phase;return Math.min(it(-.04,.06,e)+it(.94,1.04,e),1-it(.55,.71,e)+it(.94,1.04,e))}get night(){return this.phase>.68&&this.phase<.95}tideAt(e){return-.25+(1.45+this.season.tide)*(it(.5,.73,e)-it(.91,1,e))}get sea(){return this.tideAt(this.phase)}depth(e,t){return this.sea-this.world.height(e,t)}lights(){let{builds:e,player:t,won:n}=this.s,r=[];for(let t of e){let e=_[t.type];e.light&&(!e.fire||t.fuel>0)&&r.push({x:t.x,z:t.z,r:e.fire?e.light*(.6+.4*Math.min(1,t.fuel/60)):e.light,kind:t.type})}for(let{player:e}of this.here)e.hand&&!e.ghost&&U[e.hand.id].light&&r.push({x:e.x,z:e.z,r:U[e.hand.id].light,kind:U[e.hand.id].cold?`lantern`:`torch`});this.near(t.x,t.z);for(let e of this.ways)e.ready||r.push({x:e.x,z:e.z,r:8,kind:`campfire`});n&&this.home&&r.push({x:0,z:0,r:26,kind:`beacon`});for(let e of this.here)e.skills.includes(`starlit`)&&!e.player.ghost&&r.push({x:e.player.x,z:e.player.z,r:4,kind:`lantern`});if(this.s.who===`marl`&&this.high)for(let e of r)e.r*=1.25;if(this.knows(`brightglass`))for(let e of r)e.r*=1.2;if(t.nerve<25)for(let e of r)e.r*=.7;return r}lit(e){return this.lights().find(t=>L(t,e)<t.r)}get pitch(){let e=this.s.player;return(this.deep||this.night)&&!this.lit(e)&&!(this.deep&&this.near(e.x,e.z).some(t=>t.type===`lumen`&&t.ready&&L(t,e)<3))}stepDark(e){let t=this.s.player,n=t.dark||0,r=this.knows(`duskeyes`)?12:ht;!this.pitch||this.s.cheat?.god?t.dark=Math.max(0,Math.min(n,r)-e*4):(t.dark=n+e,n<2&&t.dark>=2&&(this.emit(`growl`),this.emit(`say`,{text:M(`Something is breathing in the dark. It is the Hush. Get to a light!`)})),n<4.5&&t.dark>=4.5&&this.emit(`growl`),t.dark>=r&&(t.dark-=gt,t.nerve=on(t.nerve-12),this.emit(`claw`,{x:t.x,z:t.z}),this.hurt(_t,`dark`),this.s.dead||this.emit(`say`,{text:M(`The Hush clawed you! It cannot follow you into the light.`)})))}count(e){return this.s.player.inv.reduce((t,n)=>t+(n&&n.id===e?n.n:0),0)}has(e){return Object.entries(e).every(([e,t])=>this.count(e)>=t)}take(e,t){let n=this.s.player.inv;for(let r=n.length-1;r>=0&&t>0;r--)if(n[r]?.id===e){let e=Math.min(t,n[r].n);n[r].n-=e,t-=e,n[r].n||(n[r]=null)}}give(e,t=1,n=this.s.player,r=1){let i=this.s.player.inv,a=U[e],o=a.dur||a.holds?1:Tt,s=t;if(o>1){for(let n of i)if(n&&n.id===e&&n.n<o&&t>0){let e=Math.min(t,o-n.n);a.spoil&&(n.fresh=(n.fresh*n.n+r*e)/(n.n+e)),n.n+=e,t-=e}}for(let n=0;n<i.length&&t>0;n++)if(!i[n]){let s=Math.min(t,o);i[n]={id:e,n:s,...a.dur&&{dur:a.dur},...a.spoil&&{fresh:r}},t-=s}s>t&&this.emit(`gain`,{id:e,n:s-t}),t>0&&(this.drop(e,t,n.x,n.z,0,r),this.emit(`say`,{text:M(`Your pack is full.`)}))}drop(e,t,n,r,i,a){let o=this.rand()*6.28;this.s.drops.push({id:this.s.nextId++,item:e,n:t,...i&&{dur:i},...a&&{fresh:a},x:n+Math.cos(o)*.7,z:r+Math.sin(o)*.7})}dropSlot(e){let t=this.s.player,n=t.inv[e];n&&(t.inv[e]=null,this.drop(n.id,n.n,t.x,t.z,n.dur,n.fresh))}shift(e,t,n){let r=e[t];if(!r)return;let i=U[r.id];if(!i.dur&&!i.holds){for(let e of n)if(e&&e.id===r.id&&r.n>0){let t=Math.min(r.n,Tt-e.n);t>0&&(i.spoil&&(e.fresh=(e.fresh*e.n+r.fresh*t)/(e.n+t)),e.n+=t,r.n-=t)}}let a=n.indexOf(null);r.n>0&&a>=0?(n[a]=r,e[t]=null):r.n||(e[t]=null),this.emit(`equip`)}rot(e,t=!0){let n=e/360*(this.season.id===`frost`?.5:1),r=e=>e?.55:1,i=r(this.knows(`larder`)||this.all.some(e=>e.skills.includes(`larder`))),a=(e,t,r=i)=>e.forEach((i,a)=>{i?.fresh!==void 0&&(i.fresh-=n*r*t/U[i.id].spoil,i.fresh<=0&&(e[a]={id:`mulch`,n:i.n}))});if(t)for(let e of this.here)a(e.player.inv,1,r(e.skills.includes(`larder`)));for(let e of this.s.builds)e.inv&&a(e.inv,_[e.type].keep??.4);for(let e of this.s.drops)e.inv&&a(e.inv,1)}swap(e,t){let n=this.s.player.inv;[n[e],n[t]]=[n[t],n[e]]}eats(e){let[t,n,r,i=0]=U[e].eat;return{hunger:t*(this.knows(`hearty`)?1.25:1),hp:n*(n>0&&this.knows(`herbal`)?1.5:1),warmth:r,nerve:i*(i>0&&this.knows(`tea`)?1.5:1)}}use(e){let t=this.s.player,n=t.inv[e];if(!n||this.s.dead)return;let r=U[n.id];if(r.slot===`back`){t.inv[e]=null;let r=this.doff();if(this.don(n),r){let n=e<wt?e:t.inv.indexOf(null);n>=0?t.inv[n]=r:this.drop(r.id,1,t.x,t.z,r.dur)}this.emit(`equip`)}else if(r.slot)t.inv[e]=t[r.slot],t[r.slot]=n,this.emit(`equip`);else if(r.recall)this.take(n.id,1),this.moor(),this.goHome(),Object.assign(t,{x:0,z:5,intent:null,work:null}),this.emit(`revive`,{x:0,z:5}),this.emit(`say`,{text:M(`The shell bursts into spray, and you are standing by the beacon.`)});else if(r.eat){let e=this.eats(n.id);r.cool&&(t.heat=on(t.heat-r.cool)),t.hunger=on(t.hunger+e.hunger),this.heal(e.hp),t.warmth=on(t.warmth+e.warmth),t.nerve=on(t.nerve+e.nerve),this.s.who===`tansy`&&[`fruit`,`veg`,`gourd`,`cap`,`root`,`spice`].includes(r.pot)&&this.charge(3),this.take(n.id,1),this.emit(`eat`)}else if(r.grows){let e=this,t=n.id,r=e.s.player,i=e.s.builds.filter(e=>e.type===`mound`&&!e.crop&&!e.weed&&oe(e,r)<7).sort((e,t)=>oe(e,r)-oe(t,r));r.sow=t,i[0]?e.target({kind:`builds`,id:i[0].id}):e.emit(`say`,{text:M(`Seeds need a hole in a garden plot. Dig one with a hoe.`)})}else if(r.build)return{place:n.id}}don(e){let t=this.s.player,n=U[e.id].holds;t.back=e,n&&(t.inv.push(...e.inv||Array(n).fill(null)),delete e.inv)}doff(){let e=this.s.player,t=e.back;if(e.back=null,!t)return null;let n=e.inv.splice(wt);return n.some(Boolean)?(this.drop(t.id,1,e.x,e.z),this.s.drops.at(-1).inv=n,this.emit(`say`,{text:M(`Your backpack is on the ground with everything still in it.`)}),null):t}unequip(e){let t=this.s.player;if(e===`back`){let e=this.doff(),n=t.inv.indexOf(null);return e&&n>=0?t.inv[n]=e:e&&this.drop(e.id,1,t.x,t.z),this.emit(`equip`)}let n=t.inv.indexOf(null);t[e]&&n>=0&&(t.inv[n]=t[e],t[e]=null,this.emit(`equip`))}wear(e,t=1){let n=this.s.player,r=n[e];r&&!U[r.id].water&&(e===`hand`&&!U[r.id].burn&&(t*=this.keeper.wear*(this.knows(`mend`)?.67:1)),r.dur-=t,r.dur<=0&&(n[e]=null,this.emit(`break`,{id:r.id}),this.emit(`say`,{text:M(`{x} is used up.`,{x:M(U[r.id].name)})})))}addToPot(e,t){let n=this.s.player.inv[t],r=e.inv.indexOf(null);if(n&&!e.cook){if(!U[n.id].pot)return this.emit(`say`,{text:M(`That does not go in the pot.`)});r<0||(e.inv[r]={id:n.id,n:1,...n.fresh!==void 0&&{fresh:n.fresh}},--n.n||(this.s.player.inv[t]=null),this.emit(`equip`))}}emptyPot(e){e.inv.forEach((t,n)=>{t&&(e.inv[n]=null,this.give(t.id,t.n,e,t.fresh))})}potDish(e){return C(e.inv.filter(Boolean).map(e=>e.id))}fillPot(e,t){if(e.cook)return!1;let n=t=>e.inv.filter(e=>e?.id===t).length,r=w(t,e=>this.count(e)+n(e));if(!r)return!1;let i=this.s.player,a=e.inv.filter(Boolean);e.inv.fill(null),r.forEach((t,n)=>{let r=a.findIndex(e=>e.id===t);if(r>=0)e.inv[n]=a.splice(r,1)[0];else{r=i.inv.findIndex(e=>e?.id===t);let a=i.inv[r];e.inv[n]={id:t,n:1,...a.fresh!==void 0&&{fresh:a.fresh}},--a.n||(i.inv[r]=null)}});for(let t of a)this.give(t.id,t.n,e,t.fresh);return this.emit(`equip`),!0}cook(e){let t=!e.cook&&this.potDish(e);if(!t)return!1;let n=e.inv.filter(e=>e.fresh!==void 0),r=n.reduce((e,t)=>e+t.fresh,0)/n.length,i=o.find(e=>e.id===t).time;return e.cook={id:t,t:i,total:i,fresh:.5+r/2},e.inv.fill(null),this.emit(`fuel`,{x:e.x,z:e.z}),!0}collect(e){let t=e.cook;return!t||t.t>0?!1:(e.cook=null,this.give(t.id,1,e,t.fresh),!0)}stepPot(e,t){e.cook?.t>0&&(e.cook.t-=t)<=0&&(e.cook.t=0,this.emit(`dish`,{x:e.x,z:e.z}),this.tell(()=>M(`{x} is ready.`,{x:M(U[e.cook.id].name)})))}station(e){if(!e)return!0;let t=this.s.player;return this.s.builds.some(n=>L(n,t)<5&&(e===`fire`?_[n.type].fire&&n.fuel>0:n.type===e))}canCraft(e){return this.s.cheat?.free||this.has(e.need)&&this.station(e.at)}craft(e){let t=i.find(t=>t.id===e);if(this.s.dead||!t||!this.canCraft(t))return!1;if(!this.s.cheat?.free)for(let e in t.need)this.take(e,t.need[e]);return this.give(e),this.emit(`craft`,{id:e}),!0}bedded(e){return this.s.builds.some(t=>t.type===`plot`&&Math.abs(t.x-e.x)<2.8&&Math.abs(t.z-e.z)<2.8)}canPlace(e,t,n){let r=_[e].r+.5,i=e=>Math.hypot(e.x-t,e.z-n),a=_[e].half,o=this.world.height,c=(e,t,n)=>Math.abs(e.x-t.x)<n&&Math.abs(e.z-t.z)<n;if(a){let e=[-1,0,1].flatMap(e=>[-1,0,1].map(r=>o(t+e*a,n+r*a)));if(Math.min(...e)<1.7||Math.max(...e)-Math.min(...e)>1.1||this.s.nodes.some(e=>(e.ready||e.sown||e.type===`bush`||!s[e.type].days)&&c(e,{x:t,z:n},a+.3+(s[e.type].r||0)))||this.s.builds.some(e=>c(e,{x:t,z:n},a+(_[e.type].half||_[e.type].r))))return!1}else if(this.s.builds.some(r=>r.type===`plot`&&c(r,{x:t,z:n},_.plot.half+_[e].r)))return!1;return _[e].sows&&(this.deep||o(t,n)<1.3||this.s.nodes.some(t=>t.type===_[e].sows&&i(t)<r+.45))?!1:i(this.s.player)<7&&(_[e].boat?!this.deep&&this.depth(t,n)>.25:this.world.height(t,n)>.05&&this.depth(t,n)<0)&&(this.deep?this.world.open(t,n):!this.home||Math.hypot(t,n)>4)&&this.s.gates.every(e=>i(e)>r+1.2)&&!this.s.nodes.some(e=>(e.ready||e.sown||e.type===`bush`)&&i(e)<r+(s[e.type].r||.2))&&!this.s.builds.some(t=>i(t)<r+_[t.type].r-(_[e].wall&&_[t.type].wall?.5:0))}place(e,t,n){if(this.s.dead||!this.count(e)||!this.canPlace(e,t,n))return!1;if(this.take(e,1),_[e].sows){let r={id:this.s.nextId++,type:_[e].sows,x:Math.round(t*100)/100,z:Math.round(n*100)/100,hits:c[0].hits,ready:!1,t:l*360,rot:Math.round(this.rand()*628)/100,s:Math.round((.85+this.rand()*.35)*100)/100,sown:!0};return this.s.nodes.push(r),this.emit(`build`,{x:t,z:n}),this.emit(`newtree`,{node:{...r}}),this.s.who===`tansy`&&this.charge(4),!0}return this.s.builds.push({id:this.s.nextId++,type:e,x:t,z:n,fuel:_[e].fuel||0,t:0,...(_[e].wall||_[e].hull)&&{hp:_[e].wall||_[e].hull},..._[e].slots&&{inv:Array(_[e].slots).fill(null)},...e===`plot`&&{soil:{leaf:55,chalk:55,ash:55},wet:40}}),this.emit(`build`,{x:t,z:n}),_[e].fire&&this.world.height(t,n)<1.2+this.season.tide&&this.emit(`say`,{text:M(`This is below the high tide line. The sea will put it out tonight.`)}),!0}find(e,t){return e===`beacon`?{id:0,x:0,z:0}:e===`folk`?this.here.find(e=>e.id===t)?.player:this.s[e].find(e=>e.id===t)}reach(e,t){return Et+(e===`gates`?.4:e===`beacon`?2.2:e===`nodes`?s[t.type].r||0:e===`builds`?_[t.type].r+(t.type===`plot`?.9:0):e===`mobs`?this.weapon().reach+(m[t.type].r||0):0)}weapon(e=this.s.player.hand?.id){let t=e&&U[e],n=this.s.player,r=this.s.who,i=r===`marl`&&this.high?1.25:r===`bricket`?this.high?1.5:this.low?.75:1:1;return{dmg:((t?t.dmg:this.knows(`brawler`)?24:8)*this.keeper.dmg*i*(this.knows(`heavy`)?1.2:1)*(t?.reach&&this.knows(`harpooner`)?1.25:1)*(this.gloomy&&this.knows(`undertow`)?1.4:1)*(n.hp<45&&this.knows(`laststand`)?1.33:1)*(n.rally>0?1.2:1)+(this.knows(`forged`)?8:0))*(this.s.cheat?.strong?20:1),reach:.4+(t?.reach||0)}}usable(e,t){return e===`folk`?!!t.ghost:e===`nodes`?t.ready&&(!s[t.type].night||this.night):e===`builds`&&bt(t)?this.wrecking?t.type===`plot`:function(e,t){return t.type===`plot`?!!ve(e,t):ye(e,t)?!0:!!t.weed||ue(t)||(t.crop?!t.sung:!!he(e))}(this,t):e===`builds`?this.wrecking||_[t.type].boat||_[t.type].fire||t.type===`bedroll`||t.type===`rack`&&(t.n?t.t>=tn:this.count(`meat`)+this.count(`fish`)>0)||t.hp<_[t.type].wall&&this.count(_[t.type].mend)>0||t.type===`chest`||t.type===`locker`||t.type===`pot`||t.type===`planter`&&(t.t>=540||this.count(`mulch`)>0):e!==`beacon`||this.s.beacon.stage<v.length}label(e,t){if(e===`folk`){let e=this.all.find(e=>e.id===t.id)?.name||``;return t.ghost?M(`Bring {x} back for {n} health`,{x:e,n:mt}):e}if(t.type===`vault`&&!this.night)return M(`Tide vault: the lock only opens at high tide`);if(e===`nodes`){let e=s[t.type];return`${M(e.verb)} ${N(t.type===`tree`?c[u(t)].name:e.name)}${e.tool&&!this.toolFor(e.tool)?` (${nn[e.tool]()[0]})`:``}`}return e===`mobs`?M(`Attack {x}`,{x:N(m[t.type].name)}):e===`gates`?this.deep?M(`Climb to the surface`):M(`Climb down into the Hollows`):e===`drops`?M(`Pick up {x}`,{x:N(U[t.item].name)}):e===`beacon`?this.s.beacon.stage<v.length?M(`Deliver to the beacon`):M(`The beacon is lit`):t.type===`mound`?xe(this,t):this.wrecking?M(`Take down {x}`,{x:N(U[t.type].name)}):t.type===`plot`?xe(this,t):_[t.type].wall?`${M(U[t.type].name)} ${Math.ceil(t.hp/_[t.type].wall*100)}%${t.hp<_[t.type].wall?`. ${M(`Repair with {x}`,{x:N(U[_[t.type].mend].name)})}`:``}`:_[t.type].boat?`${this.leaky(t)?M(`Repair with {x}`,{x:N(U.timber.name)}):M(`Board the skiff`)} (${Math.ceil(t.hp/_[t.type].hull*100)}%)`:t.type===`rack`?t.n?t.t>=tn?M(`Take the dried food`):M(`Drying: {n}%`,{n:Math.floor(t.t/tn*100)}):M(`Hang raw meat or fish`):_[t.type].fire?t.fuel>0?M(`Add fuel`):M(`Relight`):t.type===`bedroll`?M(`Sleep until dawn`):t.type===`planter`?t.t>=540?M(`Harvest berries`):this.count(`mulch`)?M(`Feed with mulch`):M(`Berries still growing`):t.type===`chest`||t.type===`locker`?M(`Open the {x}`,{x:N(U[t.type].name)}):t.type===`pot`?t.cook?t.cook.t>0?M(`Cooking: {n}s left`,{n:Math.ceil(t.cook.t)}):M(`Take the {x}`,{x:N(U[t.cook.id].name)}):M(`Open the stewpot`):M(U[t.type].name)}get wrecking(){return this.s.player.hand?.id===`mallet`}leaky(e){return e.hp<_[e.type].hull-50&&this.count(`timber`)>0}toolFor(e){let t=this.s.player;return t.hand&&U[t.hand.id].tool===e||t.inv.some(t=>t&&U[t.id].tool===e)}nearest(e=4){let t=this.s.player,n=null,r=e,i=(e,i)=>{for(let a of i){let i=L(a,t)-this.reach(e,a)+Et+(a.type===`plot`?1.6:0);i>=r||!this.usable(e,a)||a.cook?.t>0||t.lock&&_[a.type]?.boat||e===`nodes`&&s[a.type].tool&&!this.toolFor(s[a.type].tool)||(r=i,n={kind:e,id:a.id})}};return this.all.length>1&&(i(`folk`,this.here.map(e=>e.player).filter(e=>e.ghost)),n)||(i(`nodes`,this.s.nodes),i(`drops`,this.s.player.back?this.s.drops.filter(e=>!e.inv):this.s.drops),this.wrecking||i(`builds`,this.s.builds),this.home&&i(`beacon`,[{id:0,x:0,z:0}]),!n&&!t.lock&&i(`gates`,this.s.gates)),n}nearestMob(e=7){let t=this.s.player,n=null,r=e;for(let e of this.s.mobs){let i=L(e,t)+(e.type===`dampling`||e.angry>0?0:2);i<r&&(r=i,n={kind:`mobs`,id:e.id})}return n}target(e){this.s.dead||(this.s.player.intent=e,this.s.player.stuck=0,this.s.player.work?.kind!==`ability`&&(this.s.player.work=null))}begin(e,t){let n=this.s.player,r=e===`nodes`&&s[t.type].tool;if(r&&!(n.hand&&U[n.hand.id].tool===r)){let i=n.inv.findIndex(e=>e&&U[e.id].tool===r);if(i<0)return this.act(e,t);this.use(i)}n.face=Math.atan2(t.x-n.x,t.z-n.z);let i=n.hand&&U[n.hand.id],a=e===`mobs`?i?i.reach?`thrust`:`slash`:`punch`:e===`nodes`?r===`axe`?`chop`:r===`rod`?`use`:r?`mine`:`gather`:e===`drops`?`gather`:t.type===`plot`&&!this.wrecking&&ve(this,t)===`dig`?`mine`:t.type===`mound`&&(ue(t)||t.weed)?`gather`:`use`;return n.work={kind:e,t:y},this.emit(`action`,{clip:a}),!1}act(e,t){let n=this.s.player;if(e===`gates`)return this.travel(t),!0;if(e===`folk`)return this.bringBack(t);n.face=Math.atan2(t.x-n.x,t.z-n.z);let r=e===`mobs`&&n.hand&&U[n.hand.id].ammo;if(r){if(!this.count(r))return this.emit(`say`,{text:M(`Out of stones to throw.`)}),!0;this.take(r,1),this.emit(`shot`,{x:n.x,z:n.z,tx:t.x,tz:t.z})}if(e===`builds`&&this.wrecking)return this.dismantle(t);if(e===`mobs`){n.cool=r?.7:.27,this.emit(`swing`),this.hitMob(t,this.weapon().dmg*(en(t)&&this.knows(`gianthunter`)?1.25:1)),this.s.who===`bricket`&&(this.high&&this.knows(`leviathan`)&&this.heal(3),this.charge(3));let e=n.hand&&U[n.hand.id];return e?.leech&&this.heal(e.leech),e?.chill&&!en(t)&&(t.daze=e.chill),n.hand&&!U[n.hand.id].burn&&this.wear(`hand`),!1}if(e===`drops`){if(t.inv&&n.back)return this.emit(`say`,{text:M(`A loaded backpack has to go on your back. Take off the one you are wearing first.`)}),!0;if(this.s.drops.splice(this.s.drops.indexOf(t),1),t.inv)return this.don({id:t.item,n:1,inv:t.inv}),this.emit(`gain`,{id:t.item,n:1}),this.emit(`equip`),!0;let e=n.inv.indexOf(null);return t.dur&&e>=0?(n.inv[e]={id:t.item,n:1,dur:t.dur},this.emit(`gain`,{id:t.item,n:1})):this.give(t.item,t.n,n,t.fresh),!0}if(e===`nodes`){let e=s[t.type];if(!t.ready)return!0;if(e.tool){if(!(n.hand&&U[n.hand.id].tool===e.tool)){let t=n.inv.findIndex(t=>t&&U[t.id].tool===e.tool);if(t<0)return this.emit(`say`,{text:nn[e.tool]()[1]}),!0;this.use(t)}this.wear(`hand`)}if(e.way){let e=[`wood`,`reed`,`peat`,`timber`].find(e=>this.count(e));if(!e)return this.emit(`say`,{text:M(`Nothing to burn. Bring driftwood or reeds.`)}),!0;this.take(e,1),this.emit(`fuel`,{x:t.x,z:t.z})}if(n.cool=.25,t.hits-=e.tool&&this.s.who===`bricket`&&this.high?2:1,e.tool){let e=this.knows(`knack2`)?.2:this.knows(`knack`)?.1:0;e&&this.rand()<e&&(t.hits=0),this.s.who===`bricket`&&this.charge(2)}return this.emit(`hit`,{node:t.id,what:t.type,x:t.x,z:t.z}),t.hits>0?!1:(this.harvest(t),!0)}if(n.cool=.3,e===`builds`&&bt(t))return this.s.who===`tansy`&&this.charge(2),P(this,t);if(e===`beacon`)return this.deliver();if(_[t.type].fire){if(this.depth(t.x,t.z)>0)return this.emit(`say`,{text:M(`It is under water.`)}),!0;let e=_[t.type].max,n=[`wood`,`reed`,`timber`,`peat`,`ooze`].find(e=>this.count(e));n?t.fuel>e-20?this.emit(`say`,{text:M(`The fire is already well fed.`)}):(this.take(n,1),t.fuel=Math.min(e,t.fuel+U[n].fuel*(this.knows(`steadyflame`)?1.5:1)),this.emit(`fuel`,{x:t.x,z:t.z})):this.emit(`say`,{text:M(`Nothing to burn. Bring driftwood or reeds.`)})}else if(t.type===`planter`&&t.t>=540)t.t=0,this.give(`berry`,5,t);else if(t.type===`planter`&&this.count(`mulch`))this.take(`mulch`,1),t.t+=144,this.emit(`fuel`,{x:t.x,z:t.z});else if(t.type===`pot`&&t.cook&&t.cook.t<=0)this.collect(t);else if(_[t.type].boat){if(!this.leaky(t))return this.board(t);this.take(`timber`,1),t.hp=Math.min(_[t.type].hull,t.hp+60),this.emit(`fuel`,{x:t.x,z:t.z})}else if(_[t.type].wall)this.take(_[t.type].mend,1),t.hp=Math.min(_[t.type].wall,t.hp+45),this.emit(`fuel`,{x:t.x,z:t.z});else if(t.type===`rack`){if(t.n)this.give(`jerky`,t.n,t),t.n=0;else{let e=3;for(let t of[`meat`,`fish`]){let n=Math.min(e,this.count(t));this.take(t,n),e-=n}t.n=3-e,t.t=0,this.emit(`equip`)}}else _[t.type].slots?this.emit(`open`,{id:t.id}):t.type===`bedroll`&&this.sleep(t);return!0}dismantle(e){let t=this.s,n=i.find(t=>t.id===e.type).need;t.builds.splice(t.builds.indexOf(e),1),e.type===`plot`&&(t.builds=t.builds.filter(t=>t.plot!==e.id));for(let t of e.inv||[])t&&this.drop(t.id,t.n,e.x,e.z,t.dur,t.fresh);e.cook&&this.drop(e.cook.id,1,e.x,e.z,0,e.cook.fresh),e.n&&this.drop(`jerky`,e.n,e.x,e.z,0,1);for(let t in n)n[t]>1&&this.give(t,Math.floor(n[t]/2),e);return this.wear(`hand`),this.s.player.cool=.4,this.emit(`hit`,{what:`wreck`,x:e.x,z:e.z}),!0}revive(){let e=this.s,t=e.player,n=Object.keys(e.layers).find(t=>e.layers[t].builds.some(e=>e.type===`bell`)),r=e.builds.some(e=>e.type===`bell`);if(!r&&!n)return!1;this.moor(),this.spill(),r||this.swapLayer(n,()=>{let t=e.builds.find(e=>e.type===`bell`);return{x:t.x,z:t.z}});let i=e.builds.find(e=>e.type===`bell`);return e.builds.splice(e.builds.indexOf(i),1),Object.assign(t,{x:i.x,z:i.z}),this.stand(t),e.hazards=[],e.mobs=e.mobs.filter(e=>en(e)||L(e,t)>9),this.emit(`revive`,{x:t.x,z:t.z}),this.emit(`say`,{text:M(`The tide bell cracks, and you wake beside it. Your pack lies where you fell.`)}),!0}deliver(){let e=this.s.beacon,t=v[e.stage];if(!t)return!0;let n=!1;for(let r in t.need){let i=Math.min(t.need[r]-(e.have[r]||0),this.count(r));i>0&&(this.take(r,i),e.have[r]=(e.have[r]||0)+i,n=!0)}return Object.keys(t.need).every(n=>(e.have[n]||0)>=t.need[n])?(e.stage++,e.have={},this.emit(`stage`,{stage:e.stage}),this.each(()=>this.earn(1,M(`The beacon grows.`))),e.stage===v.length?(this.s.won=!0,this.emit(`win`)):this.emit(`say`,{text:M(`Done. Next: {x}.`,{x:N(v[e.stage].name)})})):n?this.emit(`fuel`,{x:0,z:0}):this.emit(`say`,{text:M(`The beacon needs {x}.`,{x:Object.entries(t.need).filter(([t,n])=>(e.have[t]||0)<n).map(([t,n])=>`${n-(e.have[t]||0)} ${N(U[t].name)}`).join(`, `)})}),!0}sleep(e){let t=this.s.player;if(!this.night)return this.emit(`say`,{text:M(`It is too bright to sleep. Wait for night.`)});if(!this.lit(e))return this.emit(`say`,{text:M(`Not in the dark. Put a light beside the bedroll.`)});if(this.s.mobs.some(e=>en(e)))return this.emit(`say`,{text:M(`Not with that thing out there.`)});if(t.abed||(t.abed=!0,this.living.some(e=>!e.player.abed)&&this.tell(()=>M(`{n} of {m} in bed. The night passes once everyone is.`,{n:this.living.filter(e=>e.player.abed).length,m:this.living.length}))),this.living.some(e=>!e.player.abed))return;let n=(1.02-this.phase)*360;this.s.time+=n;for(let e of this.living)this.as(e,()=>{let e=this.s.player;e.abed=!1,e.hunger=on(e.hunger-25),this.heal(35),e.nerve=on(e.nerve+45),e.warmth=on(e.warmth+40,0,100),e.wet=0});this.eachLayer(()=>this.nightPasses(n)),this.emit(`sleep`),this.emit(`newday`,{day:this.day}),this.each(()=>this.earn(1,M(`You made it to morning.`)))}nightPasses(e){this.rot(e);for(let t of this.s.builds)t.type!==`mound`&&(t.t+=e),t.fuel=Math.max(0,t.fuel-e);et(this,e);for(let t of this.s.nodes)this.regrow(t,e,!1)&&this.emit(`node`,{node:t.id});this.s.mobs=this.s.mobs.filter(e=>e.type!==`dampling`)}hitMob(e,t){if(e.mode===`under`)return;e.hp-=t,e.hurt=.25,e.angry=14,en(e)||(e.wind=0);let n=this.s.player,r=Math.max(.1,L(e,n));if(en(e)||this.push(e,(e.x-n.x)/r*.45,(e.z-n.z)/r*.45),e.type===`tuskback`)for(let t of this.s.mobs)t.type===`tuskback`&&L(t,e)<10&&(t.angry=14);if(e.type===`echo`&&e.hp<=0&&(n.nerve=on(n.nerve+18)),this.emit(`strike`,{x:e.x,z:e.z}),e.hp<=0){this.s.mobs.splice(this.s.mobs.indexOf(e),1);for(let t in m[e.type].loot)this.drop(t,m[e.type].loot[t],e.x,e.z);this.emit(`die`,{x:e.x,z:e.z,what:e.type,id:e.id}),this.knows(`nightshade`)&&this.heal(10),en(e)&&(this.s.felled=(this.s.felled||0)+1,this.s.hazards=[],this.s.mobs=this.s.mobs.filter(e=>e.type!==`sprig`),this.each(()=>this.earn(2,M(`{x} falls.`,{x:M(m[e.type].name)}))))}}hurt(e,t,n){let r=this.s.player;if(this.s.cheat?.god||this.s.dead||r.safe>0)return;r.abed=!1;let i=t===`mob`&&r.body&&U[r.body.id].armor||0;i&&this.wear(`body`,e),r.hp-=e*(1-i)*(t===`mob`&&this.knows(`thick`)?.8:1)*(t===`mob`&&this.gloomy&&this.knows(`ballast`)?.75:1),t===`mob`&&(this.emit(`ouch`),this.s.who===`tansy`&&this.charge(-6),n&&this.knows(`thorns`)&&this.hitMob(n,15)),r.hp<=0&&!this.revive()&&(r.hp=0,this.s.dead=!0,r.intent=null,this.over?(this.ended=!0,this.emit(`dead`,{why:t,day:this.day+1})):this.fall(t))}spawn(e,t,n){let r={id:this.s.nextId++,type:e,x:t,z:n,hx:t,hz:n,hp:m[e].hp,face:0,angry:0,wind:0,cool:0,hurt:0,wt:0,wx:t,wz:n};return this.s.mobs.push(r),r}spawnWild(e){let t=m[e].home,n=null;for(let r=0;r<(t?40:1)&&(n=ft(this.world,this.rand,m[e].zone),!(!t||n&&this.world.biome(n.x,n.z)===t));r++)n=null;let r=m[e].swim;n&&this.here.every(e=>L(n,e.player)>18)&&(r||!(this.depth(n.x,n.z)>.3))&&this.spawn(e,n.x,n.z)}push(e,t,n){(!this.deep||this.world.open(e.x+t,e.z+n))&&this.world.height(e.x+t,e.z+n)>-.9&&(e.x+=t,e.z+=n)}move(e,t,n,r,i){let a=e.x+t,o=e.z+n,c=e===this.s.player&&e.boat;c&&(r=.8);let l=(e,t)=>{let n=Math.hypot(a-e.x,o-e.z),i=r+t;n<i&&n>1e-4&&(a=e.x+(a-e.x)/n*i,o=e.z+(o-e.z)/n*i)};for(let e of this.near(a,o))(e.ready||e.type===`waylamp`)&&s[e.type].r&&Math.abs(e.x-a)<3&&Math.abs(e.z-o)<3&&l(e,s[e.type].r);for(let t of this.s.builds)_[t.type].r&&!(_[t.type].door&&e===this.s.player)&&l(t,_[t.type].r);this.home&&l({x:0,z:0},2.1);let u=(t,n)=>{if(this.deep&&!this.world.open(t,n))return!1;if(c)return this.depth(t,n)>.25;let r=this.depth(t,n);return r<i||r<=this.depth(e.x,e.z)},d=e.x,f=e.z;return u(a,o)?(e.x=a,e.z=o):u(a,f)?e.x=a:u(d,o)&&(e.z=o),Math.hypot(e.x-d,e.z-f)}step(e,t={}){let n=this.s;if(this.over)return;let r=this.day,i=this.night,a=this.season;n.time+=e,this.day>r&&(this.emit(`newday`,{day:this.day}),this.each(()=>this.earn(1,M(`You made it to morning.`))),this.season!==a&&this.emit(`season`,{name:this.season.name})),this.night&&!i&&this.tell(()=>M(`High tide. Stay near a light: something is climbing out of the water.`)),this.day===1&&r===0&&this.tell(()=>M(`You hear the sea breathing under the hills. There must be a way down.`));let o=this.night&&!i&&this.day%6==5&&this.pick(this.living.filter(e=>e.layer===`top`));o&&this.as(o,()=>{n.mobs.some(en)||this.wakeBoss()}),this.stepWeather(e),this.each(r=>{let i=r===this.me?t:r.input;n.dead?this.drift(e,i):this.stepPlayer(e,i)}),this.over||this.eachLayer(()=>{this.stepWorld(e),this.stepHazards(e),this.over||this.stepMobs(e)})}wakeBoss(e=this.season.boss,t=!1){let n=this.s,r=n.player,i=m[e],a=null;if(!i)return null;for(let t=0;t<500&&!a;t++){let t=this.rand()*6.28,n=e===`tangle`?8+this.rand()*8:18+this.rand()*30,i=r.x+Math.cos(t)*n,o=r.z+Math.sin(t)*n,s=this.depth(i,o);(e===`squall`?n<26:e===`tangle`?s<-.4&&Math.hypot(i,o)>5:s>.2&&s<1.6)&&(a={x:i,z:o})}if(!a&&t&&(a={x:r.x+14,z:r.z}),!a)return null;let o=this.spawn(e,a.x,a.z);return o.born=this.day,o.hp+=Math.min(3,Math.floor(this.day/6))*120,o.hp*=1+.5*(this.all.length-1),o.next=2.5,o.n=0,e===`squall`&&(n.rain=1,n.rainT=360*.35),this.emit(`boss`,a),this.tell(()=>M(i.text)),o}mark(e,t,n,r,i,a){this.s.hazards.push({id:this.s.nextId++,type:e,x:t,z:n,r,t:i,total:i,dmg:a})}stepHazards(e){let t=this.s;for(let n of[...t.hazards])if(!((n.t-=e)>0)){t.hazards.splice(t.hazards.indexOf(n),1),this.emit(`blast`,{what:n.type,x:n.x,z:n.z,r:n.r});for(let e of this.here)!e.dead&&L(n,e.player)<n.r+.2&&this.as(e,()=>{let e=t.player;this.hurt(n.dmg,`mob`),n.type===`ice`&&(e.chill=3,e.warmth=on(e.warmth-14)),n.type===`bolt`&&(e.wet=on(e.wet+10))})}}stepBoss(e,t,n){let r=this.s,i=r.player,a=m[e.type],o=(n,r,i)=>{let a=Math.max(.01,Math.hypot(n,r));e.x+=n/a*Math.min(a,i*t),e.z+=r/a*Math.min(a,i*t),e.moving=!0};if(e.next=(e.next??2.5)-t,e.n??=0,e.moving=!1,e.type===`squall`)return e.mode||=`circle`,e.ang=(e.ang??Math.atan2(e.z-i.z,e.x-i.x))+t*.75,e.mode===`circle`?(o(i.x+Math.cos(e.ang)*7.5-e.x,i.z+Math.sin(e.ang)*7.5-e.z,n>16?a.speed*1.8:a.speed),e.face=Math.atan2(i.x-e.x,i.z-e.z),e.next<=0&&n<16&&(++e.n%4==0?(e.mode=`wind`,e.wind=a.windup,this.emit(`windup`,{x:e.x,z:e.z})):(this.mark(`bolt`,i.x,i.z,1.7,.95,24),e.next=1.9))):e.mode===`wind`?(e.face=Math.atan2(i.x-e.x,i.z-e.z),(e.wind-=t)<=0&&(e.wind=0,e.mode=`dash`,e.next=.85,e.struck=!1)):e.mode===`dash`?(e.x+=Math.sin(e.face)*14*t,e.z+=Math.cos(e.face)*14*t,e.moving=!0,!e.struck&&n<a.range&&(e.struck=!0,this.hurt(a.dmg,`mob`)),e.next<=0&&(e.mode=`rest`,e.next=3,this.emit(`blast`,{what:`crash`,x:e.x,z:e.z,r:2}))):e.next<=0&&(e.mode=`circle`,e.ang=Math.atan2(e.z-i.z,e.x-i.x),e.next=1.2),!0;if(e.type===`rimebell`){n<6&&(i.warmth=on(i.warmth-t*2.4*(1-(i.body&&U[i.body.id].warm||0))));for(let n of r.builds)n.fuel>0&&L(n,e)<8&&(n.fuel=Math.max(0,n.fuel-t*22),n.fuel||this.emit(`fireout`,{x:n.x,z:n.z}));if(e.next<=0&&n<18&&!(e.wind>0)){e.next=5.5,this.emit(`chime`,{x:e.x,z:e.z}),this.mark(`ice`,i.x,i.z,1.9,1.1,18);for(let e=0;e<4;e++){let t=e*1.57+this.rand(),n=3+this.rand()*1.5;this.mark(`ice`,i.x+Math.cos(t)*n,i.z+Math.sin(t)*n,1.4,1.3+e*.12,18)}}return!1}if(e.type===`tangle`){if(e.face=Math.atan2(i.x-e.x,i.z-e.z),e.call=(e.call??6)-t,e.mode===`under`){if(e.next<=0){e.mode=`up`,e.next=1.4;for(let t=0;t<80;t++){let t=this.rand()*6.28,n=i.x+Math.cos(t)*7,r=i.z+Math.sin(t)*7;if(this.depth(n,r)<-.2&&Math.hypot(n,r)>4){e.x=n,e.z=r;break}}this.emit(`blast`,{what:`root`,x:e.x,z:e.z,r:2})}return!0}if(e.wind>0)return(e.wind-=t)<=0&&(e.wind=0,e.cool=1.4,n<a.range+.5&&this.hurt(a.dmg,`mob`)),!0;if(n>17)return e.mode=`under`,e.next=1.5,!0;if(n<a.range&&!e.cool)return e.wind=a.windup,this.emit(`windup`,{x:e.x,z:e.z}),!0;if(e.next<=0){e.next=2.7;let t=(i.x-e.x)/Math.max(.1,n),r=(i.z-e.z)/Math.max(.1,n);for(let i=2.4,a=0;i<n+2.6;i+=1.9,a++)this.mark(`root`,e.x+t*i,e.z+r*i,1.25,.75+a*.13,22)}if(e.call<=0){e.call=11;for(let t=r.mobs.filter(e=>e.type===`sprig`).length;t<3;t++){let t=this.rand()*6.28;this.spawn(`sprig`,e.x+Math.cos(t)*2.4,e.z+Math.sin(t)*2.4)}}return!0}return!1}stepWeather(e){let t=this.s,n=()=>this.season.id===`frost`?0:t.rain,r=n(),i=this.living.filter(e=>e.layer!==`deep`);t.rainT-=e,t.rainT<=0&&(t.rain=+(!t.rain&&this.rand()<this.season.rain),t.rainT=360*(t.rain?.15+this.rand()*.25:.2+this.rand()*.3)),n()&&!r&&this.each(()=>{this.deep||this.emit(`say`,{text:M(`It starts to rain. A fire or an oilskin will keep you dry.`)})}),i.length&&n()&&this.season.id===`gale`&&(t.boltT=(t.boltT??12)-e)<=0&&this.as(this.pick(i),()=>{let e=t.player,n=t.builds.find(t=>t.type===`mast`&&L(t,e)<16);t.boltT=10+this.rand()*16,n?this.emit(`blast`,{what:`bolt`,x:n.x,z:n.z,r:1}):this.mark(`bolt`,e.x+this.rand()*8-4,e.z+this.rand()*8-4,1.7,1.3,16)}),!n()&&r&&this.each(()=>{this.deep||this.emit(`say`,{text:M(`The rain stops.`)})})}pace(e){let t=this.s.player,n=t.body&&U[t.body.id],r=!this.deep&&Math.hypot(t.x,t.z)>10&&this.world.height(t.x,t.z)>1.3?j[this.world.biome(t.x,t.z)]:{},i=this.knows(`sealegs`),a=!t.boat&&e<.1&&this.world.road?.(t.x,t.z)<1.7;return(t.boat?8.6:5.2)*(t.boat?1:a?1.3:r.slow||1)*(t.chill>0?.55:1)*(n?.fast||1)*(this.knows(`lightfoot`)?1.1:1)*(this.s.who===`tansy`&&this.high?1.15:1)*(this.s.cheat?.fast?2.2:1)*(e>(i?.9:.15)?Math.max(.42,1-e*.55):1)*(t.hunger<=0?.8:1)}stepPlayer(e,t){let n=this.s.player,r=n.boat?0:this.depth(n.x,n.z),i=n.body&&U[n.body.id];n.cool=Math.max(0,n.cool-e),n.ability=Math.max(0,(n.ability||0)-e*(this.s.who===`marl`&&this.low?.5:1)),n.rally=Math.max(0,(n.rally||0)-e),this.stepGauge(e,r),n.chill=Math.max(0,(n.chill||0)-e),n.safe=Math.max(0,(n.safe||0)-e),t.act||(n.lock=!1),n.abed&&!this.night&&(n.abed=!1);let a=n.work?.kind===`ability`;a&&(n.work.t-=e)<=0&&(n.work=null,this.fireAbility());let o=!this.deep&&Math.hypot(n.x,n.z)>10&&this.world.height(n.x,n.z)>1.3?j[this.world.biome(n.x,n.z)]:{},s=this.knows(`sealegs`),c=this.pace(r),l=t.x||0,u=t.z||0,d=Math.hypot(l,u);if(n.moving=!1,a)l=u=0;else if(d>.01)n.intent=n.work=null,n.abed=!1,l/=d,u/=d;else if(!n.intent&&n.cool<=0&&(t.attack?n.intent=this.nearestMob():t.act&&!(n.boat&&!n.lock&&this.shore())&&(n.intent=this.nearest())),n.intent){let t=n.intent,r=t.kind===`ground`?t:this.find(t.kind,t.id);if(!r||t.kind!==`ground`&&!this.usable(t.kind,r))n.intent=n.work=null;else{let i=L(r,n);n.work?(l=u=0,(n.work.t-=e)<=0&&(n.work=null,i<=this.reach(t.kind,r)+.9&&this.act(t.kind,r)&&(n.intent=null))):i<=(t.kind===`ground`?.2:this.reach(t.kind,r))?((t.kind===`ground`||n.cool<=0&&this.begin(t.kind,r))&&(n.intent=null),l=u=0):(l=(r.x-n.x)/i,u=(r.z-n.z)/i)}}if(l||u){let t=this.move(n,l*c*e,u*c*e,.35,s?1.5:1.05);n.moving=!0,n.face=Math.atan2(l,u),n.boat&&(n.bump=t<c*e*.45?(n.bump||0)+e:0,n.bump>.35&&(n.bump=0,this.shore(2.4))),n.stuck=n.intent&&t<c*e*.3?n.stuck+e:0,n.stuck>.7&&(n.intent=null,n.stuck=0)}if(n.boat&&(this.stepBoat(e),this.s.dead))return;let f=!n.boat&&r>.05&&[n.hand,...n.inv].find(e=>e&&U[e.id].water&&e.dur<U[e.id].dur);f&&(f.dur=U[f.id].dur,this.emit(`splash`,{x:n.x,z:n.z}),this.emit(`say`,{text:M(`The watering can is full.`)}));let p=this.s.builds.find(e=>_[e.type].fire&&e.fuel>0&&L(e,n)<5)||(this.near(n.x,n.z),this.ways.find(e=>!e.ready&&L(e,n)<5)),m=i?.dry||0;n.wet=on(r>.15?n.wet+14*e*(1-m*.5):n.wet+e*((this.raining?2*(1-m):-1.4*this.keeper.dry)-(p?7:0)));let h=((1-this.daylight)*.34+(this.deep?0:this.season.cold)+n.wet/100*.45)*(1-(i?.warm||0))*(this.knows(`warmcore`)?.67:1);n.warmth=on(n.warmth+e*(p?3.5:.35-h+(n.hand&&U[n.hand.id].warms||0)));let g=this.deep||this.raining?0:Math.max(this.season.heat||0,this.season.id===`frost`?0:o.heat||0)*this.daylight,v=g&&this.near(n.x,n.z).some(e=>e.type===`tree`&&e.ready&&L(e,n)<2.6),y=n.heat;n.heat=on(n.heat+e*(r>.15||n.wet>40?-4:v||!g?-1.5:g*(1-(i?.shade||0))*(i?.warm?1.5:1)+(p?.4:0))),y<70&&n.heat>=70&&this.emit(`say`,{text:M(`The heat is getting to you. Find shade under a tree, or wade into the sea.`)}),(i?.warm||i?.shade&&g)&&this.wear(`body`,e),n.hand&&U[n.hand.id].burn&&this.wear(`hand`,e*(this.raining?1.5:1)*(this.knows(`longwick`)?.5:1)),n.hunger=on(n.hunger-e*.21*this.keeper.hunger*(this.knows(`lunch`)?.75:1)),this.s.cheat?.god&&(n.hp=this.keeper.hp,n.hunger=n.warmth=n.nerve=100,n.wet=n.heat=0),n.heat>=100&&this.hurt(1.1*e,`heat`),n.hunger<=0&&this.hurt(.7*e,`hunger`),n.warmth<=0&&this.hurt(1.1*e,`cold`),r>(s?1.6:1.2)&&this.hurt(3*e,`sea`),n.hunger>60&&n.warmth>40&&this.heal(.12*e);let b=(this.keeper.nerve||1)*(this.s.who===`tansy`&&this.low?1.5:1)*(this.knows(`calm`)?.5:1),x=Math.min(2,this.s.mobs.filter(e=>(e.type===`dampling`&&!this.knows(`kin`)||en(e))&&L(e,n)<9).length),S=p?this.knows(`nightwatch`)?1:.5:this.lit(n)?.12:this.daylight>.6?.07:-.26*b;if(this.stepDark(e),this.s.dead)return;let C=n.nerve;n.nerve=on(n.nerve+e*(S-x*.3*b-(n.wet>60?.08:0))),C>=25&&n.nerve<25&&this.emit(`say`,{text:M(`Your nerve is going. The light looks smaller, and the sea has noticed.`)})}stepWorld(e){let t=this.s,n=this.season.regrow,r=this.here;this.rot(e);for(let i of t.nodes)(!i.ready||i.t>0)&&this.regrow(i,e*n,r)&&this.emit(`node`,{node:i.id});et(this,e);for(let r of t.builds)bt(r)||(r.t+=e*(r.type===`planter`?n:r.type===`rack`&&this.raining?0:1),this.stepPot(r,e),r.fuel>0&&(r.fuel-=e*(this.raining?1.35:1),this.depth(r.x,r.z)>.12&&(r.fuel=0),r.fuel<=0&&(r.fuel=0,this.emit(`fireout`,{x:r.x,z:r.z}))));if(this.home){for(let e of t.ruins||[])if(!e.found&&r.some(t=>L(e,t.player)<10)){e.found=!0;for(let t of r)L(e,t.player)<10&&this.as(t,()=>this.emit(`say`,{text:M(`An old court, older than the beacon. Its vault is locked until high tide.`)}))}}if(t.spawnT-=e,t.spawnT<=0){t.spawnT=5;let e=this.pick(r.filter(e=>e===this.actor?!t.dead:!e.dead));e&&this.as(e,()=>{let e=t.player;if(this.night&&t.mobs.filter(e=>e.type===`dampling`).length<Math.min(8,1+Math.floor(this.day*.6))+ +(this.season.id===`gale`)+(e.nerve<25?2:0)+(r.length-1)*2)for(let t=0;t<24;t++){let t=this.rand()*6.28,n=11+this.rand()*26,r=e.x+Math.cos(t)*n,i=e.z+Math.sin(t)*n,a=this.depth(r,i);if(a>.1&&a<1.2&&(!this.deep||this.world.open(r,i))){this.spawn(`dampling`,r,i),this.emit(`rise`,{x:r,z:i});break}}if(e.nerve<25&&t.mobs.filter(e=>e.type===`echo`).length<3){let t=this.rand()*6.28,n=e.x+Math.cos(t)*9,r=e.z+Math.sin(t)*9;(!this.deep||this.world.open(n,r))&&(this.spawn(`echo`,n,r).of=this.actor.id,this.emit(`say`,{text:M(`Something that is not there is walking toward you.`)}))}for(let e of an[t.layer])(this.deep||!this.night)&&this.rand()<.08&&t.mobs.filter(t=>t.type===e).length<this.cap(e)&&this.spawnWild(e)})}}batter(e,t,n){let r=this.s.builds.find(t=>t.hp>0&&_[t.type].wall&&L(t,e)<n);r&&(r.hp-=t)<=0&&(this.s.builds.splice(this.s.builds.indexOf(r),1),this.emit(`hit`,{what:`wreck`,x:r.x,z:r.z}),this.tell(()=>M(`Something broke through your wall.`)))}stepMobs(e){let t=this.s,n=t.layer,r=new Map,i=e=>e===this.actor?!t.dead:!e.dead,a=this.here;for(let o of[...t.mobs]){if(this.over||t.layer!==n)return;if(!t.mobs.includes(o))continue;let s=null,c=1e9;for(let e of a)if(i(e)&&(e===this.actor?t.layer:e.layer)===n){let t=e.id===o.of?-1:L(o,e.player);t<c&&(c=t,s=e)}s?this.as(s,()=>{r.has(s)||r.set(s,this.lights()),this.stepMob(o,e,r.get(s))}):o.moving=!1}}stepMob(e,t,n){let r=this.s,i=r.player,a=m[e.type],o=L(e,i);if(o>60&&!a.boss&&![`dampling`,`echo`,`sprig`].includes(e.type)){e.moving=!1;return}let s=0,c=0,l=a.speed;if(e.cool=Math.max(0,e.cool-t),e.hurt=Math.max(0,e.hurt-t),e.angry=Math.max(0,e.angry-t),e.daze>0){e.daze-=t,e.moving=!1;return}let u=!1;if(e.type===`dampling`){if(!this.night){e.fade=(e.fade||0)+t,e.fade>2.5&&r.mobs.splice(r.mobs.indexOf(e),1);return}let a=n.find(t=>L(t,e)<t.r+.3);if(a){let t=Math.max(.1,L(a,e));s=(e.x-a.x)/t,c=(e.z-a.z)/t,e.wind=0}else if(this.knows(`kin`)&&!(e.angry>0)){e.wind=0,e.moving=!1;return}else n.some(e=>L(e,i)<e.r)?o>13&&(s=(i.x-e.x)/o,c=(i.z-e.z)/o,l*=.5):u=o<40}else if(en(e)){if(this.day>e.born&&this.daylight>.5){e.fade||this.tell(()=>M(`{x} leaves with the dawn.`,{x:M(m[e.type].name)})),e.fade=(e.fade||0)+t,e.fade>3&&r.mobs.splice(r.mobs.indexOf(e),1);return}if(this.stepBoss(e,t,o))return;u=!0}else if(e.type===`echo`){if(i.nerve>35){e.fade=(e.fade||0)+t,e.moving=!1,e.fade>1.5&&r.mobs.splice(r.mobs.indexOf(e),1);return}u=!0}else if(e.type===`sprig`){if(!r.mobs.some(en)){e.fade=(e.fade||0)+t,e.fade>2&&r.mobs.splice(r.mobs.indexOf(e),1);return}u=!0}else if(e.type===`lurk`){if(!e.awake&&(o<3||e.angry>0)&&(e.awake=!0,e.cool=.5,this.emit(`wake`,{x:e.x,z:e.z})),e.awake&&o>13&&(e.awake=!1),!e.awake){e.moving=!1;return}u=!0}else if(a.swim){let n=o<15&&(i.boat||this.depth(i.x,i.z)>.5),s=(t,n)=>{this.depth(t,n)>.5&&(e.x=t,e.z=n,e.moving=!0)};if(e.moving=!1,e.wind>0)(e.wind-=t)<=0&&(e.wind=0,e.cool=3.2,o<a.range+.6&&(i.boat&&!r.cheat?.god?(i.boat.hp-=a.dmg,this.emit(`ouch`),this.emit(`hit`,{what:`wreck`,x:i.x,z:i.z})):this.hurt(a.dmg,`mob`)));else if(n&&o<a.range&&!e.cool)e.wind=.6,this.emit(`windup`,{x:e.x,z:e.z});else{e.wt-=t,e.wt<=0&&(e.wt=3+this.rand()*4,e.turn=this.rand()*6.28);let r=n?Math.atan2(i.x-e.x,i.z-e.z)+(e.cool?1.9:0):e.turn||0,o=a.speed*(n?1:.35);e.face=r;let c=e.x+Math.sin(r)*o*t,l=e.z+Math.cos(r)*o*t;Math.hypot(c,l)<this.edge-1&&s(c,l),e.moving||(e.wt=Math.min(e.wt,.2))}return}else if(e.type===`warden`){let t=Math.hypot(e.x-e.hx,e.z-e.hz),n=e.awake;if(t>13&&(e.angry=0),e.awake=t<13&&!e.back&&(e.angry>0||this.night&&o<7),e.awake&&!n&&this.emit(`wake`,{x:e.x,z:e.z}),e.awake)u=!0;else{if(e.back=t>.8,e.wind=0,!e.back){e.moving=!1;return}s=(e.hx-e.x)/t,c=(e.hz-e.z)/t,l*=.7}}else e.type===`mudmaw`?u=o<6||e.angry>0&&o<14:e.type===`flit`?!(u=o<15&&n.some(e=>e.kind===`torch`&&L(e,i)<1))&&e.angry>10&&(s=(e.x-i.x)/Math.max(.1,o),c=(e.z-i.z)/Math.max(.1,o)):e.type===`scuttler`||e.type===`strider`?(o<4.5&&!this.knows(`softstep`)||e.angry>10)&&(s=(e.x-i.x)/o,c=(e.z-i.z)/o):u=e.angry>0&&o<20;if(u)e.wind>0?(e.wind-=t,e.wind<=0&&(e.cool=1.3,o<a.range+.5&&(this.hurt(a.dmg,`mob`,e),e.type===`flit`&&i.hand&&U[i.hand.id].burn&&!U[i.hand.id].cold&&this.wear(`hand`,9)))):o<a.range?e.cool||(e.wind=a.windup||.5,this.emit(`windup`,{x:e.x,z:e.z})):(s=(i.x-e.x)/o,c=(i.z-e.z)/o),e.face=Math.atan2(i.x-e.x,i.z-e.z);else if(!s&&!c&&e.type!==`dampling`){e.wind=0,e.wt-=t,e.wt<=0&&(e.wt=3+this.rand()*6,e.wx=e.hx+(this.rand()-.5)*12,e.wz=e.hz+(this.rand()-.5)*12);let n=Math.hypot(e.wx-e.x,e.wz-e.z);n>.5&&(s=(e.wx-e.x)/n,c=(e.wz-e.z)/n,l*=.3)}if(e.moving=!!(s||c),e.moving&&en(e))e.x+=s*l*t,e.z+=c*l*t,this.batter(e,90*t,a.r+.6);else if(e.type===`echo`)e.x+=s*l*t,e.z+=c*l*t;else if(e.moving){let n=this.move(e,s*l*t,c*l*t,.45,e.type===`dampling`||e.type===`flit`?3:.7);u&&n<l*t*.6&&this.batter(e,a.dmg*t*.8,1.15),u||(e.face=Math.atan2(s,c))}}},fn=1e3,pn=1001,mn=1002,hn=1003,gn=1004,_n=1005,vn=1006,yn=1007,bn=1008,xn=1009,Sn=1010,Cn=1011,wn=1012,Tn=1013,En=1014,er=1015,tr=1016,nr=1017,rr=1018,ir=1020,ar=35902,or=35899,sr=1021,cr=1022,lr=1023,ur=1026,dr=1027,fr=1028,pr=1029,mr=1030,hr=1031,gr=1033,_r=33776,vr=33777,yr=33778,br=33779,xr=35840,Sr=35841,Cr=35842,wr=35843,Tr=36196,Er=37492,ei=37496,ti=37488,ni=37489,ri=37490,ii=37491,ai=37808,oi=37809,si=37810,ci=37811,li=37812,ui=37813,di=37814,fi=37815,pi=37816,mi=37817,hi=37818,gi=37819,_i=37820,vi=37821,yi=36492,bi=36494,xi=36495,Si=36283,Ci=36284,wi=36285,Ti=36286,Ei=2300,ea=2301,ta=2302,na=2303,ra=2400,ia=2401,aa=2402,oa=3200,sa=`srgb`,ca=`srgb-linear`,la=`linear`,ua=`srgb`,da=7680,fa=35044,pa=2e3;function ma(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ha={};function ga(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function _a(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=_a(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=_a(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function va(...e){let t=e.join(` `);t in ha||(ha[t]=!0,R(...e))}var ya={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ba=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},xa=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Sa=1234567,Ca=Math.PI/180,wa=180/Math.PI;function Ta(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(xa[e&255]+xa[e>>8&255]+xa[e>>16&255]+xa[e>>24&255]+`-`+xa[t&255]+xa[t>>8&255]+`-`+xa[t>>16&15|64]+xa[t>>24&255]+`-`+xa[n&63|128]+xa[n>>8&255]+`-`+xa[n>>16&255]+xa[n>>24&255]+xa[r&255]+xa[r>>8&255]+xa[r>>16&255]+xa[r>>24&255]).toLowerCase()}function Ea(e,t,n){return Math.max(t,Math.min(n,e))}function eo(e,t){return(e%t+t)%t}function to(e,t,n){return(1-n)*e+n*t}function no(e){return 2**Math.floor(Math.log2(e))}function ro(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function io(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ro(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ao(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ro(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var oo={DEG2RAD:Ca,RAD2DEG:wa,generateUUID:Ta,clamp:Ea,euclideanModulo:eo,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:to,damp:function(e,t,n,r){return to(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(eo(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Sa=e);let t=Sa+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Ca},radToDeg:function(e){return e*wa},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:no,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ao,denormalize:io},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ea(this.x,e.x,t.x),this.y=Ea(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ea(this.x,e,t),this.y=Ea(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ea(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ea(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},so=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ea(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lo.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ea(this.x,e.x,t.x),this.y=Ea(this.y,e.y,t.y),this.z=Ea(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ea(this.x,e,t),this.y=Ea(this.y,e,t),this.z=Ea(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ea(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return co.copy(this).projectOnVector(e),this.sub(co)}reflect(e){return this.sub(co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ea(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},co=new V,lo=new so,uo=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return va(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(fo.makeScale(e,t)),this}rotate(e){return va(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(fo.makeRotation(-e)),this}translate(e,t){return va(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(fo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fo=new uo,po=new uo().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mo=new uo().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ho=function(){let e={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=go(e.r),e.g=go(e.g),e.b=go(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=_o(e.r),e.g=_o(e.g),e.b=_o(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?la:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ca]:{primaries:t,whitePoint:r,transfer:la,toXYZ:po,fromXYZ:mo,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:sa},outputColorSpaceConfig:{drawingBufferColorSpace:sa}},[sa]:{primaries:t,whitePoint:r,transfer:ua,toXYZ:po,fromXYZ:mo,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:sa}}}),e}();function go(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function _o(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var vo,yo=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vo===void 0&&(vo=ma(`canvas`)),vo.width=e.width,vo.height=e.height;let t=vo.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=vo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ma(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=go(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(go(t[e]/255)*255):t[e]=go(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},bo=0,xo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bo++}),this.uuid=Ta(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(So(r[t].image)):e.push(So(r[t]))}else e=So(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function So(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?yo.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var Co=0,wo=new V,To=class e extends ba{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=pn,i=pn,a=vn,o=bn,s=lr,c=xn,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Co++}),this.uuid=Ta(),this.name=``,this.source=new xo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new uo,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wo).x}get height(){return this.source.getSize(wo).y}get depth(){return this.source.getSize(wo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fn:e.x-=Math.floor(e.x);break;case pn:e.x=e.x<0?0:1;break;case mn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case fn:e.y-=Math.floor(e.y);break;case pn:e.y=e.y<0?0:1;break;case mn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};To.DEFAULT_IMAGE=null,To.DEFAULT_MAPPING=300,To.DEFAULT_ANISOTROPY=1;var Eo=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ea(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ea(this.x,e.x,t.x),this.y=Ea(this.y,e.y,t.y),this.z=Ea(this.z,e.z,t.z),this.w=Ea(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ea(this.x,e,t),this.y=Ea(this.y,e,t),this.z=Ea(this.z,e,t),this.w=Ea(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ea(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},es=class extends ba{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Eo(0,0,e,t),this.scissorTest=!1,this.viewport=new Eo(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new To({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new xo(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ts=class extends es{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ns=class extends To{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},rs=class extends To{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},is=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/as.setFromMatrixColumn(e,0).length(),i=1/as.setFromMatrixColumn(e,1).length(),a=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ss,e,cs)}lookAt(e,t,n){let r=this.elements;return ds.subVectors(e,t),ds.lengthSq()===0&&(ds.z=1),ds.normalize(),ls.crossVectors(n,ds),ls.lengthSq()===0&&(Math.abs(n.z)===1?ds.x+=1e-4:ds.z+=1e-4,ds.normalize(),ls.crossVectors(n,ds)),ls.normalize(),us.crossVectors(ds,ls),r[0]=ls.x,r[4]=us.x,r[8]=ds.x,r[1]=ls.y,r[5]=us.y,r[9]=ds.y,r[2]=ls.z,r[6]=us.z,r[10]=ds.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=as.set(r[0],r[1],r[2]).length(),o=as.set(r[4],r[5],r[6]).length(),s=as.set(r[8],r[9],r[10]).length();i<0&&(a=-a),os.copy(this);let c=1/a,l=1/o,u=1/s;return os.elements[0]*=c,os.elements[1]*=c,os.elements[2]*=c,os.elements[4]*=l,os.elements[5]*=l,os.elements[6]*=l,os.elements[8]*=u,os.elements[9]*=u,os.elements[10]*=u,t.setFromRotationMatrix(os),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=pa,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=pa,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},as=new V,os=new is,ss=new V(0,0,0),cs=new V(1,1,1),ls=new V,us=new V,ds=new V,fs=new is,ps=new so,ms=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Ea(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Ea(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Ea(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Ea(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Ea(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Ea(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fs.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fs,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ps.setFromEuler(this),this.setFromQuaternion(ps,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ms.DEFAULT_ORDER=`XYZ`;var hs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gs=0,_s=new V,vs=new so,ys=new is,bs=new V,xs=new V,Ss=new V,Cs=new so,ws=new V(1,0,0),Ts=new V(0,1,0),Es=new V(0,0,1),ec={type:`added`},tc={type:`removed`},nc={type:`childadded`,child:null},rc={type:`childremoved`,child:null},ic=!0,ac=!0,oc=class e extends ba{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gs++}),this.uuid=Ta(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new ms,r=new so,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new is},normalMatrix:{value:new uo}}),this.matrix=new is,this.matrixWorld=new is,this.matrixAutoUpdate=ic,this.matrixWorldAutoUpdate=ac,this.matrixWorldNeedsUpdate=!1,this.layers=new hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(ws,e)}rotateY(e){return this.rotateOnAxis(Ts,e)}rotateZ(e){return this.rotateOnAxis(Es,e)}translateOnAxis(e,t){return _s.copy(e).applyQuaternion(this.quaternion),this.position.add(_s.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ws,e)}translateY(e){return this.translateOnAxis(Ts,e)}translateZ(e){return this.translateOnAxis(Es,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ys.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bs.copy(e):bs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ys.lookAt(xs,bs,this.up):ys.lookAt(bs,xs,this.up),this.quaternion.setFromRotationMatrix(ys),r&&(ys.extractRotation(r.matrixWorld),vs.setFromRotationMatrix(ys),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ec),nc.child=e,this.dispatchEvent(nc),nc.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tc),rc.child=e,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ys.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ys.multiply(e.parent.matrixWorld)),e.applyMatrix4(ys),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ec),nc.child=e,this.dispatchEvent(nc),nc.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,e,Ss),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,Cs,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return va(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ic}static set DEFAULT_MATRIX_AUTO_UPDATE(e){va(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ic=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return va(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ac}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){va(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ac=e}};oc.DEFAULT_UP=new V(0,1,0);var sc=class extends oc{constructor(){super(),this.isGroup=!0,this.type=`Group`}},cc={type:`move`},lc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cc)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new sc;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},uc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},dc={h:0,s:0,l:0},fc={h:0,s:0,l:0};function pc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sa){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ho.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ho.workingColorSpace){return this.r=e,this.g=t,this.b=n,ho.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ho.workingColorSpace){if(e=eo(e,1),t=Ea(t,0,1),n=Ea(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pc(i,r,e+1/3),this.g=pc(i,r,e),this.b=pc(i,r,e-1/3)}return ho.colorSpaceToWorking(this,r),this}setStyle(e,t=sa){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sa){let n=uc[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=go(e.r),this.g=go(e.g),this.b=go(e.b),this}copyLinearToSRGB(e){return this.r=_o(e.r),this.g=_o(e.g),this.b=_o(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sa){return ho.workingToColorSpace(mc.copy(this),e),Math.round(Ea(mc.r*255,0,255))*65536+Math.round(Ea(mc.g*255,0,255))*256+Math.round(Ea(mc.b*255,0,255))}getHexString(e=sa){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ho.workingColorSpace){ho.workingToColorSpace(mc.copy(this),t);let n=mc.r,r=mc.g,i=mc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ho.workingColorSpace){return ho.workingToColorSpace(mc.copy(this),t),e.r=mc.r,e.g=mc.g,e.b=mc.b,e}getStyle(e=sa){ho.workingToColorSpace(mc.copy(this),e);let t=mc.r,n=mc.g,r=mc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(dc),this.setHSL(dc.h+e,dc.s+t,dc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(dc),e.getHSL(fc),dc.s===0&&(dc.h=fc.h),fc.s===0&&(fc.h=dc.h);let n=to(dc.h,fc.h,t),r=to(dc.s,fc.s,t),i=to(dc.l,fc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mc=new H;H.NAMES=uc;var hc=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new H(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gc=class extends oc{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ms,this.environmentIntensity=1,this.environmentRotation=new ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_c=new V,vc=new V,yc=new V,bc=new V,xc=new V,Sc=new V,Cc=new V,wc=new V,Tc=new V,Ec=new V,el=new Eo,tl=new Eo,nl=new Eo,rl=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_c.subVectors(e,t),r.cross(_c);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_c.subVectors(r,t),vc.subVectors(n,t),yc.subVectors(e,t);let a=_c.dot(_c),o=_c.dot(vc),s=_c.dot(yc),c=vc.dot(vc),l=vc.dot(yc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bc)!==null&&bc.x>=0&&bc.y>=0&&bc.x+bc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bc.x),s.addScaledVector(a,bc.y),s.addScaledVector(o,bc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return el.setScalar(0),tl.setScalar(0),nl.setScalar(0),el.fromBufferAttribute(e,t),tl.fromBufferAttribute(e,n),nl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(el,i.x),a.addScaledVector(tl,i.y),a.addScaledVector(nl,i.z),a}static isFrontFacing(e,t,n,r){return _c.subVectors(n,t),vc.subVectors(e,t),_c.cross(vc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _c.subVectors(this.c,this.b),vc.subVectors(this.a,this.b),_c.cross(vc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xc.subVectors(r,n),Sc.subVectors(i,n),wc.subVectors(e,n);let s=xc.dot(wc),c=Sc.dot(wc);if(s<=0&&c<=0)return t.copy(n);Tc.subVectors(e,r);let l=xc.dot(Tc),u=Sc.dot(Tc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xc,a);Ec.subVectors(e,i);let f=xc.dot(Ec),p=Sc.dot(Ec);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Sc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Cc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Cc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xc,a).addScaledVector(Sc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},il=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ol.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ol.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ol.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ol):ol.fromBufferAttribute(r,t),ol.applyMatrix4(e.matrixWorld),this.expandByPoint(ol);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sl.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ol),ol.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ml),hl.subVectors(this.max,ml),cl.subVectors(e.a,ml),ll.subVectors(e.b,ml),ul.subVectors(e.c,ml),!yl(vl,cl,ll,ul,hl)))return!1;dl.subVectors(ll,cl),fl.subVectors(ul,ll),pl.subVectors(cl,ul);let t=[0,-dl.z,dl.y,0,-fl.z,fl.y,0,-pl.z,pl.y,dl.z,0,-dl.x,fl.z,0,-fl.x,pl.z,0,-pl.x,-dl.y,dl.x,0,-fl.y,fl.x,0,-pl.y,pl.x,0];return yl(t,cl,ll,ul,hl)?(gl.crossVectors(dl,fl),t=[gl.x,gl.y,gl.z],yl(t,cl,ll,ul,hl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ol).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ol).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(al[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),al[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),al[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),al[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),al[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),al[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),al[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),al[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(al)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},al=[new V,new V,new V,new V,new V,new V,new V,new V],ol=new V,sl=new il,cl=new V,ll=new V,ul=new V,dl=new V,fl=new V,pl=new V,ml=new V,hl=new V,gl=new V,_l=new V,vl=[1,0,0,0,1,0,0,0,1];function yl(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_l.fromArray(e,a);let o=i.x*Math.abs(_l.x)+i.y*Math.abs(_l.y)+i.z*Math.abs(_l.z),s=t.dot(_l),c=n.dot(_l),l=r.dot(_l);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var bl=new V,xl=new B,Sl=0,Cl=class extends ba{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sl++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=fa,this.updateRanges=[],this.gpuType=er,this.version=0,this._normalizationScale=e===void 0?void 0:ro(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xl.fromBufferAttribute(this,t),xl.applyMatrix3(e),this.setXY(t,xl.x,xl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bl.fromBufferAttribute(this,t),bl.applyMatrix3(e),this.setXYZ(t,bl.x,bl.y,bl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bl.fromBufferAttribute(this,t),bl.applyMatrix4(e),this.setXYZ(t,bl.x,bl.y,bl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bl.fromBufferAttribute(this,t),bl.applyNormalMatrix(e),this.setXYZ(t,bl.x,bl.y,bl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bl.fromBufferAttribute(this,t),bl.transformDirection(e),this.setXYZ(t,bl.x,bl.y,bl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?io(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ao(e,this.array):Math.round(e*t)}},wl=class extends Cl{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Tl=class extends Cl{constructor(e,t,n){super(new Uint32Array(e),t,n)}},El=class extends Cl{constructor(e,t,n){super(new Float32Array(e),t,n)}},eu=new il,tu=new V,nu=new V,ru=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?eu.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tu.subVectors(e,this.center);let t=tu.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(tu,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tu.copy(e.center).add(nu)),this.expandByPoint(tu.copy(e.center).sub(nu)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},iu=0,au=new is,ou=new oc,su=new V,cu=new il,lu=new il,uu=new V,du=new V,fu=new V,pu=class e extends ba{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=Ta(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Tl:wl)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new uo().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return au.makeRotationFromQuaternion(e),this.applyMatrix4(au),this}rotateX(e){return au.makeRotationX(e),this.applyMatrix4(au),this}rotateY(e){return au.makeRotationY(e),this.applyMatrix4(au),this}rotateZ(e){return au.makeRotationZ(e),this.applyMatrix4(au),this}translate(e,t,n){return au.makeTranslation(e,t,n),this.applyMatrix4(au),this}scale(e,t,n){return au.makeScale(e,t,n),this.applyMatrix4(au),this}lookAt(e){return ou.lookAt(e),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(su).negate(),this.translate(su.x,su.y,su.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new El(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new il);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cu.setFromBufferAttribute(n),this.morphTargetsRelative?(du.addVectors(this.boundingBox.min,cu.min),fu.addVectors(this.boundingBox.max,cu.max),this.boundingBox.expandByPoint(du),this.boundingBox.expandByPoint(fu)):(this.boundingBox.expandByPoint(cu.min),this.boundingBox.expandByPoint(cu.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ru);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(cu.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lu.setFromBufferAttribute(n),this.morphTargetsRelative?(du.addVectors(cu.min,lu.min),fu.addVectors(cu.max,lu.max),cu.expandByPoint(du),cu.expandByPoint(fu)):(cu.expandByPoint(lu.min),cu.expandByPoint(lu.max))}cu.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)uu.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(uu));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)uu.fromBufferAttribute(a,t),o&&(su.fromBufferAttribute(e,t),uu.add(su)),r=Math.max(r,n.distanceToSquared(uu))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Cl(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Cl(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)uu.fromBufferAttribute(e,t),uu.normalize(),e.setXYZ(t,uu.x,uu.y,uu.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Cl(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},mu=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=fa,this.updateRanges=[],this.version=0,this.uuid=Ta()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function hu(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Ta()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var gu=new V,_u=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ro(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)gu.fromBufferAttribute(this,t),gu.applyMatrix4(e),this.setXYZ(t,gu.x,gu.y,gu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gu.fromBufferAttribute(this,t),gu.applyNormalMatrix(e),this.setXYZ(t,gu.x,gu.y,gu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gu.fromBufferAttribute(this,t),gu.transformDirection(e),this.setXYZ(t,gu.x,gu.y,gu.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ga(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Cl(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ga(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?io(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ao(e,this.data.array):Math.round(e*t)}},vu=new V,yu=new V,bu=new uo,xu=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vu.subVectors(n,t).cross(yu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(vu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bu.getNormalMatrix(e),r=this.coplanarPoint(vu).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Su=0,Cu=class extends ba{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=Ta(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new xu().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},wu=class extends Cu{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tu,Eu=new V,ed=new V,td=new V,nd=new B,rd=new B,id=new is,ad=new V,od=new V,sd=new V,cd=new B,ld=new B,ud=new B,dd=class extends oc{constructor(e=new wu){if(super(),this.isSprite=!0,this.type=`Sprite`,Tu===void 0){Tu=new pu;let e=new mu(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Tu.setIndex([0,1,2,0,2,3]),Tu.setAttribute(`position`,new _u(e,3,0,!1)),Tu.setAttribute(`uv`,new _u(e,2,3,!1))}this.geometry=Tu,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ed.setFromMatrixScale(this.matrixWorld),id.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),td.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ed.multiplyScalar(-td.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;fd(ad.set(-.5,-.5,0),td,a,ed,r,i),fd(od.set(.5,-.5,0),td,a,ed,r,i),fd(sd.set(.5,.5,0),td,a,ed,r,i),cd.set(0,0),ld.set(1,0),ud.set(1,1);let o=e.ray.intersectTriangle(ad,od,sd,!1,Eu);if(o===null&&(fd(od.set(-.5,.5,0),td,a,ed,r,i),ld.set(0,1),(o=e.ray.intersectTriangle(ad,sd,od,!1,Eu))===null))return;let s=e.ray.origin.distanceTo(Eu);s<e.near||s>e.far||t.push({distance:s,point:Eu.clone(),uv:rl.getInterpolation(Eu,ad,od,sd,cd,ld,ud,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function fd(e,t,n,r,i,a){nd.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?rd.copy(nd):(rd.x=a*nd.x-i*nd.y,rd.y=i*nd.x+a*nd.y),e.copy(t),e.x+=rd.x,e.y+=rd.y,e.applyMatrix4(id)}var pd=new V,md=new V,hd=new V,gd=new V,_d=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pd)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pd.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pd.copy(this.origin).addScaledVector(this.direction,t),pd.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){md.copy(e).add(t).multiplyScalar(.5),hd.copy(t).sub(e).normalize(),gd.copy(this.origin).sub(md);let i=e.distanceTo(t)*.5,a=-this.direction.dot(hd),o=gd.dot(this.direction),s=-gd.dot(hd),c=gd.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(md).addScaledVector(hd,d),f}intersectSphere(e,t){if(e.radius<0)return null;pd.subVectors(e.center,this.origin);let n=pd.dot(this.direction),r=pd.dot(pd)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pd)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,oe=k-te*A,se=j-ee*N,ce=M-te*N,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ne*(le*D+ue*A+de*N);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vd=class extends Cu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yd=new is,bd=new _d,xd=new ru,Sd=new V,Cd=new V,wd=new V,Td=new V,Ed=new V,ef=new V,tf=new V,nf=new B,rf=new B,af=new B,of=new Eo,sf=new Eo,cf=new V,lf=new V,uf=class extends oc{constructor(e=new pu,t=new vd){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){sf.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(of.fromBufferAttribute(a[e],t),o?sf.addScaledVector(of,r):sf.addScaledVector(of.sub(n),r))}n.add(sf)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xd.copy(n.boundingSphere),xd.applyMatrix4(i),bd.copy(e.ray).recast(e.near),xd.containsPoint(bd.origin)===!1&&(bd.intersectSphere(xd,Sd)===null||bd.origin.distanceToSquared(Sd)>(e.far-e.near)**2)||(yd.copy(i).invert(),bd.copy(e.ray).applyMatrix4(yd),(n.boundingBox===null||bd.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,bd)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=df(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=df(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=df(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=df(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function df(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Cd),e.getVertexAttribute(`position`,c,wd),e.getVertexAttribute(`position`,l,Td);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;lf.copy(s),lf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(lf);return c<n.near||c>n.far?null:{distance:c,point:lf.clone(),object:e}}(e,t,n,r,Cd,wd,Td,cf);if(u){let t=new V;rl.getBarycoord(cf,Cd,wd,Td,t),i&&(e.getVertexAttribute(`uv`,s,nf),e.getVertexAttribute(`uv`,c,rf),e.getVertexAttribute(`uv`,l,af),u.uv=new B().addScaledVector(nf,t.x).addScaledVector(rf,t.y).addScaledVector(af,t.z)),a&&(e.getVertexAttribute(`uv1`,s,nf),e.getVertexAttribute(`uv1`,c,rf),e.getVertexAttribute(`uv1`,l,af),u.uv1=new B().addScaledVector(nf,t.x).addScaledVector(rf,t.y).addScaledVector(af,t.z)),o&&(e.getVertexAttribute(`normal`,s,Ed),e.getVertexAttribute(`normal`,c,ef),e.getVertexAttribute(`normal`,l,tf),u.normal=new V().addScaledVector(Ed,t.x).addScaledVector(ef,t.y).addScaledVector(tf,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};rl.getNormal(Cd,wd,Td,n.normal),u.face=n,u.barycoord=t}return u}var ff=class extends To{constructor(e=null,t=1,n=1,r,i,a,o,s,c=hn,l=hn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pf=class extends Cl{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},mf=new is,hf=new is,gf=[],_f=new il,vf=new is,yf=new uf,bf=new ru,xf=class extends uf{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,vf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new il),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mf),_f.copy(e.boundingBox).applyMatrix4(mf),this.boundingBox.union(_f)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ru),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mf),bf.copy(e.boundingSphere).applyMatrix4(mf),this.boundingSphere.union(bf)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(yf.geometry=this.geometry,yf.material=this.material,yf.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bf.copy(this.boundingSphere),bf.applyMatrix4(n),e.ray.intersectsSphere(bf)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,mf),hf.multiplyMatrices(n,mf),yf.matrixWorld=hf,yf.raycast(e,gf);for(let e=0,n=gf.length;e<n;e++){let n=gf[e];n.instanceId=i,n.object=this,t.push(n)}gf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new pf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ff(new Float32Array(r*this.count),r,this.count,fr,er));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Sf=new ru,Cf=new B(.5,.5),wf=new V,Tf=class{constructor(e=new xu,t=new xu,n=new xu,r=new xu,i=new xu,a=new xu){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pa,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sf)}intersectsSprite(e){return Sf.center.set(0,0,0),Sf.radius=.7071067811865476+Cf.distanceTo(e.center),Sf.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(wf.x=r.normal.x>0?e.max.x:e.min.x,wf.y=r.normal.y>0?e.max.y:e.min.y,wf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ef=new is,ep=class e{constructor(){this.coordinateSystem=pa,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ef.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Tf),n[e].setFromProjectionMatrix(Ef,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Tf),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},tp=class extends Cu{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},np=new is,rp=new _d,ip=new ru,ap=new V,op=class extends oc{constructor(e=new pu,t=new tp){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ip.copy(n.boundingSphere),ip.applyMatrix4(r),ip.radius+=i,e.ray.intersectsSphere(ip)===!1)return;np.copy(r).invert(),rp.copy(e.ray).applyMatrix4(np);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ap.fromBufferAttribute(l,n),sp(ap,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ap.fromBufferAttribute(l,a),sp(ap,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function sp(e,t,n,r,i,a,o){let s=rp.distanceSqToPoint(e);if(s<n){let n=new V;rp.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var cp=class extends To{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lp=class extends To{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},up=class extends To{constructor(e,t,n=En,r,i,a,o=hn,s=hn,c,l=ur,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},dp=class extends up{constructor(e,t=En,n=301,r,i,a=hn,o=hn,s,c=ur){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fp=class extends To{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pp=class e extends pu{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new El(c,3)),this.setAttribute(`normal`,new El(l,3)),this.setAttribute(`uv`,new El(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},mp=class e extends pu{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new El(a,3)),this.setAttribute(`normal`,new El(o,3)),this.setAttribute(`uv`,new El(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hp=class e extends pu{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new El(u,3)),this.setAttribute(`normal`,new El(d,3)),this.setAttribute(`uv`,new El(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gp=class e extends hp{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_p=class e extends pu{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new El(i,3)),this.setAttribute(`normal`,new El(i.slice(),3)),this.setAttribute(`uv`,new El(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},vp=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new is;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Ea(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Ea(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var yp=new V,bp=new V,xp=new r,Sp=new r,Cp=new r,wp=class extends vp{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(bp.subVectors(n[0],n[1]).add(n[0]),s=bp);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(yp.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=yp),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),xp.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),Sp.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),Cp.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(xp.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),Sp.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),Cp.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(xp.calc(o),Sp.calc(o),Cp.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tp(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}var Ep=class extends vp{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(Tp(a,o.x,s.x,c.x,l.x),Tp(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}};function em(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=tm(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=tm(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(fm(o))}i.sort(cm);for(let e=0;e<i.length;e++)n=lm(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return rm(a,o,n,s,c,l,0),o}function tm(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Cm(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Cm(i/r|0,e[i],e[i+1],a);return a&&_m(a,a.next)&&(wm(a),a=a.next),a}function nm(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(_m(n,n.next)||gm(n.prev,n,n.next)===0)){if(wm(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function rm(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=dm(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?am(e,r,i,a):im(e))t.push(c.i,e.i,l.i),wm(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=om(nm(e),t),rm(e,t,n,r,i,a,2)):o===2&&sm(e,t,n,r,i,a):rm(nm(e),t,n,r,i,a,1);break}}}function im(e){let t=e.prev,n=e.next;if(gm(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&mm(r,o,i,s,a,c,p.x,p.y)&&gm(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function am(e,t,n,r){let i=e.prev,a=e.next;if(gm(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=dm(f,p,t,n,r),_=dm(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&mm(o,l,s,u,c,d,v.x,v.y)&&gm(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&mm(o,l,s,u,c,d,y.x,y.y)&&gm(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&mm(o,l,s,u,c,d,v.x,v.y)&&gm(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&mm(o,l,s,u,c,d,y.x,y.y)&&gm(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function om(e,t){let n=e;do{let r=n.prev,i=n.next.next;!_m(r,i)&&vm(r,n,n.next,i)&&xm(r,i)&&xm(i,r)&&(t.push(r.i,n.i,i.i),wm(n),wm(n.next),n=e=i),n=n.next}while(n!==e);return nm(n)}function sm(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&hm(o,e)){let s=Sm(o,e);o=nm(o,o.next),s=nm(s,s.next),rm(o,t,n,r,i,a,0),rm(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function cm(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function lm(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(_m(e,n))return n;do{if(_m(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&pm(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);xm(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&um(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=Sm(n,e);return nm(r,r.next),nm(n,n.next)}function um(e,t){return gm(e.prev,e,t.prev)<0&&gm(t.next,e,e.next)<0}function dm(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function fm(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function pm(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function mm(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&pm(e,t,n,r,i,a,o,s)}function hm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&vm(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(xm(e,t)&&xm(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(gm(e.prev,e,t.prev)||gm(e,t.prev,t))||_m(e,t)&&gm(e.prev,e,e.next)>0&&gm(t.prev,t,t.next)>0)}function gm(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function _m(e,t){return e.x===t.x&&e.y===t.y}function vm(e,t,n,r){let i=bm(gm(e,t,n)),a=bm(gm(e,t,r)),o=bm(gm(n,r,e)),s=bm(gm(n,r,t));return!!(i!==a&&o!==s||i===0&&ym(e,n,t)||a===0&&ym(e,r,t)||o===0&&ym(n,e,r)||s===0&&ym(n,t,r))}function ym(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function bm(e){return e>0?1:e<0?-1:0}function xm(e,t){return gm(e.prev,e,e.next)<0?gm(e,t,e.next)>=0&&gm(e,e.prev,t)>=0:gm(e,t,e.prev)<0||gm(e,e.next,t)<0}function Sm(e,t){let n=Tm(e.i,e.x,e.y),r=Tm(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Cm(e,t,n,r){let i=Tm(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function wm(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Tm(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Em=class{static triangulate(e,t,n=2){return em(e,t,n)}},eh=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];th(e),nh(n,e);let a=e.length;t.forEach(th);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,nh(n,t[e]);let o=Em.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function th(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function nh(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var rh=class e extends _p{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ih=class e extends pu{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new El(p,3)),this.setAttribute(`normal`,new El(m,3)),this.setAttribute(`uv`,new El(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ah=class e extends pu{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new El(s,3)),this.setAttribute(`normal`,new El(c,3)),this.setAttribute(`uv`,new El(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},oh=class e extends pu{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new El(p,3)),this.setAttribute(`normal`,new El(m,3)),this.setAttribute(`uv`,new El(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},sh=class e extends pu{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new El(c,3)),this.setAttribute(`normal`,new El(l,3)),this.setAttribute(`uv`,new El(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ch(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(uh(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(uh(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function lh(e){let t={};for(let n=0;n<e.length;n++){let r=ch(e[n]);for(let e in r)t[e]=r[e]}return t}function uh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function dh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ho.workingColorSpace}var fh={clone:ch,merge:lh},ph=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hh=class extends Cu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ph,this.fragmentShader=mh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ch(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Eo().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new uo().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new is().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gh=class extends hh{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},_h=class extends Cu{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new H(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vh=class extends Cu{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new H(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yh=class extends Cu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=oa,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bh=class extends Cu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xh(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Sh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ch=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},wh=class extends Ch{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ra,endingEnd:ra}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ia:i=e,o=2*t-n;break;case aa:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ia:a=e,s=2*n-t;break;case aa:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Th=class extends Ch{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Eh=class extends Ch{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},eg=class extends Ch{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=rg(n,t,g,y,r);i[p]=tg(x,o,_,b,m)}return i}};function tg(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ng(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function rg(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=tg(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ng(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ig=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=xh(t,this.TimeBufferType),this.values=xh(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xh(e.times,Array),values:xh(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Sh(e.settings)&&(n.settings={inTangents:xh(e.settings.inTangents,Array),outTangents:xh(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new eg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ei:t=this.InterpolantFactoryMethodDiscrete;break;case ea:t=this.InterpolantFactoryMethodLinear;break;case ta:t=this.InterpolantFactoryMethodSmooth;break;case na:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ei;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return ta;case this.InterpolantFactoryMethodBezier:return na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Sh(this.settings)&&(ag(this.settings.inTangents,e),ag(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Sh(this.settings)&&(og(this.settings.inTangents,e),og(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ta,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Sh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ag(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function og(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ig.prototype.ValueTypeName=``,ig.prototype.TimeBufferType=Float32Array,ig.prototype.ValueBufferType=Float32Array,ig.prototype.DefaultInterpolation=ea;var sg=class extends ig{constructor(e,t,n){super(e,t,n)}};sg.prototype.ValueTypeName=`bool`,sg.prototype.ValueBufferType=Array,sg.prototype.DefaultInterpolation=Ei,sg.prototype.InterpolantFactoryMethodLinear=void 0,sg.prototype.InterpolantFactoryMethodSmooth=void 0;var cg=class extends ig{constructor(e,t,n,r){super(e,t,n,r)}};cg.prototype.ValueTypeName=`color`;var lg=class extends ig{constructor(e,t,n,r){super(e,t,n,r)}};lg.prototype.ValueTypeName=`number`;var ug=class extends Ch{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)so.slerpFlat(i,0,a,c-o,a,c,s);return i}},dg=class extends ig{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ug(this.times,this.values,this.getValueSize(),e)}};dg.prototype.ValueTypeName=`quaternion`,dg.prototype.InterpolantFactoryMethodSmooth=void 0;var fg=class extends ig{constructor(e,t,n){super(e,t,n)}};fg.prototype.ValueTypeName=`string`,fg.prototype.ValueBufferType=Array,fg.prototype.DefaultInterpolation=Ei,fg.prototype.InterpolantFactoryMethodLinear=void 0,fg.prototype.InterpolantFactoryMethodSmooth=void 0;var pg=class extends ig{constructor(e,t,n,r){super(e,t,n,r)}};pg.prototype.ValueTypeName=`vector`;var mg=class extends oc{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hg=class extends mg{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(oc.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gg=new is,_g=new V,vg=new V,yg=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new is,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tf,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new Eo(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_g.setFromMatrixPosition(e.matrixWorld),t.position.copy(_g),vg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gg,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bg=new V,xg=new so,Sg=new V,Cg=class extends oc{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new is,this.projectionMatrix=new is,this.projectionMatrixInverse=new is,this.coordinateSystem=pa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bg,xg,Sg),Sg.x===1&&Sg.y===1&&Sg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bg,xg,Sg.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(bg,xg,Sg),Sg.x===1&&Sg.y===1&&Sg.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bg,xg,Sg.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},wg=new V,Tg=new B,Eg=new B,e_=class extends Cg{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wg.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wg.x,wg.y).multiplyScalar(-e/wg.z),wg.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wg.x,wg.y).multiplyScalar(-e/wg.z)}getViewSize(e,t){return this.getViewBounds(e,Tg,Eg),t.subVectors(Eg,Tg)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ca*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},t_=class extends yg{constructor(){super(new e_(90,1,.5,500)),this.isPointLightShadow=!0}},n_=class extends mg{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new t_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},r_=class extends Cg{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},i_=class extends yg{constructor(){super(new r_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},a_=class extends mg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(oc.DEFAULT_UP),this.updateMatrix(),this.target=new oc,this.shadow=new i_}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},o_=-90,s_=1,c_=class extends oc{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new e_(o_,s_,e,t);r.layers=this.layers,this.add(r);let i=new e_(o_,s_,e,t);i.layers=this.layers,this.add(i);let a=new e_(o_,s_,e,t);a.layers=this.layers,this.add(a);let o=new e_(o_,s_,e,t);o.layers=this.layers,this.add(o);let s=new e_(o_,s_,e,t);s.layers=this.layers,this.add(s);let c=new e_(o_,s_,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},l_=class extends e_{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},u_=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=d_.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function d_(){this._document.hidden===!1&&this.reset()}var f_=RegExp(`[\\[\\]\\.:\\/]`,`g`),p_=`[^\\[\\]\\.:\\/]`,m_=`((?:WC+[\\/:])*)`.replace(`WC`,p_),h_=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,p_),g_=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,p_),__=RegExp(`^`+m_+`([^\\[\\]:\\/]+)?`+h_+g_+`$`),v_=[`material`,`materials`,`bones`,`map`],y_=[`__proto__`,`constructor`,`prototype`],b_=class{constructor(e,t,n){let r=n||x_.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},x_=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(f_,``)}static parseTrackName(e){let t=__.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);v_.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(y_.includes(r)||y_.includes(n.objectIndex)||y_.includes(i)||y_.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};x_.Composite=b_,x_.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},x_.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},x_.prototype.GetterByBindingType=[x_.prototype._getValue_direct,x_.prototype._getValue_array,x_.prototype._getValue_arrayElement,x_.prototype._getValue_toArray],x_.prototype.SetterByBindingTypeAndVersioning=[[x_.prototype._setValue_direct,x_.prototype._setValue_direct_setNeedsUpdate,x_.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[x_.prototype._setValue_array,x_.prototype._setValue_array_setNeedsUpdate,x_.prototype._setValue_array_setMatrixWorldNeedsUpdate],[x_.prototype._setValue_arrayElement,x_.prototype._setValue_arrayElement_setNeedsUpdate,x_.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[x_.prototype._setValue_fromArray,x_.prototype._setValue_fromArray_setNeedsUpdate,x_.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S_=new is,C_=class{constructor(e,t,n=0,r=1/0){this.ray=new _d(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return S_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(S_),this}intersectObject(e,t=!0,n=[]){return T_(e,this,n,t),n.sort(w_),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)T_(e[r],this,n,t);return n.sort(w_),n}};function w_(e,t){return e.distance-t.distance}function T_(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)T_(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var E_=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),e1=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&R(`DataUtils.toHalfFloat(): Value out of range.`),e=Ea(e,-65504,65504),E_.floatView[0]=e;let t=E_.uint32View[0],n=t>>23&511;return E_.baseTable[n]+((t&8388607)>>E_.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return E_.uint32View[0]=E_.mantissaTable[E_.offsetTable[t]+(e&1023)]+E_.exponentTable[t],E_.floatView[0]}(e)}};function t1(e,t,n,r){let i=function(e){switch(e){case xn:case Sn:return{byteLength:1,components:1};case wn:case Cn:case tr:return{byteLength:2,components:1};case nr:case rr:return{byteLength:2,components:4};case En:case Tn:case er:return{byteLength:4,components:1};case ar:case or:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case sr:return e*t;case fr:case pr:return e*t/i.components*i.byteLength;case mr:case hr:return e*t*2/i.components*i.byteLength;case cr:return e*t*3/i.components*i.byteLength;case lr:case gr:return e*t*4/i.components*i.byteLength;case _r:case vr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case yr:case br:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Sr:case wr:return Math.max(e,16)*Math.max(t,8)/4;case xr:case Cr:return Math.max(e,8)*Math.max(t,8)/2;case Tr:case Er:case ti:case ni:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ei:case ri:case ii:case ai:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oi:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case si:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ci:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case li:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ui:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case di:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case fi:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case pi:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case mi:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case hi:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case gi:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case _i:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case vi:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case yi:case bi:case xi:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Si:case Ci:return Math.ceil(e/4)*Math.ceil(t/4)*8;case wi:case Ti:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function n1(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function r1(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var i1={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},a1=class extends ts{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new cp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pp(5,5,5),i=new hh({name:`CubemapFromEquirect`,uniforms:ch(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new uf(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=vn),new c_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},o1=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new c_(1,10,null),this._boxMesh=new uf(new pp(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=u1(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=l1(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=l1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function s1(e,t,n){return new a1(e,{minFilter:bn,generateMipmaps:t,type:tr,colorSpace:ca,depthBuffer:n})}function c1(e,t,n){return new hh({name:e,uniforms:t,vertexShader:i1.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function l1(e){return c1(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function u1(e){return c1(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d1=256,f1=256,p1=512,m1=class{constructor(e){this._cubeMapGenerator=new o1(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(no(6/i),16),d1),o=Math.min(2*a,f1),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=s1(a,!1,!1),n.texture.minFilter=vn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=c1(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(no(n),f1),p1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=s1(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},W={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new uo},alphaMap:{value:null},alphaMapTransform:{value:new uo},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new uo}},envmap:{envMap:{value:null},envMapRotation:{value:new uo},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new uo}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new uo}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new uo},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new uo},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new uo},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new uo}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new uo}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new uo}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new uo},alphaTest:{value:0},uvTransform:{value:new uo}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new uo},alphaMap:{value:null},alphaMapTransform:{value:new uo},alphaTest:{value:0}}},h1={basic:{uniforms:lh([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:i1.meshbasic_vert,fragmentShader:i1.meshbasic_frag},lambert:{uniforms:lh([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:i1.meshlambert_vert,fragmentShader:i1.meshlambert_frag},phong:{uniforms:lh([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:i1.meshphong_vert,fragmentShader:i1.meshphong_frag},standard:{uniforms:lh([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:i1.meshphysical_vert,fragmentShader:i1.meshphysical_frag},toon:{uniforms:lh([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new H(0)}}]),vertexShader:i1.meshtoon_vert,fragmentShader:i1.meshtoon_frag},matcap:{uniforms:lh([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:i1.meshmatcap_vert,fragmentShader:i1.meshmatcap_frag},points:{uniforms:lh([W.points,W.fog]),vertexShader:i1.points_vert,fragmentShader:i1.points_frag},dashed:{uniforms:lh([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:i1.linedashed_vert,fragmentShader:i1.linedashed_frag},depth:{uniforms:lh([W.common,W.displacementmap]),vertexShader:i1.depth_vert,fragmentShader:i1.depth_frag},normal:{uniforms:lh([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:i1.meshnormal_vert,fragmentShader:i1.meshnormal_frag},sprite:{uniforms:lh([W.sprite,W.fog]),vertexShader:i1.sprite_vert,fragmentShader:i1.sprite_frag},background:{uniforms:{uvTransform:{value:new uo},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:i1.background_vert,fragmentShader:i1.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new uo}},vertexShader:i1.backgroundCube_vert,fragmentShader:i1.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:i1.cube_vert,fragmentShader:i1.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:i1.equirect_vert,fragmentShader:i1.equirect_frag},distance:{uniforms:lh([W.common,W.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:i1.distance_vert,fragmentShader:i1.distance_frag},shadow:{uniforms:lh([W.lights,W.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:i1.shadow_vert,fragmentShader:i1.shadow_frag}};h1.physical={uniforms:lh([h1.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new uo},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new uo},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new uo},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new uo},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new uo},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new uo},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new uo},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new uo},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new uo},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new uo},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new uo},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new uo},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new uo}}]),vertexShader:i1.meshphysical_vert,fragmentShader:i1.meshphysical_frag};var g1={r:0,b:0,g:0},_1=new is,v1=new uo;v1.set(-1,0,0,0,1,0,0,0,1);function y1(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new m1(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(g1,dh(e)),n.buffers.color.setClear(g1.r,g1.g,g1.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new uf(new pp(1,1,1),new hh({name:`BackgroundCubeMaterial`,uniforms:ch(h1.backgroundCube.uniforms),vertexShader:h1.backgroundCube.vertexShader,fragmentShader:h1.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_1.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(v1),l.material.toneMapped=ho.getTransfer(i.colorSpace)!==ua,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new uf(new ih(2,2),new hh({name:`BackgroundMaterial`,uniforms:ch(h1.background.uniforms),vertexShader:h1.background.vertexShader,fragmentShader:h1.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ho.getTransfer(i.colorSpace)!==ua,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function b1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function x1(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function S1(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function C1(e){let t=this,n=null,r=0,i=!1,a=!1,o=new xu,s=new uo,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var w1=256,T1=3,E1=20,e0=256,t0=16,n0=3,r0=new V,i0=new H,a0=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new o1(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=r0}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(i0));let h=new c_(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(w1,no(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?w1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=s1(e,!1,!1),n=Math.log2(e)-T1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=s1(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=c1(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${e0}u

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
	`),this._integrationMaterial=c1(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:t0}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/t0);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-n0)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(e0*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=c1(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E1}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function o0(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new a0(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new a0(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new a1(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function s0(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&va(`WebGLRenderer: `+e+` extension not supported.`),t}}}function c0(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Tl:wl)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function l0(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function u0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function d0(e,t,n){let r=new WeakMap,i=new Eo;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ns(h,p,m,u);g.type=er,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function f0(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var p0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function m0(e,t,n,r,i,a){let o=new ts(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new pu;u.setAttribute(`position`,new El([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new El([0,2,0,0,2,0],2));let d=new gh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new uf(u,d),p=new r_(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ts(t,n,{type:tr,depthBuffer:!1,stencilBuffer:!1}),c=new ts(t,n,{type:tr,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new up(t,n),a===!0&&(l.format=dr,l.type=ir)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ho.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=p0[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var h0=new To,g0=new up(1,1),_0=new dp(1),v0=new ns,y0=new rs,b0=new cp,x0=[],S0=[],C0=new Float32Array(16),w0=new Float32Array(9),T0=new Float32Array(4);function E0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=x0[i];if(a===void 0&&(a=new Float32Array(i),x0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ev(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function tv(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function nv(e,t){let n=S0[t];n===void 0&&(n=new Int32Array(t),S0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function rv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function iv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ev(n,t))return;e.uniform2fv(this.addr,t),tv(n,t)}}function av(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ev(n,t))return;e.uniform3fv(this.addr,t),tv(n,t)}}function ov(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ev(n,t))return;e.uniform4fv(this.addr,t),tv(n,t)}}function sv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ev(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),tv(n,t)}else{if(ev(n,r))return;T0.set(r),e.uniformMatrix2fv(this.addr,!1,T0),tv(n,r)}}function cv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ev(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),tv(n,t)}else{if(ev(n,r))return;w0.set(r),e.uniformMatrix3fv(this.addr,!1,w0),tv(n,r)}}function lv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ev(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),tv(n,t)}else{if(ev(n,r))return;C0.set(r),e.uniformMatrix4fv(this.addr,!1,C0),tv(n,r)}}function uv(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function dv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ev(n,t))return;e.uniform2iv(this.addr,t),tv(n,t)}}function fv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ev(n,t))return;e.uniform3iv(this.addr,t),tv(n,t)}}function pv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ev(n,t))return;e.uniform4iv(this.addr,t),tv(n,t)}}function mv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ev(n,t))return;e.uniform2uiv(this.addr,t),tv(n,t)}}function gv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ev(n,t))return;e.uniform3uiv(this.addr,t),tv(n,t)}}function _v(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ev(n,t))return;e.uniform4uiv(this.addr,t),tv(n,t)}}function vv(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function yv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?vv(g0):h0,n.setTexture2D(t||a,i)}function bv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||y0,i)}function xv(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?vv(_0):b0,n.setTextureCube(t||a,i)}function Sv(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||v0,i)}function Cv(e,t){e.uniform1fv(this.addr,t)}function wv(e,t){let n=E0(t,this.size,2);e.uniform2fv(this.addr,n)}function Tv(e,t){let n=E0(t,this.size,3);e.uniform3fv(this.addr,n)}function Ev(e,t){let n=E0(t,this.size,4);e.uniform4fv(this.addr,n)}function ey(e,t){let n=E0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ty(e,t){let n=E0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ny(e,t){let n=E0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ry(e,t){e.uniform1iv(this.addr,t)}function iy(e,t){e.uniform2iv(this.addr,t)}function ay(e,t){e.uniform3iv(this.addr,t)}function oy(e,t){e.uniform4iv(this.addr,t)}function sy(e,t){e.uniform1uiv(this.addr,t)}function cy(e,t){e.uniform2uiv(this.addr,t)}function ly(e,t){e.uniform3uiv(this.addr,t)}function uy(e,t){e.uniform4uiv(this.addr,t)}function dy(e,t,n){let r=this.cache,i=t.length,a=nv(n,i),o;ev(r,a)||(e.uniform1iv(this.addr,a),tv(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?vv(g0):h0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function fy(e,t,n){let r=this.cache,i=t.length,a=nv(n,i);ev(r,a)||(e.uniform1iv(this.addr,a),tv(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||y0,a[e])}function py(e,t,n){let r=this.cache,i=t.length,a=nv(n,i),o;ev(r,a)||(e.uniform1iv(this.addr,a),tv(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?vv(_0):b0;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function my(e,t,n){let r=this.cache,i=t.length,a=nv(n,i);ev(r,a)||(e.uniform1iv(this.addr,a),tv(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||v0,a[e])}var hy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return rv;case 35664:return iv;case 35665:return av;case 35666:return ov;case 35674:return sv;case 35675:return cv;case 35676:return lv;case 5124:case 35670:return uv;case 35667:case 35671:return dv;case 35668:case 35672:return fv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return hv;case 36295:return gv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return xv;case 36289:case 36303:case 36311:case 36292:return Sv}}(t.type)}},gy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Cv;case 35664:return wv;case 35665:return Tv;case 35666:return Ev;case 35674:return ey;case 35675:return ty;case 35676:return ny;case 5124:case 35670:return ry;case 35667:case 35671:return iy;case 35668:case 35672:return ay;case 35669:case 35673:return oy;case 5125:return sy;case 36294:return cy;case 36295:return ly;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}(t.type)}},_y=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},vy=/(\w+)(\])?(\[|\.)?/g;function yy(e,t){e.seq.push(t),e.map[t.id]=t}function by(e,t,n){let r=e.name,i=r.length;for(vy.lastIndex=0;;){let a=vy.exec(r),o=vy.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){yy(n,l===void 0?new hy(s,e,t):new gy(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new _y(s),yy(n,e)),n=e}}}var xy=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);by(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Sy(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Cy=37297,wy=0,Ty=new uo;function Ey(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var e2={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},t2=new V;function n2(e){return e!==``}function r2(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function i2(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a2=/^[ \t]*#include +<([\w\d./]+)>/gm;function o2(e){return e.replace(a2,s2)}function s2(e,t){let n=i1[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return o2(n)}var c2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l2(e){return e.replace(c2,u2)}function u2(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function d2(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var f2={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},p2={302:`ENVMAP_MODE_REFRACTION`},m2={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function h2(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return f2[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:p2[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:m2[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(n2).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n2).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(n2).join(`
`)).length>0&&(g+=`
`)):(h=[d2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(n2).join(`
`),g=[d2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:i1.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=e2[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,i1.colorspace_pars_fragment,function(e,t){let n=function(e){ho._getMatrix(Ty,ho.workingColorSpace,e);let t=`mat3( ${Ty.elements.map(e=>e.toFixed(4))} )`;switch(ho.getTransfer(e)){case la:return[t,`LinearTransferOETF`];case ua:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ho.getLuminanceCoefficients(t2),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${t2.x.toFixed(4)}, ${t2.y.toFixed(4)}, ${t2.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(n2).join(`
`)),o=o2(o),o=r2(o,n),o=i2(o,n),s=o2(s),s=r2(s,n),s=i2(s,n),o=l2(o),s=l2(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Sy(i,i.VERTEX_SHADER,v),x=Sy(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Ey(i,b,`vertex`),n=Ey(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new xy(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Cy)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=wy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var g2=0,_2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new v2(e),t.set(e,n)),n}},v2=class{constructor(e){this.id=g2++,this.code=e,this.usedTimes=0}};function y2(e,t,n,r,i,a){let o=new hs,s=new _2,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=h1[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,P=he&&!!i.diffuseRoughnessMap,Te=ve&&!!i.iridescenceMap,Ee=ve&&!!i.iridescenceThicknessMap,et=ye&&!!i.sheenColorMap,F=ye&&!!i.sheenRoughnessMap,tt=!!i.specularMap,I=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=be&&!!i.transmissionMap,it=be&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,lt=!!i.extensions,ut=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ho.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?dt.length-1:null,envMapSize:ie?dt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:P,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ye,sheenColorMap:et,sheenRoughnessMap:F,specularMap:tt,specularColorMap:I,specularIntensityMap:nt,transmission:be,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:P&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:F&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:I&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&ho.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&ho.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=h1[t];n=fh.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new h2(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function b2(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function x2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function C2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||x2),r.length>1&&r.sort(t||S2),i.length>1&&i.sort(t||S2)}}}function w2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new C2,e.set(t,[i])):n>=r.length?(i=new C2,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function T2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new H};break;case`SpotLight`:n={position:new V,direction:new V,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var E2=0;function e4(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function t4(e){let t=new T2,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new is,o=new is;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(e4);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=E2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function n4(e){let t=new t4(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function r4(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new n4(e),t.set(n,[a])):r>=i.length?(a=new n4(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var i4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a4=`uniform sampler2D shadow_pass;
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
}`,o4=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],s4=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],c4=new is,l4=new V,u4=new V;function d4(e,t,n){let r=new Tf,i=new B,a=new B,o=new Eo,s=new yh,c=new bh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new hh({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:i4,fragmentShader:a4}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new pu;m.setAttribute(`position`,new Cl(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new uf(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ts(i.x,i.y,{format:mr,type:tr,minFilter:vn,magFilter:vn,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new up(i.x,i.y,er),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ur,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=hn,d.map.depthTexture.magFilter=hn}else l.isPointLight?(d.map=new a1(i.x),d.map.depthTexture=new dp(i.x,En)):(d.map=new ts(i.x,i.y),d.map.depthTexture=new up(i.x,i.y,En)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ur,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=vn,d.map.depthTexture.magFilter=vn):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=hn,d.map.depthTexture.magFilter=hn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),l4.setFromMatrixPosition(l.matrixWorld),e.position.copy(l4),u4.copy(e.position),u4.add(o4[t]),e.up.copy(s4[t]),e.lookAt(u4),e.updateMatrixWorld(),n.makeTranslation(-l4.x,-l4.y,-l4.z),c4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(c4,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ts(i.x,i.y,{format:mr,type:tr}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function f4(e,t){let n=new function(){let t=!1,n=new Eo,r=null,i=new Eo(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ya[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Eo().fromArray(te),ie=new Eo().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function p4(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ma(`canvas`)}function v(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?la:ho.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ae(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ho.getPrimaries(ho.workingColorSpace),r=o.colorSpace===``?null:ho.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=he(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ie(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===dr,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let te={[fn]:e.REPEAT,[pn]:e.CLAMP_TO_EDGE,[mn]:e.MIRRORED_REPEAT},ne={[hn]:e.NEAREST,[gn]:e.NEAREST_MIPMAP_NEAREST,[_n]:e.NEAREST_MIPMAP_LINEAR,[vn]:e.LINEAR,[yn]:e.LINEAR_MIPMAP_NEAREST,[bn]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&va(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=hn,s=s!==1003&&s!==1006&&a.mipmaps.length>0?gn:hn),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ae(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ae(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ho.getPrimaries(ho.workingColorSpace),r=o.colorSpace===``?null:ho.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=he(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===dr,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=t1(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=t1(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ge(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ge(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ho.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=me,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function m4(e,t){return{convert:function(n,r=``){let i,a=ho.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var h4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g4=`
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

}`,_4=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hh({vertexShader:h4,fragmentShader:g4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new uf(new ih(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v4=class extends ba{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new _4,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=null,T=new e_;T.viewport=new Eo;let E=new e_;E.viewport=new Eo;let D=[T,E],O=new l_,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new lc,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new lc,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new lc,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?dr:ur,a=_.stencil?ir:En);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ts(d.textureWidth,d.textureHeight,{format:lr,type:xn,depthTexture:new up(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ts(f.framebufferWidth,f.framebufferHeight,{format:lr,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=wa*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,ne=new n1;ne.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new e_,o.layers.enable(n),o.viewport=new Eo,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new fp,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},y4=new is,b4=new uo;b4.set(-1,0,0,0,1,0,0,0,1);function x4(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(y4.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(b4),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,dh(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function S4(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var C4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),w4=null,T4=class{constructor(e={}){let{canvas:t=function(){let e=ma(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([gr,hr,pr]),g=new Set([xn,En,wn,ir,nr,rr]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=sa;let j=0,M=0,N=null,ee=-1,te=null,ne=new Eo,re=new Eo,ie=null,ae=new H(0),oe=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new Eo(0,0,se,ce),pe=new Eo(0,0,se,ce),me=!1,he=new Tf,ge=new ep,_e=!1,ve=!1,ye=new is,be=new V,xe=new Eo,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return N===null?le:1}let P=n;function Te(e,n){return t.getContext(e,n)}let Ee,et,F,tt,I,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,St,!1),t.addEventListener(`webglcontextrestored`,Ct,!1),t.addEventListener(`webglcontextcreationerror`,wt,!1),P===null){let t=`webgl2`;if((P=Te(t,e))===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}bt()}catch(e){throw t.removeEventListener(`webglcontextlost`,St,!1),t.removeEventListener(`webglcontextrestored`,Ct,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),z(`WebGLRenderer: `+e.message),e}function bt(){Ee=new s0(P),Ee.init(),_t=new m4(P,Ee),et=new S1(P,Ee,e,_t),F=new f4(P,Ee),et.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),tt=new u0(P),I=new b2,nt=new p4(P,Ee,F,I,et,_t,tt),rt=new o0(T),it=new r1(P),vt=new b1(P,it),at=new c0(P,it,tt,vt),ot=new f0(P,at,it,vt,tt),mt=new d0(P,et,nt),dt=new C1(I),st=new y2(T,rt,Ee,et,vt,dt),ct=new x4(T,I),lt=new w2,ut=new r4(Ee),pt=new y1(T,rt,F,ot,p,s),ft=new d4(T,ot,et),yt=new S4(P,tt,et,F),ht=new x1(P,Ee,tt),gt=new l0(P,Ee,tt),tt.programs=st.programs,T.capabilities=et,T.extensions=Ee,T.properties=I,T.renderLists=lt,T.shadowMap=ft,T.state=F,T.info=tt}m!==1009&&(w=new m0(m,t.width,t.height,o,r,i));let xt=new v4(T,P);function St(e){e.preventDefault(),ga(`WebGLRenderer: Context Lost.`),E=!0}function Ct(){ga(`WebGLRenderer: Context Restored.`),E=!1;let e=tt.autoReset,t=ft.enabled,n=ft.autoUpdate,r=ft.needsUpdate,i=ft.type;bt(),tt.autoReset=e,ft.enabled=t,ft.autoUpdate=n,ft.needsUpdate=r,ft.type=i}function wt(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Tt(e){let t=e.target;t.removeEventListener(`dispose`,Tt),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){st.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&st.releaseShaderCache(e)})(e),I.remove(e)}(t)}function Et(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),_e===!0&&dt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,un(e,t,r),e.side=0,e.needsUpdate=!0,un(e,t,r),e.side=2):un(e,t,r)}this.xr=xt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ee.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&e!==le&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){xt.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ne)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),F.viewport(ne.copy(fe).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.scissor(re.copy(pe).multiplyScalar(we()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){F.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=pt.getClearColor(),r=pt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,St,!1),t.removeEventListener(`webglcontextrestored`,Ct,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),w!==null&&w.dispose(),pt.dispose(),lt.dispose(),ut.dispose(),nt.dispose(),I.dispose(),rt.dispose(),ot.dispose(),at.dispose(),vt.dispose(),yt.dispose(),st.dispose(),xt.dispose(),xt.removeEventListener(`sessionstart`,en),xt.removeEventListener(`sessionend`,tn),nn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=Se),nt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ho.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=rt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(_e===!0&&(ve===!0||e!==te)){let t=e===te&&r.id===ee;dt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==dt.numPlanes||v.numIntersection!==dt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ln(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=un(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):un(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(F.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(P,`projectionMatrix`,e.projectionMatrix),A.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(P,be.setFromMatrixPosition(e.matrixWorld)),et.logarithmicDepthBuffer&&A.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(P,`sunShadowMap`,b.state.sunShadowMap,nt),b.state.directionalShadowMap.length>0&&A.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,nt),b.state.spotShadowMap.length>0&&A.setValue(P,`spotShadowMap`,b.state.spotShadowMap,nt),b.state.pointShadowMap.length>0&&A.setValue(P,`pointShadowMap`,b.state.pointShadowMap,nt)),i.isSkinnedMesh){A.setOptional(P,i,`bindMatrix`),A.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(P,`boneTexture`,e.boneTexture,nt))}i.isBatchedMesh&&(A.setOptional(P,i,`batchingTexture`),A.setValue(P,`batchingTexture`,i._matricesTexture,nt),A.setOptional(P,i,`batchingIdTexture`),A.setValue(P,`batchingIdTexture`,i._indirectTexture,nt),A.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(P,`batchingColorTexture`,i._colorsTexture,nt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&mt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(w4===null&&(w4=new ff(C4,16,16,mr,tr),w4.name=`DFG_LUT`,w4.minFilter=vn,w4.magFilter=vn,w4.wrapS=pn,w4.wrapT=pn,w4.generateMipmaps=!1,w4.needsUpdate=!0),w4)),O){if(A.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&ct.refreshFogUniforms(j,a),ct.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}xy.upload(P,dn(v),j,nt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(xy.upload(P,dn(v),j,nt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(P,`center`,i.center),A.setValue(P,`modelViewMatrix`,i.modelViewMatrix),A.setValue(P,`normalMatrix`,i.normalMatrix),A.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];yt.update(n,w),yt.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=at.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;vt.setup(i,r,s,n,c);let h,g=ht;if(c!==null&&(h=it.get(c),(g=gt).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*we()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*we()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Ee.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?it.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ut.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ve=this.localClippingEnabled,(_e=dt.init(this.clippingPlanes,ve))===!0&&dt.setGlobalState(this.clippingPlanes,t),D!==null&&ft.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Et(o,n,t,e),r.add(o)}else Et(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ee.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let L=null;function en(){nn.stop()}function tn(){nn.start()}let nn=new n1;function rn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=ot.update(e),a=e.material;a.visible&&b.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ot.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,xe.z,s,t)}}else a.visible&&b.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rn(i[e],t,n,r)}function an(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),_e===!0&&dt.setGlobalState(T.clippingPlanes,n),r&&F.viewport(ne.copy(r)),i.length>0&&sn(i,t,n),a.length>0&&sn(a,t,n),o.length>0&&sn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function on(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ee.has(`EXT_color_buffer_half_float`)||Ee.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ts(1,1,{generateMipmaps:!0,type:e?tr:xn,minFilter:bn,samples:Math.max(4,et.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ho.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ne;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Ce&&pt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),_e===!0&&dt.setGlobalState(T.clippingPlanes,r),sn(e,n,r),nt.updateMultisampleRenderTarget(a),nt.updateRenderTargetMipmap(a),Ee.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(nt.updateMultisampleRenderTarget(a),nt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&cn(o,t,n,s,l,c)}}function cn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ln(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function un(e,t,n){t.isScene!==!0&&(t=Se);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=st.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=st.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=rt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Tt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return fn(e,s),d}else s.uniforms=st.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=st.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=dt.uniform),fn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ln(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function dn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=xy.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function fn(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function mn(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=et.textureFormatReadable(e.format),t.__typeReadable=et.textureTypeReadable(e.type)),t}nn.setAnimationLoop(function(e){L&&L(e)}),typeof self<`u`&&nn.setContext(self),this.setAnimationLoop=function(e){L=e,xt.setAnimationLoop(e),e===null?nn.stop():nn.start()},xt.addEventListener(`sessionstart`,en),xt.addEventListener(`sessionend`,tn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=xt.enabled===!0&&xt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(t),t=xt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=ut.get(e,C.length),x.init(t),x.state.textureUnits=nt.getTextureUnits(),C.push(x),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,pa,t.reversedDepth),ve=this.localClippingEnabled,_e=dt.init(this.clippingPlanes,ve),b=lt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&rn(e,t,-1/0,T.sortObjects)}rn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),(Ce=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1)&&pt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&dt.beginShadows();let i=x.state.shadowsArray;if(ft.render(i,e,t),_e===!0&&dt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)on(n,r,e,i[t]);Ce&&pt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];an(b,e,n,n.viewport)}}else r.length>0&&on(n,r,e,t),Ce&&pt.render(e),an(b,e,t)}N!==null&&M===0&&(nt.updateMultisampleRenderTarget(N),nt.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),vt.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],nt.setTextureUnits(x.state.textureUnits),_e===!0&&dt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,F.viewport(ne),F.scissor(re),F.setScissorTest(ie),ee=-1;return}if(o.__webglFramebuffer===void 0)nt.setupRenderTarget(e);else if(o.__hasExternalTextures)nt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);nt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&nt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ne.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else ne.copy(fe).multiplyScalar(le).round(),re.copy(pe).multiplyScalar(le).round(),ie=me;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ne),F.scissor(re),F.setScissorTest(ie),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=mn(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,_t.convert(c),_t.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=mn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,_t.convert(u),_t.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;nt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=_t.convert(t.format),_=_t.convert(t.type),v;t.isData3DTexture?(nt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(nt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(nt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&nt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?nt.setTextureCube(e,0):e.isData3DTexture?nt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?nt.setTexture2DArray(e,0):nt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,F.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return pa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ho._getDrawingBufferColorSpace(e),t.unpackColorSpace=ho._getUnpackColorSpace()}};function E4(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new pu;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=e3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=e3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function e3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?er:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Cl(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var t3=new Float64Array(1),n3=new Int32Array(t3.buffer);function r3(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)t3[0]=u[e+t],n^=n3[0]^n3[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,i3(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>i3(e,y,b));return x.setIndex(v>65535?new Tl(_.buffer,1):new wl(_,1)),x}function i3(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var a3={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},o3=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},s3=new r_(-1,1,1,-1,0,1),c3=new class extends pu{constructor(){super(),this.setAttribute(`position`,new El([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new El([0,2,0,0,2,0],2))}},l3=class{constructor(e){this._mesh=new uf(c3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,s3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},u3=class extends o3{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof hh?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=fh.clone(e.uniforms),this.material=new hh({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new l3(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},d3=class extends o3{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},f3=class extends o3{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},p3=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new ts(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tr}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new u3(a3),this.copyPass.material.blending=0,this.timer=new u_}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}d3!==void 0&&(r instanceof d3?n=!0:r instanceof f3&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},m3={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},h3=class extends o3{constructor(){super(),this.isOutputPass=!0,this.uniforms=fh.clone(m3.uniforms),this.material=new gh({name:m3.name,uniforms:this.uniforms,vertexShader:m3.vertexShader,fragmentShader:m3.fragmentShader}),this._fsQuad=new l3(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ho.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},g3={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new H(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},_3=class e extends o3{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new H(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ts(i,a,{type:tr,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new ts(i,a,{type:tr,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new ts(i,a,{type:tr,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=g3;this.highPassUniforms=fh.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new hh({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=fh.clone(a3.uniforms),this.blendMaterial=new hh({uniforms:this.copyUniforms,vertexShader:a3.vertexShader,fragmentShader:a3.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new H,this._oldClearAlpha=1,this._basic=new vd,this._fsQuad=new l3(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new hh({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new hh({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};_3.BlurDirectionX=new B(1,0),_3.BlurDirectionY=new B(0,1);var v3=(()=>{let e=new ff(new Uint8Array([122,142,200,240,255,255].flatMap(e=>[e,e,e,255])),6,1);return e.minFilter=e.magFilter=vn,e.needsUpdate=!0,e})(),y3=`varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,b3=class extends o3{constructor(e,t){super(),this.scene=e,this.camera=t,this.needsSwap=!1,this.rt=new ts(4,4,{type:tr,samples:2,depthTexture:new up(4,4,En)}),this.quad=new l3(new hh({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{tC:{value:this.rt.texture},tD:{value:this.rt.depthTexture},px:{value:new B},nf:{value:new B},w:{value:1},fog:{value:new B(30,85)}},vertexShader:y3,fragmentShader:`uniform sampler2D tC, tD; uniform vec2 px, nf, fog; uniform float w; varying vec2 u;
        float iz(vec2 p){ return (1. - texture2D(tD, p).x * (nf.y - nf.x) / nf.y) / nf.x; }
        // The line sits on the nearer side. A pixel with a drop on both sides is a grass blade or a leaf tip: inking those
        // turns a meadow into scribble, so they are left alone.
        float edge(vec2 d, float m){ float a = (iz(u + d) - m) / m, b = (iz(u - d) - m) / m, s = a + b, thin = smoothstep(.004, .012, min(-a, -b)); return abs(s) * (s > 0. ? .4 : 1.) * (1. - .9 * thin); }
        void main(){ vec4 c = texture2D(tC, u); float m = max(iz(u), 1e-4); vec2 o = px * w, d = o * .7;
          float e = max(max(edge(vec2(o.x, 0.), m), edge(vec2(0., o.y), m)), max(edge(d, m), edge(vec2(d.x, -d.y), m)));
          float far = 1. / m, k = smoothstep(.006, .018, e) * (1. - smoothstep(fog.x * .8, fog.y * .8, far));
          c.rgb = mix(c.rgb, c.rgb * vec3(.2, .11, .17) + vec3(.012, .005, .01), k * .86); gl_FragColor = c; }`}))}setSize(e,t){this.rt.setSize(e,t),this.quad.material.uniforms.px.value.set(1/e,1/t),this.quad.material.uniforms.w.value=Math.max(1.2,t/620)}render(e,t,n){let r=this.quad.material.uniforms;r.nf.value.set(this.camera.near,this.camera.far),this.scene.fog&&r.fog.value.set(this.scene.fog.near,this.scene.fog.far),e.setRenderTarget(this.rt),e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(this.renderToScreen?null:n),this.quad.render(e)}},x3={uniforms:{tDiffuse:{value:null},night:{value:0},dark:{value:0},tone:{value:new V(1,1,1)},sat:{value:1},size:{value:new B(1,1)}},vertexShader:y3,fragmentShader:`uniform sampler2D tDiffuse; uniform float night, dark, sat; uniform vec3 tone; uniform vec2 size; varying vec2 u;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.98, 78.23))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
    void main(){ vec3 c = texture2D(tDiffuse, u).rgb; vec2 p = u * size; float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.12 * sat) * tone;
      c *= .965 + .035 * n(p / 2.2) + .03 * n(p / 70.); vec2 q = u - .5; float r = length(q * vec2(1.05, 1.)); c *= 1. - smoothstep(.4, .92, r) * mix(.22, .5, night);
      c *= 1. - dark * (.42 + .57 * smoothstep(.0, .26, r)); gl_FragColor = vec4(c, 1.); }`},S3=20,C3=17.5,w3=26e5,T3=class{constructor(){this.top=this.at=this.low=1,this.begin()}begin(){this.times=[],this.sum=this.calm=this.rest=0,this.late=-1,this.wait=4,this.nap=40,this.cut=this.rise=null}fit(e,t,n){let r=this.at===this.top;return this.top=Math.min(n,Math.max(1.5,Math.min(2,Math.sqrt(w3/(e*t))))),this.low=Math.min(1,this.top*.75),this.at=r?this.top:Math.min(this.at,this.top),this.at}feed(e){if(this.times.push(e*1e3),this.sum+=e,this.times.length<45&&(this.sum<1.5||this.times.length<10))return!1;let t=this.times.sort((e,t)=>e-t),n=Math.ceil(t.length*.9),r=this.at,i=0;for(let e=0;e<n;e++)i+=t[e]/n;return this.times=[],this.sum=0,this.judge(i),this.at!==r}judge(e){let{cut:t,rise:n}=this;if(this.cut=this.rise=null,this.rest&&this.rest--,e<=S3){this.late=0,t&&(this.nap=40),n&&(this.wait=4),e<C3&&this.at<this.top&&++this.calm>=this.wait&&(this.calm=0,this.rise=this.at,this.at=Math.min(this.top,this.at+.2));return}if(this.calm=0,n){this.at=n,this.wait=Math.min(240,this.wait*2);return}if(t&&e>t.ms*.93){this.at=this.top,this.rest=this.nap,this.nap=Math.min(160,this.nap*2);return}let r=e>34?this.low*.7:this.low;this.rest||this.at<=r||++this.late<2||(this.cut={ms:e},this.at=Math.max(r,this.at*Math.max(.75,Math.sqrt(16/e))))}},{cos:E3,sin:e6,PI:t6}=Math,n6=[0,0,0],r6=[1,1,1],i6=(e,t)=>Array.from({length:e},(n,r)=>t(r/e*t6*2,r)).flat(),a6=(e,t,n,r,i,a=n6,o=r6,s=0,c=10)=>[`cyl`,[e,t,n,c],r,i,a,o,s],G=(e,t,n,r=r6,i=0,a=n6)=>[`ball`,[e],t,n,a,r,i],o6=(e,t,n,r=r6,i=0,a=n6)=>[`dome`,[e],t,n,a,r,i],s6=(e,t,n,r,i=n6,a=r6,o=0,s=10)=>[`cone`,[e,t,s],n,r,i,a,o],c6=(e,t,n,r=n6,i=0)=>[`box`,e,t,n,r,r6,i],K=(e,t,n,r=0,i=n6,a=n6)=>[`limb`,[e,t,10],i,n,a,r6,r],q=(e,t,n,r,i=n6,a=0,o=r6)=>[`ring`,[e,t,28],n,r,i,o,a],l6=(e,t,n,r=1,i=r6,a=0,o=.22)=>[`leaves`,[e,Math.round(100*e*e+34),o,r],t,n,n6,i,a],u6=(e,t,n,r=r6,i=n6)=>[`rock`,[e],t,n,i,r,0],d6=(e,t,n,r,i=n6,a=0,o=.55)=>[`edge`,[e,t,o],n,r,i,r6,a],f6=(e,t=e*.45,n=5)=>Array.from({length:n*2},(r,i)=>{let a=t6/2+i*t6/n,o=i%2?t:e;return[E3(a)*o,e6(a)*o]}),p6=(e,t,n,r=1,i=`#e8365d`)=>[G(.16*r,[e,t,n],i,[1,.95,1]),q(.1*r,.035*r,[e,t+.06*r,n+.1*r],`#ff6f86`,[-.6,0,0]),q(.05*r,.025*r,[e,t+.09*r,n+.14*r],`#ffb0b8`,[-.6,0,0]),...i6(5,i=>[G(.085*r,[e+E3(i)*.13*r,t-.04*r,n+e6(i)*.13*r],`#c9244c`,[1,.8,1])])],m6=(e=1,t=.7,n=`#e2412f`,r=0)=>[K([[0,0,0],[.06*e,e*.5,0],[0,e,0]],[.2*t+.08,.14*t+.03,.17*t+.03],`#fbeed2`),a6(t*.94,t*.3,.12*t,[0,e,0],`#f5d9b0`,n6,r6,r*.6,16),o6(t,[0,e+.04,0],n,[1,.72,1],r),...i6(6,(n,i)=>[G(.12*t,[E3(n)*t*.68,e+.04+t*.5,e6(n)*t*.68],`#fff6e0`,[1,.6,1],r)]),G(.15*t,[0,e+.05+t*.7,0],`#fff6e0`,[1,.5,1],r)],h6=(e={})=>{let{leaf:t=[`#5fbd62`,`#48a862`,`#8fd468`],bark:n=`#6b4a3e`,lean:r=.35,bell:i=`#ffd978`,g:a=.35,door:o=0,s=1}=e;return[K([[0,0,0],[r*.6,.9,0],[-r*.7,1.9,.05],[r*.3,2.9,0],[0,3.5,0]],[.46,.3,.24,.2,.1],n),...i6(5,e=>[K([[E3(e)*.2,.35,e6(e)*.2],[E3(e)*.6,.12,e6(e)*.6],[+E3(e+.3),-.04,+e6(e+.3)]],[.17,.1,.03],n)]),K([[-.1,2,0],[-.8,2.4,.2],[-1.25,2.3,.35],[-1.4,2.55,.4]],[.13,.09,.06,.03],n),K([[.05,2.3,0],[.8,2.7,.1],[1.3,2.6,.2]],[.12,.08,.04],n),l6(1.3,[0,3.9,0],t[0],3,[1.1,.85,1]),l6(.95,[-1.15,3.15,.2],t[1],5,[1.05,.8,1]),l6(.95,[1.15,3.3,.1],t[2],7,[1.05,.8,1]),l6(.8,[.2,3.2,.85],t[2],9,[1.1,.75,1]),l6(.8,[0,3.2,-.9],t[1],10,[1.1,.75,1]),...i?i6(7,(e,t)=>{let r=E3(e)*1.45,o=e6(e)*1.1,s=2.15-t%3*.2;return[a6(.012,.012,.7,[r,s+.4,o],n,n6,r6,0,4),a6(.05,.15,.2,[r,s,o],i,n6,r6,a),G(.045,[r,s-.12,o],`#fff3c0`,r6,a*2)]}):[],...o?[d6([[-.23,0],[.23,0],[.23,.5],[.12,.72],[-.12,.72],[-.23,.5]],.09,[.12,.02,.42],`#b5402f`,n6,0,.85),G(.035,[.25,.32,.52],`#f3c14f`),G(.1,[-.02,1.35,.27],`#ffe08a`,[1,1.1,.5],.9),q(.11,.03,[-.02,1.35,.3],`#4b332c`)]:[]]},g6=(e=`#5b3f4e`,t=`#e8365d`,n=0)=>[K([[-1.2,-.1,0],[-1,.9,.1],[-.1,1.5,0],[.5,.8,-.1],[.1,.35,.1],[-.2,.8,.2]],[.15,.13,.1,.08,.06,.02],e),K([[.9,-.1,.2],[1.2,1,.1],[.5,1.9,0],[-.3,1.7,-.2],[-.4,1.2,-.1]],[.14,.12,.09,.06,.02],e),K([[0,-.1,-.3],[.3,1.2,-.3],[1.1,1.4,-.2],[1.6,.7,0]],[.12,.1,.07,.02],e),...[[-1.12,.5,.1,1],[-.75,1.3,.1,.5],[-.05,1.55,0,-.2],[1.22,.6,.2,-1.2],[1,1.5,.05,-.8],[.4,2,0,.1],[-.3,1.75,-.1,.8],[.8,1.45,-.25,.1],[1.45,1.15,-.1,-.9]].map(([e,t,n,r])=>s6(.055,.28,[e,t+.08,n],`#d8b8a8`,[0,0,r])),...p6(-.95,1.05,.2,1.5,t),...p6(.55,1.85,.12,1.7,t),...p6(1.25,1.2,.15,1.3,t),...[[-.6,1.42],[.2,1.1],[1.1,.4],[0,1.75]].map(([e,t],n)=>G(.13,[e,t,.1],`#5f9455`,[1.3,.35,.8],0,[0,0,n]))],_6=9.4,v6=`#cfc8dc`,y6=`#a79fbd`,b6=`#d9503f`,x6=`#3e63a8`,S6=`#e8b04a`,C6=(e,t,n)=>[d6([[-.13,-.2],[.13,-.2],[.13,.1],[0,.26],[-.13,.1]],.07,[e,t,n],`#ffd27a`,n6,.9,.85)],w6=[[a6(2,2.3,.35,[0,.05,0],y6,n6,r6,0,14),...i6(7,(e,t)=>[u6(.38+t%3*.14,[E3(e)*1.7,.2,e6(e)*1.6],t%2?y6:v6)]),a6(.9,1.1,.9,[-.2,.6,-.3],v6,n6,r6,0,12),c6([.3,.7,.3],[.5,1.1,-.5],v6,[0,.3,.25]),l6(.5,[-.9,.5,.7],`#5fae62`,21,[1.2,.7,.7],0,.14),...p6(-.7,.85,1,1.1),...p6(.9,.5,1.1,.9)],[a6(1.95,2.35,.5,[0,.12,0],y6,n6,r6,0,14),...i6(10,(e,t)=>[u6(.4+t%3*.1,[E3(e)*1.95,.12,e6(e)*1.95],t%2?y6:v6)]),a6(1.12,1.35,1.7,[0,.95,0],v6,n6,r6,0,14),q(1.2,.07,[0,1.75,0],y6,[1.57,0,0]),d6([[-.42,0],[.42,0],[.42,.8],[.2,1.15],[-.2,1.15],[-.42,.8]],.14,[0,.3,1.32],`#8a4a34`,n6,0,.85),q(.1,.025,[.16,.85,1.49],`#f3c14f`)],[a6(1.02,1.12,3.2,[0,3.3,0],v6,n6,r6,0,14),a6(1.4,1.05,.5,[0,5,0],y6,n6,r6,0,14),...i6(9,e=>[c6([.34,.4,.24],[E3(e)*1.28,5.42,e6(e)*1.28],v6,[0,-e+1.57,0])]),...C6(0,2.9,1.1),...C6(.38,4,1.02),a6(.5,.62,2.3,[1.6,1.3,.2],v6,n6,r6,0,12),a6(.42,.52,1.6,[-1.5,1,.5],y6,n6,r6,0,12)],[a6(.72,.54,.35,[1.6,2.6,.2],y6,n6,r6,0,12),s6(.85,1.6,[1.6,3.55,.2],x6,n6,r6,0,12),G(.09,[1.6,4.4,.2],`#f3c14f`),s6(.68,1.2,[-1.5,2.4,.5],x6,n6,r6,0,12),G(.08,[-1.5,3.05,.5],`#f3c14f`),...C6(1.6,1.9,.8),q(.42,.08,[0,3.7,1.04],S6),...i6(8,e=>[c6([.1,.1,.08],[E3(e)*.5,3.7+e6(e)*.5,1.04],S6,[0,0,e])]),K([[0,3.7,1.12],[0,3.95,1.12]],[.03,.02],`#7a4a34`),K([[0,3.7,1.12],[.18,3.64,1.12]],[.03,.02],`#7a4a34`)],[a6(.8,.88,1,[0,5.7,0],v6,n6,r6,0,12),...C6(0,5.75,.84),s6(1.2,2.2,[0,7.3,0],b6,n6,r6,0,14),a6(.035,.035,.7,[0,8.6,0],S6),q(.86,.05,[0,_6,0],S6),d6(f6(.66),.22,[0,_6,0],`#a9823f`,n6,0,.35),l6(.5,[-.7,1.4,1.05],`#5fae62`,21,[1,1.3,.5],0,.14),l6(.42,[-.85,2.4,.8],`#6fbf63`,22,[.9,1.5,.5],0,.13),...p6(-.6,1.8,1.4,1.1),...p6(-.95,2.6,1.05,1),...p6(-.5,1.1,1.45,1)],[d6(f6(.7),.26,[0,_6,0],`#ffe58a`,n6,1.1,.35)]],T6=e=>[-1,1].flatMap(e),E6=e=>e<0?`L`:`R`,eb=`#3a4a94`,tb=`#2c3873`,nb={dampling:[[`body`,[0,.05,0],[o6(.52,[0,0,0],eb,[1,1.75,.95]),...i6(8,e=>[G(.15,[E3(e)*.46,.05,e6(e)*.44],tb)]),G(.26,[0,.42,.26],`#6f86d8`,[1,1.15,.55])]],[`head`,[0,.85,0],[G(.42,[0,1.08,.02],eb,[1.05,.95,1]),...T6(e=>[G(.125,[e*.17,1.14,.35],`#fff7cf`,[1,1.2,.5],.9),G(.055,[e*.15,1.13,.42],`#20264a`),K([[e*.22,1.35,0],[e*.42,1.58,0],[e*.34,1.8,0]],[.09,.06,.01],`#e6d3a0`),s6(.1,.3,[e*.48,1.1,-.02],eb,[0,0,-e*1.3],[1,1,.5])]),K([[-.18,.92,.37],[0,.86,.42],[.18,.92,.37]],[.015,.03,.015],`#fff7cf`,.5)]],...T6(e=>[[`arm`+E6(e),[e*.34,.85,.08],[K([[e*.36,.84,.08],[e*.5,.56,.1],[e*.46,.22,.14]],[.08,.07,.05],eb),G(.1,[e*.46,.17,.15],`#6f86d8`)]]])],hullback:[[`body`,[0,1.1,0],[G(1.5,[0,1.05,0],`#5fa394`,[1.12,.5,1.22]),q(1.7,.14,[0,1.12,0],`#e6d3a0`,[1.57,0,0],0,[1.02,1.1,1]),K([[0,1,1.4],[0,1.25,2.1],[0,1.9,2.5],[0,2.15,2.85]],[.46,.42,.36,.36],`#6fb5a4`),G(.52,[0,2.2,3.05],`#7cc4b0`,[1,.85,1.15]),G(.34,[0,2.02,3.5],`#9adcc4`,[1.1,.65,1]),...T6(e=>[K([[e*.25,2.6,2.95],[e*.45,2.95,2.75],[e*.4,3.2,2.4]],[.12,.08,.01],`#fdf0d5`),G(.04,[e*.12,2.12,3.82],`#3a6f86`),K([[e*.28,1.95,3.6],[e*.6,1.75,3.75],[e*.8,1.9,3.6]],[.05,.035,.01],`#e6d3a0`)])]],[`shell`,[0,1.7,-.5],[o6(1.6,[0,1.15,0],`#3f7f9a`,[1.12,.8,1.2]),...i6(8,e=>[o6(.42,[E3(e)*1.25,1.55,e6(e)*1.35],`#6fb0c0`,[1,.5,1],0,[e6(e)*.6,0,-E3(e)*.6])]),a6(.42,.5,1.5,[0,3,-.1],v6,n6,r6,0,12),a6(.56,.44,.2,[0,3.75,-.1],y6,n6,r6,0,12),s6(.62,1,[0,4.35,-.1],b6,n6,r6,0,12),a6(.28,.32,.9,[.68,2.65,.15],v6),s6(.42,.65,[.68,3.4,.15],x6),a6(.26,.3,.6,[-.62,2.5,.2],y6,[0,0,.2]),a6(.015,.015,.5,[0,5.05,-.1],S6),d6([[0,0],[.45,.12],[0,.28]],.03,[0,5,-.1],`#f3c14f`),...C6(0,3.15,.36),l6(.45,[-.3,2.5,.6],`#6fbf63`,4,[1.4,.5,1],0,.14),...[[1,2.1,.7],[-1.1,2.1,.5],[.3,2.2,1.2]].map(([e,t,n],r)=>s6(.13,.28,[e,t,n],r%2?`#ff9aa0`:`#ffd6b0`,n6,r6,0,7))]],...T6(e=>[[`eye`+E6(e),[e*.33,2.45,3.3],[G(.15,[e*.33,2.45,3.36],`#fff3b0`,r6,.5),G(.065,[e*.35,2.46,3.49],`#2a1a20`,[.7,1.6,.7])]],[`claw`+E6(e),[e*1.1,1,.9],[K([[e*1.05,.95,.9],[e*1.7,.55,1.35],[e*2,.1,1.7]],[.4,.36,.24],`#6fb5a4`),...[-.16,0,.16].map(t=>s6(.07,.24,[e*2.05+t,.1,1.92],`#fdf0d5`,[1.57,0,0]))]],...[-1.1,-.2,.7].map((t,n)=>[`leg`+E6(e)+n,[e*1.1,.95,t],[K([[e*1.1,.9,t],[e*(1.6+(n===1?.1:0)),.5,t*1.15],[e*1.85,.08,t*1.25]],[.34,.3,.18],`#62a596`)]])])],squall:[[`body`,[0,.9,0],[G(.7,[0,.9,0],`#7d8fc8`,[.9,1.15,.9]),G(.52,[0,.8,.35],`#c3ccf4`,[.9,1.1,.8]),G(.46,[0,1.9,.25],`#93a3da`),s6(.2,.6,[0,1.82,.82],`#f3b63f`,[1.75,0,0],[1,1,.8]),...T6(e=>[G(.13,[e*.22,2,.58],`#fff3b0`,r6,.7),G(.055,[e*.23,2,.7],`#2a1a20`),K([[e*.36,2.25,.55],[e*.12,2.14,.7]],[.05,.04],`#46548c`),K([[e*.22,.25,.3],[e*.25,-.1,.4]],[.09,.06],`#f3b63f`)]),...i6(5,e=>[d6([[-.05,0],[.09,0],[.02,.18],[.12,.18],[-.05,.5],[0,.22],[-.1,.22]],.04,[E3(e)*.27,2.28,.2+e6(e)*.27],`#ffd34d`,[0,-e+1.57,0],.8)]),q(.29,.05,[0,2.3,.2],`#f3b63f`,[1.57,0,0])]],...T6(e=>[[`wing`+E6(e),[e*.45,1.1,0],[d6([[0,-.5],[1.4,-.95],[1.55,1.1],[.7,.8],[0,.6]].map(([t,n])=>[t*e,n]),.12,[e*.4,1.1,0],`#8397e2`,[-1.1,0,0],0,.72),K([[e*.35,1.25,-.45],[+e,1.4,-.75],[e*1.95,1.4,-.8]],[.12,.1,.07],`#f3d9a0`),d6(f6(.22),.07,[e*1.15,1.3,0],`#ffe08a`,[-1.1,0,0],.5)]],[`tip`+E6(e),[e*1.85,1.1,0],[d6([[0,-.95],[1.1,-.35],[1.7,1.2],[.6,.85],[.1,1.1]].map(([t,n])=>[t*e,n]),.1,[e*1.8,1.1,0],`#aab8f2`,[-1.1,0,0],0,.7),d6(f6(.17),.07,[e*2.4,1.26,0],`#ffe08a`,[-1.1,0,0],.5)]]]),[`tail`,[0,.9,-.6],T6(e=>[K([[e*.2,.7,-.5],[e*.55,.7,-1.3],[e*.2,.75,-2.1],[e*.8,.8,-2.9]],[.14,.11,.09,.02],e>0?`#e2574a`:`#f3b63f`)])]],rimebell:[[`bell`,[0,2.6,0],[a6(.42,1.25,2.4,[0,1.85,0],`#b4dcf6`,n6,r6,.1,18),q(1.25,.11,[0,.66,0],`#f4fbff`,[1.57,0,0],.2),q(.98,.05,[0,1.3,0],`#6fa0dd`,[1.57,0,0]),q(.68,.05,[0,2.1,0],`#6fa0dd`,[1.57,0,0]),...i6(6,e=>[d6(f6(.2,.06,6),.05,[E3(e)*.93,1.68,e6(e)*.93],`#ffffff`,[0,-e+1.57,0],.4)]),...i6(9,e=>[G(.15,[E3(e)*.4,3.05,e6(e)*.4],`#ffffff`)]),G(.42,[0,3.5,0],`#e2f0fc`,[.9,1.08,.9]),...T6(e=>[G(.05,[e*.14,3.52,.37],`#29407c`,[1,1.6,.6]),G(.06,[e*.24,3.4,.3],`#f4b8d0`,[1,.7,.4]),K([[e*.35,3.7,-.05],[e*.72,3,-.25],[e*1.05,1.9,-.4],[e*1.5,1.2,-.4]],[.24,.26,.22,.03],`#f4fbff`),K([[e*.36,2.85,.1],[e*.95,2.58,.35],[e*1.18,2.9,.6]],[.15,.13,.07],`#c9e6f8`),G(.1,[e*1.2,2.97,.64],`#dcecfb`)]),G(.05,[0,3.3,.37],`#e08aa8`,[1.2,.6,.5]),o6(.46,[0,3.55,-.05],`#f4fbff`),q(.4,.05,[0,3.86,0],`#f3c14f`,[1.57,0,0]),...i6(7,(e,t)=>[s6(.08,.5+t%2*.35,[E3(e)*.38,4.12+t%2*.15,e6(e)*.38],`#8fdcff`,[e6(e)*.15,0,-E3(e)*.15],r6,.5,6)]),K([[1.2,.9,.72],[1.24,3,.62],[1.24,4,.6]],[.04,.045,.04],`#6fa0dd`),d6(f6(.42,.12,6),.09,[1.24,4.3,.6],`#e4f6ff`,n6,.7)]],[`clapper`,[0,2.4,0],[a6(.04,.04,1.3,[0,1.2,0],`#6fa0dd`),G(.3,[0,.48,0],`#ffe9a8`,r6,1)]],...Array.from({length:6},(e,t)=>{let n=E3(t*1.047+.5),r=e6(t*1.047+.5);return[`ten`+t,[n*1.1,.75,r*1.1],[s6(.15,.7,[n*1.12,.35,r*1.12],`#e4f6ff`,[t6,0,0],r6,.25,7),s6(.09,.4,[n*1.02-r*.3,.45,r*1.02+n*.3],`#c9e6f8`,[t6,0,0],r6,.25,7)]]})],tangle:[[`base`,[0,.2,0],[...i6(8,(e,t)=>[K([[E3(e)*.3,1.2,e6(e)*.3],[E3(e)*.75,.55,e6(e)*.75],[E3(e+.35)*1.4,.12,e6(e+.35)*1.4],[E3(e+.7)*1.95,.05+t%2*.4,e6(e+.7)*1.8]],[.24,.2,.13,.02],t%2?`#7d5560`:`#66434f`)])]],[`stalk`,[0,.9,0],[K([[0,.8,0],[.12,1.6,0],[-.06,2.4,0],[0,3,.1]],[.62,.5,.55,.3],`#7d5560`),K([[.3,.9,.3],[-.35,1.5,.5],[.3,2.1,.52],[-.3,2.7,.42]],[.1,.11,.1,.06],`#a07276`),...[[.38,1.15,.42],[-.4,1.7,.42],[.4,2.2,.42]].map(([e,t,n])=>s6(.07,.28,[e,t,n],`#e8cdb0`,[.9,0,e>0?-1:1])),...p6(0,1.9,.62,2.6)]],[`head`,[0,2.9,0],[G(.56,[0,3.45,.1],`#a07276`,[1,1.02,.92]),...T6(e=>[G(.15,[e*.21,3.52,.55],`#ffb03d`,[1.15,.9,.5],1),G(.05,[e*.2,3.52,.65],`#3a1420`,[.6,1.6,.6]),K([[e*.42,3.82,.48],[e*.22,3.7,.62],[e*.06,3.62,.63]],[.02,.07,.05],`#4b2f3c`)]),K([[0,3.5,.6],[.02,3.38,.9],[-.02,3.22,.98]],[.11,.08,.02],`#7d5560`),K([[-.22,3.12,.52],[0,3.06,.6],[.22,3.16,.52]],[.02,.04,.02],`#3a1420`),l6(.5,[-.45,4,.05],`#6fae5c`,5,[1.1,.6,1],0,.15),l6(.45,[.5,4,.05],`#5b9a54`,6,[1.1,.6,1],0,.15),...p6(.02,4.2,.35,2)]],...Array.from({length:6},(e,t)=>{let n=t*.5+.32,r=E3(n),i=e6(n);return[`petal`+t,[r*.4,3.55+i*.35,.05],[K([[r*.4,3.55+i*.35,.05],[r*.85,3.7+i*.75,0],[r*1.25,3.75+i*1.1,.05]],[.13,.09,.02],t%2?`#66434f`:`#7d5560`),...p6(r*.92,3.78+i*.8,.12,1.5)]]}),...T6(e=>[[`vine`+E6(e),[e*.4,2.6,.1],[K([[e*.4,2.6,.1],[e*1.15,2.75,.25],[e*1.5,2.1,.6],[e*1.85,2.35,.95]],[.22,.17,.14,.09],`#7d5560`),...[-.5,0,.5].map(t=>K([[e*1.85,2.35,.95],[e*2.05+t*.2,2.6+t*.1,1.1],[e*2.05+t*.45,2.95-Math.abs(t)*.4,1.25]],[.07,.05,.01],`#66434f`)),s6(.06,.26,[e*1.15,2.95,.25],`#e8cdb0`),l6(.28,[e*.75,2.78,.15],`#6fae5c`,8,[1.2,.7,1],0,.12)]]])]},{cos:rb,sin:ib,PI:ab}=Math,ob=[0,0,0],sb=[1,1,1],cb=e=>[-1,1].flatMap(e),J=(e,t,n,r=sb,i=0,a=ob)=>[`orb`,[e],t,n,a,r,i],lb=(e,t,{from:n=-ab,to:r=ab,folds:i=0,deep:a=0,at:o=ob,rot:s=ob,s:c=sb,cut:l,out:u}={})=>[`drape`,[e,n,r,i,a,l,u],o,t,s,c,0],ub=(e,t,n,r,i=.1)=>[lb(e,t,r),lb(e,n,{...r,cut:[1-i,1],out:.012})],db=(e,t)=>Array.from({length:e},(n,r)=>t(e>1?r/(e-1):0,r)).flat(),fb=(e,t,n,{r=.075,iris:i=`#5a8f4a`,lid:a,white:o=`#fff8ea`,turn:s=.32}={})=>{let c=[0,Math.sign(e)*s,0],l=Math.sign(e)*s,u=r=>[e+ib(l)*r,t,n+rb(l)*r];return[J(r,[e,t,n],o,[.92,1.15,.5],0,c),J(r*.66,u(r*.27),i,[.95,1.1,.45],0,c),J(r*.4,u(r*.44),`#1d1218`,[.95,1.1,.4],0,c),G(r*.2,[u(r*.62)[0]+r*.2,t+r*.34,u(r*.62)[2]],`#ffffff`,sb,.6),...a?[K([[e-r*1.05,t+r*.5,n+r*.1],[e,t+r*1.12,n+r*.42],[e+r*1.05,t+r*.5,n+r*.1]].map(([t,n,r])=>[t,n,r+(t-e)*-Math.sign(e)*.3]),[r*.12,r*.3,r*.12],a)]:[]]},pb=(e,t,n,r,i=n)=>{let a=t=>{let n=t*(e.length-1),r=Math.min(e.length-2,n|0),i=n-r;return e[r].map((t,n)=>t+(e[r+1][n]-t)*i)};return[...db(7,(e,r)=>{let[o,s,c]=a(e),l=t*(1-e*.42);return cb(e=>[J(l,[o+e*l*.42,s-(e>0?l*.5:0),c+(r%2?.01:-.01)],e>0?n:i,[.72,1.05,.8],0,[0,0,e*.5])])}),q(t*.55,t*.2,a(1),r,[1.57,0,0]),K([a(1),[a(1)[0],a(1)[1]-t*1.2,a(1)[2]+.02]],[t*.5,t*.05],n)]},mb=`#dfa544`,hb=`#a8702a`,gb=`#f7d07c`,_b=`#cf4336`,vb=`#e9d6ad`,yb=`#c4a877`,bb=`#6a4433`,xb=`#4b2e27`,Sb={hip:.52,neck:1.1,shoulder:1.03,wide:.34,back:.5,legs:.15,girth:1,torso:[lb([[.2,1.1],[.3,1],[.34,.8],[.32,.62],[.36,.44]],vb,{folds:7,deep:.03}),...ub([[.25,1.1],[.36,.99],[.375,.82],[.36,.68],[.45,.5],[.57,.33]],_b,`#f6e6c4`,{from:.42,to:2*ab-.42,folds:9,deep:.085},.07),...cb(e=>[K([[e*.1,1.05,.29],[e*.155,.84,.36],[e*.15,.68,.36],[e*.2,.5,.42],[e*.245,.335,.535]],[.022,.028,.026,.028,.03],`#f6e6c4`),...db(4,t=>[G(.026,[e*(.205+t*.03),.98-t*.4,.325+t*.04],gb,[1,1,.6])])]),lb([[.27,1.16],[.33,1.1],[.4,1],[.42,.94]],mb),q(.415,.028,[0,.945,0],hb,[1.57,0,0]),q(.3,.036,[0,1.13,0],hb,[1.57,0,0]),...i6(10,e=>[a6(.026,.03,.04,[ib(e)*.385,1.045,rb(e)*.385],gb,[rb(e)*.9,0,-ib(e)*.9],sb,0,6)]),...cb(e=>[K([[e*.2,1.02,.3],[e*.12,.9,.41]],[.016,.016],yb)]),d6([[-.13,.08],[.13,.08],[.14,-.03],[0,-.14],[-.14,-.03]],.055,[0,.82,.4],`#7e8798`,ob,0,.8),d6(f6(.075),.03,[0,.83,.455],gb,ob,.25,.5),q(.375,.036,[0,.655,0],bb,[1.57,0,0],0,[1,1,1.5]),d6([[-.075,-.06],[.075,-.06],[.075,.06],[-.075,.06]],.035,[0,.655,.4],mb,ob,0,.7),c6([.05,.05,.03],[0,.655,.435],xb),c6([.16,.15,.09],[-.26,.585,.36],bb,[0,-.6,0]),d6([[-.085,.05],[.085,.05],[.07,-.05],[0,-.075],[-.07,-.05]],.03,[-.29,.615,.405],`#835640`,[0,-.6,0],0,.8),G(.018,[-.305,.575,.435],gb),K([[.31,.66,.27],[.36,.5,.34],[.39,.36,.4]],[.035,.035,.015],xb),K([[.31,.68,.27],[.29,.79,.245]],[.024,.028],`#e8dcc0`),G(.032,[.288,.8,.243],mb),...db(4,(e,t)=>[q(.1+t%2*.012,.018,[.43+e*.045,.54,-.03],t%2?vb:yb,[.1,1.45,0])]),K([[.17,1.4,-.33],[.23,1.31,-.5],[.3,1.04,-.52],[.36,.8,-.42],[.34,.66,-.24]],[.042,.044,.044,.044,.038],`#3f4a63`),...[[.205,1.35,-.445,.9],[.243,1.25,-.525,.3],[.268,1.15,-.54,.1],[.292,1.05,-.525,-.1],[.318,.95,-.495,-.25],[.343,.86,-.455,-.4],[.358,.77,-.39,-.7]].map(([e,t,n,r])=>q(.047,.01,[e,t,n],`#7d8db2`,[1.57+r,0,0]))],head:[J(.42,[0,1.5,0],mb,[1,1.02,1]),q(.424,.02,[0,1.5,0],hb,[0,1.57,0],0,[1.02,1.02,1]),q(.424,.018,[0,1.62,0],hb,[1.57,0,0],0,[.96,.96,1]),lb([[.36,1.27],[.33,1.19],[.31,1.13]],hb),a6(.27,.3,.1,[0,1.49,.35],hb,[1.57,0,0],sb,0,22),q(.262,.04,[0,1.49,.4],gb),J(.245,[0,1.49,.36],`#1b2747`,[1,1,.34]),J(.195,[0,1.475,.39],`#c08a6b`,[1,1,.36]),K([[-.17,1.58,.43],[-.05,1.635,.462],[.1,1.63,.455],[.17,1.57,.43]],[.03,.055,.05,.025],`#2e3f73`),...cb(e=>[...fb(e*.083,1.505,.45,{r:.056,iris:`#e59a2f`,lid:`#5b3428`,turn:.15}),K([[e*.035,1.592,.475],[e*.085,1.612,.475],[e*.135,1.592,.46]],[.008,.014,.006],`#2a2540`),G(.03,[e*.128,1.43,.445],`#d98a74`,[1.2,.7,.4])]),G(.024,[0,1.452,.468],`#c98a6c`,[1,.9,.7]),K([[-.045,1.398,.452],[0,1.383,.46],[.05,1.402,.452]],[.007,.01,.007],`#6b3530`),...i6(10,e=>[a6(.02,.024,.04,[rb(e)*.272,1.49+ib(e)*.272,.425],gb,[1.57,0,0],sb,0,6)]),K([[-.19,1.62,.468],[-.13,1.675,.472]],[.01,.014],`#ffffff`,.5),...cb(e=>[q(.05,.013,[e*.335,1.49,.375],gb,[0,e*.7,0]),a6(.018,.018,.09,[e*.32,1.49,.37],hb,[0,0,1.57],sb,0,6)]),...cb(e=>[a6(.13,.15,.09,[e*.4,1.52,.02],hb,[0,0,e*-1.57],sb,0,18),J(.115,[e*.425,1.52,.02],`#2f5f78`,[.35,1,1]),q(.125,.024,[e*.447,1.52,.02],gb,[0,1.57,0]),...[-.045,.045].flatMap(t=>[a6(.01,.01,.23,[e*.468,1.52,.02+t],hb,ob,sb,0,6),a6(.01,.01,.23,[e*.47,1.52+t,.02],hb,[1.57,0,0],sb,0,6)])]),a6(.09,.12,.08,[0,1.93,0],hb,ob,sb,0,14),q(.095,.02,[0,1.965,0],gb,[1.57,0,0]),...[[0,.62,`#3e6cc4`],[-.055,.54,`#5b8fe0`],[.055,.55,`#2f56a4`],[0,.42,`#86b4f2`]].map(([e,t,n],r)=>K([[e*.4,1.95,0],[e,1.95+t*.55,-.03+r*.02],[e*1.7,1.95+t*.86,-.2+r*.03],[e*2.1,1.95+t*.62,-.42+r*.05]],[.025,.065,.075,.012],n)),a6(.062,.07,.08,[.165,1.41,-.36],hb,[-1.35,0,-.42],sb,0,14),G(.022,[-.21,1.8,.29],`#b8863a`,[1.6,1,.4]),K([[.2,1.77,.3],[.27,1.69,.31]],[.006,.008],`#8a5c22`)],leg:[lb([[.115,.02],[.13,-.12],[.12,-.24],[.135,-.33]],vb,{folds:5,deep:.05}),J(.068,[0,-.15,.095],yb,[1,1.1,.4]),q(.128,.022,[0,-.32,.005],bb,[1.57,0,0]),lb([[.12,-.3],[.13,-.42],[.14,-.5]],bb),J(.13,[0,-.45,.09],bb,[.98,.62,1.4]),J(.105,[0,-.448,.17],mb,[1.08,.66,1]),c6([.25,.045,.39],[0,-.505,.075],xb),...[-.36,-.41].map(e=>K([[-.08,e,.12],[.08,e,.12]],[.012,.012],vb))],arm:e=>[K([[0,.03,0],[.06*e,-.13,0],[.045*e,-.28,.03]],[.135,.12,.125],_b),K([[.045*e,-.27,.03],[.045*e,-.33,.035]],[.14,.135],`#f6e6c4`),K([[.045*e,-.3,.03],[.035*e,-.4,.05]],[.09,.082],vb),q(.092,.024,[.035*e,-.385,.045],mb,[1.4,0,0]),J(.098,[.03*e,-.47,.06],bb,[.9,1.05,1.05]),K([[-.04*e,-.42,.09],[-.07*e,-.49,.12]],[.038,.03],bb),G(.045,[.12*e,-.02,.06],gb,[.4,1,1])]},Cb=`#a8694a`,wb=`#4a2836`,Tb=`#38202c`,Eb=`#4f8f52`,e8=`#86bf62`,t8=`#ecc96a`,n8=`#c99a45`,r8=`#f29aae`,i8=`#fbf0d8`,a8=(e,t,n,r=1)=>d6([[0,.14],[.055,.06],[.05,-.04],[0,-.15],[-.05,-.04],[-.055,.06]].map(([e,t])=>[e*r,t*r]),.014,e,t,n,0,.35),o8=(e,t,n,r,i=1,a=`#ffc83d`,o=[1.2,0,0])=>[...i6(6,a=>[J(.042*i,[e+rb(a)*.052*i,t+ib(a)*.03*i,n+ib(a)*.045*i],r,[1,.5,1],0,o)]),G(.03*i,[e,t+.02*i,n+.012*i],a)],s8={hip:.5,neck:1.08,shoulder:1.02,wide:.25,back:.42,legs:.115,girth:.8,torso:[lb([[.14,1.08],[.23,1],[.25,.86],[.2,.72],[.22,.66]],Eb),...ub([[.2,.72],[.31,.6],[.43,.44],[.5,.3]],i8,`#ffd9df`,{folds:12,deep:.07},.05),lb([[.2,.72],[.33,.6],[.44,.46],[.49,.37]],`#35703f`,{folds:10,deep:.1}),...i6(9,(e,t)=>{let n=e+.35,r=t%2?e8:`#6aa858`,i=[ib(n),rb(n)];return[K([[i[0]*.19,.73,i[1]*.19],[i[0]*.36,.6,i[1]*.36],[i[0]*.47,.46,i[1]*.47],[i[0]*.55,.36,i[1]*.55]],[.05,.095,.08,.008],r),K([[i[0]*.27,.755,i[1]*.27],[i[0]*.445,.645,i[1]*.445],[i[0]*.56,.44,i[1]*.56]],[.008,.01,.004],`#cfe79a`)]}),...db(4,(e,t)=>cb(t=>[K([[t*-.05,.96-e*.17,.225+(1-e)*.01],[t*.05,.92-e*.17,.23]],[.009,.009],`#ffe6ad`)])),...ub([[.245,.72],[.4,.61],[.52,.47],[.575,.35]],i8,r8,{from:-.5,to:.5,folds:9,deep:.04},.16),d6([[-.11,.06],[.11,.06],[.095,-.07],[-.095,-.07]],.02,[0,.53,.5],`#f3dba4`,[-.68,0,0],0,.85),...[-.06,0,.06].flatMap((e,t)=>[K([[e,.58,.47],[e*1.3,.68,.48]],[.008,.006],e8),J(.03,[e*1.3-.02,.69,.482],e8,[1.3,.5,.6],0,[0,0,.5]),J(.03,[e*1.3+.02,.695,.482],t===1?`#a9d977`:e8,[1.3,.5,.6],0,[0,0,-.5])]),q(.215,.026,[0,.715,0],`#8a5c3e`,[1.57,0,0]),...cb(e=>[J(.06,[e*.075,.72,-.24],r8,[1.3,.75,.5],0,[0,0,e*.4]),K([[e*.03,.71,-.25],[e*.1,.52,-.37]],[.03,.022],r8)]),G(.035,[0,.72,-.26],`#d9718a`),...i6(8,e=>[a8([ib(e)*.2,1,rb(e)*.185],e8,[-.95,0,0].map((t,n)=>n===0?t*rb(e):n===2?ib(e)*.95:0),.78)]),q(.13,.022,[0,1.06,0],r8,[1.57,0,0]),J(.034,[0,.965,.25],`#ffd978`,[.8,1.2,.6],.6),K([[-.17,1.03,.12],[.03,.88,.265],[.2,.72,.17],[.27,.62,-.02]],[.018,.018,.018,.018],`#8a5c3e`),lb([[.115,.66],[.12,.58],[.09,.49]],`#b98350`,{at:[.34,0,-.06]}),...[.65,.59,.53].map(e=>q(.112-(.65-e)*.16,.014,[.34,e,-.06],`#8a5c3e`,[1.57,0,0])),l6(.1,[.34,.67,-.06],e8,5,[1,.6,1],0,.06),G(.04,[.38,.7,0],`#e2412f`),G(.036,[.31,.71,-.01],`#ffb43d`)],head:[J(.31,[0,1.38,0],Cb,[1,.96,.96]),J(.2,[0,1.25,.08],Cb,[1.15,.75,1]),a6(.075,.09,.1,[0,1.1,0],`#8c5239`,ob,sb,0,12),...cb(e=>[J(.055,[e*.3,1.36,0],Cb,[.5,1,.8]),G(.018,[e*.32,1.3,.02],`#ffd978`)]),...cb(e=>[...fb(e*.118,1.375,.262,{r:.075,iris:`#5f9f4e`,lid:`#3a1f24`,turn:.36}),K([[e*.195,1.42,.248],[e*.23,1.45,.232]],[.01,.003],`#3a1f24`),K([[e*.06,1.49,.275],[e*.125,1.508,.26],[e*.185,1.48,.228]],[.009,.017,.006],Tb),J(.052,[e*.185,1.272,.232],`#d9775f`,[1.15,.65,.35],0,[0,e*.6,0]),...[[.15,1.3],[.115,1.285],[.135,1.265]].map(([t,n])=>G(.0085,[e*t,n,.288-t*.12],`#6b3524`,[1,1,.5]))]),J(.034,[0,1.318,.3],`#b9765a`,[.95,.8,.9]),K([[-.066,1.232,.278],[-.02,1.208,.295],[.03,1.208,.295],[.07,1.236,.276]],[.007,.013,.013,.007],`#8e3540`),J(.325,[0,1.42,-.06],wb,[1.03,1,.98]),...[[-1,.02,.21,1.5],[-1,.1,.25,1.46],[-1,.17,.295,1.38],[1,.02,.21,1.5],[1,.1,.25,1.46],[1,.17,.295,1.38]].map(([e,t,n,r],i)=>K([[e*t,1.63,.18],[e*(t+n)*.52,1.58,.285-t*.2],[e*n,r,.235-n*.35+.05]],[.045,.055,.012],i%3==1?Tb:wb)),...cb(e=>pb([[e*.27,1.3,.05],[e*.35,1.1,.14],[e*.34,.9,.24],[e*.31,.74,.31]],.078,wb,r8,`#5c3444`)),...cb(e=>o8(e*.32,1.22,.16,`#ffffff`,.75)),lb([[.1,.03],[.3,.015],[.41,-.01],[.49,-.055]],t8,{folds:5,deep:.05,rot:[-.16,0,0],at:[0,1.655,-.03]}),...[[.34,.008],[.41,-.008]].map(([e,t])=>q(e,.009,[0,1.655+t,-.03],n8,[1.41,0,0])),K([[0,1.6,0],[0,1.8,-.02],[.03,2.02,-.07],[.15,2.18,-.1],[.31,2.17,-.08],[.38,2.06,-.05]],[.3,.255,.17,.11,.062,.02],t8),...[[1.8,.262,0,-.02],[1.89,.222,.01,-.04],[1.98,.185,.025,-.06]].map(([e,t,n,r])=>q(t,.009,[n,e,r],n8,[1.45,0,0])),q(.285,.042,[0,1.7,-.005],Eb,[1.48,0,0],0,[1,1,1.3]),G(.032,[.385,2.04,-.05],r8),...p6(.17,1.745,.24,.72,`#e8486c`),...o8(-.03,1.745,.3,`#ffffff`,1.15),...o8(-.17,1.74,.245,`#8fb2ff`,1),...o8(-.27,1.73,.12,`#ffb35c`,1.05,`#a8452f`),...o8(.3,1.735,.07,`#c79bf0`,.9),a8([.26,1.74,.17],e8,[-.3,.6,-1.1],.95),a8([.07,1.79,.285],`#a9d977`,[-.3,0,.9],.75),a8([-.1,1.79,.275],e8,[-.3,0,-.8],.75),a8([-.29,1.77,.02],`#a9d977`,[0,.4,.8],.8),K([[.31,1.75,-.06],[.36,1.86,-.04],[.32,1.95,0]],[.012,.01,.004],e8)],leg:[...db(5,(e,t)=>[a6(.07,.072,.064,[0,-.02-e*.22,0],t%2?r8:i8,ob,sb,0,10)]),lb([[.088,-.25],[.085,-.33],[.095,-.46]],`#7a4a34`),q(.09,.02,[0,-.255,0],`#a06a48`,[1.57,0,0]),J(.1,[0,-.425,.075],`#7a4a34`,[.95,.65,1.45]),c6([.18,.035,.3],[0,-.482,.06],`#4d2d22`),...[-.31,-.36].map(e=>K([[-.05,e,.085],[.05,e,.085]],[.009,.009],`#ffe6ad`)),a8([.085,-.27,.03],e8,[0,1.5,.4],.5)],arm:e=>[J(.115,[.015*e,-.03,0],i8,[1,1,1.02]),lb([[.115,-.08],[.095,-.14]],r8,{at:[.022*e,0,0],folds:8,deep:.08}),K([[.025*e,-.1,0],[.05*e,-.24,.01],[.035*e,-.38,.04]],[.062,.056,.05],Cb),...db(4,t=>[q(.064-t*.008,.009,[(.032+ib(t*3)*.014)*e,-.17-t*.17,.01+t*.025],Eb,[1.25,e*.35,0])]),a8([.105*e,-.24,.03],e8,[0,0,e*.9],.45),J(.066,[.03*e,-.43,.05],Cb,[.85,1.1,1]),K([[-.025*e,-.4,.075],[-.045*e,-.455,.1]],[.026,.02],Cb)]},c8=`#e9ab86`,l8=`#cf8a68`,u8=`#33579b`,d8=`#223d74`,f8=`#8c97a8`,p8=`#5c6678`,m8=`#c3ccd8`,h8=`#dd6328`,g8=`#b9481a`,_8=`#f28a47`,v8=`#9a5f3a`,y8=`#6e4029`,b8=`#f0e2c4`,x8=(e,t,n)=>{let r=K(e,[t*.8,t,t*.7,t*.08],n);return r[1][2]=14,r},S8={marl:Sb,tansy:s8,bricket:{hip:.5,neck:1.26,shoulder:1.2,wide:.5,back:.62,legs:.22,girth:1.42,torso:[lb([[.28,1.26],[.46,1.15],[.53,.96],[.52,.76],[.55,.56],[.64,.38]],u8,{folds:11,deep:.045}),...[[`#e8ae3e`,.92,1],[d8,.8,.86]].map(([e,t,n])=>lb([[.28,1.26],[.46,1.15],[.53,.96],[.52,.76],[.55,.56],[.64,.38]],e,{folds:11,deep:.045,cut:[t,n],out:.012})),...i6(16,(e,t)=>[J(.092,[ib(e)*.375,1.185+rb(e*3)*.012-rb(e)*.02,rb(e)*.33],t%2?b8:`#ddcaa4`,[1,.9,1])]),...cb(e=>[d6([[-.12,-.09],[.12,-.09],[.14,.05],[0,.1],[-.14,.05]],.03,[e*.47,1.2,.03],d8,[-1.57,0,e*1.57],0,.8),...db(5,t=>[K([[e*.57,1.19,-.1+t*.22],[e*.62,1.09,-.105+t*.23]],[.018,.012],`#e8ae3e`)])]),lb([[.5,1],[.565,.84],[.575,.66],[.625,.48],[.695,.33]],v8,{from:-.68,to:.68,folds:5,deep:.02}),...cb(e=>[K([[e*.29,1,.38],[e*.35,1.13,.26],[e*.34,1.2,.08]],[.028,.03,.028],y8),G(.034,[e*.285,.985,.415],`#f3c14f`,[1,1,.6]),K([[e*.31,.98,.395],[e*.35,.8,.45],[e*.36,.6,.475],[e*.432,.35,.545]],[.014,.018,.018,.018],y8)]),d6([[-.17,.09],[.17,.09],[.15,-.11],[-.15,-.11]],.035,[.12,.5,.605],`#83502f`,[-.2,.2,0],0,.88),...db(7,e=>[G(.011,[-.02+e*.29,.596,.625-e*e*.03],`#f0d9a8`)]),d6([[-.075,-.07],[.075,-.06],[.07,.07],[-.07,.075]],.022,[-.21,.49,.6],`#cf4336`,[-.2,-.36,.15],0,.85),...i6(8,e=>[G(.009,[-.21+rb(e)*.085,.49+ib(e)*.085,.622-ib(e)*.02],`#ffe6ad`)]),K([[.06,.55,.62],[.05,.72,.6]],[.022,.022],`#c8a06c`),c6([.14,.07,.07],[.048,.745,.6],f8,[0,0,.1]),K([[.19,.55,.6],[.2,.7,.575]],[.02,.018],m8),q(.036,.016,[.202,.735,.57],m8),q(.545,.045,[0,.8,0],y8,[1.57,0,0],0,[1,1,1.35]),d6([[-.12,-.09],[.12,-.09],[.12,.09],[-.12,.09]],.05,[-.02,.8,.58],`#e8ae3e`,ob,0,.72),d6(f6(.055),.03,[-.02,.8,.63],`#8a5a1e`,ob,0,.6),...db(6,(e,t)=>{let n=.75+e*.75,r=.71-ib(e*ab)*.09;return[q(.036,.012,[ib(n)*.6,r,rb(n)*.6],m8,[t%2?1.2:.2,n,.6])]}),a6(.085,.085,.05,[-.4,.81,.42],`#e8ae3e`,[1.57,0,.75].map((e,t)=>t===2?.76:e),sb,0,18),J(.068,[-.417,.81,.44],b8,[1,1,.35],0,[0,-.76,0]),K([[-.42,.805,.463],[-.45,.845,.44]],[.009,.004],`#c23a2c`)],head:[J(.345,[0,1.56,0],c8,[1.06,1,.98]),J(.23,[0,1.46,.1],c8,[1.35,.8,1]),...cb(e=>[J(.08,[e*.365,1.54,0],c8,[.5,1,.8]),J(.045,[e*.38,1.54,.02],l8,[.4,1,.8]),q(.03,.009,[e*.392,1.465,.02],`#f3c14f`,[0,.4,0])]),...cb(e=>[...fb(e*.132,1.6,.288,{r:.062,iris:`#4a86b8`,lid:l8,turn:.32}),K([[e*.045,1.675,.345],[e*.13,1.712,.338],[e*.235,1.665,.272]],[.026,.046,.014],g8),K([[e*.06,1.69,.36],[e*.14,1.725,.35],[e*.22,1.695,.292]],[.012,.024,.006],h8),K([[e*.085,1.532,.335],[e*.135,1.522,.325],[e*.18,1.54,.3]],[.006,.01,.005],l8),J(.065,[e*.21,1.49,.268],`#e07f62`,[1.1,.75,.45],0,[0,e*.6,0])]),J(.078,[0,1.515,.365],`#e58a6b`,[1.1,.95,.9]),...cb(e=>[J(.036,[e*.06,1.495,.35],`#d87a5c`)]),K([[.2,1.64,.31],[.225,1.55,.305],[.215,1.5,.3]],[.004,.009,.004],`#f7cdb4`),J(.3,[0,1.35,.13],g8,[1.12,.85,.85]),...[[-.3,1.5,.08,-.36,1.12,.3],[-.24,1.42,.22,-.25,1,.46],[-.13,1.38,.32,-.13,.94,.56],[0,1.37,.35,0,.86,.62],[.13,1.38,.32,.13,.94,.56],[.24,1.42,.22,.25,1,.46],[.3,1.5,.08,.36,1.12,.3]].map(([e,t,n,r,i,a],o)=>x8([[e,t,n],[(e+r)/2*1.06,(t+i)/2+.05,(n+a)/2+.06],[r,i+.12,a],[r*.9,i,a+.03]],.125,[g8,h8,_8][o*2%3])),...[-.19,-.065,.065,.19].map((e,t)=>x8([[e*.8,1.36,.38],[e,1.22,.47],[e*1.05,1.1,.53],[e*.95,.99,.57]],.07,t%2?_8:h8)),...cb(e=>[...pb([[e*.2,1.2,.47],[e*.215,1.06,.55],[e*.2,.9,.6]],.062,h8,`#f3c14f`,_8),K([[0,1.445,.42],[e*.12,1.455,.43],[e*.25,1.4,.38],[e*.35,1.47,.27]],[.04,.072,.055,.008],_8),K([[e*.02,1.43,.45],[e*.14,1.435,.46],[e*.25,1.385,.41]],[.012,.026,.006],`#ffb079`)]),K([[-.045,1.375,.438],[0,1.366,.446],[.045,1.375,.438]],[.012,.018,.012],`#8c3a30`),...cb(e=>[x8([[e*.33,1.72,.05],[e*.4,1.6,.04],[e*.38,1.46,.03],[e*.36,1.34,.08]],.075,h8)]),J(.35,[0,1.5,-.055],g8,[1.1,.98,.97]),...[-.24,-.08,.08,.24].map((e,t)=>x8([[e,1.7,-.3],[e*1.15,1.5,-.4],[e*1.1,1.32,-.4],[e,1.18,-.42]],.1,t%2?h8:g8)),lb([[.004,2.085],[.2,2.075],[.3,2.04],[.345,1.93],[.375,1.8],[.385,1.76]],f8,{}),q(.392,.032,[0,1.765,.01],m8,[1.57,0,0]),q(.336,.014,[0,1.955,0],p8,[1.57,0,0]),...i6(12,e=>[G(.018,[ib(e)*.378,1.84-ib(e)*0,rb(e)*.372],m8)]),...cb(e=>[a6(.05,.055,.05,[e*.385,1.85,0],p8,[0,0,1.57],sb,0,12)]),K([[-.4,1.85,0],[-.46,2.08,-.05],[-.28,2.29,-.13],[0,2.35,-.16],[.28,2.29,-.13],[.46,2.08,-.05],[.4,1.85,0]],[.018,.018,.018,.018,.018,.018,.018],p8),K([[-.12,2.33,-.15],[0,2.352,-.16],[.12,2.33,-.15]],[.036,.04,.036],`#a8683e`),J(.055,[-.17,1.92,.3],p8,[1.2,.8,.25],0,[-.3,-.5,0]),K([[.31,1.83,.22],[.39,2.02,.2],[.44,2.25,.08],[.4,2.42,-.08]],[.012,.05,.06,.006],`#d63c2e`),K([[.32,1.84,.245],[.405,2.04,.235],[.455,2.24,.115]],[.008,.012,.004],`#ff9a7c`)],leg:[lb([[.18,.04],[.185,-.1],[.165,-.24]],`#6b5744`,{folds:6,deep:.05}),d6([[-.06,-.06],[.06,-.05],[.05,.06],[-.06,.055]],.018,[.02,-.1,.185],`#8f7a5c`,ob,0,.85),lb([[.175,-.22],[.165,-.32],[.175,-.46]],xb),q(.176,.03,[0,-.225,0],b8,[1.57,0,0]),J(.165,[0,-.41,.11],xb,[.98,.62,1.35]),J(.135,[0,-.41,.2],f8,[1.06,.66,1]),c6([.32,.05,.47],[0,-.475,.09],`#2f1e1b`),K([[-.14,-.33,.1],[0,-.32,.185],[.14,-.33,.1]],[.02,.022,.02],v8),c6([.055,.055,.025],[.06,-.325,.19],`#e8ae3e`)],arm:e=>[K([[0,.02,0],[.09*e,-.12,0],[.075*e,-.27,.03]],[.19,.175,.15],u8),K([[.075*e,-.25,.03],[.07*e,-.32,.035]],[.17,.165],b8),K([[.07*e,-.29,.03],[.05*e,-.42,.055]],[.105,.112],c8),K([[.075*e+.09*e,-.33,.075],[.06*e+.095*e,-.38,.09]],[.012,.012],d8),q(.115,.036,[.05*e,-.42,.055],y8,[1.4,0,0],0,[1,1,1.4]),G(.02,[.05*e,-.42,.18],`#e8ae3e`),J(.13,[.045*e,-.52,.065],c8,[.9,.95,1.05]),K([[-.045*e,-.47,.11],[-.08*e,-.55,.15]],[.046,.04],c8),...[-.05,0,.05].map(t=>J(.042,[.06*e+t*.2,-.59,.07+t*1.3],l8,[1,.9,.9]))]}},C8=(e,t,n,r=.5)=>{let i={from:r,to:2*ab-r,folds:9,deep:.08};return[...ub([[.3,.55],[.43,.45],[.45,.28],[.43,.12],[.53,-.06],[.62,n]],e,t,i,.06),lb([[.24,.64],[.33,.58],[.42,.47]],t,{from:r*.8,to:2*ab-r*.8}),...cb(e=>[K([[e*.17,.5,.37],[e*.22,.28,.41],[e*.22,.1,.39],[e*.3,n+.02,.54]],[.024,.026,.026,.028],t)])]},w8={oilskin:[...C8(`#e9b32f`,`#a86f1a`,-.18),...cb(e=>db(3,t=>[G(.03,[e*.24,.4-t*.26,.42],`#6b4a2f`,[1,1,.6])]))],silkcoat:[...C8(`#d9d0f0`,`#8f7cc8`,-.22),...cb(e=>[d6(f6(.06),.02,[e*.34,.02,.38],`#fff3c0`,[0,e*.7,0],.4)]),...i6(12,e=>[J(.07,[ib(e)*.32,.56,rb(e)*.3],`#f4efff`)])],galecloak:[...ub([[.26,.6],[.42,.48],[.5,.2],[.58,-.08],[.68,-.3]],`#4468a8`,`#a9c6f0`,{from:1,to:2*ab-1,folds:10,deep:.13},.08),...i6(9,(e,t)=>{let n=.9+t*.56;return[d6([[-.05,0],[.05,0],[.02,.2],[-.02,.2]],.02,[ib(n)*.36,.5,rb(n)*.34],t%2?`#7fa3e0`:`#bcd3f5`,[0,n,0],0,.5)]}),K([[-.3,.5,.25],[0,.46,.4],[.3,.5,.25]],[.03,.022,.03],`#7fa3e0`),d6(f6(.085),.04,[0,.46,.43],`#ffd978`,[0,0,0],.3)],mantle:[...[.5,.32].flatMap((e,t)=>i6(17,(n,r)=>{let i=n+t*.18,a=.27+t*.1;return[K([[ib(i)*a,e+.1,rb(i)*a],[ib(i)*(a+.14),e-.02,rb(i)*(a+.13)],[ib(i)*(a+.19),e-.2-r%3*.03,rb(i)*(a+.18)]],[.045,.05,.008],[`#c2b25c`,`#a8a04f`,`#d9c87a`][r%3])]})),q(.27,.036,[0,.6,0],`#8a5c3e`,[1.57,0,0])],shellguard:[o6(.44,[0,.13,.03],`#e07a55`,[1,1.02,.98],0,ob),...[.18,.28,.38].map((e,t)=>q(.44-t*t*.028-t*.012,.022,[0,e,.03],`#f7c9a0`,[1.57,0,0])),q(.45,.045,[0,.12,.02],`#a8482f`,[1.57,0,0]),...cb(e=>[o6(.21,[e*.4,.42,0],`#e98b62`,[1,.85,1.05],0,[0,0,e*-.5]),q(.2,.024,[e*.4,.42,0],`#f7c9a0`,[1.57,e*.5,0]),s6(.05,.16,[e*.5,.62,0],`#fbe6c8`,[0,0,e*-.6])]),K([[-.13,.44,.32],[0,.3,.46],[.13,.44,.32]],[.02,.026,.02],`#a8482f`)],coralmail:[lb([[.25,.58],[.4,.48],[.44,.28],[.42,.1],[.47,-.06]],`#c9506a`),...[.42,.28,.14,0].flatMap((e,t)=>i6(13,(n,r)=>{let i=n+t%2*.24,a=[.42,.445,.435,.45][t];return[J(.095,[ib(i)*a,e,rb(i)*a],(r+t)%3?`#ff93a4`:`#ffc2b8`,[1,1.05,.35],0,[0,i,0])]})),...cb(e=>[K([[e*.38,.5,0],[e*.5,.64,0],[e*.48,.8,.02]],[.06,.045,.012],`#ffb0a8`),K([[e*.48,.6,0],[e*.6,.68,.04]],[.036,.01],`#ffc2b8`),J(.15,[e*.4,.46,0],`#ff93a4`,[1,.7,1])]),J(.055,[0,.42,.45],`#fdf6ff`,sb,.3)]},T8=(e,t)=>Array.from({length:e},(n,r)=>t(r/e*Math.PI*2,r)).flat(),{cos:E8,sin:ex,PI:tx}=Math,nx=[1,1,1],rx=[0,0,0],ix=(e,t,n,r,i,a=rx,o=0,s=8)=>[`cyl`,[e,t,n,s],r,i,a,nx,o],ax=(e,t,n,r=nx,i=0)=>[`ball`,[e],t,n,rx,r,i],ox=(e,t,n,r=nx,i=0,a=rx)=>[`dome`,[e],t,n,a,r,i],sx=(e,t,n,r=nx,i=rx)=>[`rock`,[e],t,n,i,r],cx=(e,t,n,r,i,a,o=nx,s=0)=>[`leaves`,[e,t,n,r],i,a,rx,o,s],lx=(e,t,n,r,i,a=rx,o=0)=>[`blade`,[e,t,n],r,i,a,nx,o],ux=(e,t=5,n=.34)=>T8(t,t=>[ix(.05,.13,.7,[E8(t)*n,.08,ex(t)*n],e,[ex(t)*-1.15,0,E8(t)*1.15],0,6)]),dx=(e,t)=>[ix(.22,.38,.4,[0,.15,0],e),ix(.2,.2,.03,[0,.36,0],t),...ux(e)],fx=(e,t,n,r,i=.14,a=.4,o=0)=>T8(e,(e,s)=>[lx(t,n*(.7+s%4*.17),a+s%3*.15,[E8(e)*i*(.4+s%3*.3),0,ex(e)*i*(.4+s%3*.3)],r[s%r.length],[0,-e+1.57,0],o)]),px=(e,t,n,r=.35)=>[[cx(.58,170,.13,11,[0,.4,0],e,[1.1,.78,1.1]),cx(.36,80,.12,12,[.38,.3,.2],t),...T8(10,(e,t)=>[ax(.075,[E8(e)*(.46+t%2*.1),.34+t%3*.16,ex(e)*(.46+t%2*.1)],n,nx,r)])],[cx(.54,130,.13,11,[0,.34,0],e,[1.05,.68,1.05]),cx(.32,60,.12,12,[.36,.27,.2],t)]],mx={bellwood:{ui:`#6fc79b`,map:[44,98,74],sky:`#a8dcd2`,fog:[26,74],sun:`#fff0c4`,mist:.06,tone:[1,1.02,1],mote:{c:`#ffc46b`,day:.5,fall:.5,size:.12},boulder:[sx(.85,[0,.4,0],`#8d9a94`,[1.15,.85,1],[.3,.5,0]),sx(.45,[.65,.2,.35],`#7a8a86`),cx(.7,130,.1,21,[-.05,.72,0],`#4f8a52`,[1.1,.42,1]),ox(.12,[.5,.5,.5],`#e8743f`),ix(.03,.04,.16,[.5,.42,.5],`#f3e3c3`)],bush:px(`#4fa85c`,`#7cc060`,`#ff4f6d`)},meadow:{ui:`#f0cf5a`,map:[196,178,74],sky:`#cfe6c4`,fog:[36,100],sun:`#ffefc0`,mist:-.12,tone:[1.02,1.01,.95],mote:{c:`#fff0a0`,day:.75,fall:-.15,size:.09},tree:[h6({leaf:[`#ffc23d`,`#f0a52e`,`#ffd86b`],bark:`#b08a68`,bell:0}),dx(`#c6b9a2`,`#f0dfb8`)],boulder:[[`ball`,[.8],[0,.35,0],`#d9c8a4`,rx,[1.2,.72,1]],[`ball`,[.42],[.8,.2,.3],`#c4b08a`,rx,[1.1,.8,1]],...fx(9,.04,.5,[`#d8c25a`,`#a9ac52`],.9),...T8(5,e=>[ax(.07,[E8(e)*.55,.86,ex(e)*.45],`#ffffff`,nx,.2)])],bush:px(`#b9c452`,`#e0cc5a`,`#ff7a4a`,.2)},fen:{ui:`#8fdcff`,map:[74,80,158],sky:`#8f9cec`,fog:[24,70],sun:`#b9c2f5`,mist:.08,sat:.82,tone:[.95,.97,1.1],mote:{c:`#8ff2ff`,day:.9,fall:-.25,size:.13},tree:[[...m6(2.9,1.3,`#5a7af0`,.22),...m6(1.5,.6,`#7a6cf0`,.3).map(([e,t,[n,r,i],...a])=>[e,t,[n+.95,r,i+.6],...a]),...m6(.9,.42,`#5a7af0`,.3).map(([e,t,[n,r,i],...a])=>[e,t,[n-.85,r,i+.5],...a])],[ix(.2,.32,.4,[0,.15,0],`#b9b2e6`),ix(.18,.18,.03,[0,.36,0],`#79e6ff`,rx,.5),...fx(8,.05,.4,[`#3c4f9c`,`#4b67b8`],.5,.8)]],boulder:[sx(.85,[0,.4,0],`#5a62a8`,[1.1,.95,1],[.3,.5,0]),sx(.42,[.7,.2,.3],`#4c5494`),...T8(5,(e,t)=>[[`ring`,[.11+t%2*.05,.02,18],[E8(e)*.72,.5+t%3*.12,ex(e)*.68],`#79e6ff`,[0,-e+1.57,0],nx,1.3]])],bush:px(`#3a52a0`,`#5a6fc4`,`#9ff5ff`,1.2)},scar:{ui:`#cfd6e2`,map:[140,144,156],sky:`#dcc8dc`,fog:[28,80],sun:`#eef2ff`,mist:-.04,tone:[1.02,.98,1.04],sat:1,mote:{c:`#e8e4dc`,day:.55,fall:.05,wind:3.4,size:.08},tree:[g6(`#6b4d62`).map(([e,t,n,r,i,[a,o,s]=nx,c])=>[e,t,n.map(e=>e*1.3),r,i,[a*1.3,o*1.3,s*1.3],c]),dx(`#6d676c`,`#b7b0b2`)],boulder:T8(6,(e,t)=>[sx(.92-t*.09,[ex(t*2.1)*.14,.14+t*.27,E8(t*1.7)*.12],t%2?`#a39ab8`:`#7c7496`,[1.15,.24,1],[.05*ex(t*3),t*.9,.06*E8(t*2)])]).concat([sx(.4,[.95,.12,.3],`#7c7496`,[1.2,.4,1])]),bush:[[...T8(12,(e,t)=>[ix(.008,.03,.9,[E8(e)*.3,.36,ex(e)*.3],t%2?`#77707a`:`#8f8890`,[ex(e)*.8,0,-E8(e)*.8],0,4)]),cx(.42,60,.07,14,[0,.4,0],`#9aa08c`,[1.1,.7,1.1]),...T8(10,(e,t)=>[ax(.075,[E8(e)*.5,.36+t%3*.15,ex(e)*.5],`#e0405c`,nx,.3)])],[...T8(12,(e,t)=>[ix(.008,.03,.9,[E8(e)*.3,.36,ex(e)*.3],t%2?`#77707a`:`#8f8890`,[ex(e)*.8,0,-E8(e)*.8],0,4)])]]},kiln:{ui:`#ff9a5c`,map:[186,84,50],sky:`#fbc49a`,fog:[26,78],sun:`#ffd09a`,mist:-.08,tone:[1.05,.98,.93],mote:{c:`#ff8a3c`,day:1,fall:-1.1,size:.11},tree:[[ix(.13,.26,1.3,[0,.6,0],`#54302e`,[0,0,.12]),ix(.07,.13,1.5,[-.42,1.85,.1],`#663a35`,[.1,0,.5]),ix(.07,.12,1.6,[.4,1.85,-.1],`#663a35`,[-.1,0,-.5]),...T8(5,(e,t)=>[[`box`,[.035,.3,.035],[E8(e)*.19,.4+t*.17,ex(e)*.19],`#ff7a2c`,[0,e,.12],nx,1.7]]),...ux(`#54302e`,5,.3),cx(1.05,170,.15,41,[-.85,2.62,.15],`#c8452a`,[1.15,.2,1.05]),cx(1.1,180,.15,42,[.8,2.72,-.15],`#e0712e`,[1.15,.2,1.05]),cx(.75,110,.14,43,[.05,3.05,.1],`#f09a3c`,[1.2,.2,1.1])],dx(`#54302e`,`#ff8a4a`)],boulder:T8(8,(e,t)=>{let n=t?.5:0,r=[1.7,.7,1.15,.5,1.35,.85,.6,1.05][t];return[ix(.27,.29,r,[E8(e)*n,r/2-.08,ex(e)*n],t%2?`#7a4038`:`#94503f`,[0,t,0],0,6)]}).concat(T8(3,e=>[ax(.08,[E8(e)*.82,.06,ex(e)*.82],`#ff7a2c`,[1.5,.5,1],1.8)])),bush:[[...T8(5,(e,t)=>[ax(.26,[E8(e)*.28,.34+t%2*.24,ex(e)*.28],t%2?`#8a9a58`:`#73864e`,[.9,1.25,.42]),ix(.004,.012,.16,[E8(e)*.44,.5,ex(e)*.44],`#f3e3c3`,[ex(e),0,-E8(e)],0,4)]),...T8(8,(e,t)=>[ax(.08,[E8(e)*.36,.66+t%2*.18,ex(e)*.36],`#ff4f6d`,nx,.4)])],T8(5,(e,t)=>[ax(.26,[E8(e)*.28,.34+t%2*.24,ex(e)*.28],`#7c8a5a`,[.9,1.25,.42])])]},sump:{ui:`#b6d977`,map:[52,58,40],sky:`#b4c488`,fog:[20,62],sun:`#e8e0a8`,mist:.18,tone:[.98,1,.9],sat:1,mote:{c:`#d2ff7a`,day:.8,fall:-.08,size:.14},tree:[[...T8(7,e=>[ix(.045,.07,1.15,[E8(e)*.42,.42,ex(e)*.42],`#2f2a24`,[ex(e)*-.62,0,E8(e)*.62],0,6)]),ix(.12,.24,1.3,[.06,1.35,0],`#3a332b`,[0,0,-.14]),ix(.07,.13,1.1,[.32,2.4,0],`#453d33`,[.1,0,-.3]),ix(.04,.08,1.2,[-.36,2.2,.15],`#453d33`,[.2,0,.9]),cx(.95,120,.13,51,[.45,2.95,0],`#3b4a26`,[1.25,.4,1.15]),cx(.7,80,.13,52,[-.75,2.6,.25],`#4c5a2c`,[1.2,.4,1.1]),...T8(15,(e,t)=>{let n=t%3==2,r=n?-.75:.45,i=n?.6:.92;return[lx(.055,1+t%4*.28,.12,[r+E8(e)*i,2.75,ex(e)*i],t%2?`#76804a`:`#5b663a`,[tx,e,0])]}),...T8(4,(e,t)=>[ox(.14,[.06+E8(e)*.2,1.05+t*.24,ex(e)*.2],`#d8ff8a`,[1,.4,1],.9)])],[...T8(7,e=>[ix(.045,.07,1,[E8(e)*.42,.34,ex(e)*.42],`#2f2a24`,[ex(e)*-.62,0,E8(e)*.62],0,6)]),ix(.2,.22,.2,[0,.75,0],`#3a332b`)]],boulder:[sx(.95,[0,.22,0],`#6a6e54`,[1.25,.6,1.1],[.1,.5,.15]),sx(.5,[.85,.1,.4],`#5a5e48`),cx(.75,110,.09,23,[-.05,.42,0],`#5b6a30`,[1.25,.32,1.1]),...T8(4,(e,t)=>[ix(.02,.03,.2+t*.04,[E8(e)*.5,.78,ex(e)*.4],`#e8e4c0`,rx,0,5),ox(.09,[E8(e)*.5,.88+t*.02,ex(e)*.4],`#d8ff8a`,nx,1)])],bush:[[...fx(16,.05,.95,[`#4a5530`,`#2f3a22`,`#6b7440`],.36,.9),...T8(10,(e,t)=>[ax(.08,[E8(e)*.42,.3+t%3*.16,ex(e)*.42],`#e0466e`,nx,.5)])],fx(16,.05,.8,[`#4a5530`,`#2f3a22`],.36,.9)]},coral:{ui:`#ff9fb2`,map:[226,124,146],sky:`#f6bdc8`,fog:[32,90],sun:`#ffe3d4`,mist:0,tone:[1.08,.96,1.02],mote:{c:`#ffd9e4`,day:.7,fall:-.45,size:.12},tree:[[ix(.24,.42,.9,[0,.4,0],`#c4506e`),...T8(5,(e,t)=>{let n=1.5+t%3*.35,r=E8(e)*.45,i=ex(e)*.45,a=E8(e)*.85,o=ex(e)*.85,s=[`#ef6f86`,`#ff9a7c`,`#d95f92`][t%3];return[ix(.1,.19,n,[r,.75+n/2,i],s,[ex(e)*.42,0,-E8(e)*.42]),ax(.15,[a,1.42+n*.88,o],`#ffe0d2`,nx,.15),ix(.06,.1,.7,[r+E8(e+1)*.3,1.75,i+ex(e+1)*.3],s,[ex(e+1)*.8,0,-E8(e+1)*.8]),ax(.1,[r+E8(e+1)*.56,2.02,i+ex(e+1)*.56],`#ffe0d2`,nx,.15),ix(.05,.09,.6,[r+E8(e-1)*.28,2.1,i+ex(e-1)*.28],s,[ex(e-1)*.7,0,-E8(e-1)*.7]),ax(.09,[r+E8(e-1)*.48,2.36,i+ex(e-1)*.48],`#ffe0d2`,nx,.15)]})],[ix(.26,.42,.45,[0,.18,0],`#c4506e`),ix(.22,.24,.05,[0,.42,0],`#ffe0d2`)]],boulder:[ox(.9,[0,0,0],`#e58a72`,[1.1,.95,1]),...T8(5,(e,t)=>[[`ring`,[.86-t*.16,.05,24],[0,.22+t*.16,0],`#ffc0a4`,[1.57,0,0],[1.1,1,1]]]),ox(.45,[.95,0,.35],`#cf6a8a`)],bush:[[ox(.42,[0,0,0],`#a8486e`,[1,.7,1]),...T8(16,(e,t)=>[lx(.05,.7,.8,[E8(e)*(.12+t%3*.09),.22,ex(e)*(.12+t%3*.09)],t%2?`#ffb0a0`:`#ff7f9c`,[0,-e+1.57,0],.15)]),...T8(9,(e,t)=>[ax(.08,[E8(e)*.46,.42+t%3*.14,ex(e)*.46],`#ffe25c`,nx,.4)])],[ox(.42,[0,0,0],`#a8486e`,[1,.7,1]),...T8(10,e=>[lx(.05,.4,.8,[E8(e)*.2,.22,ex(e)*.2],`#e07a94`,[0,-e+1.57,0])])]]},pearl:{ui:`#e6eeff`,map:[214,222,236],sky:`#bcd0e4`,fog:[36,100],sun:`#e6ecf5`,mist:.05,tone:[1,1.02,1.08],sat:.85,mote:{c:`#ffffff`,day:.85,fall:.12,size:.08},tree:[[...T8(7,(e,t)=>[ix(.13-t*.008,.17-t*.008,.46,[.02*t*t,.2+t*.43,0],t%2?`#a9b2c4`:`#d6d5d2`,[0,0,-.03*t])]),...T8(11,(e,t)=>[lx(.17,1.55+t%2*.3,.95,[.8,2.98,0],[`#6fbfb0`,`#a9dcd0`,`#4f9fae`][t%3],[.75,e,0].map((e,t)=>t?e:0),.05)]),...T8(4,(e,t)=>[ax(.13,[.8+E8(e)*.22,2.82,ex(e)*.22],`#fff4fb`,nx,.6)])],[ix(.15,.2,.4,[0,.18,0],`#f3f1ec`),ix(.14,.14,.03,[0,.4,0],`#b9c4d6`)]],boulder:[[`ball`,[.78],[0,.42,0],`#b9c0cf`,rx,[1.15,.72,1]],[`ball`,[.5],[.05,1.05,0],`#a4aec2`,rx,[1.1,.7,1]],[`ball`,[.28],[.02,1.48,0],`#d8d2d0`,rx,[1.1,.75,1]],[`ball`,[.32],[.95,.16,.3],`#99a4b8`]],bush:px(`#7fa8a4`,`#a9c8c2`,`#ff86a8`,.3)}},hx={hay:{n:330,biome:[`meadow`,`kiln`,`pearl`],zone:[1.5,6.5],clump:4,sway:.42,parts:fx(8,.03,.5,[`#d9c65a`,`#b9c452`,`#e6d27a`],.18,.5)},sedge:{n:230,biome:[`fen`,`scar`],zone:[1.5,6.5],clump:4,sway:.4,parts:fx(8,.03,.42,[`#4a6fa0`,`#3b5688`],.16,.6)}},gx={r:0,rz:0,l:0,lz:0,lean:0,twist:0,squat:0,fwd:0,hop:0,head:0,wrist:0},Y=(e,t={})=>[e,{...gx,...t}],_x={chop:[Y(0),Y(.13,{r:-2.5,rz:.5,l:-2.1,lz:.3,lean:-.2,twist:.7,head:-.1}),Y(.22,{r:-.9,rz:-.35,l:-.9,lz:.3,lean:.32,twist:-.55,squat:.08,fwd:.14,wrist:1.1}),Y(.3,{r:-.8,rz:-.35,l:-.8,lean:.35,twist:-.6,squat:.09,fwd:.14,wrist:1.2}),Y(.5)],mine:[Y(0),Y(.14,{r:-3,l:-2.9,lz:.3,lean:-.32,squat:-.05,head:-.25}),Y(.22,{r:-.7,l:-.7,lz:.35,lean:.6,squat:.17,fwd:.12,wrist:1.1,head:.1}),Y(.3,{r:-.9,l:-.8,lz:.35,lean:.5,squat:.14,fwd:.1,wrist:.9}),Y(.5)],gather:[Y(0),Y(.2,{r:-1.25,l:-1.2,lean:.8,squat:.24,fwd:.1,head:.2,wrist:1.2}),Y(.28,{r:-1.1,l:-1.05,lean:.8,squat:.25,fwd:.1,head:.25,wrist:1.2}),Y(.42,{r:-1.5,l:-1.6,lean:.05,head:.15}),Y(.56)],thrust:[Y(0),Y(.14,{r:.75,l:-1.1,lean:-.08,twist:-.75,squat:.1,fwd:-.16,wrist:.1}),Y(.22,{r:-1.45,l:.5,lean:.25,twist:.6,squat:.12,fwd:.5,wrist:1.75}),Y(.3,{r:-1.4,l:.5,lean:.25,twist:.6,squat:.12,fwd:.45,wrist:1.7}),Y(.5)],slash:[Y(0),Y(.13,{r:-1.9,rz:1.3,l:-.5,lean:-.1,twist:-.9,fwd:-.08}),Y(.22,{r:-1.4,rz:-.6,l:.6,lean:.25,twist:.8,squat:.07,fwd:.28,wrist:1.3}),Y(.3,{r:-1.1,rz:-.9,l:.6,lean:.25,twist:.95,squat:.07,fwd:.24,wrist:1.3}),Y(.5)],punch:[Y(0),Y(.13,{r:.9,l:-1.3,twist:-.6,squat:.08,fwd:-.1}),Y(.22,{r:-1.6,l:.3,twist:.75,lean:.2,squat:.08,fwd:.32}),Y(.46)],use:[Y(0),Y(.18,{r:-1.4,l:-1.4,lean:.35,squat:.1,head:.2,wrist:.8}),Y(.3,{r:-1.05,l:-1.15,lean:.4,squat:.12,head:.25,wrist:.8}),Y(.4,{r:-1.4,l:-1.1,lean:.35,squat:.1,head:.2,wrist:.8}),Y(.58)],eat:[Y(0),Y(.14,{l:-2.25,lz:-.5,head:.12}),Y(.24,{l:-2.35,lz:-.55,head:.28}),Y(.34,{l:-2.2,lz:-.5,head:.05}),Y(.44,{l:-2.35,lz:-.55,head:.28}),Y(.7)],hurt:[Y(0),Y(.07,{r:-.9,rz:.9,l:-.9,lz:.9,lean:-.5,twist:.3,fwd:-.25,head:-.35}),Y(.18,{r:-.5,rz:.6,l:-.5,lz:.6,lean:-.25,squat:.14,fwd:-.18,head:.2}),Y(.4)],cheer:[Y(0),Y(.15,{squat:.2,r:.5,l:.5,lean:.15}),Y(.35,{r:-2.9,rz:.45,l:-2.9,lz:.45,hop:.5,head:-.25}),Y(.55,{r:-2.7,rz:.4,l:-2.7,lz:.4,squat:.12,head:-.2}),Y(.75,{r:-2.9,rz:.45,l:-2.9,lz:.45,hop:.28,head:-.25}),Y(1.05)],pulse:[Y(0),Y(.2,{r:-1.5,rz:-.6,l:-1.5,lz:-.6,lean:.3,squat:.22,head:.35}),Y(.35,{r:-1.5,rz:1.45,l:-1.5,lz:1.45,lean:-.3,hop:.12,head:-.4}),Y(.6,{r:-1.3,rz:1.3,l:-1.3,lz:1.3,lean:-.22,head:-.3}),Y(.85)],quickgrow:[Y(0),Y(.2,{r:-.9,l:-.9,lean:.85,squat:.3,head:.3}),Y(.35,{r:-2,rz:.4,l:-2,lz:.4,lean:.1}),Y(.6,{r:-2.9,rz:.7,l:-2.9,lz:.7,lean:-.18,hop:.1,twist:.5,head:-.35}),Y(.95)],breaker:[Y(0),Y(.2,{r:-3.1,l:-3.1,lean:-.4,hop:.75,head:-.2}),Y(.35,{r:-.6,l:-.6,lean:.85,squat:.3,fwd:.2,head:-.2,wrist:1}),Y(.6,{r:-.6,l:-.6,lean:.8,squat:.28,fwd:.2,wrist:1}),Y(.9)]};function vx(e,t){let n=_x[e];if(!n||t>=n[n.length-1][0])return null;let r=0;for(;t>=n[r+1][0];)r++;let[i,a]=n[r],[o,s]=n[r+1],c=(t-i)/(o-i),l=o===.22?c*c:c*c*(3-2*c),u={};for(let e in gx)u[e]=a[e]+(s[e]-a[e])*l;return u}var yx={marl:{rate:11,bob:.07,roll:.13,arm:.45,lean:.06,leg:.75,breathe:1.8},tansy:{rate:13.5,bob:.13,roll:.04,arm:.85,lean:.12,leg:.95,breathe:2.4},bricket:{rate:9,bob:.05,roll:.09,arm:.7,lean:.2,leg:.7,breathe:1.4}},bx=`#f3e3c3`,xx=`#f0705a`,Sx=`#8d6a8f`,Cx=(e,t,n,r=.07)=>[[`ball`,[r,1],[e,t,n],`#fff7e0`],[`ball`,[r*.55,0],[e,t,n+r*.75],`#1c2238`]],wx=e=>[-1,1].flatMap(e),Tx=e=>e<0?`L`:`R`,X=Math.sin,Ex={keelbiter:{joints:[[`body`,[0,0,-.3],[[`ball`,[.55,1],[0,0,-.4],`#3c5a74`,[0,0,0],[.9,.7,1.9]],[`cone`,[.3,.9,3],[0,.55,-.5],xx,[-.5,0,0],[.3,1,1]]]],[`tail`,[0,0,-1.3],[[`cone`,[.35,1.2,5],[0,0,-1.8],`#3c5a74`,[-1.57,0,0]],[`cone`,[.35,.6,3],[0,.1,-2.4],xx,[-1.57,0,0],[.25,1,1]]]],[`head`,[0,.1,.5],[[`box`,[.7,.35,.9],[0,.25,.95],`#4d7391`],[`cone`,[.36,.6,4],[0,.25,1.6],`#4d7391`,[1.57,.785,0],[1,1,.6]],...wx(e=>Cx(e*.3,.46,1.1,.08))]],[`jaw`,[0,0,.6],[[`box`,[.6,.12,1],[0,0,1.1],`#cdd9d2`],...wx(e=>[[`cone`,[.05,.2,4],[e*.2,.12,1.5],bx]])]]],pose(e,{w:t,go:n,up:r,hit:i,z:a,o}){let s=a*4+o.id;e.body.rotation.y=X(s)*.12,e.tail.rotation.y=X(s-1)*.5,e.body.position.y+=X(a*1.7)*.06,e.head.position.y+=r*.45,e.head.rotation.x=-r*.6+i*.3,e.jaw.rotation.x=r*.7-i*.1,e.head.position.z+=i*.6,e.jaw.position.z+=i*.6}},shellcart:{joints:[[`foot`,[0,.1,0],[[`ball`,[.5,1],[0,.16,.1],`#c9a58f`,[0,0,0],[.8,.4,1.9]]]],[`shell`,[0,.35,-.15],[[`ball`,[.66,1],[0,.8,-.2],`#6f8fa8`,[0,0,0],[.85,1,1.05]],...wx(e=>[[`ring`,[.36,.09,12],[e*.5,.82,-.2],bx,[0,1.57,0]]]),[`cone`,[.12,.4,5],[.1,1.5,-.25],xx],[`cone`,[.09,.3,5],[-.15,1.45,-.1],`#ffb59a`,[0,0,.4]]]],[`head`,[0,.3,.7],[[`ball`,[.24,1],[0,.42,.95],`#dcb9a2`],...wx(e=>[[`cyl`,[.03,.04,.35,4],[e*.12,.7,1],`#dcb9a2`,[0,0,e*-.3]]]),...wx(e=>Cx(e*.17,.9,1,.07))]]],pose(e,{w:t,go:n,up:r,hit:i,z:a,o}){e.foot.scale.z=1+X(t*2)*.08*n,e.shell.rotation.z=X(t)*.06*n+X(a*.9+o.id)*.02,e.shell.rotation.x=-r*.35+i*.5,e.head.position.z+=i*.45-r*.3,e.head.rotation.y=X(a*.7+o.id)*.3*(1-n)}},mudmaw:{joints:[[`body`,[0,.35,0],[[`ball`,[.55,1],[0,.38,-.1],`#5b5140`,[0,0,0],[1.1,.75,1.25]],...[-.45,-.1,.25].map(e=>[`cone`,[.09,.4,3],[0,.85,e-.15],`#7f8f52`,[-.4,0,0]])]],[`jaw`,[0,.38,.25],[[`dome`,[.48],[0,.4,.4],`#6d624c`,[0,0,0],[1,.6,1]],...wx(e=>Cx(e*.24,.72,.5,.08)),...[-.25,0,.25].map(e=>[`cone`,[.05,.18,4],[e,.33,.8],bx,[Math.PI,0,0]])]],...wx(e=>[[`leg`+Tx(e),[e*.45,.25,0],[[`cyl`,[.1,.16,.3,5],[e*.5,.14,.05],`#473f32`]]]])],pose(e,{w:t,go:n,up:r,hit:i,z:a,o}){e.body.scale.y=1+X(a*2+o.id)*.03-r*.15,e.body.position.y+=Math.abs(X(t))*.12*n,e.jaw.position.y=e.body.position.y+.03,e.jaw.position.z+=i*.4-r*.15,e.jaw.rotation.x=-r*.95-Math.max(0,X(a*1.1+o.id)-.9)*2,e.legL.rotation.x=X(t)*.7*n,e.legR.rotation.x=-X(t)*.7*n}},strider:{joints:[[`body`,[0,1.1,0],[[`cyl`,[.22,.36,.5,7],[0,1.25,0],`#d98f5c`],[`ring`,[.3,.04,9],[0,1.25,0],`#7a4a3a`,[1.57,0,0]],[`cone`,[.12,.45,5],[0,1.2,-.38],`#7a4a3a`,[-1.9,0,0]]]],[`head`,[0,1.45,.1],[[`cyl`,[.05,.07,.45,5],[0,1.65,.18],`#d98f5c`,[.4,0,0]],[`ball`,[.15,1],[0,1.88,.3],`#e8b080`],[`cone`,[.05,.25,4],[0,1.85,.5],`#24455c`,[1.57,0,0]],...wx(e=>Cx(e*.09,1.93,.4,.04))]],...[[-.2,.12],[.2,.12],[0,-.2]].map(([e,t],n)=>[`leg`+n,[e,1.05,t],[[`cyl`,[.035,.05,1.05,4],[e*1.3,.52,t],`#7a4a3a`,[0,0,e*.3]]]])],pose(e,{w:t,go:n,z:r,o:i}){for(let r=0;r<3;r++)e[`leg`+r].rotation.x=X(t*.8+r*2.1)*.6*n;e.body.rotation.z=X(t*.8)*.08*n,e.body.position.y+=Math.abs(X(t*.8))*.08*n,e.head.rotation.x=n*.25+Math.max(0,X(r*.8+i.id))*.7*(1-n),e.head.rotation.y=X(r*.6+i.id)*.5}},warden:{joints:[[`body`,[0,.45,0],[[`cyl`,[.5,.38,.9,6],[0,.95,0],`#7fa3a8`],[`ring`,[.47,.06,6],[0,.85,0],`#d9a441`,[1.57,0,0]],[`cyl`,[.3,.42,.25,6],[0,1.5,0],`#5c7f88`],[`ball`,[.17,1],[0,1.08,.42],`#7fe0ff`]]],...wx(e=>[[`arm`+Tx(e),[e*.55,1.25,0],[[`box`,[.24,.8,.26],[e*.64,.9,0],`#5c7f88`],[`box`,[.34,.32,.36],[e*.64,.42,0],`#7fa3a8`]]],[`leg`+Tx(e),[e*.22,.45,0],[[`box`,[.26,.46,.32],[e*.22,.23,0],`#4a6a72`]]]])],pose(e,{w:t,go:n,up:r,hit:i,z:a,wake:o}){e.body.rotation.x=(1-o)*.18+i*.35-r*.2,e.body.rotation.z=X(t)*.09*n,e.body.position.y-=(1-o)*.1-X(a*1.6)*.015*o;for(let a of[`L`,`R`]){let o=a===`L`?1:-1;e[`leg`+a].rotation.x=X(t)*o*.55*n,e[`arm`+a].rotation.x=-X(t)*o*.4*n-r*2.5-i*.9}}},echo:{joints:[[`body`,[0,.2,0],[[`cone`,[.42,1.5,7],[0,.75,0],`#3b4d8f`],[`ring`,[.34,.05,12],[0,.7,0],`#9fb4ff`,[1.57,0,0]],[`ring`,[.24,.04,12],[0,1.05,0],`#9fb4ff`,[1.57,0,0]]]],[`head`,[0,1.45,0],[[`ring`,[.24,.07,12],[0,1.65,0],`#c8d4ff`],[`ball`,[.09,0],[0,1.65,0],xx]]]],pose(e,{w:t,up:n,hit:r,z:i,o:a}){e.body.rotation.set(.15+n*-.5+r*.8,0,X(i*1.7+a.id)*.12),e.body.scale.y=1+X(i*2.3+a.id)*.08+n*.2,e.head.position.y+=X(i*2+a.id)*.1+n*.25,e.head.position.z+=r*.6,e.head.rotation.y=i*1.4+t*.2}},scuttler:{joints:[[`body`,[0,.25,0],[[`dome`,[.42],[0,.22,0],`#e8895c`,[0,0,0],[1.2,.9,1]],[`cone`,[.13,.35,6],[0,.62,-.05],`#f6c08a`],...wx(e=>Cx(e*.16,.42,.36))]],...wx(e=>[[`claw`+Tx(e),[e*.36,.26,.24],[[`cyl`,[.04,.05,.2,5],[e*.4,.24,.3],`#b85a44`,[1.2,0,0]],[`ball`,[.13,0],[e*.44,.22,.44],xx,[0,0,0],[.8,.8,1.2]]]],...[-.2,.05,.25].map((t,n)=>[`leg`+Tx(e)+n,[e*.36,.24,t],[[`cyl`,[.03,.04,.4,4],[e*.5,.14,t],`#b85a44`,[0,0,e*.9]]]])])],pose(e,{w:t,go:n,z:r,o:i}){e.body.position.y+=Math.abs(X(t*2))*.05*n,e.body.rotation.z=X(t)*.1*n;for(let r of[`L`,`R`])for(let i=0;i<3;i++){let a=t*2+i*2.1+(r===`L`?0:Math.PI);e[`leg${r}${i}`].rotation.set(0,X(a)*.55*n,(r===`L`?-1:1)*Math.max(0,Math.cos(a))*.4*n)}let a=i.angry>0||n>.5&&i.speedy?1:0,o=X(r*2.3+i.id)>.9?.4:0;e.clawL.rotation.x=-a*1.1-o,e.clawR.rotation.x=-a*1.1-(X(r*1.9+i.id)>.92?.4:0)}},tuskback:{joints:[[`body`,[0,.95,0],[[`ball`,[.75,1],[0,.95,-.1],Sx,[0,0,0],[.9,.8,1.25]],...[.45,0,-.45,-.85].map((e,t)=>[`cone`,[.17,.5-t*.04,4],[0,1.6-t*.05,e],bx,[-.25,0,0]])]],[`head`,[0,1,.7],[[`ball`,[.45,1],[0,.9,.95],`#a17fa2`],[`box`,[.3,.2,.25],[0,.75,1.35],`#c9a4b4`],...wx(e=>[...Cx(e*.24,1.08,1.28,.06),[`cone`,[.08,.45,5],[e*.26,.82,1.4],bx,[.6,0,e*-.4]],[`cone`,[.1,.25,4],[e*.36,1.28,.8],Sx,[0,0,e*-.6]]])]],[`tail`,[0,1.1,-.95],[[`cyl`,[.03,.06,.5,5],[0,.88,-1.05],`#6b4d70`,[.3,0,0]],[`ball`,[.09,0],[0,.64,-1.12],bx]]],...wx(e=>[.5,-.6].map((t,n)=>[`leg`+Tx(e)+n,[e*.38,.6,t],[[`cyl`,[.15,.13,.55,6],[e*.38,.27,t],`#6b4d70`]]]))],pose(e,{w:t,go:n,up:r,hit:i,z:a,o}){for(let[i,a]of[[`legL0`,0],[`legR1`,.4],[`legR0`,Math.PI],[`legL1`,Math.PI+.4]])e[i].rotation.x=X(t+a)*.7*n-(i[4]===`0`?r*.3:0);e.body.position.y+=Math.abs(X(t))*.06*n,e.body.rotation.set(r*.14-i*.2,0,X(t)*.05*n);let s=!n&&!o.angry&&X(a*.4+o.id)>0?.75+X(a*5)*.06:0;e.head.rotation.set(s+X(t*2)*.08*n+r*.75-i*1.1,r?X(a*30)*.05:0,0),e.head.position.z+=i*.45-r*.2,e.tail.rotation.z=X(a*(o.angry?14:3)+o.id)*.5,e.body.position.z+=i*.3-r*.15}},dampling:{joints:nb.dampling,pose(e,{w:t,go:n,up:r,hit:i,z:a,o}){let s=+(o.daze>0);e.body.rotation.set(.12*n-r*.25+i*.35,0,X(t)*.13*n+X(a*1.4+o.id)*.05),e.body.scale.y=1+X(a*2.6+o.id)*.035+r*.14-i*.1,e.head.rotation.set(-r*.35+i*.4+s*.5,X(a*.9+o.id)*.3*(1-n),X(t+.6)*.16*n+X(a*.8+o.id)*.1),e.head.position.y+=r*.12,e.head.position.z+=i*.18+n*.05;for(let[a,o]of[[`armL`,-1],[`armR`,1]])e[a].rotation.set(-.35*n-X(t*o)*.35*n-r*2.6-i*1.1-s*2.3,0,o*(.15+r*.35)-o*s*.7)}},hullback:{joints:nb.hullback,pose(e,{w:t,go:n,up:r,hit:i,z:a}){for(let r of[`L`,`R`])for(let i=0;i<3;i++){let a=t*.8+i*1.3+(r===`L`?0:Math.PI);e[`leg${r}${i}`].rotation.set(X(a)*.45*n,0,0),e[`leg${r}${i}`].position.y+=Math.max(0,Math.cos(a))*.22*n}e.body.position.y+=r*.35-i*.25,e.body.rotation.x=-r*.25+i*.2,e.shell.position.y+=r*.4-i*.25,e.shell.rotation.set(-r*.3+i*.25,0,X(t*.8)*.07*n+X(a)*.02),e.clawL.rotation.x=-r*1.9+i*.45+X(t*.8)*.15*n,e.clawR.rotation.x=-r*1.9+i*.45-X(t*.8)*.15*n;for(let t of[e.clawL,e.clawR])t.position.y+=r*.5,t.position.z+=i*.5;e.eyeL.rotation.set(X(a*1.7)*.12+r*.3,0,X(a*1.1)*.15),e.eyeR.rotation.set(X(a*1.4+1)*.12+r*.3,0,X(a*1.3+2)*.15)}},squall:{joints:nb.squall,pose(e,{up:t,z:n,o:r,g:i,air:a=1}){let o=X(n*(r.mode===`dash`?3:4.2))*.4*a+(r.mode===`dash`?-.35:0)+t*.7-(1-a)*.12;e.wingL.rotation.z=-o,e.wingR.rotation.z=o;let s=X(n*4.2-.9)*.45*a;for(let[t,n]of[[`tipL`,-1],[`tipR`,1]])e[t].position.y+=Math.sin(o)*1.3,e[t].position.x-=n*(1-Math.cos(o))*1.3,e[t].rotation.z=n*(o+s*.6);e.tail.rotation.set(X(n*2.4)*.15-t*.4,X(n*1.8)*.45,0),i.rotation.x=r.mode===`dash`?.25:-t*.45,i.rotation.z=r.mode===`circle`?.22:0,r.mode===`rest`&&(i.rotation.z=X(n*9)*.05)}},rimebell:{joints:nb.rimebell,pose(e,{up:t,hit:n,z:r,g:i,go:a}){let o=X(r*1.6)*.14;i.position.y+=.25+o+t*.9-n*.55,e.bell.rotation.set(a*.1-t*.3+n*.35,0,X(r*1.3)*.08),e.bell.scale.set(1+t*.08,1-t*.08+n*.1,1+t*.08),e.clapper.rotation.set(X(r*2.6)*.35+t*.6,0,Math.cos(r*2.2)*.25);for(let i=0;i<6;i++)e[`ten`+i].rotation.set(X(r*2+i)*.25+t*.7-n*.5-a*.2,0,Math.cos(r*1.7+i*1.3)*.25)}},tangle:{joints:nb.tangle,pose(e,{up:t,hit:n,z:r,o:i,g:a,sink:o=0}){a.position.y-=o*4;let s=X(r*1.5)*.09;e.base.rotation.y=X(r*.6)*.06,e.stalk.rotation.set(-t*.25+n*.35,0,s),e.head.rotation.set(-t*.45+n*.65,X(r*.8)*.15,-s*1.4),e.head.position.x-=s*1.6,e.head.position.z+=n*.9-t*.45,e.head.position.y-=n*.45;for(let i=0;i<6;i++){let a=e[`petal`+i];a.position.x+=e.head.position.x,a.position.z+=e.head.position.z,a.position.y-=n*.45,a.rotation.set(t*.5,0,X(r*2+i)*.08),a.scale.setScalar(1+t*.25+X(r*2+i*1.7)*.05)}e.vineL.rotation.set(-t*.7+n*1.7+X(r*1.8)*.2,0,X(r*1.4)*.2),e.vineR.rotation.set(-t*.7+n*1.7+X(r*1.6+1)*.2,0,X(r*1.3+2)*.2)}},sprig:{joints:[[`body`,[0,.35,0],[[`ball`,[.3,1],[0,.5,0],`#5aa860`,[0,0,0],[1,1.15,1]],[`cone`,[.2,.4,4],[0,.95,0],`#ff8fb0`],...wx(e=>Cx(e*.12,.58,.26,.06))]],...wx(e=>[[`leaf`+Tx(e),[e*.22,.6,0],[[`cone`,[.14,.5,4],[e*.42,.72,0],`#86c46a`,[0,0,e*-1.1],[1,1,.3]]]],[`leg`+Tx(e),[e*.14,.3,0],[[`cone`,[.07,.32,4],[e*.14,.14,0],`#5b4038`,[Math.PI,0,0]]]]])],pose(e,{w:t,go:n,up:r,hit:i,z:a}){e.legL.rotation.x=X(t*2)*.9*n,e.legR.rotation.x=-X(t*2)*.9*n,e.body.position.y+=Math.abs(X(t*2))*.12*n,e.body.position.z+=i*.3-r*.15,e.body.rotation.x=i*.5-r*.35,e.leafL.rotation.z=X(a*6)*.25+r,e.leafR.rotation.z=-X(a*6)*.25-r}},lurk:{joints:[[`body`,[0,.5,0],[[`rock`,[.8],[0,.4,0],`#7c8796`,[.3,.5,0],[1.1,.7,1]],[`ball`,[.5,1],[0,.3,.2],`#c96a8a`,[0,0,0],[1.1,.5,1]]]],[`lid`,[0,.55,-.6],[[`rock`,[.78],[0,.72,0],`#6a7484`,[.1,.9,0],[1.1,.6,1.02]],[`cone`,[.14,.5,4],[-.3,1.2,.1],`#33364d`,[0,0,.4]],...[-.4,-.13,.13,.4].map(e=>[`cone`,[.08,.26,4],[e,.42,.62-Math.abs(e)*.4],bx,[Math.PI,0,0]])]],[`eyes`,[0,.6,.3],wx(e=>Cx(e*.22,.62,.42,.1))],...wx(e=>[.4,-.4].map((t,n)=>[`leg`+Tx(e)+n,[e*.55,.45,t],[[`cyl`,[.12,.16,.6,5],[e*.72,.18,t],`#b5597a`,[0,0,e*.4]]]]))],pose(e,{w:t,go:n,up:r,hit:i,z:a,o,wake:s}){for(let[r,i]of[[`legL0`,0],[`legR1`,0],[`legR0`,Math.PI],[`legL1`,Math.PI]])e[r].rotation.x=X(t*1.3+i)*.8*n,e[r].scale.setScalar(Math.max(.01,s));let c=s*.3+Math.abs(X(t*1.3))*.1*n;e.body.position.y+=c-.1,e.lid.position.y+=c-.1,e.eyes.position.y+=c-.05+r*.1,e.eyes.scale.setScalar(Math.max(.01,s)),e.lid.rotation.x=-(s*(.28+Math.abs(X(t*1.3))*.12*n)+r*.75)*(1-i)+X(a*.7+o.id)*.008;for(let t of[`body`,`lid`,`eyes`])e[t].position.z+=i*.55-r*.25}},flit:{joints:[[`body`,[0,1.4,0],[[`ball`,[.17,1],[0,1.4,0],`#e9d6d0`,[0,0,0],[.8,.8,1.7]],[`ball`,[.13,1],[0,1.45,.3],`#8a6f9e`],...wx(e=>[...Cx(e*.08,1.48,.38,.05),[`cyl`,[.012,.02,.3,3],[e*.1,1.64,.36],`#8a6f9e`,[.5,0,e*-.5]]])]],...wx(e=>[[`wing`+Tx(e),[e*.1,1.46,0],[[`cone`,[.42,.8,3],[e*.48,1.46,.08],`#cbb7ea`,[0,0,e*1.57],[1,1,.08]].slice(0,6),[`ball`,[.3,0],[e*.42,1.46,-.22],`#a78fd6`,[0,0,0],[1.1,.07,.9]],[`ball`,[.1,0],[e*.45,1.49,-.18],`#ffd97a`,[0,0,0],[1,.2,1]]]]])],pose(e,{up:t,hit:n,z:r,o:i,g:a}){let o=X(r*(i.wind>0?38:24)+i.id)*.75;e.wingL.rotation.z=-o-.15,e.wingR.rotation.z=o+.15,e.body.rotation.x=.15+n*.6-t*.5,a.position.y+=X(r*3+i.id*2)*.18+t*.35-n*.55,a.rotation.z=X(r*2+i.id)*.15}}},e5=e=>e>=7?Math.round(e*1.6):e,t5=(e,t,n)=>Math.sin(e*2.1+t*1.3)*Math.cos(n*2.4-e*1.7)+.5*Math.sin(t*4.3+n*3.1+e),n5={edge:function([e,t,n=.55]){let r=e.reduce((e,t)=>e+t[0],0)/e.length,i=e.reduce((e,t)=>e+t[1],0)/e.length,a=eh.isClockWise(e.map(e=>new B(...e)))?[...e].reverse():e,o=a.map(([e,t])=>new B(r+(e-r)*n,i+(t-i)*n)),s=eh.triangulateShape(o,[]),c=[];for(let e of[1,-1]){let n=(t,n,r)=>c.push(...t,...e>0?n:r,...e>0?r:n),r=n=>[o[n].x,o[n].y,t*e],i=e=>[...a[e],0];a.forEach((e,t)=>{let o=(t+1)%a.length;n(i(t),i(o),r(o)),n(i(t),r(o),r(t))});for(let[e,t,i]of s)n(r(e),r(t),r(i))}let l=new pu;return l.setAttribute(`position`,new El(c,3)),l.computeVertexNormals(),l},limb:function([e,t,n=8]){let r=new wp(e.map(e=>new V(e[0],e[1],e[2]||0))),i=(e.length-1)*4,a=[],o=[],s=new V,c=new V,l=new V,u=new V;for(let e=0;e<=i;e++){let d=e/i,f=d*(t.length-1),p=Math.min(t.length-2,f|0),m=t[p]+(t[p+1]-t[p])*(f-p);r.getPoint(d,u),r.getTangent(d,s),c.set(0,0,1).addScaledVector(s,-s.z).normalize(),l.crossVectors(s,c);for(let t=0;t<n;t++){let r=t/n*Math.PI*2,s=Math.cos(r)*m,d=Math.sin(r)*m;if(a.push(u.x+c.x*s+l.x*d,u.y+c.y*s+l.y*d,u.z+c.z*s+l.z*d),e<i){let r=e*n+t,i=e*n+(t+1)%n;o.push(r,i,r+n,i,i+n,r+n)}}}for(let e=1;e<n-1;e++)o.push(0,e+1,e,i*n,i*n+e,i*n+e+1);let d=new pu;return d.setAttribute(`position`,new El(a,3)),d.setIndex(o),d.computeVertexNormals(),d},drape:function([e,t,n,r=0,i=0,a=[0,1],o=0]){let s=new Ep(e.map(e=>new B(...e))),c=Math.max(3,(e.length-1)*4),l=Math.max(18,Math.ceil((n-t)*5),Math.ceil(r*(n-t)*1.3)),u=[],d=[],f=[];for(let e of[0,1])for(let f=0;f<=c;f++){let p=a[0]+(a[1]-a[0])*f/c,m=s.getPoint(p);for(let a=0;a<=l;a++){let s=t+(n-t)*a/l,c=Math.cos(r*s+Math.sin(s*2)*.5),f=m.x*(1+i*p**1.2*c)+o-e*(.012+o);u.push(Math.sin(s)*f,m.y,Math.cos(s)*f),d.push((e?.55:1)*(1-Math.min(.42,i*5)*p*(.5-c/2)))}}let p=l+1;for(let e of[0,1])for(let t=0;t<c;t++)for(let n=0;n<l;n++){let r=e*(c+1)*p+t*p+n,i=r+1,a=r+p,o=a+1;f.push(...e?[r,i,a,i,o,a]:[r,a,i,i,a,o])}let m=new pu;if(m.setAttribute(`position`,new El(u,3)),m.setAttribute(`ao`,new El(d,1)),m.setIndex(f),m.computeVertexNormals(),n-t>6.28){let e=m.attributes.normal;for(let t=0;t<(c+1)*2;t++){let n=t*p,r=n+l,i=[0,1,2].map(t=>e.getComponent(n,t)+e.getComponent(r,t)),a=Math.hypot(...i)||1;for(let t of[n,r])e.setXYZ(t,i[0]/a,i[1]/a,i[2]/a)}}return m},orb:e=>new oh(e[0],e[0]>.2?36:e[0]>.09?20:12,e[0]>.2?24:e[0]>.09?13:8),box:e=>new pp(...e),cyl:e=>new hp(e[0],e[1],e[2],e5(e[3]||7),e[2]>.6?3:1),ball:e=>new rh(e[0],e[0]<.09?1:e[0]<.2?2:3),rock:e=>function(e){let t=new rh(1,e>.3?3:1);t.deleteAttribute(`uv`),t.deleteAttribute(`normal`),t=r3(t,.001);let n=t.attributes.position,r=new V;for(let t=0;t<n.count;t++){r.fromBufferAttribute(n,t);let i=1;for(let[e,t,n,a]of[[.7,.6,.3,.8],[-.6,.7,.4,.84],[.2,.75,-.7,.82],[-.8,-.1,-.6,.86],[.9,-.2,-.4,.88],[.1,.1,1,.86]]){let o=Math.hypot(e,t,n),s=(r.x*e+r.y*t+r.z*n)/o;s>a&&(i=Math.min(i,a/s))}r.multiplyScalar(e*i*(1+t5(r.x*1.6,r.y*1.6,r.z*1.6)*.055)),n.setXYZ(t,r.x,r.y,r.z)}return t.computeVertexNormals(),t}(e[0]),leaves:function([e,t,n,r=1]){let i=[],a=[],o=r*9301+7,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff,c=new V,l=new V,u=new V,d=new V;for(let r=0;r<t;r++){let o=1-2*(r+.5)/t,f=r*2.39996+s()*.6,p=Math.sqrt(1-o*o);c.set(Math.cos(f)*p,o,Math.sin(f)*p),d.copy(c).multiplyScalar(e*(.62+s()*.42)),l.set(s()-.5,s()-.5,s()-.5).cross(c).normalize(),u.crossVectors(c,l).addScaledVector(c,(s()-.35)*1.1).normalize();let m=n*(.7+s()*.6),h=d.clone().addScaledVector(u,m),g=d.clone().addScaledVector(u,-m),_=d.clone().addScaledVector(l,m*.42).addScaledVector(c,m*.12),v=d.clone().addScaledVector(l,-m*.42).addScaledVector(c,m*.12);for(let e of[g,_,h,g,h,v])i.push(e.x,e.y,e.z),a.push(c.x,c.y,c.z)}let f=new pu;return f.setAttribute(`position`,new El(i,3)),f.setAttribute(`normal`,new El(a,3)),f},blade:function([e,t,n=.3]){let r=r=>[e*(1-r)**.7,t*r*(1-n*n*r*.4),t*n*r*r],i=[],a=[];for(let e=0;e<3;e++){let[t,n,o]=r(e/3),[s,c,l]=r((e+1)/3),u=[[-t,n,o],[t,n,o],[s,c,l],[-t,n,o],[s,c,l],[-s,c,l]];for(let t of e===2?u.slice(0,3):u)i.push(...t),a.push(0,.9,.44)}let o=new pu;return o.setAttribute(`position`,new El(i,3)),o.setAttribute(`normal`,new El(a,3)),o},cone:e=>new gp(e[0],e[1],e5(e[2]||7)),ring:e=>new sh(e[0],e[1],8,Math.max(18,e[2]||12)),dome:e=>new oh(e[0],18,9,0,Math.PI*2,0,e[1]||Math.PI/2)};function r5(e){let t=e.map(([e,t,n,r,i=[0,0,0],a=[1,1,1],o=0])=>{let s=n5[e](t);s.index&&(s=s.toNonIndexed()),s.deleteAttribute(`uv`),s.applyMatrix4(new is().compose(new V(...n),new so().setFromEuler(new ms(...i)),new V(...a)));let c=new H(r),l=s.attributes.position.count,u=new Float32Array(l*3),d=e===`leaves`,f=e===`blade`,p=s.attributes.position;for(let e=0;e<l;e+=3){let r=d?(.5+.62*Math.min(1,Math.max(0,(p.getY(e)-n[1])/(t[0]*a[1])*.5+.5)))*(.8+(e/6|0)*7919%97/97*.42):1;for(let t=0;t<3;t++)u[(e+t)*3]=c.r*r,u[(e+t)*3+1]=c.g*r,u[(e+t)*3+2]=c.b*r}if(e===`edge`)for(let e=0;e<l;e++){let t=Math.abs(s.attributes.position.getZ(e)-n[2])<1e-4&&!i[0]&&!i[1]?1.7:.9;for(let n=0;n<3;n++)u[e*3+n]=Math.min(1,u[e*3+n]*t)}if(s.attributes.ao){let e=s.attributes.ao;for(let t=0;t<l*3;t++)u[t]*=e.getX(t/3|0);s.deleteAttribute(`ao`)}if(f)for(let e=0;e<l;e++){let n=.45+.75*Math.min(1,p.getY(e)/(t[1]*.9));for(let t=0;t<3;t++)u[e*3+t]*=n}return s.setAttribute(`color`,new Cl(u,3)),s.setAttribute(`glow`,new Cl(new Float32Array(l).fill(o),1)),s}),n=E4(t);return n.userData.parts=t.map(e=>e.attributes.position.count),n}var i5=(e,t)=>Array.from({length:e},(n,r)=>t(r/e*Math.PI*2,r)).flat(),a5=`#b98350`,o5=`#7a4f3c`,s5=`#e8b04a`,c5=`#a39db4`,l5=`#f0705a`,u5=`#7fe8d0`,d5=`#f3e3c3`,f5=`#8d6a8f`,p5=h6({door:1,lean:.2}),m5={driftwood:[[[`cyl`,[.12,.16,1.3],[0,.16,0],a5,[0,.3,1.5]],[`cyl`,[.08,.11,1],[.1,.34,.1],`#c2a07c`,[.2,1.4,1.45]],[`cyl`,[.03,.06,.5],[.4,.4,0],a5,[0,0,-.6]]]],reeds:[i5(13,(e,t)=>[[`blade`,[.035,1+t%4*.22,.25+t%3*.12],[Math.cos(e)*(.08+t%3*.08),0,Math.sin(e)*(.08+t%3*.08)],t%3?`#a8a35a`:`#7f9a5c`,[0,-e+1.57,0]]]).concat(i5(4,e=>[[`cyl`,[.035,.035,.24,6],[Math.cos(e)*.13,1.16,Math.sin(e)*.13],`#6b4a34`],[`cyl`,[.01,.012,1.1,4],[Math.cos(e)*.13,.55,Math.sin(e)*.13],`#9a9455`]])),i5(8,e=>[[`blade`,[.03,.18,.1],[Math.cos(e)*.16,0,Math.sin(e)*.16],`#8a8a50`,[0,-e,0]]])],clams:[i5(3,e=>[[`dome`,[.2],[Math.cos(e)*.3,.02,Math.sin(e)*.3],`#e9d6d0`,[.35,e,0],[1,.7,.8]],[`dome`,[.13],[Math.cos(e)*.3,.1,Math.sin(e)*.3],l5,[.35,e,0],[1,.6,.8]]])],rubble:[[[`cone`,[.16,.5,4],[0,.18,0],`#33364d`,[.3,0,.4]],[`cone`,[.12,.36,4],[.25,.12,.1],`#484c6b`,[-.4,0,-.5]],[`rock`,[.17],[-.25,.1,.1],c5],[`rock`,[.12],[0,.08,.3],`#c4bdd0`]]],bush:[[[`leaves`,[.58,170,.13,11],[0,.4,0],`#3f7d57`,[0,0,0],[1.1,.78,1.1]],[`leaves`,[.36,80,.12,12],[.38,.3,.2],`#578f5e`],...i5(10,(e,t)=>[[`ball`,[.075],[Math.cos(e)*(.46+t%2*.1),.34+t%3*.16,Math.sin(e)*(.46+t%2*.1)],`#ff4f6d`,[0,0,0],[1,1,1],.35]])],[[`leaves`,[.54,130,.13,11],[0,.34,0],`#5a7458`,[0,0,0],[1.05,.68,1.05]],[`leaves`,[.32,60,.12,12],[.36,.27,.2],`#6b8262`]]],glowcaps:[i5(5,(e,t)=>{let n=.2+t*.1,r=Math.cos(e)*.22,i=Math.sin(e)*.22;return[[`cyl`,[.03,.055,n,7],[r,n/2,i],`#d9cfe8`,[0,0,r*.5]],[`dome`,[.14+t*.022],[r,n-.02,i],`#7a62d8`,[0,0,0],[1,.8,1],.5],[`cyl`,[.12+t*.02,.05,.05,9],[r,n-.02,i],`#9ff0ff`,[0,0,0],[1,1,1],1.6]]})],tree:[h6(),[[`cyl`,[.24,.4,.4,9],[0,.15,0],`#4a3c40`],[`cyl`,[.21,.21,.03,9],[0,.36,0],`#c9a27a`],...i5(5,e=>[[`cyl`,[.05,.13,.7,6],[Math.cos(e)*.34,.08,Math.sin(e)*.34],`#4a3c40`,[Math.sin(e)*-1.15,0,Math.cos(e)*1.15]]])]],boulder:[[[`rock`,[.85],[0,.4,0],c5,[.3,.5,0],[1.1,.85,1]],[`rock`,[.45],[.65,.2,.35],`#8d86a2`],[`cone`,[.14,.5,4],[-.35,1,.2],`#33364d`,[0,0,.4]]],[[`rock`,[.2],[0,.05,0],c5],[`rock`,[.15],[.4,.03,.2],c5]]],waylamp:[[[`cyl`,[.3,.42,.3,6],[0,.12,0],c5],[`cyl`,[.13,.2,1.1,6],[0,.75,0],`#8d86a2`],[`cyl`,[.36,.18,.28,6],[0,1.4,0],s5],[`cone`,[.4,.3,6],[0,2.02,0],`#24455c`],...i5(3,e=>[[`cyl`,[.03,.03,.45,4],[Math.cos(e)*.28,1.72,Math.sin(e)*.28],s5]])],[[`cyl`,[.3,.42,.3,6],[0,.12,0],c5],[`cyl`,[.13,.2,1.1,6],[0,.75,0],`#8d86a2`],[`cyl`,[.36,.18,.28,6],[0,1.4,0],s5],[`cone`,[.2,.55,6],[0,1.72,0],`#ffb347`,[0,0,0],[1,1,1],3],[`cone`,[.4,.3,6],[0,2.1,0],`#24455c`],...i5(3,e=>[[`cyl`,[.03,.03,.5,4],[Math.cos(e)*.28,1.75,Math.sin(e)*.28],s5]])]],coral:[[[`cyl`,[.3,.45,.35,7],[0,.12,0],`#a85a6c`],...i5(5,(e,t)=>[[`cyl`,[.07,.13,.9+t%3*.3,5],[Math.cos(e)*.3,.55,Math.sin(e)*.3],t%2?`#ff8fa0`:`#ffb59a`,[Math.sin(e)*.4,0,-Math.cos(e)*.4]],[`ball`,[.14,0],[Math.cos(e)*.52,1+t%3*.14,Math.sin(e)*.52],`#ffd6c0`]])],i5(4,e=>[[`cyl`,[.06,.1,.25,5],[Math.cos(e)*.25,.1,Math.sin(e)*.25],`#a85a6c`]])],oyster:[i5(4,(e,t)=>[[`dome`,[.24],[Math.cos(e)*.32,.03,Math.sin(e)*.32],`#5f6d7d`,[.4,e,0],[1.1,.5,.85]],[`ball`,[.07,1],[Math.cos(e)*.32,.2,Math.sin(e)*.32],t%2?`#f6f0ff`:`#cfe0ee`]]),i5(4,e=>[[`dome`,[.18],[Math.cos(e)*.32,.01,Math.sin(e)*.32],`#5f6d7d`,[.1,e,0],[1,.3,.8]]])],dewpod:[[...i5(6,(e,t)=>[[`cone`,[.13,.7,4],[Math.cos(e)*.25,.25,Math.sin(e)*.25],t%2?`#7fae86`:`#5f9478`,[Math.sin(e)*.9,0,-Math.cos(e)*.9]]]),[`ball`,[.22,1],[0,.45,0],`#8fd8ff`],[`ball`,[.13,1],[.2,.32,.12],`#c4ecff`]],i5(6,e=>[[`cone`,[.12,.5,4],[Math.cos(e)*.22,.16,Math.sin(e)*.22],`#6d9474`,[Math.sin(e)*1.1,0,-Math.cos(e)*1.1]]])],cinder:[[[`rock`,[.7],[0,.35,0],`#4a3438`,[.3,.4,0],[1,1.1,1]],[`cone`,[.16,.7,5],[.2,.95,.1],`#ff6a35`,[0,0,-.3]],[`cone`,[.12,.5,5],[-.25,.85,.15],`#ffb04a`,[0,0,.4]],[`cone`,[.1,.4,5],[.1,.55,.6],`#ff6a35`,[1.1,0,0]]],[[`rock`,[.25],[0,.05,0],`#4a3438`],[`rock`,[.16],[.35,.04,.2],`#4a3438`]]],bog:[[[`ball`,[.55,1],[0,.08,0],`#4a3a2c`,[0,0,0],[1.2,.55,1]],...i5(5,e=>[[`cone`,[.04,.5,3],[Math.cos(e)*.4,.4,Math.sin(e)*.35],`#7f8f52`,[Math.sin(e)*.3,0,-Math.cos(e)*.3]]])],[[`cyl`,[.5,.35,.08,9],[0,.03,0],`#352a20`]]],cache:[[[`cone`,[.6,.28,9],[0,.08,0],`#e8cf9c`],[`cyl`,[.03,.04,.6,4],[.15,.35,0],o5,[0,0,.35]],[`box`,[.24,.12,.03],[.06,.55,0],l5,[0,0,.35]]],[[`cyl`,[.45,.3,.06,9],[0,.03,0],`#a88a5c`]]],pillar:[[[`cyl`,[.55,.62,.25,6],[0,.12,0],`#5c7f88`],[`cyl`,[.36,.42,1.9,6],[0,1.15,0],`#7fa3a8`,[0,0,.04]],[`ring`,[.4,.06,6],[0,1.4,0],s5,[1.57,0,0]],[`cyl`,[.55,.4,.25,6],[.05,2.15,0],`#5c7f88`,[0,.3,.12]]],[[`cyl`,[.45,.6,.35,6],[0,.12,0],`#5c7f88`],[`rock`,[.2],[.6,.08,.2],`#7fa3a8`]]],vault:[[[`cyl`,[1,1.15,.4,8],[0,.2,0],`#5c7f88`],[`dome`,[.85],[0,.4,0],`#3f6470`,[0,0,0],[1,.75,1]],[`ring`,[.45,.09,12],[0,.72,.62],s5,[-.75,0,0]],[`ball`,[.2,1],[0,.74,.64],`#7fe0ff`]],[[`cyl`,[1,1.15,.4,8],[0,.2,0],`#5c7f88`],[`cyl`,[.75,.75,.04,8],[0,.42,0],`#12222c`],[`dome`,[.85],[-.85,.35,-.5],`#3f6470`,[.4,0,1.1],[1,.75,1]]]],shoal:[[[`ring`,[.75,.025,20],[0,.32,0],`#dff7f2`,[1.57,0,0]],[`ring`,[.42,.025,16],[.1,.33,.1],`#dff7f2`,[1.57,0,0]],[`ball`,[.17,1],[0,.42,0],`#8fb4c9`,[0,0,.5],[1.7,.8,.5]],[`cone`,[.13,.25,3],[-.3,.28,0],`#5f8aa5`,[0,0,-1]]],[[`ring`,[.3,.015,14],[0,.32,0],`#a9cfd0`,[1.57,0,0]]]],lumen:[i5(5,(e,t)=>[[`cone`,[.17,.9+t%3*.35,5],[Math.cos(e)*.3,.4+t%3*.12,Math.sin(e)*.3],t%2?`#7ff0e4`:`#58c7e8`,[Math.sin(e)*.45,0,-Math.cos(e)*.45]]]).concat([[`cone`,[.24,1.7,5],[0,.75,0],`#b4fff2`]]),i5(4,e=>[[`cone`,[.08,.2,4],[Math.cos(e)*.25,.08,Math.sin(e)*.25],`#4a8fa5`]])],seam:[[[`rock`,[.8],[0,.4,0],`#4d4a63`,[.2,.3,0],[1.1,.95,.9]],[`box`,[.16,1,.2],[.2,.6,.62],s5,[.35,.3,.7]],[`box`,[.12,.7,.2],[-.35,.5,.6],`#f0c060`,[.2,-.3,-.5]],[`box`,[.14,.8,.2],[.1,1.08,.1],s5,[1.4,.3,.8]]],[[`rock`,[.25],[0,.05,0],`#4d4a63`],[`rock`,[.16],[.4,.03,.2],`#4d4a63`]]],emberroots:[i5(5,e=>[[`cone`,[.09,.55,5],[Math.cos(e)*.16,.22,Math.sin(e)*.16],`#ff7a45`,[Math.sin(e)*.6,0,-Math.cos(e)*.6]]]).concat([[`ball`,[.16,0],[0,.15,0],`#ffc060`]])],wreck:[[...[-1,-.35,.3,.95].flatMap((e,t)=>[[`cyl`,[.06,.1,1.7-t*.12],[.62,.65,e],o5,[0,0,-.45]],[`cyl`,[.06,.1,1.35+t*.1],[-.62,.5,e],o5,[0,0,.5]]]),[`box`,[.2,.22,2.9],[0,.1,0],`#54403c`],[`box`,[.07,.35,2.2],[.5,.4,0],a5,[0,0,-.45]],[`box`,[.07,.35,1.5],[-.48,.35,.3],a5,[0,0,.5]],[`ring`,[.35,.07,10],[.1,.5,1.45],s5],[`cyl`,[.17,.17,.4,8],[0,.35,-.5],s5,[1.4,0,.3]]],[[`box`,[.2,.2,2.9],[0,.06,0],`#54403c`],[`cyl`,[.06,.1,.8],[.5,.3,.4],o5,[0,0,-.5]]]]},h5=i5(5,e=>[[`cyl`,[.07,.09,.75,5],[Math.cos(e)*.2,.2,Math.sin(e)*.2],a5,[Math.sin(e)*.8,0,-Math.cos(e)*-.8]]]),g5=i5(4,(e,t)=>[-1.5,-.75,0,.75,1.5].map((n,r)=>[`cyl`,[.1,.11,.78,7],t%2?[Math.sin(e)*2,.1+r%2*.03,n]:[n,.1+r%2*.03,Math.cos(e)*2],r%2?`#b98d62`:`#a47a52`,t%2?[1.57,0,0]:[0,0,1.57]])),_5={get treeseed(){return b5},plot:[[`box`,[4,1.5,4],[0,-.67,0],`#7a4d34`],...[-1.25,0,1.25].map(e=>[`cyl`,[.34,.34,3.8,8],[0,-.17,e],`#8a5a3c`,[0,0,1.57]]),...g5,...[[-2,-2],[2,-2],[-2,2],[2,2]].flatMap(([e,t])=>[[`cyl`,[.12,.14,.6,7],[e,.2,t],`#8a6440`],[`ball`,[.14,1],[e,.54,t],`#e2574a`]])],mound:[[`ball`,[.46,2],[0,.1,0],`#b07a52`,[0,0,0],[1,.5,1]],[`ball`,[.24,1],[0,.24,0],`#5a3526`,[0,0,0],[1,.4,1]],...i5(6,(e,t)=>[[`rock`,[.08],[Math.cos(e)*.4,.13,Math.sin(e)*.4],t%2?`#9a6a48`:`#83553a`]])],campfire:[...h5,...i5(8,e=>[[`rock`,[.13],[Math.cos(e)*.5,.05,Math.sin(e)*.5],c5]])],brazier:[[`cyl`,[.65,.4,.5,8],[0,.65,0],c5],[`cyl`,[.22,.4,.45,6],[0,.2,0],`#7f7894`],[`ring`,[.62,.06,12],[0,.88,0],s5,[1.57,0,0]],[`cyl`,[.09,.09,.8,5],[0,.95,0],a5,[0,.4,1.4]]],bench:[[`box`,[1.5,.14,.8],[0,.75,0],a5],...[[-.6,-.3],[.6,-.3],[-.6,.3],[.6,.3]].map(([e,t])=>[`box`,[.13,.7,.13],[e,.35,t],o5]),[`cyl`,[.05,.05,.5,5],[.3,.87,0],o5,[0,.6,1.57]],[`box`,[.2,.14,.14],[.5,.9,-.14],c5],[`cone`,[.09,.35,4],[-.4,.88,.1],`#33364d`,[1.5,0,0]]],chest:[[`box`,[1,.45,.65],[0,.25,0],a5],[`cyl`,[.33,.33,1,8],[0,.48,0],o5,[0,0,1.57]],[`box`,[.12,.72,.7],[-.32,.36,0],s5],[`box`,[.12,.72,.7],[.32,.36,0],s5],[`ball`,[.09,0],[0,.45,.35],l5]],pot:[[`ball`,[.5,1],[0,.55,0],s5,[0,0,0],[1,.8,1]],[`ring`,[.42,.07,12],[0,.83,0],`#a87628`,[1.57,0,0]],[`cyl`,[.38,.38,.06,10],[0,.82,0],l5],...i5(3,e=>[[`cyl`,[.05,.05,.4,5],[Math.cos(e)*.35,.15,Math.sin(e)*.35],o5]])],planter:[[`box`,[1.5,.4,1],[0,.2,0],a5],[`box`,[1.3,.1,.8],[0,.4,0],`#4a3833`],[`ball`,[.28,0],[-.35,.55,0],`#52a566`],[`ball`,[.28,0],[.35,.55,0],`#3f8f5b`]],bedroll:[[`box`,[.95,.12,1.8],[0,.07,0],f5],[`box`,[.8,.06,1.1],[0,.15,.25],l5],[`cyl`,[.16,.16,.8,7],[0,.2,-.7],d5,[0,0,1.57]]],glowpost:[[`cyl`,[.07,.11,1.5,6],[0,.75,0],o5],[`ball`,[.23,1],[0,1.6,0],u5],[`cone`,[.3,.22,7],[0,1.86,0],`#e9d6d0`]]};Object.assign(_5,{skiff:[[`box`,[.95,.14,2.2],[0,.06,0],o5],[`box`,[.1,.34,2.2],[.5,.26,0],a5,[0,0,-.2]],[`box`,[.1,.34,2.2],[-.5,.26,0],a5,[0,0,.2]],[`cone`,[.56,.9,4],[0,.2,1.45],a5,[1.57,.785,0],[1,1,.55]],[`box`,[1,.36,.1],[0,.26,-1.1],a5],[`cyl`,[.045,.06,2.7,6],[0,1.4,-.72],o5],[`box`,[1.15,1.25,.04],[0,1.85,-.64],`#d8c79a`,[.1,0,0]],[`box`,[.4,.4,.05],[.25,1.6,-.61],l5,[.1,0,0]],[`cyl`,[.03,.03,1.3,5],[0,2.48,-.64],a5,[0,0,1.57]],[`ring`,[.16,.04,9],[.5,.35,.5],s5,[0,1.57,0]]],lathe:[[`box`,[1.4,.16,.75],[0,.7,0],o5],...[-.5,.5].map(e=>[`box`,[.18,.65,.6],[e,.33,0],a5]),[`ring`,[.34,.08,14],[-.45,1.12,0],s5,[0,1.57,0]],[`cyl`,[.07,.07,.9,7],[0,1.1,0],s5,[0,0,1.57]],[`cone`,[.13,.5,5],[.5,1.02,0],`#7ff0e4`]],locker:[[`box`,[.95,1.1,.7],[0,.57,0],`#4a5f7c`],[`box`,[.75,.85,.08],[0,.57,.36],`#b9d9e8`],[`cyl`,[.05,.05,.3,5],[.28,.6,.43],s5],...i5(3,e=>[[`cone`,[.1,.4,5],[Math.cos(e)*.25,1.28,Math.sin(e)*.18],`#7ff0e4`]])],rack:[...[-.65,.65].map(e=>[`cyl`,[.05,.08,1.4,5],[e,.7,0],o5]),[`cyl`,[.025,.025,1.4,4],[0,1.25,0],d5,[0,0,1.57]],...[-.65,.65].map(e=>[`cyl`,[.04,.04,.7,4],[e,.3,0],a5,[1,0,0]])],fence:[...[-.32,0,.32].map((e,t)=>[`cone`,[.15,1.15+t%2*.2,5],[e,.5,0],t%2?`#c2a07c`:a5,[0,t,e*.2]]),[`cyl`,[.04,.04,.95,4],[0,.5,.13],`#c9b458`,[0,0,1.57]]],wall:[[`rock`,[.42],[-.18,.28,0],c5],[`rock`,[.38],[.24,.3,.05],`#8d86a2`],[`rock`,[.33],[0,.78,0],`#c4bdd0`],[`rock`,[.18],[.3,.75,.05],c5]],door:[...[-.42,.42].map(e=>[`cyl`,[.07,.1,1.5,6],[e,.7,0],o5]),...[-.25,-.08,.09,.26].map((e,t)=>[`cyl`,[.035,.035,.9,4],[e,.65,0],t%2?`#c9b458`:`#8fae5d`]),[`cyl`,[.05,.05,1,5],[0,1.35,0],s5,[0,0,1.57]]],mast:[[`cyl`,[.06,.12,3,6],[0,1.5,0],o5],[`cone`,[.08,.8,5],[0,3.35,0],s5],[`ring`,[.22,.04,10],[0,2.8,0],s5,[1.57,0,0]],[`ring`,[.3,.04,10],[0,2.45,0],`#a87628`,[1.57,0,0]]],bell:[...[-.55,.55].map(e=>[`cyl`,[.07,.1,1.7,6],[e,.8,0],o5,[0,0,e*-.25]]),[`cyl`,[.06,.06,1.1,5],[0,1.6,0],a5,[0,0,1.57]],[`cyl`,[.12,.4,.6,9],[0,1.15,0],s5],[`ring`,[.4,.05,12],[0,.86,0],`#a87628`,[1.57,0,0]],[`ball`,[.1,0],[0,.8,0],u5]]});var v5=w6,y5={top:[...i5(9,(e,t)=>[[`rock`,[.36+t%3*.09],[Math.cos(e)*1.05,.12,Math.sin(e)*1.05],t%2?c5:`#8d86a2`]]),[`cyl`,[.95,.95,.08,14],[0,.07,0],`#0c1020`],[`cyl`,[.05,.05,1.5,5],[-.25,.5,.75],a5,[-.35,0,0]],[`cyl`,[.05,.05,1.5,5],[.25,.5,.75],a5,[-.35,0,0]],...[.2,.55,.9].map(e=>[`cyl`,[.04,.04,.55,5],[0,e,.92-e*.36],a5,[0,0,1.57]])],deep:[[`cyl`,[.95,1.1,.1,12],[0,.04,0],`#d8cfa8`],...[-.3,.3].map(e=>[`cyl`,[.06,.06,5,5],[e,2.4,0],a5]),...[.5,1,1.5,2,2.5,3,3.5,4].map(e=>[`cyl`,[.045,.045,.62,5],[0,e,0],a5,[0,0,1.57]])]},b5=[[`cyl`,[.3,.36,.07,12],[0,.03,0],`#6b4a35`],[`limb`,[[[0,0,0],[.03,.25,0],[-.01,.52,.02]],[.035,.028,.014],7],[0,0,0],`#8a6040`],...i5(5,(e,t)=>[[`blade`,[.075,.3-t*.02,.9],[0,.2+t*.07,0],t%2?`#6fbf52`:`#93d463`,[0,e*2,0]]])],x5={...hx,fan:{n:90,biome:`coral`,zone:[.6,6],clump:4,sway:.2,parts:i5(7,(e,t)=>[[`blade`,[.05,.4+t%3*.1,.2],[Math.cos(e)*.08,0,Math.sin(e)*.08],t%2?`#ff8fa0`:`#d8688a`,[0,e,0],[1,1,1],.25]])},moss:{deep:!0,n:160,zone:[.6,3.4],clump:5,glow:.45,parts:i5(4,(e,t)=>[[`ball`,[.05+t*.012,0],[Math.cos(e)*.14,.04,Math.sin(e)*.14],t%2?`#4fb3a0`:`#6d7fe0`]])},grass:{n:270,biome:[`bellwood`,`sump`],zone:[1.5,6.5],clump:4,sway:.5,parts:((e,t,n)=>i5(9,(r,i)=>[[`blade`,[.028,n*(.75+i%4*.2),.35+i%3*.2],[Math.cos(r)*(.05+i%3*.05),0,Math.sin(r)*(.05+i%3*.05)],i%2?e:t,[0,-r+1.57+i,0]]]))(`#9fd267`,`#5f9f4a`,.45)}},S5=`#96613c`,C5=`#6f84a6`,w5=`#e3c987`,T5=`#7a3f38`,E5=e=>[...e,...[...e].reverse().filter(e=>e[0]).map(([e,t])=>[-e,t])],e7=(e=1.1,t=.03,n=.06)=>[`limb`,[[[0,-.2],[t,e*.22],[-t,e*.55],[0,e-.15]],[n*1.35,n,n*.95,n*1.12,n*.85,n*.9]],[0,0,0],S5],t7=(e,t,n=w5,r=.066)=>Array.from({length:t},(t,i)=>[`ring`,[r,.022,12],[0,e+i*.04,0],n,[1.57,i%2?.16:-.1,0]]),n7=(e,t=.12,n=.12,r=.07)=>[1,-1].map(i=>[`limb`,[[[-t*i,e-n,r*.6],[0,e,r],[t*i,e+n,r*.6]],[.024,.026,.024],6],[0,0,0],w5]),r7=(e,t=.02,n=w5)=>[`limb`,[e,[t,t],6],[0,0,0],n],i7=(e,t,n,r,i,a=0)=>[`limb`,[[[0,n],[t*.25,n+e*.3],[-t*.2,n+e*.65],[t*.35,n+e]],[t*.55,t,t*.72,t*.36,.004]],[0,0,a],r,[0,0,0],[1,1,.8],i],a7=(e,t)=>[[`ball`,[.36,1],[0,.34,0],`#d9b98a`,[0,0,0],[1,1.05,.8]],[`cyl`,[.24,.13,.2,9],[0,.78,0],`#e8cfa4`],[`ring`,[.15,.035,12],[0,.69,0],`#a3342b`,[1.57,0,0]],[`ball`,[.17,1],[0,.36,.24],e,[0,0,0],[1,1,.5]],...t||[[`cone`,[.07,.16,4],[0,.55,.28],`#4f9a4a`]]],o7=(e,t,n=4,r=.42,i=.07)=>i5(n,(n,a)=>[[`blade`,[i,r+a%2*.1,.5],[Math.cos(n)*.05,e,Math.sin(n)*.05],t,[0,-n+1.57,0]]]),s7={turnip:[[`ball`,[.36,1],[0,.36,0],`#efe6ff`,[0,0,0],[1,.9,1]],[`dome`,[.375],[0,.4,0],`#8c6ae0`,[0,0,0],[1,.8,1]],[`cone`,[.09,.26,7],[0,0,0],`#efe6ff`,[Math.PI,0,0]],...o7(.66,`#4f9a4a`)],cabbage:[[`ball`,[.3,1],[0,.34,0],`#f29bb0`],...i5(5,e=>[[`ball`,[.24,1],[Math.cos(e)*.24,.28,Math.sin(e)*.24],`#e87a98`,[0,-e,.35],[.45,1,.95]]]),...i5(6,e=>[[`ball`,[.26,1],[Math.cos(e+.5)*.4,.18,Math.sin(e+.5)*.4],`#6fb35c`,[0,-e-.5,-.6],[.3,1,.9]]])],leek:[[`cyl`,[.12,.13,.55,9],[0,.3,0],`#eaf6ff`],[`cyl`,[.13,.12,.25,9],[0,.66,0],`#a9dcc4`],...o7(.74,`#4fa39a`,6,.6,.09)],bean:[[`limb`,[[[0,0,0],[.14,.4,0],[-.1,.8,.05],[.1,1.15,0]],[.05,.045,.04,.02]],[0,0,0],`#3f8f4a`],...[[.24,.42],[-.26,.68],[.24,.95]].map(([e,t])=>[`limb`,[[[e*.4,t,0],[e,t-.05,.05],[e*1.25,t-.32,.05]],[.03,.09,.09,.02]],[0,0,0],`#8fd05a`]),[`ball`,[.17,1],[-.17,.4,0],`#57a84f`,[0,0,.4],[1,.35,.8]],[`ball`,[.17,1],[.2,1.12,0],`#57a84f`,[0,0,-.4],[1,.35,.8]]],pumpkin:[...i5(8,(e,t)=>[[`ball`,[.29,1],[Math.cos(e)*.22,.34,Math.sin(e)*.22],t%2?`#f08a2c`:`#e87a1e`,[0,-e,0],[.9,1.1,.62]]]),[`limb`,[[[0,.6,0],[.02,.76,0],[.14,.88,0]],[.07,.05,.04]],[0,0,0],`#4d7d3a`],[`ball`,[.16,1],[-.16,.68,.06],`#57a84f`,[0,0,.5],[1,.3,.8]]],pepper:[[`limb`,[[[0,.72,0],[.12,.52,0],[.08,.26,0],[-.16,.02,0]],[.14,.17,.12,.02]],[0,0,0],`#e2412f`,[0,0,0],[1,1,1],.12],[`cone`,[.13,.14,7],[0,.78,0],`#4d8d3a`],[`cyl`,[.03,.035,.2,5],[.02,.9,0],`#4d8d3a`,[0,0,-.3]],[`cone`,[.06,.18,5],[.27,.56,0],`#ffb347`,[0,0,-1.2]],[`cone`,[.05,.15,5],[.24,.34,0],`#ffb347`,[0,0,-1.6]]],melon:[[`ball`,[.4,1],[0,.38,0],`#ffc84a`,[0,0,0],[1.05,.95,1.05]],...i5(8,e=>[[`ring`,[.395,.02,24],[0,.38,0],`#e8902c`,[0,e/2,0],[1.05,.95,1.05]]]).slice(0,4),[`limb`,[[[0,.74,0],[.05,.86,0],[.16,.9,0]],[.04,.03,.02]],[0,0,0],`#4d8d3a`],[`ball`,[.15,1],[-.14,.8,0],`#57a84f`,[0,0,.3],[1,.3,.8]]]},c7=[[[`ball`,[.09,0],[.05,.07,.02],`#d9b98a`],[`ball`,[.07,0],[-.07,.06,-.03],`#c9a06a`],[`blade`,[.05,.26,.4],[0,.05,0],`#b6ec7a`],[`blade`,[.05,.22,.4],[0,.05,0],`#a5dd6e`,[0,3.1,0]]],[...o7(.04,`#8fd05a`,3,.26,.06)],[...o7(.04,`#6fbf52`,5,.4,.08),[`ball`,[.12,1],[0,.16,0],`#7fcf5c`,[0,0,0],[1,.7,1]]],[...o7(.04,`#57a84f`,7,.52,.09),[`ball`,[.17,1],[0,.2,0],`#6fbf52`,[0,0,0],[1,.8,1]],[`ball`,[.07,1],[.12,.4,.08],`#fff0b8`],[`ball`,[.07,1],[-.12,.36,-.06],`#fff0b8`]]],l7=[[`ball`,[.28,0],[0,.12,0],`#5b4a3a`,[0,0,0],[1.2,.6,1.1]],[`ball`,[.12,0],[.18,.26,.1],`#7b8a4a`],[`limb`,[[[0,.2,0],[-.1,.42,0],[-.28,.36,0]],[.04,.03,.015]],[0,0,0],`#6a5a3c`]],u7=[...i5(5,(e,t)=>[[`limb`,[[[0,0,0],[Math.cos(e)*.16,.34+t%2*.12,Math.sin(e)*.16],[Math.cos(e)*.4,.3+t%2*.2,Math.sin(e)*.4]],[.05,.035,.012],6],[0,0,0],t%2?`#4a2c5c`:`#3a3f56`],[`cone`,[.04,.12,4],[Math.cos(e)*.2,.42+t%2*.1,Math.sin(e)*.2],`#c9b6e8`]]),[`ball`,[.12,1],[0,.5,0],`#b04ad0`,[0,0,0],[1,1,1],.35],[`cyl`,[.03,.04,.5,5],[0,.25,0],`#3a3f56`]],d7={treeseed:[[`ball`,[.34],[0,.42,0],`#b8743f`,[0,0,.25],[.92,1.2,.92]],[`dome`,[.38],[-.08,.56,0],`#5e3b2a`,[0,0,.25],[1,.8,1]],[`limb`,[[[-.17,.82,0],[-.22,.98,0],[-.14,1.1,0]],[.045,.04,.035],7],[0,0,0],`#5e3b2a`],[`blade`,[.11,.42,.7],[-.17,.9,0],`#7cc060`,[0,1.57,0]]],wood:m5.driftwood[0],reed:[...[[-.2,`#7f9a5c`],[-.07,`#a8a35a`],[.08,`#8fae5d`],[.21,`#b8b160`]].map(([e,t],n)=>[`limb`,[[[e*.7,-.5],[e*.35,0,n%2*.06],[e*1.9,.62+n%2*.14]],[.06,.055,.01],6],[0,0,0],t]),...[-1,1].flatMap(e=>[[`limb`,[[[.05*e,-.45,.06],[.03*e,0,.09],[.13*e,.55,.06]],[.03,.022],6],[0,0,0],`#9a9455`],[`cyl`,[.06,.06,.28,8],[.15*e,.66,.06],`#7a4c30`,[0,0,-.14*e]]]),...t7(-.04,3,w5,.13)],shard:m5.rubble[0].slice(0,2),timber:[[`cyl`,[.2,.2,1.2,8],[0,.2,0],o5,[0,0,1.57]],[`cyl`,[.17,.17,1.22,8],[0,.2,0],`#dcb98d`,[0,0,1.57]],[`cyl`,[.2,.2,1.1,8],[0,.5,.05],o5,[0,.3,1.57]]],stone:[[`rock`,[.38],[0,.3,0],c5],[`rock`,[.22],[.4,.15,.2],`#c4bdd0`]],brass:[[`ring`,[.32,.1,10],[0,.4,0],s5],[`cyl`,[.12,.12,.5,8],[.35,.2,.2],`#a87628`,[.5,0,.6]]],shell:[[`dome`,[.42],[0,.1,0],`#e8895c`,[.3,0,0],[1.2,.9,1]],[`cone`,[.13,.35,6],[0,.55,.1],`#f6c08a`]],hide:[[`box`,[.9,.08,.8],[0,.2,0],f5,[.4,.2,0]],[`box`,[.6,.1,.5],[0,.27,.02],`#b99abb`,[.4,.2,0]]],ooze:[[`ball`,[.36,1],[0,.35,0],u5,[0,0,0],[1,.8,1]],[`ball`,[.15,0],[.35,.15,.2],`#b6fff0`]],berry:[[`ball`,[.2,1],[-.18,.2,0],`#ff5d73`],[`ball`,[.2,1],[.18,.22,.05],`#e8445e`],[`ball`,[.2,1],[0,.48,0],`#ff7a8a`],[`cone`,[.12,.3,4],[.15,.72,0],`#3f8f5b`,[0,0,-.7]]],glowcap:[[`cyl`,[.08,.11,.45,6],[0,.2,0],d5],[`dome`,[.4],[0,.4,0],`#8f7bff`]],clam:[[`dome`,[.42],[0,.15,0],`#e9d6d0`,[.3,0,0],[1,.7,.9]],[`dome`,[.42],[0,.13,.05],`#c9b0ad`,[3.1,0,0],[1,.4,.9]]],bakedclam:[[`dome`,[.42],[0,.35,-.15],`#c79c80`,[-.7,0,0],[1,.7,.9]],[`dome`,[.42],[0,.15,0],`#a87e66`,[3.14,0,0],[1,.5,.9]],[`ball`,[.22,1],[0,.2,.05],`#ffd08a`]],meat:[[`ball`,[.4,1],[0,.35,0],`#d9536a`,[0,0,0],[1.1,.7,.8]],[`cyl`,[.09,.09,.7,6],[.4,.4,0],d5,[0,0,1.3]]],roast:[[`ball`,[.42,1],[0,.35,0],`#9b5a33`,[0,0,0],[1.1,.75,.8]],[`cyl`,[.09,.09,.7,6],[.4,.4,0],d5,[0,0,1.3]]],chowder:[[`dome`,[.5],[0,.5,0],`#e9d6d0`,[3.14,0,0]],[`cyl`,[.44,.44,.06,10],[0,.49,0],`#ffe0a8`],[`ball`,[.1,0],[.12,.53,.1],l5],[`ball`,[.1,0],[-.15,.53,0],`#ff5d73`]],stew:[[`dome`,[.5],[0,.5,0],`#24455c`,[3.14,0,0]],[`cyl`,[.44,.44,.06,10],[0,.49,0],`#b5602f`],[`ball`,[.12,0],[.12,.54,.1],`#9b5a33`],[`ball`,[.1,0],[-.15,.54,0],`#8f7bff`]],poultice:[[`cyl`,[.2,.3,.5,7],[0,.28,0],`#bfe9f2`],[`cyl`,[.25,.31,.25,7],[0,.17,0],u5],[`cyl`,[.12,.12,.16,6],[0,.6,0],a5]],crystal:[[`cone`,[.2,1,5],[0,.45,0],`#b4fff2`,[0,0,.15]],[`cone`,[.14,.7,5],[.24,.3,.05],`#58c7e8`,[0,0,-.35]],[`cone`,[.12,.55,5],[-.22,.25,.05],`#7ff0e4`,[0,0,.5]]],silk:[[`ball`,[.36,1],[0,.35,0],`#cbb7ea`,[0,0,0],[1.2,.7,.8]],[`ring`,[.3,.05,10],[0,.36,0],d5,[0,1.57,0]],[`ring`,[.32,.04,10],[.12,.36,0],d5,[.4,1.4,0]]],emberroot:[[`cone`,[.2,.95,6],[0,.4,0],`#ff7a45`,[Math.PI,0,.3]],[`cone`,[.1,.5,5],[.22,.45,0],`#ffc060`,[Math.PI,0,-.5]],[`ball`,[.16,0],[-.1,.9,0],`#6c9a55`]],feast:[[`cyl`,[.6,.5,.1,12],[0,.25,0],`#e8d9b8`],[`ball`,[.26,1],[-.15,.45,0],`#9b5a33`],[`cyl`,[.05,.05,.4,5],[-.42,.55,0],d5,[0,0,.9]],[`ball`,[.15,1],[.25,.4,.15],l5],[`cone`,[.1,.35,5],[.2,.45,-.2],`#ff8a4a`,[.6,0,-.5]],[`ball`,[.12,1],[.05,.4,.33],`#8f7bff`]],skewer:[[`cyl`,[.035,.035,1.3,5],[0,.5,0],a5,[0,0,.8]],...[-.3,0,.3].map((e,t)=>[`ball`,[.17,1],[-e*.95,.5+e*.92,0],t===1?`#d9a05a`:`#9b5a33`])],preserve:[[`cyl`,[.33,.33,.6,10],[0,.35,0],`#d8435f`],[`cyl`,[.35,.35,.14,10],[0,.72,0],d5],[`box`,[.32,.24,.02],[0,.36,.33],`#f6ead0`]],mush:[[`dome`,[.5],[0,.5,0],`#5d4a3c`,[3.14,0,0]],[`cyl`,[.44,.44,.06,10],[0,.49,0],`#8b9088`],[`ball`,[.13,0],[.1,.52,.05],`#a3a89e`]],emberbroth:[[`dome`,[.5],[0,.5,0],`#5a5674`,[3.14,0,0]],[`cyl`,[.44,.44,.06,10],[0,.49,0],`#ff8a4a`],[`ball`,[.1,0],[.12,.54,.1],`#ffc060`],[`ball`,[.09,0],[-.15,.54,0],`#ffe0a8`]],lantern:[e7(.85),...t7(-.02,4,T5),[`cyl`,[.27,.2,.1,10],[0,.72,0],s5],[`cone`,[.15,.52,5],[0,1.03,0],`#a9fff0`,[0,.3,0],[1,1,1],.55],[`cone`,[.09,.3,5],[.11,.92,.06],`#58c7e8`,[0,0,-.3],[1,1,1],.4],...i5(4,e=>{let t=Math.cos(e+.6),n=Math.sin(e+.6);return[[`limb`,[[[t*.22,.75,n*.22],[t*.3,1.03,n*.3],[t*.2,1.32,n*.2]],[.026,.026],6],[0,0,0],`#b57f2e`]]}),[`cone`,[.31,.22,10],[0,1.42,0],s5],[`ring`,[.27,.03,12],[0,1.32,0],`#b57f2e`,[1.57,0,0]],[`ring`,[.085,.024,12],[0,1.59,0],`#b57f2e`]],lumenpick:[e7(1.15),...t7(-.02,4,`#3d6f86`),[`edge`,[[[.04,.72],[.04,.98],[.28,.99],[.52,.82],[.7,.5],[.44,.67],[.26,.74]],.09],[0,0,0],`#6fe6de`,[0,0,0],[1,1,1],.25],[`edge`,[[[-.04,.72],[-.04,.98],[-.28,.99],[-.52,.82],[-.7,.5],[-.44,.67],[-.26,.74]],.09],[0,0,0],`#4fb9e2`,[0,0,0],[1,1,1],.25],[`cone`,[.055,.24,5],[.2,1.05,0],`#c8fff6`,[0,0,-.4],[1,1,1],.35],[`cone`,[.045,.18,5],[-.23,1.03,0],`#a5ecff`,[0,0,.4],[1,1,1],.35],[`cyl`,[.12,.12,.3,8],[0,.85,0],s5],[`ring`,[.12,.025,12],[0,.99,0],`#b57f2e`,[1.57,0,0]],[`ring`,[.12,.025,12],[0,.71,0],`#b57f2e`,[1.57,0,0]]],silkcoat:[[`cyl`,[.22,.5,.8,8],[0,.45,0],`#cbb7ea`],[`ring`,[.24,.08,10],[0,.84,0],d5,[1.57,0,0]],[`cyl`,[.4,.42,.08,8],[0,.38,0],`#8a6f9e`]],stormfin:[[`cone`,[.42,1,3],[0,.45,0],`#5a6fb0`,[0,0,.3],[1,1,.25]],[`box`,[.07,.8,.08],[.02,.45,.08],`#ffd45e`,[0,0,.35]]],rimeheart:[[`ball`,[.34,1],[0,.4,0],`#8fe6ff`],...i5(5,e=>[[`cone`,[.1,.45,4],[Math.cos(e)*.36,.4+Math.sin(e)*.36,0],`#e8f8ff`,[0,0,e-1.57]]])],queenseed:[[`ball`,[.36,1],[0,.4,0],`#d8487a`,[0,0,0],[.85,1.15,.85]],[`cone`,[.18,.4,5],[0,.95,0],`#86c46a`],[`cone`,[.12,.35,4],[.25,.85,0],`#5aa860`,[0,0,-.9]]],galecloak:[[`cyl`,[.22,.55,.85,7],[0,.45,0],`#5a6fb0`],[`ring`,[.25,.07,10],[0,.88,0],`#ffd45e`,[1.57,0,0]],[`cone`,[.16,.5,3],[.35,.85,0],`#7088d0`,[0,0,-.9]],[`cone`,[.16,.5,3],[-.35,.85,0],`#7088d0`,[0,0,.9]]],rimeblade:[e7(.62,.01,.065),...t7(-.06,9,`#34507a`,.07),[`ball`,[.12],[0,-.26,0],`#7fdcff`,[0,0,0],[1,1,1],.3],[`limb`,[[[-.36,.56],[-.2,.42],[0,.42],[.2,.42],[.36,.56]],[.03,.06,.08,.06,.03]],[0,0,0],s5],[`edge`,[[[-.14,.46],[-.2,.72],[-.32,.86],[-.18,.96],[-.21,1.22],[-.29,1.34],[-.14,1.46],[.02,1.95],[.13,1.6],[.17,1.3],[.28,1.16],[.18,1.06],[.2,.78],[.14,.46]],.09,.5],[0,0,0],`#8fd6f5`,[0,0,0],[1,1,1],.15],[`edge`,[[[0,1.62],[.045,1.2],[.05,.62],[-.05,.62],[-.045,1.2]],.115,.6],[0,0,0],`#eafaff`,[0,0,0],[1,1,1],.2]],bloomstaff:[e7(1.5,.06),[`limb`,[Array.from({length:13},(e,t)=>[Math.cos(t*1.3)*.075,.1+t*.095,Math.sin(t*1.3)*.075]),[.012,.028,.028,.022],6],[0,0,0],`#4f9a55`],[`edge`,[[[0,0],[.14,.09],[.36,.1],[.2,-.04]],.03],[.03,.86,.04],`#62b562`],[`edge`,[[[0,0],[-.14,.09],[-.34,.12],[-.2,-.04]],.03],[-.03,.62,.04],`#4f9a55`],...i5(6,e=>[[`edge`,[[[-.05,.08],[-.16,.3],[-.09,.46],[0,.52],[.09,.46],[.16,.3],[.05,.08]],.045],[0,1.5,0],`#d8487a`,[0,0,e+.52]]]),...i5(6,e=>[[`edge`,[[[-.04,.05],[-.12,.2],[0,.36],[.12,.2],[.04,.05]],.045],[0,1.5,.06],`#ff9dbb`,[0,0,e]]]),[`ball`,[.14],[0,1.5,.08],`#ffd45e`,[0,0,0],[1,1,.8],.3]],...s7,seeds:a7(`#7a6cf0`,[[`ring`,[.07,.025,10],[0,.42,.33],`#ffe9a3`],[`ball`,[.03,0],[0,.26,.34],`#ffe9a3`]]),turnipseed:a7(`#8c6ae0`),cabbageseed:a7(`#e87a98`),leekseed:a7(`#a9dcc4`),beanseed:a7(`#8fd05a`),pumpkinseed:a7(`#f08a2c`),pepperseed:a7(`#e2412f`),melonseed:a7(`#ffc84a`),ash:[[`ball`,[.42,0],[0,.14,0],`#8d8a96`,[0,0,0],[1.2,.55,1.1]],[`ball`,[.24,0],[.08,.34,0],`#b3b0ba`,[0,0,0],[1.2,.6,1.1]],[`rock`,[.09],[.32,.26,.2],`#4a4552`],[`rock`,[.07],[-.3,.28,.16],`#ff9a4a`,[0,0,0],[1,1,1],.6]],brew:[[`cyl`,[.26,.32,.55,10],[0,.28,0],`#6fb35c`],[`cyl`,[.12,.2,.2,9],[0,.65,0],`#bfe4d8`],[`cyl`,[.13,.12,.13,8],[0,.8,0],a5],[`ball`,[.13,1],[0,.32,.27],`#fbeecb`,[0,0,0],[1,1,.4]],[`cone`,[.06,.16,4],[0,.33,.33],`#3f8f4a`]],soup:[[`dome`,[.5],[0,.5,0],`#7c6a5a`,[3.14,0,0]],[`cyl`,[.44,.44,.06,10],[0,.49,0],`#d9b45a`],[`rock`,[.14],[.05,.56,.02],`#8b93a5`],[`ball`,[.09,0],[-.2,.54,.12],`#8c6ae0`],[`ball`,[.08,0],[.24,.54,-.12],`#6fb35c`]],pie:[[`cyl`,[.52,.4,.22,12],[0,.14,0],`#b8743a`],[`cyl`,[.46,.46,.08,12],[0,.27,0],`#f08a2c`],...i5(10,e=>[[`ball`,[.09,0],[Math.cos(e)*.48,.28,Math.sin(e)*.48],`#e0a45c`]]),...[-.2,0,.2].map(e=>[`box`,[.07,.04,.8],[e,.33,0],`#e0a45c`,[0,.5,0]]),[`ball`,[.11,1],[0,.42,0],`#fff8e4`]],curry:[[`dome`,[.5],[0,.5,0],`#234a92`,[3.14,0,0]],[`cyl`,[.44,.44,.06,10],[0,.49,0],`#e2412f`,[0,0,0],[1,1,1],.12],[`limb`,[[[-.2,.56,0],[0,.66,0],[.22,.56,.06]],[.09,.08,.01]],[0,0,0],`#ff7a3c`],[`ball`,[.11,0],[.05,.55,.2],`#9b5a33`],[`ball`,[.09,0],[-.1,.55,-.18],`#6fb35c`]],hoe:[e7(1.4,.03),[`edge`,[[[-.08,1.12],[.44,.98],[.5,1.16],[.36,1.3],[-.08,1.32]],.05,.6],[0,0,.02],C5],...n7(1.21,.1,.09,.07),...t7(.12,3)],can:[[`cyl`,[.3,.36,.55,12],[0,.3,0],`#5a8fc4`],[`ring`,[.33,.035,16],[0,.55,0],s5,[1.57,0,0]],[`limb`,[[[.28,.16,0],[.55,.34,0],[.72,.62,0]],[.08,.06,.05]],[0,0,0],`#5a8fc4`],[`cyl`,[.13,.06,.12,9],[.76,.68,0],s5,[0,0,-.75]],[`limb`,[[[-.26,.5,0],[-.36,.82,0],[0,1.02,0],[.24,.62,0]],[.04,.04,.04,.04]],[0,0,0],s5]],plot:[[`box`,[1.3,.2,1.3],[0,.1,0],`#6b4430`],...[[-.65,0],[.65,0],[0,-.65],[0,.65]].map(([e,t])=>[`box`,[e?.1:1.4,.3,e?1.4:.1],[e,.15,t],a5]),...[-.35,0,.35].flatMap(e=>[-.35,.35].flatMap(t=>[[`ball`,[.13,1],[e,.2,t],`#8a5a3c`,[0,0,0],[1,.6,1]],...o7(.24,`#6fbf52`,3,.28,.05).map(([n,r,[i,a,o],...s])=>[n,r,[e+i,a,t+o],...s])]))],mulch:[[`ball`,[.4,0],[0,.2,0],`#5f4a3a`,[0,0,0],[1.2,.6,1]],[`ball`,[.16,0],[.25,.4,.1],`#7b8a4a`],[`ball`,[.12,0],[-.2,.42,.15],`#8a6a4a`]],heartwick:[[`ball`,[.34,1],[0,.35,0],`#ff8f5a`],[`ring`,[.42,.06,10],[0,.35,0],s5],[`cone`,[.14,.45,5],[0,.82,0],`#ffe27a`]],everlamp:[e7(1.2),...t7(-.02,4,T5),[`cyl`,[.11,.07,.16,8],[0,1.02,0],`#b57f2e`],...i5(8,(e,t)=>[[`edge`,[[[-.075,.27],[0,t%2?.45:.56],[.075,.27]],.05],[0,1.4,0],`#e8a93c`,[0,0,e]]]),[`ring`,[.27,.06,20],[0,1.4,0],s5],[`ball`,[.21],[0,1.4,0],`#ffdf70`,[0,0,0],[1,1,1],.7],[`edge`,[[[0,1.55],[.08,1.4],[.06,1.3],[0,1.27],[-.06,1.3],[-.08,1.4]],.03],[0,0,.21],`#ff9a45`,[0,0,0],[1,1,1],.6]],axe:[e7(1.2,.05),...t7(-.04,3),[`edge`,[[[-.2,.7],[-.16,.9],[.1,.93],[.3,1.1],[.42,1.02],[.5,.84],[.5,.64],[.4,.42],[.28,.5],[.12,.68]],.085],[0,0,0],C5],...n7(.8,.1,.13,.115),...t7(.62,2),...t7(.95,2)],pick:[e7(1.2,.04),...t7(-.04,3),[`edge`,[[[-.68,.5],[-.52,.76],[-.28,.94],[0,1],[.24,.96],[.5,.8],[.7,.56],[.42,.7],[.18,.77],[0,.76],[-.2,.76],[-.44,.67]],.09,.66],[0,0,0],C5],...n7(.87,.11,.13,.115),...t7(.68,2)],spear:[e7(1.6,.035),...t7(.02,4),[`edge`,[E5([[0,2.2],[.1,1.9],[.18,1.6],[.16,1.46],[.06,1.3]]),.08],[0,0,0],C5],...n7(1.38,.08,.07,.09),...t7(1.2,4),[`edge`,[[[0,0],[.1,-.1],[.16,-.36],[.03,-.22]],.025],[.05,1.22,.05],`#7f9a5c`],[`edge`,[[[0,0],[.04,-.16],[0,-.42],[-.06,-.18]],.025],[.06,1.2,.06],`#b8b160`]],harpoon:[e7(1.5,.015),...t7(0,4,T5),[`edge`,[E5([[0,2.12],[.1,1.86],[.29,1.5],[.26,1.42],[.09,1.58],[.08,1.3]]),.085,.5],[0,0,0],`#e0a63c`],[`cyl`,[.09,.075,.26,8],[0,1.28,0],`#b57f2e`],[`ring`,[.09,.025,12],[0,1.4,0],s5,[1.57,0,0]],[`ring`,[.085,.025,12],[0,1.16,0],s5,[1.57,0,0]],...t7(.86,5,d5,.075),r7([[.06,1.02,.05],[.24,.86,.06],[.25,.56,.04],[.1,.36,.05],[.02,.3,.06]],.024,d5),[`ring`,[.08,.026,12],[0,-.28,0],s5]],torch:[e7(.85),...t7(-.02,3),[`limb`,[[[0,.52],[0,.66],[0,.82],[0,.94]],[.07,.15,.19,.16]],[0,0,0],`#a99b52`],...t7(.6,2,`#6f7f45`,.13),...t7(.8,2,`#6f7f45`,.18),i7(.75,.23,.86,`#ff7a32`,.5),i7(.5,.15,.86,`#ffb53f`,.6,.12),i7(.28,.08,.88,`#fff0a0`,.7,.2)],backpack:[[`limb`,[[[0,0],[0,.3],[0,.62],[0,.86]],[.3,.41,.42,.34],12],[0,0,0],`#c9a95e`,[0,0,0],[1,1,.72]],...[.16,.36,.56].map((e,t)=>[`ring`,[.4+(t?.015:-.025),.028,20],[0,e,0],`#8f7a3c`,[1.57,0,0],[1,.74,1]]),[`dome`,[.41],[0,.7,0],T5,[0,0,0],[1,.62,.8]],[`edge`,[[[-.25,.8],[.25,.8],[.22,.5],[0,.4],[-.22,.5]],.05,.8],[0,0,.31],`#8f4d42`],[`ball`,[.06],[0,.5,.37],s5],[`limb`,[[[-.44,1.02],[0,1.02],[.44,1.02]],[.13,.14,.13],10],[0,0,0],`#7f9a8c`],...[-.25,.25].map(e=>[`ring`,[.145,.026,14],[e,1.02,0],w5,[0,1.57,0]]),...[-1,1].map(e=>[`limb`,[[[.24*e,.82,-.24],[.33*e,.55,-.42],[.27*e,.14,-.26]],[.045,.05,.045],6],[0,0,0],T5])],oilskin:[[`cyl`,[.2,.48,.8,8],[0,.45,0],`#4f7f6b`],[`dome`,[.24],[0,.82,0],`#3e6a59`],[`box`,[.05,.6,.05],[0,.42,.36],s5,[-.3,0,0]]],shellguard:[[`dome`,[.5],[0,.35,0],`#e8895c`,[1.3,0,0],[1,.6,1]],[`ring`,[.42,.06,10],[0,.35,.02],d5]]},f7=[[`cyl`,[.95,1,.12,6],[0,.02,0],`#6d8d93`]];Object.assign(d7,{coralite:[[`cyl`,[.08,.14,.8,5],[0,.4,0],`#ff8fa0`,[0,0,.15]],[`cyl`,[.06,.09,.5,5],[.2,.5,0],`#ffb59a`,[0,0,-.7]],[`cyl`,[.06,.09,.45,5],[-.2,.45,.05],`#ffb59a`,[0,0,.8]],[`ball`,[.11,0],[-.06,.82,0],`#ffd6c0`]],pearl:[[`dome`,[.4],[0,.32,0],`#5f6d7d`,[3.14,0,0],[1.1,.7,1]],[`ball`,[.24,2],[0,.42,0],`#f6f0ff`]],coralmail:[[`cyl`,[.42,.48,.75,8],[0,.45,0],`#a85a6c`],...[.25,.47,.69].map(e=>[`ring`,[.46,.06,8],[0,e,0],`#ff8fa0`,[1.57,0,0]]),[`ball`,[.17,0],[.45,.82,0],`#ffb59a`],[`ball`,[.17,0],[-.45,.82,0],`#ffb59a`]],draught:[[`cyl`,[.12,.3,.5,8],[0,.28,0],`#cfe0ee`],[`cyl`,[.09,.09,.22,7],[0,.62,0],`#cfe0ee`],[`ball`,[.12,1],[0,.78,0],`#f6f0ff`]],dewpod:[[`ball`,[.36,1],[0,.38,0],`#8fd8ff`,[0,0,0],[.9,1.1,.9]],[`cone`,[.2,.35,5],[0,.85,0],`#5f9478`],[`ball`,[.07,0],[.18,.5,.26],`#ffffff`]],peat:[[`box`,[.8,.28,.5],[0,.16,0],`#4a3a2c`],[`box`,[.7,.26,.45],[.05,.43,0],`#5c4836`,[0,.3,0]],[`cone`,[.05,.3,3],[.1,.68,0],`#7f8f52`]],cinderstone:[[`cone`,[.34,.5,6],[0,.65,0],`#ff7a3c`],[`cone`,[.34,.45,6],[0,.2,0],`#d8482a`,[Math.PI,0,0]],[`ring`,[.33,.04,6],[0,.42,0],`#ffd06a`,[1.57,0,0]]],drownstone:[[`ball`,[.38,0],[0,.42,0],`#2f7fa8`,[.3,.4,0],[.8,1.25,.8]],[`ball`,[.16,0],[.1,.5,.22],`#9fe8ff`]],spade:[e7(1.05,.02),r7([[-.17,-.2],[0,-.22],[.17,-.2]],.05,T5),[`edge`,[E5([[0,1.62],[.13,1.5],[.24,1.3],[.26,.92],[.1,.86]]),.06,.66],[0,0,0],C5],[`limb`,[[[0,.74],[0,.95],[0,1.16]],[.085,.075,.02]],[0,0,.03],S5],...n7(.93,.13,.05,.12),...t7(.72,3,w5,.085)],cinderbrand:[e7(.62,.01,.065),...t7(-.06,9,T5,.07),[`ball`,[.11],[0,-.26,0],s5],[`edge`,[[[0,.38],[-.2,.42],[-.4,.62],[-.2,.58],[0,.62],[.2,.58],[.4,.62],[.2,.42]],.09],[0,0,0],s5],[`edge`,[[[-.13,.54],[-.2,.86],[-.13,1.1],[-.22,1.36],[-.12,1.62],[.06,1.9],[.12,1.64],[.23,1.42],[.15,1.18],[.21,.88],[.13,.54]],.08,.6],[0,0,0],`#6a4148`],...[1,-1].map(e=>[`limb`,[[[0,.6],[.06,.8],[-.05,.98],[.06,1.2],[-.03,1.4],[.04,1.66]],[.05,.055,.05,.045,.01],6],[0,0,.075*e],`#ff8a35`,[0,0,0],[1,1,.5],.8])],homeshell:[[`cone`,[.32,.85,7],[0,.45,0],`#f3e3c3`,[0,0,.7]],[`ring`,[.24,.07,9],[.18,.22,0],`#7fe0ff`,[0,1.2,.5]],[`ball`,[.12,0],[.22,.2,.05],`#2f7fa8`]],fish:[[`ball`,[.34,1],[0,.35,0],`#8fb4c9`,[0,0,.3],[1.5,.75,.45]],[`cone`,[.24,.4,3],[-.55,.18,0],`#5f8aa5`,[0,0,-1.2],[1,1,.3]],[`ball`,[.06,0],[.32,.5,.13],`#1c2238`]],bakedfish:[[`ball`,[.34,1],[0,.35,0],`#c98a4a`,[0,0,.3],[1.5,.75,.45]],[`cone`,[.24,.4,3],[-.55,.18,0],`#8a5a33`,[0,0,-1.2],[1,1,.3]]],jerky:[[`box`,[.24,.95,.07],[-.15,.45,0],`#8a4434`,[0,0,.2]],[`box`,[.2,.8,.07],[.18,.42,.08],`#a55a40`,[.1,0,-.25]]],rod:[[`limb`,[[[0,-.2],[0,.4],[.05,1],[.24,1.55]],[.07,.055,.042,.022]],[0,0,0],S5],...t7(-.06,4,T5),...t7(.5,2,w5,.055),[`cyl`,[.12,.12,.09,12],[.1,.27,0],s5,[1.57,0,0]],[`ball`,[.04],[.1,.27,.07],o5],r7([[.24,1.55],[.42,1.36],[.47,1.05],[.46,.84]],.013,d5),[`ball`,[.1],[.46,.78,0],l5],[`dome`,[.104],[.46,.78,0],d5],r7([[.46,.68],[.46,.5],[.4,.42],[.34,.5]],.018,C5)],mallet:[e7(1.05),...t7(-.02,4),[`limb`,[[[-.37,.85],[0,.85],[.37,.85]],[.22,.25,.22],12],[0,0,0],`#7d5240`],[`cyl`,[.17,.17,.05,12],[.37,.85,0],`#dcb98d`,[0,0,1.57]],[`cyl`,[.17,.17,.05,12],[-.37,.85,0],`#dcb98d`,[0,0,1.57]],[`ring`,[.24,.035,16],[.24,.85,0],s5,[0,1.57,0]],[`ring`,[.24,.035,16],[-.24,.85,0],s5,[0,1.57,0]],[`cyl`,[.08,.08,.08,8],[0,1.1,0],`#dcb98d`]],sling:[[`limb`,[[[0,-.2],[.02,.15],[0,.5]],[.085,.065,.085]],[0,0,0],S5],...[1,-1].map(e=>[`limb`,[[[0,.45],[.2*e,.6],[.29*e,.8],[.27*e,1.05]],[.075,.065,.055,.065]],[0,0,0],S5]),...t7(0,5,T5,.072),...t7(.4,2,w5,.085),...[1,-1].flatMap(e=>[[`ring`,[.065,.024,12],[.28*e,.96,0],w5,[1.57,0,0]],r7([[.27*e,.96,.06],[.2*e,.82,.14],[.08*e,.76,.18]],.026,`#c98ac0`)]),[`ball`,[.13],[0,.75,.16],`#8a4f3a`,[0,0,0],[1.15,.85,.7]],[`rock`,[.1],[0,.8,.22],`#aab8cc`]],mantle:[[`cone`,[.6,.6,9],[0,.55,0],`#d8c06a`],[`ring`,[.5,.05,12],[0,.32,0],`#8fae5d`,[1.57,0,0]],[`cyl`,[.12,.2,.18,8],[0,.88,0],l5]]});for(let e in _5)d7[e]??=_5[e];var p7=new Map,m7=(e,t)=>(p7.has(e)||p7.set(e,r5(t)),p7.get(e)),h7=e=>new H(e),g7=new V,_7=new oc,v7=58,y7=40,b7=12,x7=4,S7=.88,C7=38,w7=()=>{let e=new Uint16Array(32**3),t=rt(977);for(let n=0;n<e.length;n++)e[n]=e1.toHalfFloat(t());let n=new rs(e,32,32,32);return n.format=fr,n.type=tr,n.minFilter=n.magFilter=vn,n.wrapS=n.wrapT=n.wrapR=fn,n.unpackAlignment=1,n.needsUpdate=!0,n},T7=`uniform highp sampler3D uN; float tn(vec3 x){vec3 i=floor(x),f=x-i;return texture(uN,(i+f*f*(3.-2.*f)+.5)/32.).r;}
float tf(vec3 p){return tn(p)*.6+tn(p*2.7+3.1)*.28+tn(p*6.3+7.7)*.12;}`,E7=()=>{let e=new Uint8Array(262144),t=rt(4711),n=Array.from({length:64},()=>[t(),t(),t()]);for(let t=0;t<256;t++)for(let r=0;r<256;r++){let i=r/256*8,a=t/256*8,o=9,s=9,c=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let r=Math.floor(i)+t,l=Math.floor(a)+e,u=n[(l+8)%8*8+(r+8)%8],d=Math.hypot(r+u[0]-i,l+u[1]-a);d<o?(s=o,o=d,c=u[2]):d<s&&(s=d)}e.set([Math.min(255,(s-o)*255),c*255,Math.min(255,o*200),255],(t*256+r)*4)}let r=new ff(e,256,256);return r.wrapS=r.wrapT=fn,r.magFilter=vn,r.minFilter=bn,r.generateMipmaps=!0,r.needsUpdate=!0,r},e9=Object.keys(j),t9={sky:`#8fd0e4`,fog:[34,92],sun:`#fff0cc`,mist:0,tone:[1,1,1],mote:{c:`#c9ffd9`,day:0,fall:0,size:.13}},n9={cinder:.15,vault:.12,lumen:.45,emberroots:.3,glowcaps:.35,glowpost:.4},r9=class{constructor(e){let t=this.r=new T4({canvas:e,powerPreference:`high-performance`});this.pace=new T3,t.shadowMap.enabled=!0,t.toneMapping=7,t.toneMappingExposure=1,this.cam=new e_(C7,1,.5,260),this.yaw=Math.PI/4,this.yawTo=this.yaw,this.zoom=24,this.shake=0,this.focus=new V,this.uSnow={value:0},this.air={uN:{value:w7()},uC:{value:E7()},uSnow:this.uSnow,uRim:{value:h7(`#000`)},uMistC:{value:h7(`#000`)},uNight:{value:0},uMist:{value:0},uT:{value:0},uSea:{value:0}},this.mat=this.toon(),this.uHole={value:new Eo(0,0,1,0)},this.uWind={value:new B(0,1)},this.time=0;let n=new ts(4,4,{type:tr,depthBuffer:!1});this.lens=new p3(t,n),this.shot=new b3(new gc,this.cam),this.bloom=new _3(new B(4,4),.2,.5,1.6),this.grade=new u3(x3);for(let e of[this.shot,this.bloom,new h3,this.grade])this.lens.addPass(e);addEventListener(`resize`,()=>this.resize())}skin(e,t=0,n=!1){Object.assign(e.uniforms,this.air),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float glow; varying vec3 vW, vO; varying float vG, vUp;`+(n?`
attribute vec4 landA, landB; varying vec4 vA, vB;`:``)).replace(`#include <project_vertex>`,`#include <project_vertex>
      vec4 wq = vec4(transformed, 1.); vec3 nq = objectNormal; vO = position;
      #ifdef USE_INSTANCING
      wq = instanceMatrix * wq; nq = mat3(instanceMatrix) * nq; vO += instanceMatrix[3].xyz;
      #endif
      vW = (modelMatrix * wq).xyz; vUp = normalize(mat3(modelMatrix) * nq).y; vG = glow;${n?` vA = landA; vB = landB;`:``}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      uniform vec3 uRim, uMistC; uniform float uSnow, uNight, uMist, uT, uSea; varying vec3 vW, vO; varying float vG, vUp;
${n?`uniform sampler2D uC; varying vec4 vA, vB;`:``}
`+T7).replace(`#include <color_fragment>`,`#include <color_fragment>
      ${n?`float big = tf(vW * .22), mid = tf(vW * 1.3), small = tn(vW * 9.); // flat patches of colour with soft edges, as if laid down with a brush
      diffuseColor.rgb *= 1. - .15 * smoothstep(.49, .53, tf(vW * .55)) + .06 * smoothstep(.56, .6, tf(vW * .9 + 5.)) + .05 * (mid - .5);
      // each land has its own ground: a is forest, meadow, fen, scar; b is kiln, sump, coral, pearl
      vec2 lp = vW.xz + (vec2(tn(vW * .8), tn(vW * .8 + 5.)) - .5) * .7; vec4 slab = texture2D(uC, lp * .042), clay = texture2D(uC, lp * .098); vec3 lc = diffuseColor.rgb;
      float ember = 0., pool = 0., rime = 0.;
      lc = mix(lc, mix(lc * (.9 + .2 * mid), vec3(.62, .4, .14), .35 * smoothstep(.66, .8, small) * smoothstep(.4, .6, mid)), vA.x);
      lc = mix(lc, lc * (.92 + .16 * sin(lp.x * 1.1 + lp.y * .6 + big * 11.)) + vec3(.07, .045, 0.) * smoothstep(.5, .7, mid), vA.y);
      float bog = smoothstep(.56, .63, tn(vW * .27 + 3.)); pool += bog * vA.z; lc = mix(lc, mix(lc * (.95 + .1 * mid), vec3(.07, .24, .46), bog), vA.z);
      float crackA = 1. - smoothstep(.03, .12, slab.r); lc = mix(lc, lc * (.88 + .24 * step(.5, slab.g)) * (1. - .5 * crackA), vA.w);
      float crackB = 1. - smoothstep(.04, .2, clay.r); lc = mix(lc, lc * (.88 + .24 * step(.5, clay.g)) * (1. - .55 * crackB), vB.x); ember = crackB * vB.x * smoothstep(.52, .72, tn(vW * .16 + 2.));
      float mire = smoothstep(.46, .55, tn(vW * .2 + 7.)); pool += mire * vB.y; lc = mix(lc, mix(lc * (.95 + .1 * mid), vec3(.05, .1, .07) + vec3(.06, .1, .02) * smoothstep(.55, .6, tn(vW * 2.2)), mire), vB.y);
      lc = mix(lc, lc * (.92 + .1 * sin(clay.b * 26.)) * (.84 + .34 * clay.g), vB.z);
      lc = mix(lc, lc * (.93 + .09 * sin(lp.y * 5.5 + big * 16.)), vB.w); rime = vB.w * smoothstep(.86, .95, small);
      diffuseColor.rgb = lc; pool = min(pool, 1.);
      float steep = 1. - smoothstep(.72, .9, vUp); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.36, .31, .42) * (.85 + .3 * mid), steep * .8);
      float wet = 1. - smoothstep(.0, .42, vW.y - uSea); diffuseColor.rgb *= 1. - .2 * wet;`:`diffuseColor.rgb *= .93 + .14 * tf(vO * 3.7);`}
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.82, .9, 1.), uSnow * smoothstep(.45, .85, vUp + .2 * tn(vW * 2.)));`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      ${n?`totalEmissiveRadiance += vec3(1., .26, .04) * ember * (.55 + .3 * sin(uT * 1.3 + vW.x + vW.z)) * (.8 + uNight) + vec3(.7, .8, 1.) * rime * (.12 + .2 * uNight) + vec3(.1, .55, .75) * vA.z * smoothstep(.53, .56, tn(vW * .27 + 3.)) * smoothstep(.6, .57, tn(vW * .27 + 3.)) * (.12 + .4 * uNight);`:``}
      totalEmissiveRadiance += vColor.rgb * (${t.toFixed(2)} + vG) * (.5 + .5 * uNight) + uRim * pow(1. - saturate(abs(dot(normal, normalize(vViewPosition)))), 3.) * ${n?`.12`:`.55`};
      ${n?`float vein = abs(tn(vW * vec3(.16, .0, .16) + tn(vW * .5) * .7) - .5); totalEmissiveRadiance += vec3(.12, .75, .78) * smoothstep(.022, .0, vein) * uNight * saturate(vA.x + vA.y + vA.z * .5) * smoothstep(1.5, 2.1, vW.y) * (.22 + .3 * sin(uT * .6 + vW.x * .2 + vW.z * .13) * sin(uT * .37)) * smoothstep(.35, .6, tn(vW * .09 + 4.));`:``}`).replace(`#include <fog_fragment>`,`float haze = uMist * smoothstep(2.3, -.2, vW.y - uSea - .4) * smoothstep(.3, .75, tf(vec3(vW.xz * .07 + vec2(uT * .05, uT * .03), uT * .04)));
      gl_FragColor.rgb = mix(gl_FragColor.rgb, uMistC, haze);
#include <fog_fragment>`)}toon(e=0){let t=new vh({vertexColors:!0,gradientMap:v3});return t.onBeforeCompile=t=>this.skin(t,e),t.customProgramCacheKey=()=>`skin`+e,t}sway(e,t=!1){let n=this.toon();return n.side=2,n.onBeforeCompile=n=>{this.skin(n),n.uniforms.uWind=this.uWind,n.fragmentShader=n.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal = normalize(vNormal);`),t&&(n.uniforms.uHole=this.uHole,n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 uHole;`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
          if (vViewPosition.z < uHole.w - .7) { float away = distance(gl_FragCoord.xy, uHole.xy) / uHole.z; if (away < 1. && mod(floor(gl_FragCoord.x * .5) + floor(gl_FragCoord.y * .5), 2.) + step(away, .7) > .5) discard; }`)),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
uniform vec2 uWind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        #ifdef USE_INSTANCING
        vec2 root = instanceMatrix[3].xz; float bend = max(position.y, 0.) * max(position.y, 0.) * ${e.toFixed(4)} * uWind.y;
        transformed.x += sin(uWind.x * 1.5 + root.x * .33 + root.y * .21) * bend; transformed.z += cos(uWind.x * 1.1 + root.y * .37) * bend * .6;
        #endif`)},n.customProgramCacheKey=()=>`sway`+e+t,n}decor(){let e=rt(this.sim.world.seed^57024),t=this.sim.world.height,n={160:1,320:4,960:34,1440:78}[this.sim.world.size]||8,r=this.sim.world.size/2-6,i=this.sim.world.road||(()=>99);this.cover=[];let a=this.sim.world.size/2,o=this.cells=Math.ceil(this.sim.world.size/b7),s=e=>Math.floor((e[0]+a)/b7)+Math.floor((e[2]+a)/b7)*o;for(let[a,c]of Object.entries(x5)){if(!!c.deep!=!!this.sim.deep)continue;let l=[],u=c.n*n,d=this.sim.world.open||(()=>!0);for(let n=0;n<u*14&&l.length<u;n++){let n=e()*6.28,a=Math.sqrt(e())*r,o=Math.cos(n)*a,s=Math.sin(n)*a,f=t(o,s);if(!(f<c.zone[0]||f>c.zone[1]||a<3||!d(o,s)||c.biome&&!c.biome.includes(this.sim.world.biome(o,s))))for(let n=0;n<c.clump&&l.length<u;n++){let n=o+(e()-.5)*2.4,r=s+(e()-.5)*2.4,a=t(n,r);a>=c.zone[0]&&d(n,r)&&i(n,r)>1.6&&l.push([n,a,r,e()*6.28,.65+e()*.7])}}let f=new xf(m7(`decor`+a,c.parts),c.sway?this.sway(c.sway):c.glow?this.toon(c.glow):this.mat,Math.min(l.length,7e3)),p=new Uint32Array(o*o+1);for(let e of l)p[s(e)+1]++;for(let e=0;e<o*o;e++)p[e+1]+=p[e];let m=new Float32Array(l.length*16),h=p.slice();l.forEach(e=>{let[t,n,r,i,a]=e,o=h[s(e)]++;_7.position.set(t,n-.02,r),_7.rotation.set(0,i,0),_7.scale.setScalar(a),_7.updateMatrix(),_7.matrix.toArray(m,o*16)}),f.count=0,this.cover.push({im:f,all:m,from:p}),f.receiveShadow=!0,f.frustumCulled=!1,this.scene.add(f)}let c=new pu;c.setAttribute(`position`,new Cl(new Float32Array(390),3)),this.motes=new op(c,new tp({color:`#c9ffd9`,size:.13,transparent:!0,opacity:0,depthWrite:!1,blending:2})),this.motes.frustumCulled=!1,this.moteAt=Array.from({length:130},()=>[Math.random()*30,Math.random()*30,Math.random()*6.28]),this.rings=Array.from({length:6},()=>{let e=new uf(new ah(.4,.47,20).rotateX(-Math.PI/2),new vd({color:`#eafff8`,transparent:!0,opacity:0,depthWrite:!1}));return e.renderOrder=5,this.scene.add(e),e}),this.ringT=0,this.beam=new sc;for(let e of[1,-1]){let t=new uf(new hp(.4,3.4,30,12,1,!0).rotateZ(Math.PI/2*e).translate(e*15.6,0,0),new vd({color:`#ffe9a3`,transparent:!0,opacity:.1,depthWrite:!1,side:2,blending:2,fog:!1}));this.beam.add(t)}this.beam.position.y=t(0,0)+_6,this.scene.add(this.motes,this.beam)}ambience(e,t,n){let r=this.sim,i=r.s.player,a=r.world.height,o=this.time;this.uWind.value.x+=e*(r.season.id===`gale`?2:1),this.uWind.value.y+=((r.season.id===`gale`?2:1)+r.raining*.5-this.uWind.value.y)*e;let s=r.raining||r.season.id===`frost`&&!r.deep?0:Math.max(1-t,this.now?.day||0),c=this.now,l=c?.land.mote||t9.mote,u=this.motes.geometry.attributes.position;if(this.motes.material.opacity=s*(.65+.25*Math.sin(o*2)),this.motes.visible=s>.02,c&&(this.motes.material.color.copy(c.mote),this.motes.material.size=c.size*(1+t*.5)),this.motes.visible){let e=(e,t)=>t+((e-t)%30+45)%30-15;this.moteAt.forEach(([t,n,s],c)=>{let d=((s*3-o*l.fall*(.6+s*.12))%4.5+4.5)%4.5,f=e(t+o*(l.wind||0),i.x)+Math.sin(o*.5+s)*1.2,p=e(n,i.z)+Math.cos(o*.4+s*2)*1.2;u.setXYZ(c,f,Math.max(a(f,p),r.sea)+(l.fall?.15+d:.7)+Math.sin(o+s)*.3,p)}),u.needsUpdate=!0}if(this.ringT-=e,r.depth(i.x,i.z)>.06&&i.moving&&this.ringT<=0){this.ringT=.2;let e=this.rings.reduce((e,t)=>t.material.opacity<e.material.opacity?t:e);e.position.set(i.x,r.sea+.04,i.z),e.scale.setScalar(.7),e.material.opacity=.75}for(let t of this.rings)t.material.opacity=Math.max(0,t.material.opacity-e*.8),t.scale.addScalar(e*1.8),t.visible=t.material.opacity>0;this.beam.visible=r.s.won&&r.home&&t<.9,this.beam.rotation.y=o*.45;for(let e of this.beam.children)e.material.opacity=.13*(1-t)}resize(){let e=innerWidth,t=innerHeight;this.r.setPixelRatio(this.pace.fit(e,t,devicePixelRatio)),this.r.setSize(e,t,!1),this.lens.setPixelRatio(this.r.getPixelRatio()),this.lens.setSize(e,t),this.bloom.setSize(e*.5,t*.5),this.grade.uniforms.size.value.set(e,t),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.fit=Math.max(1,Math.sqrt(1.1*t/e),Math.min(1.05,Math.sqrt(430/t)))}load(e){this.sim=e,this.scene?.traverse(e=>e.isInstancedMesh&&e.dispose()),this.sun?.dispose(),this.once?.forEach(e=>e.dispose()),this.once=[],this.dying=[],this.fx=[];let t=this.scene=new gc;if(t.fog=new hc(`#000`,30,85),t.background=h7(`#000`),this.hemi=new hg(`#fff`,`#557`,1),this.sun=new a_(`#fff`,2),Object.assign(this.sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:110}),this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.normalBias=.06,this.sun.castShadow=!0,t.add(this.hemi,this.sun,this.sun.target),this.lamps=Array.from({length:5},()=>{let e=new n_(`#ffa95e`,0,14,1.4);return t.add(e),e}),this.seen=null,this.tiles=new Map,this.paint(),this.water(),this.nodes(),this.decor(),this.weather(),this.objs=new Map,e.home)for(let n of e.s.ruins||[])for(let r=0;r<19;r++){let i=r*2.4,a=Math.sqrt(r/19)*5.6,o=n.x+Math.cos(i)*a,s=n.z+Math.sin(i)*a,c=new uf(m7(`slab`,f7),this.mat);c.position.set(o,e.world.height(o,s),s),c.rotation.set(Math.sin(r*7)*.06,r,Math.cos(r*5)*.06),c.receiveShadow=!0,t.add(c)}for(let n of e.s.gates){let r=new uf(m7(`gate`+e.s.layer,y5[e.s.layer]),this.mat);r.position.set(n.x,e.world.height(n.x,n.z),n.z),r.castShadow=r.receiveShadow=!0,t.add(r)}this.sparks=[],this.shakes=new Map,this.beacon=new sc,this.beacon.position.y=e.world.height(0,0),this.beacon.visible=e.home,t.add(this.beacon),this.stage=-1,this.friends=new Map,this.raiseKeeper(e.s.who),this.ghost=new uf(void 0,new vd({transparent:!0,opacity:.55,depthWrite:!1})),this.ghost.visible=!1,t.add(this.ghost),this.mark=new uf(new ah(.62,.72,28).rotateX(-Math.PI/2),new vd({color:`#fff3cf`,transparent:!0,opacity:.85,depthTest:!1})),this.mark.visible=!1,t.add(this.mark),this.focus.set(e.s.player.x,0,e.s.player.z),this.pace.begin(),this.resize()}raiseKeeper(e){this.who=e;let t=this.keeper=new sc,n=this.scene,r=this.body=S8[e],i=this.hips=new sc,a=(e,t,n,r,i)=>{let a=new uf(m7(`k`+e,t),this.mat);return a.position.set(n,r,0),a.castShadow=!0,i.add(a),a},o=(e,t)=>e.map(([e,n,[r,i,a],...o])=>[e,n,[r,i-t,a],...o]);i.position.y=r.hip,t.add(i),this.heldId=this.wornId=this.cladId=null,this.worn=this.clad=null,a(e+`torso`,o(r.torso,r.hip),0,0,i),this.head=a(e+`head`,o(r.head,r.neck),0,r.neck-r.hip,i),this.legs=[-1,1].map(n=>a(`leg`+e,r.leg,n*r.legs,r.hip,t)),this.arms=[-1,1].map(t=>a(`arm`+e+t,r.arm(t),t*r.wide,r.shoulder-r.hip,i)),this.held=null,this.clip=null,this.walk=this.stride=0,this.waves=[],n.add(t),this.skiff=new uf(m7(`bskiff`,_5.skiff),this.mat),this.skiff.castShadow=!0,this.skiff.visible=!1,n.add(this.skiff)}wedge(){let e=this.zoom*this.fit,t=Math.cos(S7),n=Math.sin(S7),r=C7*Math.PI/360,i=Math.tan(r)*this.cam.aspect,a=e*(n/Math.tan(S7-r)-t),o=e*(n/Math.tan(S7+r)-t),{x:s,z:c}=this.focus,l=-Math.sin(this.yaw),u=-Math.cos(this.yaw);return{x:s,z:c,away:e,yaw:this.yaw,reach:Math.hypot(a,i*(e+a*t)),sees:(n,r)=>{let d=(n-s)*l+(r-c)*u;return d>o-6-x7&&d<a+13+x7&&Math.abs((n-s)*u-(r-c)*l)<i*(e+d*t)+6+x7}}}refresh(e){let t=this.sim.s.builds.filter(e=>e.type===`plot`),n=this.seen,r=this.wedge();if(n&&this.beds===t.length&&this.cam.aspect===n.aspect&&Math.hypot(r.x-n.x,r.z-n.z)+Math.abs(r.yaw-n.yaw)*r.reach+Math.abs(r.away-n.away)*1.4<x7)return;this.beds=t.length,this.seen={...r,aspect:this.cam.aspect};let{sees:i}=r,a=(e,n)=>t.some(t=>Math.abs(t.x-e)<2.7&&Math.abs(t.z-n)<2.7),o={};this.slot.clear();for(let e in this.inst)o[e]=0;for(let e of this.sim.s.nodes){if(!i(e.x,e.z)||!e.ready&&a(e.x,e.z))continue;let t=this.look.get(e.id);!t||o[t]>=1500||(this.slot.set(e.id,{n:e,key:t,i:o[t]++}),this.standNode(e.id))}let s=(e,t)=>{e.count=t,e.visible=t>0||!n;let r=e.instanceMatrix;r.clearUpdateRanges(),t&&(r.addUpdateRange(0,t*16),r.needsUpdate=!0)};for(let e in this.inst)for(let t of this.inst[e])s(t,o[e]);let c=this.sim.world.size/2,l=this.cells,u=r.reach+19+x7,d=e=>Math.max(0,Math.min(l-1,Math.floor((e+c)/b7))),f=d(r.x-u),p=d(r.x+u),m=d(r.z-u),h=d(r.z+u);for(let{im:e,all:t,from:n}of this.cover){let r=e.instanceMatrix.array,o=r.length/16,c=0;for(let e=m;e<=h;e++)for(let s=n[e*l+f],u=n[e*l+p+1];s<u&&c<o;s++){let e=s*16,n=t[e+12],o=t[e+14];if(i(n,o)&&!a(n,o)){for(let n=0;n<16;n++)r[c*16+n]=t[e+n];c++}}s(e,c)}let g=Math.min(48,Math.max(26,r.reach)),_=this.sun.shadow.camera;Math.abs(_.right-g)>1&&(Object.assign(_,{left:-g,right:g,top:g,bottom:-g}),_.updateProjectionMatrix());let v=this.sim.world.size/y7;for(let t=0;t<v;t++)for(let n=0;n<v;n++){let r=(t+.5)*y7-this.sim.world.size/2,i=(n+.5)*y7-this.sim.world.size/2,a=t*100+n;!this.tiles.has(a)&&Math.hypot(r-e.x,i-e.z)<98&&this.tiles.set(a,this.ground(t*y7,n*y7))}}ground(e,t){let{grid:n,size:r,road:i}=this.sim.world,a=r/2,o=r+1,s=[],c=[],l=h7(`#000`),u=h7(`#000`),d=(e,t)=>[e-a,n[t*o+e],t-a],f=[[-4,`#2f6f98`],[-.6,`#a8b48c`],[-.1,`#e2c48e`],[.8,`#f7dfa8`],[1.25,`#ecd896`],[1.6,`#8fc65a`],[3,`#7ab850`],[4.4,`#8fb478`],[6.5,`#b8aec0`]].map(([e,t])=>[e,h7(t)]),p=Object.fromEntries(Object.entries(j).map(([e,t])=>[e,h7(t.tint)])),{biome:m}=this.sim.world,h=this.sim.deep,g=h7(`#f2d9a0`),_=[h7(`#77718f`),h7(`#9a93b2`),h7(`#443d60`)],v=(e,t)=>n[Math.min(r,Math.max(0,t))*o+Math.min(r,Math.max(0,e))],y=[],b=[],x=[],S=[],C=new Float32Array(8),w=new V,T=!0;for(let n=t;n<=t+y7;n++)for(let t=e;t<=e+y7;t++){let[e,r,a]=d(t,n);if(r>-3.2&&(T=!1),s.push(e,r,a),w.set(v(t-1,n)-v(t+1,n),2,v(t,n-1)-v(t,n+1)).normalize(),b.push(w.x,w.y,w.z),h&&(this.sim.world.open(e,a)?l.lerpColors(_[0],_[1],oo.clamp((r-.8)/2.2,0,1)):l.copy(_[2])),C.fill(0),!h){let t=0;for(;t<f.length-2&&r>f[t+1][0];)t++;let[n,o]=f[t],[s,c]=f[t+1];l.lerpColors(o,c,oo.clamp((r-n)/(s-n),0,1));let d=.94*oo.smoothstep(r,1.15,1.7);if(d>0){u.setRGB(0,0,0);for(let[t,n]of[[1.7,.6],[-1.6,1.1],[.2,-1.9]]){let r=m(e+t,a+n),i=p[r];C[e9.indexOf(r)]+=d/3,u.r+=i.r/3,u.g+=i.g/3,u.b+=i.b/3}l.lerp(u,d)}if(i&&r>.3){let t=1-oo.smoothstep(i(e,a),1,2.2);l.lerp(g,.85*t);for(let e=0;e<8;e++)C[e]*=1-t}}c.push(l.r,l.g,l.b),x.push(C[0],C[1],C[2],C[3]),S.push(C[4],C[5],C[6],C[7])}if(T)return null;for(let e=0;e<y7;e++)for(let t=0;t<y7;t++){let n=e*41+t,r=n+1,i=n+41,a=i+1;y.push(n,i,r,r,i,a)}let E=new pu;E.setIndex(y),E.setAttribute(`position`,new El(s,3)),E.setAttribute(`normal`,new El(b,3)),E.setAttribute(`color`,new El(c,3)),E.setAttribute(`landA`,new El(x,4)),E.setAttribute(`landB`,new El(S,4)),this.once.push(E);let D=new uf(E,this.soil);return D.receiveShadow=!0,this.scene.add(D),D}paint(){let e=this.soil=this.toon();e.onBeforeCompile=e=>this.skin(e,0,!0),e.customProgramCacheKey=()=>`ground`,this.once.push(e)}water(){let e=this.sim.world.size/2,t=this.sim.world.size+1,n=new Uint16Array(t*t);this.sim.world.grid.forEach((e,t)=>n[t]=e1.toHalfFloat(e));let r=new ff(n,t,t,fr,tr);r.minFilter=r.magFilter=vn,r.needsUpdate=!0,this.once.push(r),this.sea=new uf(new ih(520,520).rotateX(-Math.PI/2),new hh({transparent:!0,depthWrite:!1,uniforms:{hmap:{value:r},t:{value:0},level:{value:0},light:{value:h7(`#fff`)},fogC:{value:h7(`#fff`)},fogR:{value:new B(30,85)},lamp:{value:new Eo},sunD:{value:new V(0,1,0)},uN:this.air.uN,uNight:this.air.uNight,uMist:this.air.uMist,uMistC:this.air.uMistC},vertexShader:`varying vec3 w; varying float z; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; vec4 v=viewMatrix*vec4(w,1.); z=-v.z; gl_Position=projectionMatrix*v; }`,fragmentShader:`uniform sampler2D hmap; uniform float t,level,uNight,uMist; uniform vec3 light,fogC,sunD,uMistC; uniform vec2 fogR; uniform vec4 lamp; varying vec3 w; varying float z;
${T7}
        float sw(vec2 p){ return tn(vec3(p*.55+vec2(t*.22,t*.12),t*.25))*.6+tn(vec3(p*1.5-vec2(t*.3,-t*.2),t*.4))*.3+tn(vec3(p*4.2+vec2(t*.5,0.),t*.6))*.12; }
        void main(){ vec2 uv=(w.xz+${e}.+.5)/${t}.; float inside=step(0.,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
        float h=mix(-4.,texture2D(hmap,uv).r,inside), d=level-h, e=.12, s0=sw(w.xz), sx=sw(w.xz+vec2(e,0.)), sz=sw(w.xz+vec2(0.,e));
        vec3 n=normalize(vec3((s0-sx)*2.6,1.,(s0-sz)*2.6)), v=normalize(cameraPosition-w); float fr=.03+.6*pow(1.-max(dot(n,v),0.),4.);
        float band=d+(s0-.5)*.5; vec3 c=mix(vec3(.36,.76,.66),vec3(.13,.52,.62),smoothstep(.62,.7,band)); c=mix(c,vec3(.06,.33,.55),smoothstep(1.7,1.8,band)); c*=.95+.1*s0; vec3 lit=c*light;
        lit+=fogC*fr*.35; float sp=smoothstep(.35,.5,pow(max(dot(n,normalize(sunD+v)),0.),220.)); lit+=light*sp*.7;
        lit+=light*.1*smoothstep(.62,.75,tn(vec3(w.xz*2.4+s0*3.,t*.7)))*smoothstep(1.4,.2,d);
        float edge=tn(vec3(w.xz*2.2,t*.35)), foam=smoothstep(.15+.1*edge,.11+.1*edge,d)+smoothstep(.05,.035,abs(d-.4-.13*sin(t*.7+w.x*.25+w.z*.2)))*smoothstep(.42,.5,edge)*.8;
        lit=mix(lit,vec3(1.,.99,.95)*light,clamp(foam,0.,1.)*.9);
        lit+=vec3(.08,.85,.8)*uNight*(foam*.3+smoothstep(.7,.95,tn(vec3(w.xz*5.5+s0*2.,t*.5)))*smoothstep(1.3,.1,d)*(.25+.9*smoothstep(.5,.75,tn(vec3(w.xz*.5,t*.15)))));
        float q=distance(w.xz,lamp.xy); lit+=(c*1.2+sp)*vec3(1.,.62,.3)*lamp.z*smoothstep(lamp.w,0.,q);
        float haze=uMist*.8*smoothstep(.35,.8,tf(vec3(w.xz*.07+vec2(t*.05,t*.03),t*.04))); lit=mix(lit,uMistC,haze);
        gl_FragColor=vec4(mix(lit,fogC,smoothstep(fogR.x,fogR.y,z)),mix(.42,.95,smoothstep(0.,1.7,d)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})),this.scene.add(this.sea)}nodes(){this.inst={},this.slot=new Map;let e={};this.look=new Map;for(let t of this.sim.s.nodes){let n=this.lookOf(t);this.look.set(t.id,n),(e[n]||=[]).push(t)}for(let t in e)this.stand(t,e[t].length)}lookOf(e){let t=!this.sim.deep&&[`tree`,`boulder`,`bush`].includes(e.type)?this.sim.world.biome(e.x,e.z):``;return mx[t]?.[e.type]?e.type+`@`+t:e.type===`tree`&&e.id%6==0?`tree@door`:e.type}stand(e,t){let[n,r]=e.split(`@`),i=r&&mx[r]?.[n],a=r===`door`?[p5,m5.tree[1]]:i?n===`boulder`?[i,m5.boulder[1]]:i:m5[n];n===`tree`&&(a=[...a,b5]);let o=n9[n]?this.toon(n9[n]):{tree:this.sway(.009,!0),reeds:this.sway(.09),bush:this.sway(.05)}[n]||this.mat;this.inst[e]=a.map((n,r)=>{let i=new xf(m7(e+r,n),o,Math.min(t,1500));return i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,i.count=0,this.scene.add(i),i})}newTree(e){let t=this.lookOf(e),n=this.inst[t],r=1;for(let e of this.look.values())e===t&&r++;if(this.look.set(e.id,t),!n||n[0].instanceMatrix.count<Math.min(r,1500)){for(let e of n||[])this.scene.remove(e),e.dispose();this.stand(t,r+40)}this.seen=null}setNode(e,t=0){let n=this.slot.get(e);if(n){this.standNode(e,t);for(let e of this.inst[n.key])e.instanceMatrix.addUpdateRange(n.i*16,16),e.instanceMatrix.needsUpdate=!0}}standNode(e,t=0){let{n,key:r,i}=this.slot.get(e);_7.position.set(n.x,this.sim.world.height(n.x,n.z)-.04,n.z),_7.rotation.set(t,n.rot,t*.6);let a=n.ready?0:n.sown?2:1,o=n.s*(n.ready&&n.type===`tree`?c[u(n)].size:1);this.inst[r].forEach((e,t)=>{_7.scale.setScalar(t===a?o:0),_7.updateMatrix(),e.setMatrixAt(i,_7.matrix)})}weather(){let e=new pu,t=[];for(let e=0;e<900;e++)t.push(e*4,e*4+1,e*4+2,e*4+1,e*4+3,e*4+2);this.drops=Array.from({length:900},()=>[Math.random()*44-22,Math.random()*18,Math.random()*44-22]),e.setAttribute(`position`,new Cl(new Float32Array(10800),3)),e.setIndex(t),this.rain=new uf(e,new vd({color:`#dcefff`,transparent:!0,opacity:.55,depthWrite:!1,side:2,fog:!1})),this.rain.frustumCulled=!1,this.scene.add(this.rain),this.splash=new xf(new ah(.13,.18,10).rotateX(-Math.PI/2),new vd({color:`#eaf6ff`,transparent:!0,opacity:.6,depthWrite:!1}),130),this.splash.frustumCulled=!1,this.scene.add(this.splash),this.splashes=Array.from({length:130},()=>({x:0,z:0,t:Math.random()}))}burst(e,t,n,r=8,i=3){for(let a=0;a<r&&this.sparks.length<120;a++){let r=new uf(m7(`spark`,[[`rock`,[.09],[0,0,0],`#fff`]]),new vd({color:n}));r.position.set(e,this.sim.world.height(e,t)+.6,t),r.userData={v:new V((Math.random()-.5)*4,Math.random()*i+1,(Math.random()-.5)*4),t:.6},this.scene.add(r),this.sparks.push(r)}}flame(e){let t=new sc;for(let[n,r]of[[`#f2542d`,1.25],[`#ff9a2e`,.85],[`#ffe27a`,.45]]){let i=new uf(m7(`flame`,[[`cone`,[.32,1,6],[0,.5,0],`#fff`]]),new vd({color:n,transparent:!0,opacity:.96,depthWrite:!1,toneMapped:!1}));i.renderOrder=3-r,i.scale.setScalar(r*e),t.add(i)}return t}sync(e,t,n,r){let i=new Set;for(let a of t){let t=e+a.id;i.add(t);let o=this.objs.get(t);o||(o=n(a),o.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),this.scene.add(o),this.objs.set(t,o)),r(o,a)}for(let[t,n]of this.objs)t.startsWith(e)&&!i.has(t)&&(this.scene.remove(n),this.objs.delete(t))}play(e,t){let n=t&&t!==this.sim.me.id?this.friends.get(t):this;n&&(n.clip={name:e,t:0})}wave(e,t,n,r){let i=new uf(m7(`wave`,[[`ring`,[1,.022,48],[0,0,0],`#fff`,[Math.PI/2,0,0]]]),new vd({color:r,transparent:!0,depthWrite:!1}));i.position.set(e,Math.max(this.sim.world.height(e,t),this.sim.sea)+.25,t),i.userData={r:n,t:0},this.scene.add(i),this.waves.push(i)}pose(e,t,n){let r=yx[this.who],i=this.clip;i&&(i.t+=e);let a=i&&vx(i.name,i.t)||vx(`chop`,0);i&&!vx(i.name,i.t)&&(this.clip=null),this.stride+=(+!!t.moving-this.stride)*Math.min(1,e*12),t.moving?this.walk+=e*r.rate:this.stride<.02&&(this.walk=0);let o=this.stride,s=Math.sin(this.walk)*o,c=Math.sin(n*r.breathe),l=+!!t.hand,[u,d]=this.arms;this.hips.position.set(0,this.body.hip+Math.abs(Math.cos(this.walk))*r.bob*o+c*.012-a.squat+a.hop,a.fwd),this.hips.rotation.set(a.lean+r.lean*o,a.twist+s*.14,s*r.roll),this.hips.scale.set(1-c*.008,1+c*.012,1-c*.008),this.head.rotation.set(a.head-a.lean*.45-.2,-a.twist*.6+Math.sin(n*.7)*.16*(1-o),-s*r.roll*.7),this.legs.forEach((e,t)=>{let n=t?-1:1;e.position.set(t?this.body.legs:-this.body.legs,this.body.hip-a.squat*.55+a.hop+Math.max(0,s*n)*.09,a.fwd*(t?.2:.9)),e.rotation.x=s*n*r.leg-(t?-1:1)*Math.max(0,a.fwd)*.8+a.hop*(t?.7:-.5),e.scale.y=1-Math.max(0,a.squat)*1.1});let f=l*-1*(1-Math.min(1,Math.abs(a.r)*1.2));d.rotation.set(a.r+f+s*r.arm*(l?.2:1),0,.28+f*-.4+a.rz+c*.02),u.rotation.set(a.l-s*r.arm,0,-.28-a.lz-c*.02),this.held&&(this.held.rotation.x=1.25+a.wrist),this.waves=this.waves.filter(t=>{let n=t.userData;n.t+=e*1.9;let r=1-(1-Math.min(1,n.t))**3;return t.scale.set(Math.max(.01,n.r*r),1.5,Math.max(.01,n.r*r)),t.material.opacity=1-n.t,n.t>=1&&(this.scene.remove(t),t.material.dispose()),n.t<1})}dress(e,t,n,r,i){this.keeper.position.set(t.x,n,t.z),this.keeper.rotation.y+=Math.atan2(Math.sin(t.face-this.keeper.rotation.y),Math.cos(t.face-this.keeper.rotation.y))*Math.min(1,e*14),this.pose(e,t.boat?{...t,moving:!1}:t,r),this.skiff.visible=!!t.boat,t.boat&&(this.skiff.position.set(t.x,n-.12,t.z),this.skiff.rotation.set(Math.sin(r*1.3)*.04,this.keeper.rotation.y,Math.sin(r*1.7)*.05)),this.keeper.rotation.z=i&&!t.ghost?Math.min(1.5,this.keeper.rotation.z+e*3):0;let a=t.hand?.id||null;a!==this.heldId&&(this.held&&this.arms[1].remove(this.held),this.held=a?new uf(m7(`i`+a,d7[a]),this.mat):null,this.held&&(this.held.position.set(0,-.42,.05),this.held.rotation.x=1.25,this.arms[1].add(this.held)),this.heldId=a);let o=t.body?.id||null;if(o!==this.cladId){if(this.clad&&this.hips.remove(this.clad),this.clad=w8[o]?new uf(m7(`w`+o,w8[o]),this.mat):null,this.clad){let e=this.body;this.clad.scale.set(e.girth,(e.shoulder-e.hip)/.51,e.girth),this.clad.castShadow=!0,this.hips.add(this.clad)}this.cladId=o,this.pale&&=null}let s=t.back?.id||null;s!==this.wornId&&(this.worn&&this.hips.remove(this.worn),this.worn=s?new uf(m7(`i`+s,d7[s]),this.mat):null,this.worn&&(this.worn.position.set(0,.02,-this.body.back-(this.clad?.06:0)),this.worn.rotation.set(.08,Math.PI,0),this.worn.scale.setScalar(.68),this.worn.castShadow=!0,this.hips.add(this.worn)),this.wornId=s),!!t.ghost!=!!this.pale&&(this.pale=!!t.ghost,this.air.spirit||=new vd({color:`#a9e6ff`,transparent:!0,opacity:.42,depthWrite:!1}),this.keeper.traverse(e=>{e.isMesh&&(e.material=this.pale?this.air.spirit:this.mat)})),t.ghost&&(this.keeper.position.y=Math.max(n,this.sim.sea)+.35+Math.sin(r*2)*.12)}drawFriends(e,t,n){let{sim:r}=this,i=new Set;for(let a of r.all){let o=a.player;if(a===r.me||a.layer!==r.s.layer||o.x===void 0||Math.abs(o.x-t.x)>v7||Math.abs(o.z-t.z)>v7)continue;i.add(a.id);let s=this.friends.get(a.id);s||(s=Object.create(this),s.pale=!1,s.raiseKeeper(a.who),s.keeper.add(this.nameTag(a.name)),this.friends.set(a.id,s)),s.dress(e,o,o.boat?r.sea+.12:Math.max(r.world.height(o.x,o.z),r.sea-.95),n,!1)}for(let[e,t]of this.friends)i.has(e)||(this.scene.remove(t.keeper,t.skiff),this.friends.delete(e))}spot(e){let t=(e===this.sim.me.id?this:this.friends.get(e))?.keeper;return t?(g7.copy(t.position).setY(t.position.y+(e===this.sim.me.id?2.3:2.85)).project(this.cam),g7.z<1&&Math.abs(g7.x)<1.05&&Math.abs(g7.y)<1.1?[(g7.x+1)/2*innerWidth,(1-g7.y)/2*innerHeight]:null):null}nameTag(e){let t=document.createElement(`canvas`),n=t.getContext(`2d`);t.width=512,t.height=96,n.font=`600 52px "Alegreya Sans","Avenir Next","Segoe UI",system-ui,sans-serif`,n.textAlign=`center`,n.lineWidth=10,n.lineJoin=`round`,n.strokeStyle=`#1d1418`,n.fillStyle=`#ffe9bd`,n.strokeText(e,256,64),n.fillText(e,256,64);let r=new lp(t);r.colorSpace=sa;let i=new dd(new wu({map:r,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1}));return i.scale.set(4.2,.79,1),i.position.y=2.35,i.renderOrder=6,this.once.push(r,i.material),i}creature(e){let t=new sc,n={},r=new vh({vertexColors:!0,gradientMap:v3,...e.type===`echo`&&{transparent:!0,opacity:.62}});r.onBeforeCompile=e=>this.skin(e),r.customProgramCacheKey=()=>`skin0`;for(let[i,a,o]of Ex[e.type].joints){let s=o.map(([e,t,[n,r,i],...o])=>[e,t,[n-a[0],r-a[1],i-a[2]],...o]),c=new uf(m7(e.type+i,s),r);c.userData.at=a,n[i]=c,t.add(c)}return t.userData={j:n,mat:r,w:0,go:0,hit:0,wake:0,x:e.x,z:e.z,face:e.face},t}moveCreature(e,t,n,r){let i=e.userData,a=Math.hypot(t.x-i.x,t.z-i.z),o=this.sim.world.height,s=m[t.type].boss,c=t.type===`dampling`||t.type===`hullback`?this.sim.sea-.8:t.type===`keelbiter`?this.sim.sea-.12:t.type===`flit`||s?this.sim.sea:-9;i.air=(i.air??1)+((t.mode===`rest`?0:1)-(i.air??1))*Math.min(1,n*7),i.sink=(i.sink??0)+(+(t.mode===`under`)-(i.sink??0))*Math.min(1,n*5),i.x=t.x,i.z=t.z,i.w+=a*(t.type===`hullback`?1.6:3.4),i.go+=(+!!t.moving-i.go)*Math.min(1,n*10);let l=m[t.type].windup||.5,u=t.wind>0?1-(t.wind/l)**2:0;i.up>.7&&!u&&!(t.daze>0)&&!(t.hurt>0)&&(i.hit=1),i.up=u,i.hit=Math.max(0,i.hit-n*3.2),i.wake+=(+!!t.awake-i.wake)*Math.min(1,n*9),i.face+=Math.atan2(Math.sin(t.face-i.face),Math.cos(t.face-i.face))*Math.min(1,n*10),e.position.set(t.x,Math.max(o(t.x,t.z),c)-(t.fade||0)*.6+(t.type===`squall`?(t.mode===`dash`?.2:2.2)*i.air-.45*(1-i.air):0),t.z),e.rotation.set(0,i.face+(t.daze>0?Math.sin(r*22)*.1:0),0),e.scale.setScalar(1+(t.hurt>0?.1:0));for(let e of Object.values(i.j))e.position.set(...e.userData.at),e.rotation.set(0,0,0),e.scale.set(1,1,1);Ex[t.type].pose(i.j,{w:i.w,go:i.go,up:u,hit:i.hit>.75?(1-i.hit)*4:i.hit/.75,z:r,o:t,wake:i.wake,g:e,air:i.air,sink:i.sink}),i.mat.emissive.set(t.hurt>0?`#ff5040`:t.type===`dampling`?`#1d5a66`:t.type===`flit`?`#5a4a7a`:t.type===`echo`?`#33408f`:{squall:`#26305e`,rimebell:`#2f6a8c`,tangle:`#3a1028`}[t.type]||`#000`),i.mat.emissiveIntensity=t.hurt>0?.6:.7}plant(e,t,n){let r=e.userData,i=ue(t),a=fe(t),o=t.mystery&&t.stage<2,s=t.weed?`weed`:t.crop?de(t)?`rot`:i?t.crop+(a?`!`:``):`grow`+t.stage+(t.stage>1&&!o?t.crop:``):``;if(r.look!==s&&(r.top&&e.remove(r.top),r.top=null,r.look=s,s)){let n=s7[t.crop],a=n&&!o&&t.stage>1&&!i?n.slice(0,1).map(([e,n,[r,i,a],o,s,c=[1,1,1],l])=>[e,n,[r*.45,i*.45+.1,a*.45],o,s,c.map(e=>e*(t.stage===3?.5:.3)),l]):[];r.top=new uf(m7(`g`+s,s===`weed`?u7:s===`rot`?l7:i?n:[...c7[t.stage],...a]),this.mat),r.top.castShadow=!0,e.add(r.top)}if(r.top){let e=i&&!de(t)?a?1.55:.85:t.crop&&!i?.8+.3*Math.min(1,t.t/160):1;r.top.position.y=.3,r.top.scale.setScalar(e*(1+Math.sin(n*1.6+t.id)*.02)),r.top.rotation.set(Math.sin(n*1.1+t.id)*.04,t.id,t.sung||i?Math.sin(n*2.4+t.id)*.05:.12)}}fall(e){this.dying=this.dying.filter(t=>{let n=t.userData;n.t+=e*1.5;let r=Math.min(1,n.t*2.2);t.rotation.z=r*r*1.45;let i=Math.max(.01,1-Math.max(0,n.t-.55)*2.2);return t.scale.setScalar(i),t.position.y-=e*(n.t>.55?.8:0),n.t>=1&&(this.scene.remove(t),n.mat.dispose()),n.t<1})}blast({what:e,x:t,z:n,r}){let i=Math.max(this.sim.world.height(t,n),this.sim.sea),a=new sc,o={bolt:`#fff6c0`,ice:`#c6f1ff`,root:`#7a5546`,crash:`#ffd45e`}[e];if(a.position.set(t,i,n),a.userData={t:0,what:e},e===`bolt`){let e=(Math.random()-.5)*3,t=(Math.random()-.5)*3;for(let n=5;n>=0;n--){let r=n?(Math.random()-.5)*1.8:0,i=n?(Math.random()-.5)*1.8:0,s=new V(e,(n+1)*2.6,t),c=new V(r,n*2.6,i),l=new uf(m7(`bolt`,[[`box`,[.16,1,.16],[0,0,0],`#fff`]]),new vd({color:o,transparent:!0,toneMapped:!1}));l.position.copy(s).lerp(c,.5),l.scale.y=s.distanceTo(c),l.quaternion.setFromUnitVectors(new V(0,1,0),s.sub(c).normalize()),a.add(l),e=r,t=i}this.shake=.25}else if(e!==`crash`)for(let e=0;e<9;e++){let t=e*2.4,n=Math.sqrt(e/9)*r*.85,i=new uf(m7(`spike`,[[`cone`,[.2,1.5,5],[0,.6,0],`#fff`]]),new _h({color:o,flatShading:!0,transparent:!0}));i.position.set(Math.cos(t)*n,0,Math.sin(t)*n),i.rotation.set(Math.sin(t)*.35,0,-Math.cos(t)*.35),i.castShadow=!0,a.add(i)}else this.shake=.35;this.burst(t,n,o,12,5),this.wave(t,n,r*1.3,o),this.scene.add(a),this.fx.push(a)}stepFx(e){this.fx=this.fx.filter(t=>{let n=t.userData,r=n.what===`bolt`?.28:.8;n.t+=e;let i=n.t/r;n.what!==`bolt`&&(t.scale.y=Math.min(1,i*6)*(1-Math.max(0,i-.6)*2.2));for(let e of t.children)e.material.opacity=1-Math.max(0,i-.4)/.6;return i>=1&&(this.scene.remove(t),t.children.forEach(e=>e.material.dispose())),i<1})}onEvent(e){let t=!e.by||e.by===this.sim.me.id,n=this.sim.s.player,r=this.shake;e.type===`action`&&this.play(e.clip,e.by);let i={eat:`eat`,craft:`use`,build:`use`,ouch:`hurt`,learn:`cheer`,stage:`cheer`}[e.type];if(i&&this.play(i,e.by),e.type===`ability`){let t={pulse:`#ffe9a3`,quickgrow:`#8dffa0`,breaker:`#ffb07a`}[e.id];this.wave(e.x,e.z,e.r,t),this.wave(e.x,e.z,e.r*.6,t),this.burst(e.x,e.z,t,26,6),e.id===`breaker`&&(this.shake=.5)}if(e.type===`hit`&&(e.node&&this.shakes.set(e.node,.3),this.burst(e.x,e.z,{tree:`#dcb98d`,boulder:`#a9b4c2`,wreck:`#d9a441`,bush:`#52a566`,reeds:`#c9b458`,coral:`#ff8fa0`,oyster:`#cfe0ee`,cinder:`#ff7a3c`,bog:`#5c4836`,pillar:`#7fa3a8`,vault:`#7fe0ff`}[e.what]||`#dcbf8b`,5)),e.type===`shot`){let t=new uf(m7(`stone`,[[`rock`,[.13],[0,0,0],`#a9b4c2`]]),new vd({color:`#c9d2dc`}));t.position.set(e.x,this.sim.world.height(e.x,e.z)+1,e.z),t.userData={v:new V((e.tx-e.x)/.22,1.5,(e.tz-e.z)/.22),t:.22},this.scene.add(t),this.sparks.push(t)}if(e.type===`surge`&&(this.burst(e.x,e.z,{marl:`#8fd0ff`,tansy:`#ffa9c6`,bricket:`#ffd0a0`}[this.sim.s.who],24,5),this.wave(e.x,e.z,2.4,`#fff3cf`)),e.type===`revive`&&(this.wave(e.x,e.z,9,`#ffe9a3`),this.burst(e.x,e.z,`#ffe9a3`,40,8),this.shake=.5),e.type===`node`&&this.setNode(e.node),e.type===`newtree`&&this.newTree(e.node),e.type===`strike`&&this.burst(e.x,e.z,`#ff8a75`,6),e.type===`die`&&this.burst(e.x,e.z,e.what===`dampling`?`#7fe8d0`:`#f3e3c3`,16,5),e.type===`die`){let t=this.objs.get(`m`+e.id);t&&(this.objs.delete(`m`+e.id),t.userData.t=0,this.dying.push(t))}e.type===`blast`&&this.blast(e),e.type===`chime`&&this.wave(e.x,e.z,8,`#bfeeff`),e.type===`wake`&&(this.burst(e.x,e.z,`#a9b4c2`,12,4),this.shake=.2),e.type===`boss`&&(this.burst(e.x,e.z,`#bfe9f2`,40,9),this.shake=.9),e.type===`warp`&&(this.focus.set(e.x,Math.max(this.sim.world.height(e.x,e.z),this.sim.sea)+.8,e.z),this.wave(e.x,e.z,3,`#ffe9a3`)),e.type===`splash`&&(this.burst(e.x,e.z,`#dff7f2`,14,4),this.wave(e.x,e.z,2.4,`#dff7f2`)),e.type===`rise`&&this.burst(e.x,e.z,`#bfe9f2`,14,5),(e.type===`fuel`||e.type===`build`)&&this.burst(e.x,e.z,`#ffc24d`,10,4),e.type===`dig`&&this.burst(e.x,e.z,`#8a5a3c`,7,3),e.type===`pour`&&(this.burst(e.x,e.z,`#9fdcf0`,16,3),this.wave(e.x,e.z,2,`#9fdcf0`)),e.type===`song`&&this.burst(e.x,e.z,[`#ffd978`,`#f29bb0`,`#9fdcf0`][Math.floor(Math.random()*3)],3,4),e.type===`reap`&&(this.burst(e.x,e.z,`#ffd978`,e.big?30:8,5),e.big&&this.wave(e.x,e.z,3,`#ffd978`)),e.type===`claw`&&(this.burst(e.x,e.z,`#1a1030`,18,5),this.shake=.6,this.play(`hurt`)),e.type===`win`&&(this.cinema=5,this.zoom=30),e.type===`ouch`&&t&&(this.shake=.35),e.type===`fell`&&(this.burst(e.x,e.z,`#a9e6ff`,30,6),this.wave(e.x,e.z,4,`#a9e6ff`)),!t&&e.x!==void 0&&Math.hypot(e.x-n.x,e.z-n.z)>30&&(this.shake=r),e.type===`stage`&&this.burst(0,0,`#ffe9a3`,40,9)}frame(e,t,n){let{sim:r}=this,i=r.s,a=i.player,o=r.world.height,c=r.daylight,l=this.time+=e,u=r.deep?0:Math.max(0,1-Math.abs(r.phase-.6)/.12)+Math.max(0,1-Math.abs((r.phase+.5)%1-.5)/.07),d=r.raining?.55:0;this.gloom=oo.lerp(this.gloom??d,d,e);let f=h7(`#1b2560`).lerp(h7(r.season.id===`frost`?`#cfe2f4`:`#8fd0e4`),c).lerp(h7(`#f0cf8a`),r.season.heat?c*.55:0).lerp(h7(`#f2977a`),Math.min(1,u)*.5).lerp(h7(`#5d7284`),this.gloom*c);r.deep&&f.set(`#171540`),this.scene.background=f,this.scene.fog.color.copy(f),this.hemi.color.set(`#6f80e0`).lerp(h7(`#fff6e6`),c),this.hemi.groundColor.set(`#2b2f70`).lerp(h7(`#b8a0b8`),c),r.deep&&(this.hemi.color.set(`#b3aee0`),this.hemi.groundColor.set(`#5a5480`)),this.hemi.intensity=(r.deep?.66:.4)+c*(1.07-this.gloom*.4),this.sun.color.set(`#9fb0ff`).lerp(h7(`#fff0cc`),c).lerp(h7(`#ff9a66`),Math.min(1,u)*.5),this.sun.intensity=(r.deep?.18:.26)+c*(2.19-this.gloom*2.2),this.uSnow.value=oo.clamp(this.uSnow.value+(r.season.id===`frost`?e:-e)*.05,0,.85),r.deep&&(this.uSnow.value=0);let p=r.deep||o(a.x,a.z)<1.2?t9:mx[r.world.biome(a.x,a.z)],m=this.now||={sky:h7(p.sky),sun:h7(p.sun),mote:h7(p.mote.c),tone:new V(1,1,1),sat:1,mist:0,near:30,far:85,day:0,size:.13},h=1-Math.exp(-e*1.1);m.sky.lerp(h7(p.sky),h),m.sun.lerp(h7(p.sun),h),m.mote.lerp(h7(p.mote.c),h),m.tone.lerp(g7.set(...p.tone),h);for(let[e,t]of[[`sat`,p.sat??1],[`mist`,p.mist],[`near`,p.fog[0]],[`far`,p.fog[1]],[`day`,p.mote.day],[`size`,p.mote.size]])m[e]+=(t-m[e])*h;m.land=p,r.deep||(f.lerp(h7(`#1b2560`).lerp(m.sky,.12+.88*c),.62*(1-this.gloom*.6)),this.scene.fog.color.copy(f),this.sun.color.lerp(m.sun,.45*c));let g=this.zoom*(this.fit-1);this.scene.fog.near=m.near+g,this.scene.fog.far=m.far+g,this.sea.material.uniforms.fogR.value.set(m.near+g,m.far+g);let v=this.grade.uniforms,y=Math.min(1,(a.dark||0)/4);v.dark.value+=(y-v.dark.value)*Math.min(1,e*3),this.grade.uniforms.tone.value.copy(m.tone),this.grade.uniforms.sat.value=m.sat;let b=this.air;b.uNight.value=r.deep?.9:1-c,b.uT.value=l,b.uSea.value=r.sea,b.uMistC.value.copy(f).lerp(h7(`#b9d6de`),.25+.2*c),b.uMist.value=r.deep?.35:.06+.24*(1-c)+Math.min(1,u)*.25+(r.raining?.15:0)+m.mist,b.uMist.value=Math.max(.02,b.uMist.value),b.uRim.value.set(`#5f86d8`).lerp(h7(`#ffe2b0`),c).multiplyScalar(.3-.18*c),this.sea.material.uniforms.sunD.value.copy(this.sun.position).sub(this.sun.target.position).normalize(),this.yaw+=(this.yawTo-this.yaw)*Math.min(1,e*8),this.shake=Math.max(0,this.shake-e);let x=a.boat?r.sea+.12+Math.sin(l*1.6)*.05:Math.max(o(a.x,a.z),r.sea-.95);this.focus.lerp(this.cinema>0?g7.set(0,o(0,0)+4,0):g7.set(a.x,x+.8,a.z),Math.min(1,e*(this.cinema>0?2.5:7))),this.cinema=Math.max(0,(this.cinema||0)-e);let S=this.shake*.6,C=S7,w=this.zoom*this.fit;this.cam.position.set(this.focus.x+Math.sin(this.yaw)*Math.cos(C)*w+Math.sin(l*71)*S,this.focus.y+Math.sin(C)*w,this.focus.z+Math.cos(this.yaw)*Math.cos(C)*w+Math.cos(l*83)*S),this.cam.lookAt(this.focus),this.sun.position.set(this.focus.x+22*Math.cos(r.phase*5+.3),42,this.focus.z+18),this.sun.target.position.copy(this.focus),this.dress(e,a,x,l,i.dead),this.drawFriends(e,a,l),this.cam.updateMatrixWorld(),g7.set(a.x,x+.9,a.z);let T=g7.distanceTo(this.cam.position),E=this.r.getDrawingBufferSize(new B);g7.project(this.cam),this.uHole.value.set((g7.x+1)/2*E.x,(g7.y+1)/2*E.y,E.y*1.9/T,T),this.refresh(a);let D=e=>Math.abs(e.x-a.x)<v7&&Math.abs(e.z-a.z)<v7;this.ambience(e,c,x);let O=e=>Math.max(...[-1.9,0,1.9].flatMap(t=>[-1.9,0,1.9].map(n=>o(e.x+t,e.z+n))))-.02;this.sync(`b`,i.builds.filter(D),e=>{let t=new sc;if(t.add(new uf(m7(`b`+e.type,_5[e.type]),n9[e.type]?this.toon(n9[e.type]):this.mat)),t.position.set(e.x,e.type===`plot`?O(e):e.type===`mound`?O(le(r,e)||e):o(e.x,e.z),e.z),e.type===`campfire`||e.type===`brazier`){let n=t.userData.f=this.flame(e.type===`brazier`?1.15:.9);n.position.y=e.type===`brazier`?.85:.15,t.add(n)}if(e.type===`rack`&&(t.userData.food=new uf(m7(`strips`,[-.4,0,.4].map(e=>[`box`,[.2,.55,.06],[e,.98,0],`#b0503f`])),this.mat),t.add(t.userData.food)),e.type===`plot`){let e=t.children[0];e.material=this.toon(),e.receiveShadow=!0}if(e.type===`planter`){let e=t.userData.b=new uf(m7(`fruit`,[-.45,-.2,.25,.5].map((e,t)=>[`ball`,[.1,0],[e,.72,t%2?.15:-.1],`#ff5d73`])),this.mat);t.add(e)}return t},(t,n)=>{if(n.type===`mound`)return this.plant(t,n,l);n.type===`plot`&&t.children[0].material.color.setScalar(1.08-.45*Math.min(1,n.wet/70));let i=t.userData.f;if(i){i.visible=n.fuel>0;let e=.55+.45*Math.min(1,n.fuel/60);i.scale.set(e*(1+Math.sin(l*13+n.id)*.08),e*(1+Math.sin(l*17+n.id)*.16),e),i.rotation.y=l}if(t.userData.b&&(t.userData.b.visible=r.usable(`builds`,n)),n.type===`skiff`){let e=r.sea-.02;t.position.y=Math.max(o(n.x,n.z),e+Math.sin(l*1.6+n.id)*.04),t.rotation.z=t.position.y>e+.1?.14:Math.sin(l*1.7)*.05}if(n.type===`rack`&&(t.userData.food.visible=n.n>0),_[n.type].wall&&(t.scale.y=.55+.45*n.hp/_[n.type].wall),n.type===`pot`){let r=n.cook,i=r?.t>0,a=t.userData,o=r&&!i?r.id:null;t.rotation.z=i?Math.sin(l*19)*.025:0,t.scale.y=i?1+Math.sin(l*11)*.025:1,i&&Math.random()<e*5&&this.burst(n.x,n.z,`#eef6f8`,1,3),a.dish!==o&&(a.dish=o,a.food&&t.remove(a.food),a.food=null,o&&(a.food=new uf(m7(`i`+o,d7[o]),this.mat),a.food.scale.setScalar(.8),t.add(a.food))),a.food&&(a.food.position.y=1.15+Math.sin(l*3)*.07,a.food.rotation.y=l)}}),this.sync(`m`,i.mobs.filter(D),e=>this.creature(e),(t,n)=>this.moveCreature(t,n,e,l)),this.fall(e),this.stepFx(e),this.sync(`h`,i.hazards,e=>{let t={bolt:`#ffe14d`,ice:`#7fdcff`,root:`#ff6a4a`}[e.type],n=new sc,i=(e,r)=>{let i=new uf(e,new vd({color:t,transparent:!0,opacity:r,depthTest:!1,depthWrite:!1,toneMapped:!1}));return i.renderOrder=4,n.add(i),i};return this.disc||=new mp(1,32).rotateX(-Math.PI/2),this.rim||=new ah(.92,1,40).rotateX(-Math.PI/2),i(this.rim,.95),n.userData.fill=i(this.disc,.4),n.position.set(e.x,Math.max(o(e.x,e.z),r.sea)+.1,e.z),n.scale.setScalar(e.r),n},(e,t)=>e.userData.fill.scale.setScalar(Math.max(.01,1-t.t/t.total))),this.sync(`d`,i.drops.filter(D),e=>new uf(m7(`i`+e.item,d7[e.item]),this.mat),(e,t)=>{e.position.set(t.x,o(t.x,t.z)+.12+Math.sin(l*3+t.id)*.06,t.z),e.rotation.y=l+t.id,e.scale.setScalar(.62)}),this.stage!==i.beacon.stage&&(this.stage=i.beacon.stage,this.beacon.clear(),v5.forEach((e,t)=>{if(t===0?this.stage===0:t<=this.stage){let n=new uf(m7(`beacon`+t,e),this.mat);n.castShadow=n.receiveShadow=!0,this.beacon.add(n)}}));for(let[t,n]of this.shakes){let r=n-e;this.setNode(t,r>0?Math.sin(r*50)*r*.25:0),r>0?this.shakes.set(t,r):this.shakes.delete(t)}this.sparks=this.sparks.filter(t=>{let n=t.userData;return n.t-=e,n.v.y-=12*e,t.position.addScaledVector(n.v,e),t.scale.setScalar(Math.max(.01,n.t*1.7)),n.t<=0&&(this.scene.remove(t),t.material.dispose()),n.t>0});let k=r.lights().sort((e,t)=>Math.hypot(e.x-a.x,e.z-a.z)-Math.hypot(t.x-a.x,t.z-a.z));this.lamps.forEach((e,t)=>{let n=k[t];if(!n){e.intensity=0;return}let r=n.kind===`torch`||n.kind===`lantern`?1.3:0;e.position.set(n.x+Math.sin(this.yaw)*r,o(n.x,n.z)+(n.kind===`beacon`?_6:r?2.6:1.7),n.z+Math.cos(this.yaw)*r),e.color.set(n.kind===`glowpost`?`#7fe8d0`:n.kind===`lantern`?`#a8f4ff`:n.kind===`beacon`?`#ffe9a3`:`#ff9f52`),e.distance=n.r*2,e.intensity=(.12+(1-c))*n.r*(n.kind===`beacon`?.9:r?.95:2.4)*(1+Math.sin(l*11+t)*.05)});let A=this.sea.material.uniforms;this.sea.position.set(Math.round(a.x),r.sea+Math.sin(l*.9)*.02,Math.round(a.z)),A.level.value=this.sea.position.y,A.t.value=l,A.light.value.set(`#4a60b8`).lerp(h7(`#ffffff`),c).lerp(h7(`#ffb79a`),Math.min(1,u)*.4),A.fogC.value.copy(f);let j=k[0];A.lamp.value.set(j?.x||0,j?.z||0,j?(1-c)*.6:0,(j?.r||1)*1.3);let M=r.season.id===`frost`&&!r.deep;if(this.rain.visible=!!r.raining||M,this.rain.visible){let t=this.rain.geometry.attributes.position,n=M?2.2:24,r=M?.12:1.05,i=M?.06:.022,o=Math.cos(this.yaw)*i,s=-Math.sin(this.yaw)*i;this.drops.forEach((i,c)=>{i[1]-=n*e,i[1]<0&&(i[1]+=18);let u=a.x+i[0]+(M?Math.sin(l+c)*.5:0),d=x+i[1]-1,f=a.z+i[2],p=c*4,m=r*.18;t.setXYZ(p,u-o,d,f-s),t.setXYZ(p+1,u+o,d,f+s),t.setXYZ(p+2,u-o+m,d+r,f-s),t.setXYZ(p+3,u+o+m,d+r,f+s)}),t.needsUpdate=!0}if(this.splash.visible=!!r.raining,r.raining&&(this.splashes.forEach((t,n)=>{t.t+=e*3,(t.t>=1||!t.x)&&(t.t%=1,t.x=a.x+Math.random()*34-17,t.z=a.z+Math.random()*34-17),_7.position.set(t.x,Math.max(o(t.x,t.z),r.sea)+.07,t.z),_7.rotation.set(0,0,0),_7.scale.setScalar(Math.sin(t.t*Math.PI)*(.6+t.t)),_7.updateMatrix(),this.splash.setMatrixAt(n,_7.matrix)}),this.splash.instanceMatrix.needsUpdate=!0),this.mark.visible=!!t&&!n,t){let e=t.kind===`beacon`?4:1+(t.kind===`nodes`?s[t.o.type].r||0:.2);this.mark.position.set(t.o.x,Math.max(o(t.o.x,t.o.z),r.sea)+.08,t.o.z),this.mark.scale.setScalar(e)}this.ghost.visible=!!n,n&&(this.ghost.geometry=m7(`b`+n.type,_5[n.type]),this.ghost.position.set(n.x,n.type===`skiff`?Math.max(o(n.x,n.z),r.sea):o(n.x,n.z),n.z),this.ghost.material.color.set(n.ok?`#8dffc1`:`#ff6a5a`)),this.shot.scene=this.scene,this.grade.uniforms.night.value=1-c,this.lens.render(e);let N=performance.now(),ee=Math.min(1,(N-(this.drawn??N))/1e3);this.drawn=N,ee&&!document.hidden&&this.pace.feed(ee)&&this.resize()}above(e){return g7.set(e.x,Math.max(this.sim.world.height(e.x,e.z),this.sim.sea)+1.5,e.z).project(this.cam),{x:(g7.x+1)/2*innerWidth,y:(1-g7.y)/2*innerHeight}}pick(e,t){let n=new C_;n.setFromCamera({x:e,y:t},this.cam);let{origin:r,direction:i}=n.ray,a=this.sim,o=a.s,c=null;for(let e=4;e<90;e+=.2){let t=r.x+i.x*e,n=r.y+i.y*e,o=r.z+i.z*e;if(n<=Math.max(a.world.height(t,o),a.sea-.6)){c={x:t,z:o};break}}if(!c)return null;let l=null,u=1,d=(e,t,r,i)=>{for(let o of t){if(Math.abs(o.x-c.x)>7||Math.abs(o.z-c.z)>7||e===`nodes`&&!o.ready)continue;let t=r(o),s=n.ray.distanceToPoint(g7.set(o.x,Math.max(a.world.height(o.x,o.z),a.sea-.5)+i(o),o.z))/t;s<u&&(u=s,l={kind:e,id:o.id,o})}};return d(`nodes`,o.nodes,e=>.75+(s[e.type].r||0)*.7,e=>e.type===`tree`?1.5:.35),d(`builds`,o.builds,e=>e.type===`plot`?2.4:e.type===`mound`?.75:.9,e=>e.type===`plot`?.1:e.type===`mound`?.35:.5),l?.o.type===`plot`&&(u=Math.abs(l.o.x-c.x)<2&&Math.abs(l.o.z-c.z)<2?.4:1),d(`drops`,o.drops,()=>.65,()=>.2),d(`mobs`,o.mobs,e=>({hullback:2.6,squall:2.6,rimebell:2.2,tangle:2.4,tuskback:1.3})[e.type]||.95,e=>({hullback:1.6,squall:1.8,rimebell:2,tangle:1.7,flit:1.4})[e.type]||.7),a.home&&d(`beacon`,[{id:0,x:0,z:0}],()=>2.4,()=>1.5),d(`gates`,o.gates,()=>1.2,()=>.3),d(`folk`,a.here.filter(e=>e!==a.me&&e.player.x!==void 0).map(e=>e.player),()=>.8,()=>.9),{...c,target:l}}figure(e,t={marl:`lantern`,tansy:`can`,bricket:`axe`}[e]){let n=S8[e],r=(e,t,n,r=0,i=0,a=0)=>new is().compose(g7.set(e,t,n),new so().setFromEuler(new ms(r,i,a)),new V(1,1,1)),i=t===`axe`,a=i?r(n.wide,n.shoulder,0,-.75,0,.3):r(n.wide,n.shoulder,0,-.3,0,.85),o=r(0,-.42,.05,1.25),s=[],c=[],l=[],u=(e,t)=>{let n=r5(e);n.applyMatrix4(t),c.push(n),s.push(...e),l.push(...n.userData.parts)};u(n.torso,r(0,0,0)),u(n.head,r(0,0,0));for(let e of[-1,1])u(n.leg,r(e*n.legs,n.hip,e*.03,0,e*.18));if(u(n.arm(-1),r(-n.wide,n.shoulder,0,-.25,0,-.38)),u(n.arm(1),a),i)u(d7[t],a.multiply(o));else{let e=r5(d7[t]),n=new V(0,-.44,.02).applyMatrix4(a);e.computeBoundingBox(),e.dispose();let i=.62/(e.boundingBox.max.y-e.boundingBox.min.y);u(d7[t],r(n.x,n.y-e.boundingBox.max.y*i+.05,n.z).scale(new V(i,i,i)))}let d=E4(c);return c.forEach(e=>e.dispose()),d.userData.parts=l,[d,s]}icons(){let e=176,t=new T4({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});t.setPixelRatio(1),t.setSize(e,e),t.toneMapping=7,t.toneMappingExposure=1;let n=new gc,r=new r_(-1,1,1,-1,.1,40),i=new a_(`#fff0cc`,2.2),a={};i.position.set(-2,5,4),t.shadowMap.enabled=!0,i.shadow.mapSize.set(2048,2048),i.shadow.normalBias=.02,Object.assign(i.shadow.camera,{left:-2,right:2,top:3,bottom:-2}),n.add(i,new hg(`#fff6e6`,`#b8a0b8`,1.2));let o=new vd({vertexColors:!0,toneMapped:!1}),s=[],c=()=>{let t=document.createElement(`canvas`);return t.width=t.height=e,s.push(t),t.getContext(`2d`,{willReadFrequently:!0})},l=c(),u=c(),d=c(),f=c(),p=new V,m=[...Object.keys(U).map(e=>[e,`i`+e,d7[e]]),...Object.keys(S8).map(e=>[e])];for(let[c,h,g]of m){let m=g?1:4;if(!g&&e===176){e=704,t.setSize(e,e);for(let t of s)t.width=t.height=e}let[_,v]=g?[m7(h,g),g]:this.figure(c),y=U[c]?.slot===`hand`,b=new uf(_,this.mat),x=_.attributes.position;_.computeBoundingBox();let S=_.boundingBox.getSize(p);y?(b.scale.x=b.scale.z=Math.min(1.4,Math.max(1,S.y*.32/S.x)),b.rotation.z=-.75,r.position.set(.8,1,9)):g?r.position.set(4,4,6.6):r.position.set(1,1.4,9),r.lookAt(0,0,0),r.updateMatrixWorld(),b.updateMatrixWorld(),n.add(b);let C=1e9,w=1e9,T=-1e9,E=-1e9;for(let e=0;e<x.count;e++)p.fromBufferAttribute(x,e).applyMatrix4(b.matrixWorld).applyMatrix4(r.matrixWorldInverse),C=Math.min(C,p.x),T=Math.max(T,p.x),w=Math.min(w,p.y),E=Math.max(E,p.y);let D=Math.max(T-C,E-w)/2*e/(e-18*m),O=(C+T)/2,k=(w+E)/2;Object.assign(r,{left:O-D,right:O+D,top:k+D,bottom:k-D}),r.updateProjectionMatrix(),i.castShadow=b.castShadow=b.receiveShadow=!g;let A=i=>{t.render(n,r),i.clearRect(0,0,e,e),i.drawImage(t.domElement,0,0)};A(l);let j=new Float32Array(x.count*3),M=0,N=0;_.userData.parts.forEach((e,t)=>{let n=v[t],r=v[t-1];r&&n[0]===`ring`&&r[0]===`ring`&&n[3]===r[3]||N++;for(let t=0;t<e;t++,M++)j[M*3]=(N*37%11+1)/12,j[M*3+1]=(N*53%7+1)/8,j[M*3+2]=(N*29%5+1)/6});let ee=new pu;ee.setAttribute(`position`,x),ee.setAttribute(`color`,new Cl(j,3)),b.geometry=ee,b.material=o,A(u);let te=u.getImageData(0,0,e,e).data,ne=d.createImageData(e,e),re=ne.data,ie=(e,t)=>te[t+3]>200&&Math.abs(te[e]-te[t])+Math.abs(te[e+1]-te[t+1])+Math.abs(te[e+2]-te[t+2])>26;for(let t=0;t<te.length-e*8;t+=4)te[t+3]>200&&(ie(t,t+8)||ie(t,t+e*8))&&(re[t]=46,re[t+1]=26,re[t+2]=43,re[t+3]=215);f.clearRect(0,0,e,e);for(let e=0;e<20;e++){let t=e/20*Math.PI*2;f.drawImage(l.canvas,(Math.cos(t)*5+.8)*(m>1?1.5:1),(Math.sin(t)*5+1.4)*(m>1?1.5:1))}if(f.globalCompositeOperation=`source-in`,f.fillStyle=`#2e1a2b`,f.fillRect(0,0,e,e),f.globalCompositeOperation=`source-over`,f.drawImage(l.canvas,0,0),d.putImageData(ne,0,0),f.drawImage(d.canvas,1,1),g)a[c]=f.canvas.toDataURL();else{a[`portrait-`+c]=f.canvas.toDataURL();let e=document.createElement(`canvas`),t=e.getContext(`2d`);e.width=e.height=176,t.imageSmoothingQuality=`high`,t.drawImage(f.canvas,0,0,176,176),a[c]=e.toDataURL()}n.remove(b),ee.dispose(),_.dispose()}return o.dispose(),t.dispose(),t.forceContextLoss(),a}},i9=e=>Math.round(e*100),a9=e=>(e>0?`+`:``)+Math.round(e);function o9(e,t,n=null){let r=U[t],a=i.find(e=>e.id===t),c=[],u=(e,t=``)=>c.push({text:e,tone:t}),d=t===`treeseed`,f=d?M(`Seeds`):r.build?M(`Building`):r.eat?M(`Food`):r.grows?M(`Seeds`):r.slot===`body`||r.slot===`back`?M(`Clothing`):r.tool?M(`Tool`):r.light?M(`Light`):r.slot?M(`Weapon`):M(`Material`);if(r.dmg&&u(M(`Damage {n}`,{n:Math.round(e.weapon(t).dmg)})),r.reach&&u(M(`Longer reach`)),r.tool&&u({axe:M(`Fells trees`),pick:M(`Breaks boulders, wrecks and seams`),rod:M(`Catches fish`),mallet:M(`Takes down buildings`),spade:M(`Digs`),hoe:M(`Digs holes in a plot`),can:M(`Waters a plot`)}[r.tool]),r.holds&&u(M(`Adds {n} slots to your pack`,{n:r.holds}),`good`),r.light&&u(M(`Gives light`)),r.leech&&u(M(`Heals {n} with each hit`,{n:r.leech}),`good`),r.chill&&u(M(`Freezes small creatures`),`good`),r.ammo&&u(M(`Uses 1 {x} per shot`,{x:M(U[r.ammo].name)})),r.warms&&u(M(`Keeps you warm while held`),`good`),r.cool&&u(M(`Heat {n}`,{n:-r.cool}),`good`),r.shade&&u(M(`Keeps off {n}% of the sun`,{n:i9(r.shade)}),`good`),r.armor&&u(M(`Blocks {n}% of damage`,{n:i9(r.armor)})),r.warm&&u(M(`Keeps out {n}% of the cold`,{n:i9(r.warm)})),r.dry&&u(M(`Keeps off {n}% of the rain`,{n:i9(r.dry)})),r.fast&&u(M(`Move {n}% faster`,{n:i9(r.fast-1)}),`good`),r.eat){let n=e.eats(t);for(let[e,t]of[[n.hunger,M(`Hunger`)],[n.hp,M(`Health`)],[n.warmth,M(`Warmth`)],[n.nerve,M(`Nerve`)]])Math.round(e)&&u(`${t} ${a9(e)}`,e>0?`good`:`bad`)}r.pot&&u(M(`Goes in the stewpot`)),d&&(u(M(`Plant it on open ground above the tide`)),u(M(`A full tree in about {n} days`,{n:Math.round(l)}),`good`)),r.fuel&&u(M(`Burns as fuel in a fire`)),t===`mulch`&&u(M(`Feeds a berry planter`)),r.soil&&u(M(`Feeds soil: {x}`,{x:Object.entries(r.soil).map(([e,t])=>`${M(h[e].name)} +${t}`).join(`, `)}),`good`);let p=g[r.grows]||g[t];if(r.grows===`?`&&u(M(`You find out what it is once it sprouts`)),p){let e=e=>Object.entries(p.soil).filter(([,t])=>t>0===e).map(([e])=>M(h[e].name)).join(`, `);u(M(`Loves: {x}`,{x:p.seasons.map(e=>M(b.find(t=>t.id===e).name)).join(`, `)}),`good`),u(M(`Takes from soil: {x}`,{x:e(!1)})),u(M(`Gives to soil: {x}`,{x:e(!0)}))}r.water&&n?u(M(`Water {n}%`,{n:Math.ceil(n.dur/r.dur*100)})):r.dur&&n&&u(M(`Condition {n}%`,{n:Math.ceil(n.dur/r.dur*100)}),n.dur/r.dur<.25?`bad`:``),n?.fresh!==void 0&&u(M(`Freshness {n}%`,{n:Math.ceil(n.fresh*100)}),n.fresh<.3?`bad`:``);let _=e=>[...new Set(e)].join(`, `),y=t===`jerky`?M(`Drying line`):t===`mulch`?M(`Food that has spoiled`):_([...g[t]?[M(`Garden plot`)]:[],...g[r.grows]?[M(`Harvesting a well kept crop`)]:[],...d?[M(`Bellwood`)]:[],...Object.values(s).filter(e=>e.give[t]||e.luck?.some(e=>e[0]===t)).map(e=>M(e.name)),...Object.values(m).filter(e=>e.loot[t]).map(e=>M(e.name))]),x=_([...i.filter(e=>e.need[t]).map(e=>M(U[e.id].name)),...o.filter(e=>r.pot&&r.pot!==`filler`&&e.mix[r.pot]).map(e=>M(U[e.id].name)),...v.some(e=>e.need[t])?[M(`the beacon`)]:[]]),S=o.find(e=>e.id===t);return{name:M(r.name),kind:f,dish:S,text:a||S?M((a||S).hint):``,stats:c,from:y,uses:x,needs:a?Object.entries(a.need):[]}}var s9=.05,c9=64,l9=[`nodes`,`builds`,`drops`,`mobs`,`gates`,`beacon`,`folk`],u9=new Set([`say`,`gain`,`equip`,`open`,`learn`,`growl`,`swing`,`travel`,`warp`,`surge`]),d9=new Set([`chat`,`newday`,`season`,`win`,`stage`,`dead`,`sleep`]),f9=(e,t,n)=>u9.has(e.type)?e.by===t:d9.has(e.type)||e.layer===n,p9=Number.isFinite,m9=e=>Math.round(e*100)/100,h9=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),g9=(e,t)=>Number.isInteger(t)&&t>=0&&t<e.s.player.inv.length,_9=(e,t)=>{let n=e.s.builds.find(e=>e.id===t);return n?.inv&&h9(n,e.s.player)<5?n:null},v9={craft:(e,t)=>e.craft(t),learn:(e,t)=>e.learn(t),cast:e=>e.useAbility(),use:(e,t)=>g9(e,t)?e.use(t):null,drop:(e,t)=>{g9(e,t)&&e.dropSlot(t)},swap:(e,t,n)=>{g9(e,t)&&g9(e,n)&&e.swap(t,n)},unequip:(e,t)=>{(t===`hand`||t===`body`||t===`back`)&&e.unequip(t)},stash:(e,t,n)=>{let r=_9(e,t);r&&g9(e,n)&&(r.type===`pot`?e.addToPot(r,n):e.shift(e.s.player.inv,n,r.inv))},unstash:(e,t,n)=>{let r=_9(e,t);r&&Number.isInteger(n)&&r.inv[n]&&e.shift(r.inv,n,e.s.player.inv)},pot:(e,t,n,r)=>{let i=_9(e,t);i?.type===`pot`&&(n===`fill`?e.fillPot(i,r):n===`cook`?e.cook(i):n===`take`?e.collect(i):e.emptyPot(i))},place:(e,t,n,r)=>p9(n)&&p9(r)&&Object.hasOwn(U,t)&&U[t].build?e.place(t,n,r):!1,target:(e,t,n,r,i)=>{(t===`ground`?p9(r)&&p9(i):l9.includes(t)&&Number.isInteger(n)||t===`folk`)&&e.target(t===`ground`?{kind:t,x:r,z:i}:{kind:t,id:n})}},y9=(e,t,n,r=[])=>Object.hasOwn(v9,n)&&Array.isArray(r)?e.as(t,()=>e.s.dead?void 0:v9[n](e,...r)):void 0,b9=[`x`,`z`,`face`,`hp`,`hunger`,`warmth`,`nerve`,`wet`,`heat`,`cool`,`ability`,`dark`,`chill`,`trait`],x9=[`id`,`type`,`x`,`z`,`face`,`hp`,`moving`,`wind`,`daze`,`hurt`,`awake`,`mode`,`fade`],S9=[`id`,`type`,`x`,`z`,`r`,`t`,`total`],C9=(e,t)=>e.map(e=>typeof t[e]==`number`?m9(t[e]):typeof t[e]==`boolean`?+t[e]:t[e]??0),w9=new Set([`rack`,`planter`,`mound`]),T9=(e,t)=>typeof t==`number`?e===`fuel`||e===`t`?t>0?Math.max(1,Math.round(t/2)*2):t:e===`dur`?t>20?Math.ceil(t):Math.ceil(t*4)/4:e===`hp`||e===`wet`||e===`leaf`||e===`chalk`||e===`ash`?t>0?Math.max(1,Math.round(t)):Math.round(t):m9(t):t,E9=e=>JSON.stringify(e.t===void 0||w9.has(e.type)?e:{...e,t:0},T9),eS=class{constructor(e){this.sim=e,this.seats=new Map,this.known=new Map,this.n=0,this.wait=0}join(e,t){if(e?.v!==4)return t({k:`no`,why:`version`},!0),null;if(typeof e.key!=`string`||!/^[\w-]{16,64}$/.test(e.key)||!Object.hasOwn(E,e.who))return null;let n=`k-`+e.key,r=this.sim.all.find(e=>e!==this.sim.me&&e===this.sim.s.party[n]);if(r&&this.leave(r),this.sim.all.length>=6)return t({k:`no`,why:`full`},!0),null;let i=this.sim.enlist({key:n,name:(e=>String(e??``).replace(/[\p{C}<>&"]/gu,``).trim().slice(0,16)||`Keeper`)(e.name),who:e.who,lang:Object.hasOwn(T,e.lang)?e.lang:`en`});return i.voice=0,this.seats.set(i,{send:t,sent:{},deaf:new Set,breath:5}),this.snap(i),i}close(){for(let{send:e}of this.seats.values())e({k:`bye`},!0);for(let e of[...this.seats.keys()])this.leave(e)}leave(e){this.seats.delete(e),this.sim.dismiss(e)}chat(e,t){let n=this.seats.get(e),r=typeof t==`string`?[...t.slice(0,999).normalize(`NFC`).replace(/(?!\u200d)[\p{Cc}\p{Cf}\p{Co}\p{Cs}\u2028\u2029]/gu,` `).replace(/\s+/g,` `).trim()].slice(0,120).join(``):``;!r||n?.breath<1||(n&&n.breath--,this.sim.as(e,()=>this.sim.emit(`chat`,{text:r,name:e.name})))}read(e,t){let n=this.seats.get(e);n&&t&&(t.k===`t`?this.chat(e,t.t):t.k===`v`?e.voice=t.v===2?2:+!!t.v:t.k===`q`?this.sim.all.some(e=>e.id===t.id)&&n.deaf[t.on?`add`:`delete`](t.id):t.k===`i`?e.input=(e=>({x:p9(e?.x)?Math.max(-1,Math.min(1,e.x)):0,z:p9(e?.z)?Math.max(-1,Math.min(1,e.z)):0,act:!!e?.act,attack:!!e?.attack}))(t.i):t.k===`c`?y9(this.sim,e,t.n,t.a):t.k===`l`&&Object.hasOwn(T,t.lang)&&(e.lang=t.lang))}snap(e){let t=this.sim,n=this.seats.get(e);t.as(e,()=>{let r=t.s,i={};for(let e of[`v`,`regions`,`fields`,`size`,`farSize`,`deepSize`,`seed`,`time`,`who`,`skills`,`points`,`felled`,`dead`,`layer`,`beacon`,`won`,`cheat`,`rain`,`ruins`,`gates`,`drops`,`builds`,`player`])i[e]=r[e];n.layer=r.layer,this.known.has(r.layer)||this.news(),n.send({k:`snap`,id:e.id,s:{...i,mirror:!0,nodes:sn(r.nodes),mobs:[],hazards:[],layers:{}}},!0)})}news(){let e=this.sim.s,t=this.known.get(e.layer)||{builds:new Map,drops:new Map},n={},r={k:`d`,l:e.layer},i=!1;for(let a of[`builds`,`drops`]){let o=n[a]=new Map(e[a].map(e=>[e.id,E9(e)])),s=[],c=[];for(let[e,n]of o)t[a].get(e)!==n&&s.push(JSON.parse(n));for(let e of t[a].keys())o.has(e)||c.push(e);(s.length||c.length)&&(i=!0,r[a]={set:s,cut:c})}return this.known.set(e.layer,n),i?r:null}tick(e,t){let n=this.sim;if(n.sync(),!this.seats.size){n.stale.clear();return}for(let e of t)if(e.type===`node`){let t=e.layer===n.s.layer?n.s.nodes:n.s.layers[e.layer]?.nodes;(this.index?.list!==t||this.index.map.size!==t?.length)&&(this.index={list:t,map:new Map(t.map(e=>[e.id,e]))});let r=this.index.map.get(e.node);e.ready=!!r?.ready,e.t=r?.t||0}for(let[r,i]of this.seats){i.breath=Math.min(5,i.breath+e),(i.layer!==r.layer||n.stale.has(r.layer))&&this.snap(r);let a=t.filter(e=>f9(e,r.id,r.layer));a.length&&i.send({k:`e`,e:a},!0)}if(n.stale.clear(),(this.wait+=e)<s9)return;if(this.wait=Math.min(s9,this.wait-s9),this.n++,this.n%3==0){let e=new Map;for(let[t,r]of this.seats){e.has(t.layer)||e.set(t.layer,n.as(t,()=>this.news()));let i=e.get(t.layer);i&&r.send(i,!0)}}let r=JSON.stringify({k:`r`,r:n.all.map(e=>({id:e.id,name:e.name,who:e.who,lit:e.skills.includes(`starlit`),hand:e.player.hand?.id,body:e.player.body?.id,back:e.player.back?.id}))}),i=JSON.stringify({k:`w`,w:{rain:n.s.rain,beacon:n.s.beacon,won:n.s.won,felled:n.s.felled||0,cheat:n.cheat,ruins:n.s.ruins}}),a=n.all.map(({id:e,player:t,layer:n,voice:r})=>[e,m9(t.x),m9(t.z),m9(t.face),+!!t.moving,t.boat?Math.max(1,Math.round(t.boat.hp)):0,Math.ceil(t.hp),n,+!!t.ghost,r||0]);for(let[e,{send:t,sent:o}]of this.seats)n.as(e,()=>{let s=n.s,c=s.player,l=JSON.stringify({k:`m`,m:{skills:s.skills,points:s.points,dead:s.dead},p:{inv:c.inv,hand:c.hand,body:c.body,back:c.back,sow:c.sow,ghost:!!c.ghost,abed:!!c.abed}},T9);for(let[e,n]of[[`r`,r],[`w`,i],[`m`,l]])o[e]!==n&&(o[e]=n,t(JSON.parse(n),!0));t({k:`f`,n:this.n,l:s.layer,t:m9(s.time),me:[...C9(b9,c),+!!c.lock,c.boat?Math.max(1,m9(c.boat.hp)):0],folk:a.filter(t=>t[0]!==e.id),mobs:s.mobs.filter(e=>e.born!==void 0||h9(e,c)<c9).map(e=>C9(x9,e)),risk:s.hazards.map(e=>C9(S9,e))},!1)})}};function tS(e,t=null){let n=t;if(t&&t.s.seed===e.s.seed){let{pins:r,seen:i}=t.s,a=t.all.slice(1),o=t.me.name;n.s={...e.s,nodes:cn(e.s.nodes),pins:r,seen:i},n.world=n.worlds[n.s.layer],n.muster(),n.all.push(...a),n.me.name=o}else n=new dn(e.s.seed,e.s);return n.me.id=n.s.player.id=e.id,n.last=0,n.to=null,n.gone=new Map,n.index=new Map(n.s.nodes.map(e=>[e.id,e])),n.events=[],n.sync(),n}var nS=(e,t,n)=>{(e.x===void 0||Math.hypot(e.x-t,e.z-n)>7)&&(e.x=t,e.z=n),e.to={x:t,z:n}},rS=matchMedia(`(pointer: coarse)`),iS=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),aS=e=>[e.clientX,e.clientY],oS=e=>e.pointerType===`touch`;function sS(e,{start:t,pinch:n,twist:r}){let i=new Map,a=null,o=0,s=!1,c=()=>{let[e,t]=[...i.values()];return{d:iS(e,t),a:Math.atan2(t[1]-e[1],t[0]-e[0]),x:(e[0]+t[0])/2,y:(e[1]+t[1])/2}};addEventListener(`pointerdown`,n=>{!oS(n)||n.target!==e&&n.target.closest(`button,input,.card,#menu`)||(n.isPrimary&&i.clear(),i.set(n.pointerId,aS(n)),s=n.target===e||i.size>1&&s,i.size===2&&s&&(a=c(),o=0,t?.(n)))},!0),addEventListener(`pointermove`,e=>{if(!i.has(e.pointerId)||(i.set(e.pointerId,aS(e)),i.size!==2||!s))return;let t=c();a.d>20&&n?.(t.d/a.d,t.x,t.y);let l=Math.atan2(Math.sin(t.a-a.a),Math.cos(t.a-a.a));Math.abs(o+=l)>.2&&r?.(l),a=t});for(let e of[`pointerup`,`pointercancel`])addEventListener(e,e=>{i.delete(e.pointerId)&&i.size===2&&(a=c())});return i}function cS(e,t,n){let r=0,i=null,a=!1,o=()=>{clearTimeout(r),r=0};e.addEventListener(`pointerdown`,e=>{if(a=!1,o(),!oS(e))return;i=aS(e);let s=e.target.closest(t);s&&(r=setTimeout(()=>{r=0,a=!0,n(s,...i)},420))}),addEventListener(`pointermove`,e=>{r&&oS(e)&&iS(i,aS(e))>9&&o()});for(let e of[`pointerup`,`pointercancel`])addEventListener(e,o);e.addEventListener(`click`,e=>{a&&(a=!1,e.stopPropagation(),e.preventDefault())},!0)}function lS(e,t){e.addEventListener(`pointerdown`,n=>{n.preventDefault(),e.setPointerCapture(n.pointerId),e.classList.add(`down`),t(!0)});for(let n of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(n,()=>{e.classList.remove(`down`),t(!1)})}var uS=(e,t)=>e===`dur`?Math.ceil(t>20?t/4:t):e===`fresh`?Math.ceil(t*12):t,Z=e=>document.querySelector(e),dS={bench:()=>M(`Needs a workbench nearby`),lathe:()=>M(`Needs a brass lathe nearby`),fire:()=>M(`Needs a lit fire nearby`)},fS=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,pS=fS(`<path d="M5 9v6h4l5 4V5L9 9ZM17 9q2 3 0 6M19.500 6.500q4 5.500 0 11"/>`),mS=fS(`<path d="M5 9v6h4l5 4V5L9 9ZM17 9.500l5 5M22 9.500l-5 5"/>`),hS=Object.fromEntries(Object.entries(mx).map(([e,t])=>[e,t.map])),gS=e=>{let t=``;for(let n=0;n<e.length;n+=8){let r=0;for(let t=0;t<8;t++)e[n+t]&&(r|=1<<t);t+=String.fromCharCode(r)}return btoa(t)},_S=(e,t)=>{let n=new Uint8Array(t),r=atob(e);for(let e=0;e<n.length;e++)n[e]=r.charCodeAt(e>>3)>>(e&7)&1;return n},vS={marl:[`#4aa3e0`,`M12 4a8 8 0 1 0 .01 0ZM9 9a3.500 3.500 0 0 1 3-2`],tansy:[`#ee7fa6`,`M12 9.500c-3-7 3-7 0 0c5-5 8 0 0 2.500c8 2.500 5 7.500 0 2.500c3 7-3 7 0 0c-5 5-8 0 0-2.500c-8-2.500-5-7.500 0-2.500Z`],bricket:[`#e8743a`,`M7 20h10M8 17c-4-3 2-5 0-9M12 17c-4-4 3-6 0-12M16 17c-4-3 2-5 0-9`]},yS={sealegs:`skiff`,warmcore:`emberbroth`,salvager:`brass`,lungs:`draught`,pearler:`pearl`,longwick:`torch`,brightglass:`lantern`,steadyflame:`campfire`,duskeyes:`crystal`,nightwatch:`brazier`,widetoll:`bell`,deeptoll:`drownstone`,mendtoll:`poultice`,harpooner:`harpoon`,calltide:`homeshell`,starlit:`everlamp`,morningstar:`heartwick`,kin:`ooze`,undertow:`rimeblade`,lightfoot:`galecloak`,larder:`locker`,gleaner:`berry`,hearty:`pie`,softstep:`shell`,calm:`bedroll`,herbal:`glowcap`,greenthumb:`cabbage`,tea:`soup`,longsummer:`melon`,wildgrow:`seeds`,snare:`emberroot`,thorns:`bloomstaff`,thicket:`queenseed`,evergreen:`planter`,sunfed:`pumpkin`,sunburst:`dewpod`,nightgarden:`turnip`,nightshade:`silk`,heavy:`mallet`,thick:`hide`,brawler:`meat`,laststand:`shellguard`,gianthunter:`spear`,lunch:`jerky`,strip:`timber`,knack:`axe`,mend:`bench`,knack2:`lumenpick`,banked:`ash`,aftershock:`stone`,stoker:`peat`,shortfuse:`cinderstone`,whistle:`pot`,forged:`cinderbrand`,comet:`stormfin`,ballast:`coralmail`,leviathan:`rimeheart`},bS={pulse:`M12 11v2M8.500 8.500a5 5 0 0 0 0 7M15.500 8.500a5 5 0 0 1 0 7M5.500 5.500a9.200 9.200 0 0 0 0 13M18.500 5.500a9.200 9.200 0 0 1 0 13`,quickgrow:`M12 21v-9M12 13C12 8 9 5.500 4 5.500 4 10.500 7 13 12 13ZM12 16c0-4 3-6.500 8-6.500 0 4-3 6.500-8 6.500Z`,breaker:`M12 3v9M8 8.500l4 4 4-4M3.500 20.500l4.500-3M20.500 20.500l-4.500-3M12 17v4`,skills:`M12 3.500l2.600 5.500 6 .800-4.400 4.200 1.100 6L12 17.100 6.700 20l1.100-6-4.400-4.200 6-.800Z`},xS=e=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${bS[e]}"/></svg>`,SS=class{constructor(e,t){this.icons=e,this.on=t,this.tab=`Tools`,this.crafting=!1,this.sig={},document.querySelectorAll(`[data-i18n]`).forEach(e=>{e.dataset.i18n=e.textContent}),this.relabel(),Z(`#tabs`).onclick=e=>{let t=e.target.closest(`[data-t]`);t&&(t.blur(),this.crafting=!(this.crafting&&this.tab===t.dataset.t),this.tab=t.dataset.t,this.sig.craft=null)},Z(`#recipes`).onclick=e=>{let n=e.target.closest(`button`);n&&t.craft(n.dataset.id)};let n=Z(`#pack`);n.onclick=e=>{if(e.target.closest(`.fold`)){this.folded=!this.folded;return}let n=e.target.closest(`[data-i],[data-slot]`);n&&(n.dataset.slot?t.unequip(n.dataset.slot):t.use(+n.dataset.i))},Z(`#chest`).onclick=e=>{if(e.target.closest(`.shut`))return t.shut();let n=e.target.closest(`[data-pot]`);if(n)return t.pot(n.dataset.pot,n.dataset.dish);let r=e.target.closest(`[data-c]`);r&&t.unstash(+r.dataset.c)},Z(`#skills`).onclick=e=>{if(e.target.closest(`.shut`))return t.skills();let n=e.target.closest(`[data-learn]`),r=e.target.closest(`[data-k]`);n?t.learn(n.dataset.learn):r&&(this.picked=r.dataset.k)},Z(`#cast`).onclick=()=>{Z(`#cast`).blur(),t.cast()},Z(`#skillbtn`).onclick=()=>{Z(`#skillbtn`).blur(),t.skills()},Z(`#cheats`).onclick=e=>{if(e.target.closest(`.shut`))return t.cheats();let n=e.target.closest(`[data-do]`);n&&(n.blur(),t.cheat(n.dataset.do))},n.oncontextmenu=e=>{e.preventDefault();let n=e.target.closest(`[data-i]`);n&&!this.finger&&t.drop(+n.dataset.i)},n.ondragstart=e=>{if(this.finger)return e.preventDefault();let t=e.target.closest(`[data-i]`);t&&e.dataTransfer.setData(`text`,t.dataset.i)},n.ondragover=e=>e.preventDefault(),n.ondrop=e=>{e.preventDefault();let n=e.target.closest(`[data-i]`),r=e.dataTransfer.getData(`text`);n&&r!==``&&t.swap(+r,+n.dataset.i)},Z(`#mapcard`).onclick=t.atlas,Z(`#atlas`).onclick=e=>{e.target.closest(`.shut`)&&t.atlas()},this.handleMap(),this.handleTalk(),this.at=null,addEventListener(`pointermove`,e=>{e.pointerType!==`touch`&&(this.at=[e.clientX,e.clientY],this.finger=!1)}),document.documentElement.addEventListener(`pointerleave`,e=>{e.pointerType!==`touch`&&(this.at=null)}),this.handleTouch(n),new ResizeObserver(()=>Z(`#hud`).style.setProperty(`--pack`,n.offsetHeight+`px`)).observe(n),document.addEventListener(`keydown`,e=>{e.code===`Space`&&e.target.tagName===`BUTTON`&&e.target.blur()})}handleTouch(e){let t=this.on;this.folded=!0,addEventListener(`pointerdown`,e=>{this.finger=e.pointerType===`touch`,this.finger&&(this.at=null)},!0);for(let e of[`contextmenu`,`dragstart`])addEventListener(e,e=>{this.finger&&!e.target.closest?.(`input,.code`)&&e.preventDefault()});cS(Z(`#hud`),`[data-tip]`,(e,t,n)=>{this.at=[t,n]}),function(e,t,n,r){let i=null,a=()=>{i?.img?.remove(),i=null};e.addEventListener(`pointerdown`,e=>{if(!oS(e))return;a();let n=e.target.closest(t);n&&(i={id:e.pointerId,from:aS(e),data:{...n.dataset},src:n.querySelector(`img`).src})}),addEventListener(`pointermove`,e=>{if(e.pointerId!==i?.id)return;let t=aS(e);if(!i.img){if(iS(i.from,t)<12)return;i.img=new Image,i.img.src=i.src,i.img.className=`carried`,document.body.append(i.img),n()}i.img.style.transform=`translate(${t[0]}px,${t[1]}px) translate(-50%,-70%)`}),addEventListener(`pointerup`,e=>{if(e.pointerId!==i?.id)return;let t=i;a(),t.img&&r(t.data,document.elementFromPoint(...aS(e)))}),addEventListener(`pointercancel`,e=>{e.pointerId===i?.id&&a()})}(e,`.slot.full`,()=>{this.at=null},({i:e,slot:n},r)=>{let i=r?.closest(`#pack [data-i]`),a=r?.closest(`.card`);n?(i||!a)&&t.unequip(n):i?i.dataset.i!==e&&t.swap(+e,+i.dataset.i):r?.closest(`#pack [data-slot],#chest`)?t.use(+e):r&&!a&&t.drop(+e)}),lS(Z(`#do`),e=>t.key(`Space`,e)),lS(Z(`#hit`),e=>t.key(`KeyF`,e)),Z(`#acts`).oncontextmenu=e=>e.preventDefault(),Z(`#menubtn`).onclick=()=>{Z(`#menubtn`).blur(),t.menu()},Z(`#setbtn`).onclick=()=>{Z(`#setbtn`).blur(),t.settings()}}handleMap(){let e=Z(`#bigmap`),t=this.pan={z:1,x:0,y:0},n=null,r=null,i=t=>{let n=e.getBoundingClientRect();return[(t.clientX-n.left)/n.width*e.width,(t.clientY-n.top)/n.height*e.height]},a=()=>{let n=e.width*(1-t.z);t.x=Math.min(0,Math.max(n,t.x)),t.y=Math.min(0,Math.max(n,t.y)),this.mapT=0};e.onpointerdown=a=>{a.button||r.size>1||(n={p:i(a),x:t.x,y:t.y,far:!1},e.setPointerCapture(a.pointerId))},e.onpointermove=e=>{if(!n)return;let[r,o]=i(e),s=r-n.p[0],c=o-n.p[1];Math.hypot(s,c)>8&&(n.far=!0),n.far&&(t.x=n.x+s,t.y=n.y+c,a())},e.onpointerup=r=>{let a=n;if(n=null,!a||a.far)return;let[o,s]=i(r),c=e.width/this.N/this.step*t.z;this.on.warp((o-t.x)/c-this.HALF,(s-t.y)/c-this.HALF),this.mapT=0};let o=n=>{let[r,a]=i(n),o=e.width/this.N/this.step*t.z,s={x:Math.round((r-t.x)/o-this.HALF),z:Math.round((a-t.y)/o-this.HALF)},c=this.sim.s,l=(c.pins||={})[c.layer]||=[],u=l.findIndex(e=>Math.hypot(e.x-s.x,e.z-s.z)*o<24);u>=0?l.splice(u,1):l.length<40&&l.push(s),this.mapT=0};e.oncontextmenu=e=>{e.preventDefault(),this.finger||o(e)},cS(Z(`#atlas`),`#bigmap`,(e,t,r)=>{n=null,o({clientX:t,clientY:r})});let s=(e,n)=>{let[r,o]=i(e),s=Math.min(this.N*this.step/27,Math.max(1,t.z*n)),c=s/t.z;t.x=r-(r-t.x)*c,t.y=o-(o-t.y)*c,t.z=s,a()};r=sS(e,{start(){n=null},pinch:(e,t,n)=>s({clientX:t,clientY:n},e)}),e.onpointercancel=()=>{n=null},e.addEventListener(`wheel`,e=>{e.preventDefault(),s(e,Math.exp(-e.deltaY*.0015))},{passive:!1})}handleTalk(){let e=Z(`#word`),t=Z(`#mic`);this.said=new Map,this.heads=new Map,e.maxLength=120,Z(`#chat`).onclick=()=>this.type(!0),t.onpointerdown=e=>e.preventDefault(),t.onclick=()=>{t.blur(),this.on.mic()},e.onblur=()=>this.type(!1),e.onkeydown=e=>{e.stopPropagation(),e.key===`Enter`&&e.repeat&&e.preventDefault(),e.key===`Escape`&&!e.isComposing&&this.type(!1)},Z(`#say`).onsubmit=t=>{t.preventDefault(),e.value.trim()&&this.on.chat(e.value),e.value=``,this.type(!1)},Z(`#crew`).onclick=e=>{let t=e.target.closest(`button`);t&&(t.blur(),this.on.mute(t.dataset.id))}}type(e){let t=Z(`#word`),n=Z(`#words`),r=Z(`#talk`);e!==r.classList.contains(`typing`)&&(e&&(r.hidden=!1),r.classList.toggle(`typing`,e),Z(`#say`).hidden=!e,Z(`#chat`).hidden=e,n.scrollTop=0,e?(document.body.classList.remove(`bare`),t.focus()):t.blur())}heard(e,t,n,r){let i=document.createElement(`p`),a=document.createElement(`strong`),o=Z(`#words`);for(a.textContent=t,i.append(a,` `+n),i.className=r?`mine`:``,o.prepend(i);o.children.length>40;)o.lastChild.remove();setTimeout(()=>i.classList.add(`old`),14e3),this.said.set(e,{text:n,until:performance.now()+3500+n.length*60})}talk(e,t,n,r){Z(`#talk`).hidden===t&&(this.type(!1),Z(`#talk`).hidden=!t);let i=performance.now();if(this.sig.mic!==n){this.sig.mic=n;let e=Z(`#mic`);e.dataset.on=n,e.setAttribute(`aria-pressed`,n>0),e.title=M(n>0?`Microphone on. Click to turn it off.`:`Hold V to talk, or click to keep the microphone on.`),e.setAttribute(`aria-label`,e.title)}for(let[t,n]of this.heads)e.all.some(e=>e.id===t)||(n.remove(),this.heads.delete(t));let a=[];for(let n of e.all){let o=this.said.get(n.id),s=o&&i<o.until?o.text:``,c=n!==e.me&&n.voice===2&&!this.quiet?.has(n.id),l=t&&(s||c)?r(n.id):null,u=this.heads.get(n.id);if(!l){u&&(u.hidden=!0);continue}u||(u=document.createElement(`div`),Z(`#heads`).append(u),this.heads.set(n.id,u));let d=s||` voice`;u.look!==d&&(u.look=d,s?u.textContent=s:u.innerHTML=pS,u.className=s?``:`voice`,u.hidden=!1,u.w=u.offsetWidth,u.h=u.offsetHeight),u.hidden=!1;let f=Math.min(innerWidth-u.w/2-6,Math.max(u.w/2+6,l[0])),p=Math.max(u.h+12,l[1]);for(let e of a)Math.abs(e.x-f)<(e.w+u.w)/2&&p>e.y-e.h&&p-u.h<e.y&&(p=e.y-e.h-9);a.push({x:f,y:p,w:u.w,h:u.h}),u.style.transform=`translate(${Math.round(f)}px,${Math.round(p)}px) translate(-50%,-100%)`}}skillPanel(e){let t=e.s,n=e.keeper,r=e.ability,i=e.skillTree,a=e.high?`high`:e.low?`low`:``;i.some(e=>e.id===this.picked)||(this.picked=(i.find(t=>e.canLearn(t.id))||i[0]).id);let o=i.find(e=>e.id===this.picked),s=e.barred(o.id),c=o.after&&i.find(e=>e.id===o.after),l={known:M(`Learned`),points:M(`Earn another skill point first`),full:M(`You have learned all you can`),boss:M(`Bring down a season boss first`),side:M(`Closed: you chose the other side`),after:c?M(`Learn {x} first`,{x:M(c.name)}):``}[s],u=t=>{let n=e.barred(t.id);return`<button data-k="${t.id}" class="node ${n===`known`?`has`:n?n===`side`?`shut-off`:``:`can`}" aria-pressed="${t.id===o.id}" aria-label="${M(t.name)}"><i><img src="${this.icons[yS[t.id]]}" alt=""></i><span>${M(t.name)}</span></button>`},d=(t,n)=>{let r=t.skills,i=(t,n)=>`<u class="${e.knows(t.id)&&e.knows(n.id)?`on`:``}"></u>`;return`<section class="branch${n?` last`:``}"><h2>${M(t.name)}</h2>${n?`<div class="twigs"><div><h3>${M(`The Star`)}</h3>${u(r[0])}${i(r[0],r[1])}${u(r[1])}</div><div><h3>${M(`The Deep`)}</h3>${u(r[2])}${i(r[2],r[3])}${u(r[3])}</div></div>`:`${u(r[0])}<div class="fork"></div><div class="twigs"><div>${u(r[1])}${i(r[1],r[3])}${u(r[3])}</div><div>${u(r[2])}${i(r[2],r[4])}${u(r[4])}</div></div>`}</section>`};return`<header><strong>${n.name}, ${N(n.role)}</strong><span class="count">${M(`Learned {n} of {m}`,{n:t.skills.length,m:15})}</span><span class="count ${e.spare?`some`:``}">${M(`{n} to spend`,{n:e.spare})}</span><button class="shut">${M(`Close`)}</button></header>
      <aside class="life ${t.who}"><img src="${this.icons[`portrait-`+t.who]}" alt=""><p>${M(n.story)}</p><h3>${M(n.gauge.name)}</h3><p>${M(n.gauge.text)}</p><p class="${a===`high`?`now`:``}"><b>75+</b> ${M(n.gauge.high)}</p><p class="${a===`low`?`now`:``}"><b>&lt;25</b> ${M(n.gauge.low)}</p><h3>${M(r.name)}${rS.matches?``:` (R)`}</h3><p>${M(r.text)}</p></aside>
      <div class="tree">${x[t.who].paths.map((e,t)=>d(e,t===3)).join(``)}</div>
      <footer><img src="${this.icons[yS[o.id]]}" alt=""><div><strong>${M(o.name)}</strong><p>${M(o.text)}</p></div>${s?`<em class="${s===`known`?`has`:``}">${l}</em>`:`<button class="go" data-learn="${o.id}">${M(`Learn for 1 point`)}</button>`}</footer>
      <small class="how">${M(`You earn 1 skill point each dawn and each beacon stage, and 2 for each boss. Choose with care: what you learn stays learned.`)}</small>`}relabel(){this.sig={},Z(`#log`).innerHTML=``,document.querySelectorAll(`[data-i18n]`).forEach(e=>{e.textContent=M(e.dataset.i18n)}),Z(`#word`).placeholder=M(`Write a message`),Z(`#word`).setAttribute(`aria-label`,M(`Write a message`)),rS.matches&&(Z(`#menu .keys`).textContent=M(`Tap to walk, gather and fight, or hold and drag to keep walking. Pinch to zoom, turn two fingers to turn the camera. Hold a finger on an item to read about it. Drag it to move it, or out of the pack to drop it.`));for(let[e,t]of[[`#do`,M(`Gather and use`)],[`#hit`,M(`Attack`)],[`#menubtn`,M(`Menu`)],[`#setbtn`,M(`Settings`)]])Z(e).title=t,Z(e).setAttribute(`aria-label`,t);Z(`#chat`).title=M(`Chat (Enter)`),Z(`#chat`).setAttribute(`aria-label`,M(`Chat (Enter)`)),Z(`#tabs`).innerHTML=[[`Tools`,M(`Tools`)],[`Fight`,M(`Fight`)],[`Camp`,M(`Camp`)],[`Food`,M(`Food`)],[`Garden`,M(`Garden`)],[`Sea`,M(`Sea`)]].map(([e,t])=>`<button data-t="${e}"><img src="${this.icons[i.find(t=>t.tab===e).id]}" alt=""><span>${t}</span></button>`).join(``)}potPanel(e,t){let n=t.cook,r=!n&&e.potDish(t),i=e=>M(U[e].name),a=n=>e.count(n)+t.inv.filter(e=>e?.id===n).length,s=n?`<div class="slot full" data-tip="${n.id}"><img src="${this.icons[n.id]}" alt="${i(n.id)}"></div><div class="state"><strong>${i(n.id)}</strong>${n.t>0?`<span>${M(`Cooking: {n}s left`,{n:Math.ceil(n.t)})}</span><div class="bar"><i style="width:${(1-n.t/n.total)*100}%"></i></div>`:`<button class="go" data-pot="take">${M(`Take it`)}</button>`}</div>`:`${t.inv.map((e,t)=>this.slot(e,`data-c="${t}"`)).join(``)}<div class="state"><span>${r?M(`Makes: {x}`,{x:i(r)}):M(`Add any four ingredients from your pack.`)}</span></div><div class="state two"><button class="go" data-pot="cook" ${r?``:`disabled`}>${M(`Cook`)}</button><button data-pot="empty" ${t.inv.some(Boolean)?``:`disabled`}>${M(`Empty`)}</button></div>`;return`<header><strong>${M(`Stewpot`)}</strong><button class="shut">${M(`Close`)}</button></header>${s}<h2>${M(`Dishes`)}</h2><div class="dishes">${o.filter(e=>e.id!==`mush`).map(e=>`<button data-pot="fill" data-dish="${e.id}" data-tip="${e.id}" class="${!n&&w(e.id,a)?`ok`:``}"><img src="${this.icons[e.id]}" alt=""><span><strong>${i(e.id)}</strong><em>${this.mix(e)}</em></span></button>`).join(``)}</div>`}mix(e){let t=4-Object.values(e.mix).reduce((e,t)=>e+t,0);return Object.entries(e.mix).map(([e,t])=>`${M(U[a[e]].name)} ${t}`).join(`, `)+(t?`, `+M(`any {n} more`,{n:t}):``)}reveal(){this.seen.fill(1),this.mapT=this.baseAt=0}cheatPanel(e){let t=e.cheat,n=(e,n)=>`<button data-do="${e}" ${e in t?`aria-pressed="${t[e]}"`:``}>${n}</button>`;return`<header><strong>${M(`Test mode`)} (T)</strong><button class="shut">${M(`Close`)}</button></header>
      <h2>${M(`Powers`)}</h2><div class="grid">${n(`god`,M(`Never get hurt`))}${n(`strong`,M(`One-hit kills`))}${n(`free`,M(`Free crafting`))}${n(`fast`,M(`Move fast`))}</div>
      <h2>${M(`Boss and creatures`)}</h2><div class="grid">${Object.keys(m).filter(e=>m[e].boss).map(e=>n(`boss:`+e,M(`Summon: {x}`,{x:M(m[e].name)}))).join(``)}${n(`bossnight`,M(`Skip to boss night`))}${n(`clear`,M(`Remove all creatures`))}</div>
      <h2>${M(`Time and weather`)}</h2><div class="grid">${n(`dawn`,M(`Next dawn`))}${n(`night`,M(`Next night`))}${n(`season`,M(`Next season`))}${n(`rain`,M(`Rain on or off`))}</div>
      <h2>${M(`Travel and progress`)}</h2><div class="grid">${n(`layer`,M(`Island or caves`))}${n(`home`,M(`Go to the beacon`))}${n(`ruin`,M(`Go to a ruin`))}${n(`isles`,M(`Sail the Outer Isles`))}${n(`reveal`,M(`Show whole map`))}${n(`stage`,M(`Finish beacon stage`))}${n(`points`,M(`Add 6 skill points`))}${n(`heal`,M(`Refill everything`))}</div>
      <h2>${M(`Items`)}</h2><div class="grid">${n(`gear`,M(`Best weapon and armour`))}</div><div class="items">${Object.keys(U).map(e=>`<button data-do="item:${e}" data-tip="${e}"><img src="${this.icons[e]}" alt="${M(U[e].name)}"></button>`).join(``)}</div>`}settings(e,t,n){this.menu(M(`Settings`),``,[[M(`Back`),n]]);let r=Z(`#menu .opts`);r.hidden=!1,Z(`#menu`).classList.add(`plain`),r.innerHTML=`<div class="row"><span>${M(`Language`)}</span><div class="langs">${Object.entries(T).map(([t,n])=>`<button lang="${t}" data-lang="${t}" aria-pressed="${t===e.lang}">${n}</button>`).join(``)}</div></div>`+[[`master`,M(`Master volume`)],[`music`,M(`Music`)],[`effects`,M(`Effects`)],[`ambience`,M(`Sea and weather`)],[`voices`,M(`Friends talking`)]].map(([t,n])=>`<label class="row"><span>${n}</span><input type="range" min="0" max="100" step="5" value="${e[t]}" data-vol="${t}"><output>${e[t]}</output></label>`).join(``),r.onclick=e=>{let n=e.target.dataset.lang;n&&t(`lang`,n)},r.oninput=e=>{let n=e.target.dataset.vol;n&&(e.target.nextElementSibling.textContent=e.target.value,t(n,+e.target.value))}}load(e){this.sim=e,this.sig={},Z(`#log`).innerHTML=Z(`#words`).innerHTML=``,this.said.clear(),this.map=document.createElement(`canvas`),this.maps={},this.travel(),this.mapT=0}travel(){let e=this.step=this.sim.world.size>700?2:1,t=this.sim.world.size/e+1;this.N=t,this.HALF=this.sim.world.size/2,this.map.width=this.map.height=t,this.pic=null;let n=this.maps[this.sim.s.layer]||={seen:this.sim.s.seen?.[this.sim.s.layer]?_S(this.sim.s.seen[this.sim.s.layer],t*t):new Uint8Array(t*t),land:new Uint32Array(t*t)};this.seen=n.seen,this.land=n.land,this.mapT=this.baseAt=0}remember(){let e=this.sim.s.seen||={};for(let t in this.maps)e[t]=gS(this.maps[t].seen)}say(e){let t=document.createElement(`p`);for(t.textContent=e,Z(`#log`).append(t);Z(`#log`).children.length>3;)Z(`#log`).firstChild.remove();setTimeout(()=>t.remove(),7e3)}float(e){let t=document.createElement(`div`);t.className=`gain`,t.innerHTML=`<img src="${this.icons[e.id]}" alt="">+${e.n} ${M(U[e.id].name)}`,Z(`#gains`).append(t),setTimeout(()=>t.remove(),1800)}put(e,t,n,r){this.sig[e]!==t&&(this.sig[e]=t,Z(n).innerHTML=r())}slot(e,t,n=``){if(!e)return`<div class="slot" ${t}><small>${n}</small></div>`;let r=U[e.id],i=r.dur?Math.ceil(e.dur/r.dur*100):0;return`<div class="slot full" draggable="true" ${t} data-tip="${e.id}"><img src="${this.icons[e.id]}" alt="${M(r.name)}" draggable="false">${e.n>1?`<b>${e.n}</b>`:``}${r.dur?`<i style="width:${i}%"></i>`:``}${e.fresh===void 0?``:`<i class="fresh" style="width:${Math.ceil(e.fresh*100)}%;background:hsl(${Math.round(e.fresh*110)} 55% 60%)"></i>`}</div>`}info(e){let t=Z(`#info`),n=this.at&&document.elementFromPoint(...this.at)?.closest?.(`[data-tip]`);if(t.hidden=!n,!n)return!1;let r=this.sim,a=r.s.player,o=n.dataset.tip,s=U[o],{i:c,slot:l,c:u}=n.dataset,d=l?a[l]:c===void 0?u===void 0?null:e?.inv[u]:a.inv[c],f=n.dataset.id&&i.find(e=>e.id===o),p=o9(r,o,d),m=this.finger&&(!f||r.canCraft(f))&&(!n.dataset.dish||n.classList.contains(`ok`))?``:l?M(`Click to take off`):u===void 0?c===void 0?n.dataset.do?M(`Click to add`):n.dataset.dish?n.classList.contains(`ok`)?M(`Click to fill the pot`):e?.cook?``:M(`Missing ingredients`):f?r.canCraft(f)?M(`Click to craft`):r.station(f.at)?M(`Missing materials`):dS[f.at]():``:e?.type===`pot`?s.pot?M(`Click to add`):``:e?M(`Click to store`):s.eat?M(`Click to eat`):s.slot?M(`Click to equip`):s.build?M(`Click to place`):s.grows?M(`Click to plant`):``:M(`Click to take`),h=(e,t)=>t?`<p><b>${e}</b> ${t}</p>`:``,g=`<header><img src="${this.icons[o]}" alt=""><div><strong>${p.name}</strong><em>${p.kind}</em></div></header>${p.text?`<p>${p.text}</p>`:``}${p.stats.length?`<ul>${p.stats.map(e=>`<li class="${e.tone}">${e.text}</li>`).join(``)}</ul>`:``}${f?h(M(`Made from:`),p.needs.map(([e,t])=>`${M(U[e].name)} ${t}`).join(`, `)):``}${p.dish?h(M(`Stewpot mix:`),p.dish.id===`mush`?M(`anything that fits no other dish`):this.mix(p.dish)):``}${h(M(`Found:`),p.from)}${h(M(`Used for:`),p.uses)}${m||c!==void 0?`<footer>${[m,c===void 0?``:this.finger?M(`Drag it out of the pack to drop it`):M(`Right-click to drop`)].filter(Boolean).join(`. `)}</footer>`:``}`;this.put(`info`,g,`#info`,()=>g);let[_,v]=this.at,y=t.offsetWidth,b=t.offsetHeight,x=innerHeight-v<b+24;return this.finger?t.style.transform=`translate(${Math.max(8,Math.min(innerWidth-y-8,_-y/2))}px,${v-b>44?v-b-36:Math.max(8,Math.min(innerHeight-b-8,v+44))}px)`:t.style.transform=`translate(${_+18+y>innerWidth-8?Math.max(8,_-y-14):_+18}px,${Math.max(8,x?Math.min(v-b-12,innerHeight-b-8):v+16)}px)`,!0}frame(e,t,n,r,a,o){if(Z(`#atlas`).hidden===!!o&&(Z(`#atlas`).hidden=!o,Object.assign(this.pan,{z:1,x:0,y:0}),this.mapT=0),o){let e=rS.matches?this.sim.cheat.god?M(`Tap to go there. Hold a finger down to pin a place. Drag to move, pinch to zoom.`):M(`Hold a finger down to pin a place. Drag to move, pinch to zoom.`):this.sim.cheat.god?M(`Click to go there. Right-click pins a place. Drag to move, scroll to zoom.`):M(`Right-click pins a place. Drag to move, scroll to zoom.`);Z(`#maphint`).textContent!==e&&(Z(`#maphint`).textContent=e),Z(`#bigmap`).classList.toggle(`go`,this.sim.cheat.god)}let s=this.sim,c=s.s,l=c.player;for(let e of[`hp`,`hunger`,`warmth`,`nerve`]){let t=Z(`#`+e),n=Math.round(l[e]);this.sig[e]!==n&&(this.sig[e]=n,t.style.setProperty(`--v`,(e===`hp`?n/s.keeper.hp*100:n)+`%`),t.querySelector(`b`).textContent=n,t.setAttribute(`aria-label`,`${t.querySelector(`span`).textContent} ${n}`),t.classList.toggle(`low`,n<25))}Z(`#wet`).hidden=l.wet<1;let u={n:Math.round(l.wet)};if(Z(`#wet`).textContent={sea:M(`Wet {n}%: standing in the sea`,u),rain:M(`Wet {n}%: rain`,u),drying:M(`Wet {n}%: drying off`,u)}[s.wetFrom],Z(`#hull`).hidden=!l.boat,l.boat){let e=Math.ceil(l.boat.hp/_.skiff.hull*100);Z(`#hull`).textContent=M(`Skiff hull {n}%`,{n:e}),Z(`#hull`).classList.toggle(`bad`,e<25)}Z(`#heat`).hidden=l.heat<5,Z(`#heat`).textContent=M(`Heat {n}%`,{n:Math.round(l.heat)}),Z(`#heat`).classList.toggle(`bad`,l.heat>=70),this.put(`pack`,JSON.stringify([l.inv,l.hand,l.body,l.back,this.folded],uS),`#pack`,()=>this.slot(l.hand,`data-slot="hand"`,M(`hand`))+this.slot(l.body,`data-slot="body"`,M(`body`))+this.slot(l.back,`data-slot="back"`,M(`back`))+(l.inv.length<=18&&!l.inv.slice(9).some(Boolean)?``:`<button class="fold" aria-expanded="${!this.folded}" aria-label="${M(`Show or hide the rest of the pack`)}">${this.folded?l.inv.slice(9).some(Boolean)?`+`+l.inv.slice(9).filter(Boolean).length:`▴`:`▾`}</button>`)+(l.inv.length>18?`<em class="bag">${M(`Backpack`)}</em>`:``)+l.inv.map((e,t)=>this.slot(e,`data-i="${t}" style="grid-area:${1+Math.floor(t/9)}/${t%9+5}"`,t<9?t+1:``)).join(``)),Z(`#pack`).classList.toggle(`two`,l.inv.slice(9,18).some(Boolean)||!!n),Z(`#pack`).classList.toggle(`bagged`,l.inv.length>18),Z(`#pack`).classList.toggle(`folded`,this.folded&&!n),Z(`#chest`).hidden=!n,Z(`#chest`).classList.toggle(`pot`,n?.type===`pot`),n?.type===`pot`?this.put(`chest`,JSON.stringify([n.id,n.inv,n.cook&&[n.cook.id,Math.ceil(n.cook.t*4)],l.inv.map(e=>e&&[e.id,e.n])],uS),`#chest`,()=>this.potPanel(s,n)):n&&this.put(`chest`,n.id+JSON.stringify(n.inv,uS),`#chest`,()=>`<header><strong>${M(U[n.type].name)}</strong><button class="shut">${M(`Close`)}</button></header>${n.inv.map((e,t)=>this.slot(e,`data-c="${t}"`)).join(``)}<em>${M(`Pick an item to move it in or out.`)}</em>`);let d=s.ability,f=s.skillTree.some(e=>s.canLearn(e.id));this.put(`cast`,d.id+Math.ceil(l.ability),`#cast`,()=>`${xS(d.id)}<span>${M(d.name)}</span>${l.ability>0?`<em>${Math.ceil(l.ability)}s</em>`:`<em>${M(`Ready`)}</em>`}`),Z(`#cast`).title=M(d.name)+(rS.matches?``:` (R)`),Z(`#skillbtn`).title=M(`Skills`)+(rS.matches?``:` (K)`),Z(`#cast`).classList.toggle(`ready`,!(l.ability>0)),Z(`#cast`).style.setProperty(`--v`,(1-l.ability/d.cool)*100+`%`),this.put(`skillbtn`,f+``+s.spare,`#skillbtn`,()=>`${xS(`skills`)}<span>${M(`Skills`)}</span>${f?`<em>${M(`{n} to spend`,{n:s.spare})}</em>`:``}`),Z(`#skillbtn`).classList.toggle(`ready`,f);let p=E[c.who].gauge,h=Math.floor(l.trait??50),g=Z(`#trait`);this.sig.trait!==c.who+h&&(this.sig.trait=c.who+h,g.style.setProperty(`--v`,h+`%`),g.style.setProperty(`--c`,vS[c.who][0]),g.querySelector(`path`).setAttribute(`d`,vS[c.who][1]),g.querySelector(`b`).textContent=h,g.querySelector(`span`).textContent=M(p.name),g.setAttribute(`aria-label`,`${M(p.name)} ${h}`),g.classList.toggle(`low`,h<25),g.classList.toggle(`high`,h>=75)),Z(`#skills`).hidden=!r,r&&this.put(`skills`,JSON.stringify([c.who,c.points,c.skills,c.felled,this.picked,h<25?0:h>=75?2:1]),`#skills`,()=>this.skillPanel(s)),Z(`#cheats`).hidden=!a,a&&this.put(`cheats`,JSON.stringify(s.cheat),`#cheats`,()=>this.cheatPanel(s));let y=c.mobs.find(e=>m[e.type].boss);if(Z(`#boss`).hidden=!y,y){let e=M(m[y.type].name);this.sig.boss!==e&&(this.sig.boss=e,Z(`#boss strong`).textContent=e),y.top=Math.max(y.top||0,y.hp),Z(`#boss`).style.setProperty(`--v`,y.hp/y.top*100+`%`)}let b=s.deep?M(`The Hollows`):l.boat?M(`Open water`):s.home&&Math.hypot(l.x,l.z)<6?M(`Beacon Hill`):s.world.height(l.x,l.z)<1.3?M(`The Flats`):M(j[s.world.biome(l.x,l.z)].name);if(this.sig.place!==b){this.sig.place=b,Z(`#place`).textContent=b;let e=!s.deep&&!l.boat&&s.world.height(l.x,l.z)>=1.3&&s.world.biome(l.x,l.z),t=mx[e]?.ui||``;if(Z(`#hud`).style.setProperty(`--land`,t||`#d9b26a`),t&&this.lastLand!==e){this.lastLand=e;let t=Z(`#landname`);t.textContent=b,t.classList.remove(`show`),t.offsetWidth,t.classList.add(`show`)}}this.crew(s),document.body.classList.toggle(`ghostly`,!!l.ghost),document.body.classList.toggle(`dread`,l.nerve<25);let x=i.filter(e=>e.tab===this.tab),S={};for(let e in dS)S[e]=s.station(e);this.put(`craft`,this.crafting+this.tab+x.map(e=>[c.cheat?.free,e.at&&S[e.at],...Object.keys(e.need).map(e=>s.count(e))]).join(),`#recipes`,()=>(document.querySelectorAll(`#tabs button`).forEach(e=>e.classList.toggle(`on`,this.crafting&&e.dataset.t===this.tab)),Z(`#recipes`).hidden=!this.crafting,x.map(e=>`<button data-id="${e.id}" data-tip="${e.id}" class="${s.canCraft(e)?`ok`:``}"><img src="${this.icons[e.id]}" alt=""><span><strong>${M(U[e.id].name)}</strong><em>${M(e.hint)}</em><span class="need">${Object.entries(e.need).map(([e,t])=>`<u class="${s.count(e)>=t?`y`:``}" data-tip="${e}"><img src="${this.icons[e]}" alt="${M(U[e].name)}">${Math.min(99,s.count(e))}/${t}</u>`).join(``)}</span>${e.at&&!S[e.at]?`<em class="at">${dS[e.at]()}</em>`:``}</span></button>`).join(``)+(this.tab===`Food`?`<p class="note">${M(`For full meals, build a Stewpot (Camp tab) and put four ingredients in it.`)}</p>`:``)));let C=c.beacon,w=v[C.stage];if(this.put(`goal`,JSON.stringify(C),`#goal`,()=>w?`<strong>${M(`Beacon {n}/5: {x}`,{n:C.stage+1,x:M(w.name)})}</strong>${Object.entries(w.need).map(([e,t])=>`<u class="${(C.have[e]||0)>=t?`y`:``}" data-tip="${e}"><img src="${this.icons[e]}" alt="${M(U[e].name)}">${C.have[e]||0}/${t}</u>`).join(``)}`:`<strong>${M(`The beacon is lit`)}</strong>`),this.sig.tide!==s.season.id){this.sig.tide=s.season.id;let e=``;for(let t=0;t<=60;t++)e+=`${t?`L`:`M`}${t*3.6+2} ${46-(s.tideAt(t/60)+.35)*18}`;Z(`#curve`).setAttribute(`d`,e),Z(`#fill`).setAttribute(`d`,e+`L218 60L2 60Z`)}Z(`#now`).setAttribute(`transform`,`translate(${s.phase*216+2} ${46-(s.sea+.35)*18})`);let T=s.phase,D=T<.55?`day`:T<.68?`dusk`:T<.95?`night`:`dawn`,O=Math.ceil(((T<.68?vt:T<.95?yt:1+vt)-T)*360),k=`${Math.floor(O/60)}:${String(O%60).padStart(2,`0`)}`;Z(`#sky`).className=D,Z(`#sky b`).style.left=`${T*100}%`,Z(`#sky span`).textContent=D===`day`?M(`Day. Dark in {t}`,{t:k}):D===`dusk`?M(`Dusk. Dark in {t}`,{t:k}):D===`night`?M(`Night. Dawn in {t}`,{t:k}):M(`Dawn. The dark is over`);let A=s.phase;Z(`#date`).textContent=M(`Day {n}, {x}`,{n:s.day+1,x:M(s.season.name)}),Z(`#tide`).textContent=M(A<.5?`Low tide`:A<.72?`Tide rising`:A<.92?`High tide`:`Tide falling`),this.info(n)&&(t=null);let N=Z(`#tip`);N.hidden=!t,t&&(N.textContent=t.text,N.style.transform=`translate(${t.x+18}px,${t.y+14}px)`),document.body.classList.toggle(`hurt`,l.hp<25&&!c.dead),(this.mapT-=e)<0&&(this.mapT=.4,this.drawMap(Z(`#map`)),o&&this.drawMap(Z(`#bigmap`),!0))}drawMap(e,t=!1){let{N:n,HALF:r,step:i}=this,a=n*i,o=this.sim,s=o.cheat.god,c=o.s.player,l=Math.round((c.x+r)/i),u=Math.round((c.z+r)/i),d=a>1e3?18:a>200?27/i:17,f=o.world,p=f.grid;for(let e=-d;e<=d;e++)for(let t=-d;t<=d;t++)if(t*t+e*e<d*d){let r=l+t,i=u+e;r>=0&&i>=0&&r<n&&i<n&&(this.seen[i*n+r]=1)}if(e.id===`map`&&performance.now()>(this.baseAt||0)){this.baseAt=performance.now()+400;let e=this.map.getContext(`2d`),t=this.pic||=e.createImageData(n,n),a=new Uint32Array(t.data.buffer),c=([e,t,n])=>(255<<24|n<<16|t<<8|e)>>>0,l=c([13,20,38]),u=c([30,42,66]),d=[c([58,124,134]),c([40,98,116]),c([29,74,98]),c([21,54,80])],m=c([44,34,40]),h=c([24,22,42]),g=e=>e<-3?3:e<-1.9?2:+(e<-.8),_=o.sea,v=this.land,y=o.world.size+1,b=45e3;for(let e=0;e<n*n;e++){if(!this.seen[e]&&!s){a[e]=this.seen[e-1]||this.seen[e+1]||this.seen[e-n]||this.seen[e+n]?u:l;continue}let t=i===1?e:Math.floor(e/n)*i*y+e%n*i;if(!v[e]){if(p[t]<-.6&&!o.deep){a[e]=d[g(p[t])];continue}if(b--<=0){a[e]=l,this.mapT=this.baseAt=0;continue}let s=e%n*i-r,u=Math.floor(e/n)*i-r,_=p[t],x=!o.deep||f.open(s,u),S=p[t-i]??_,C=p[t-i*y]??_,w=Math.min(1.28,Math.max(.62,1+(_-S+(_-C))/i*.42))*(.93+e*7919%97/97*.13),T=o.deep?[112,100,152]:f.road&&_>.3&&f.road(s,u)<1.6?[92,66,52]:_<1.2?[205,178,132]:hS[f.biome(s,u)],E=!o.deep&&_>.1&&Math.min(S,C,p[t+i]??_,p[t+i*y]??_)<.1;v[e]=x?E?m:c(T.map(e=>Math.min(255,e*w))):h}a[e]=p[t]<_&&v[e]!==h&&v[e]!==m?d[g(p[t]-_)]:v[e]}e.putImageData(t,0,0)}let m=e.getContext(`2d`),h=a/165,g=t?this.pan:{z:h,x:0,y:0},_=e.width/a*g.z;if(!t&&h>1.1){let t=e.width*(1-h);g.x=Math.min(0,Math.max(t,e.width/2-(c.x+r)*_)),g.y=Math.min(0,Math.max(t,e.height/2-(c.z+r)*_))}else t||(g.z=1);m.imageSmoothingEnabled=!0,m.imageSmoothingQuality=`high`,m.fillStyle=`#0d1426`,m.fillRect(0,0,e.width,e.height),m.drawImage(this.map,g.x,g.y,a*_,a*_);let v=t?1.8:1.5,y=e=>s||this.seen[Math.round((e.z+r)/i)*n+Math.round((e.x+r)/i)],b=(e,t,n,i)=>{m.fillStyle=i,m.beginPath(),m.arc((e+r)*_+g.x,(t+r)*_+g.y,n*v,0,7),m.fill()},x=[],S=new Set,C=(n,i)=>{if(!t||a>200&&g.z<a/320&&S.has(i))return;S.add(i),m.font=`600 27px Grenze Gotisch, Palatino, Georgia, serif`,m.textAlign=`center`,m.lineWidth=5,m.lineJoin=`round`,m.strokeStyle=`#1a1626cc`,m.fillStyle=`#ffe9bd`;let o=Math.min(e.width-90,Math.max(90,(n.x+r)*_+g.x)),s=m.measureText(i).width/2+6,c=(n.z+r)*_+g.y,l=Math.abs((n.x+r)*_+g.x-e.width/2)>e.width/2||c<0||c>e.height,u=[-16,32,-42,58,-68,84].map(e=>c+e).find(t=>!l&&t>20&&t<e.height-6&&!x.some(e=>Math.abs(e.a-o)<e.w+s&&Math.abs(e.b-t)<25));u&&(x.push({a:o,b:u,w:s}),m.strokeText(i,o,u),m.fillText(i,o,u))};t&&this.sketch(m,e,g,_,y);let w=()=>{if(!o.deep)for(let e of o.world.sites)y(e)&&o.world.height(e.x,e.z)>1.3&&C(e,M(j[e.id].name))};if(o.home){b(0,0,4,`#ffcf6b`),C({x:0,z:0},M(`Beacon Hill`));for(let e of o.s.ruins||[])y(e)&&(b(e.x,e.z,4,`#7fe0ff`),C(e,M(`Sunken court`)));for(let e of o.s.nodes)e.type===`waylamp`&&y(e)&&b(e.x,e.z,e.ready?2:3,e.ready?`#e8dcc0`:`#ff9f52`)}for(let e of o.s.gates)y(e)&&(b(e.x,e.z,4,`#c9a8ff`),C(e,o.deep?M(`Way up`):M(`Sinkhole`)));w();for(let e of o.s.builds)e.type===`skiff`?b(e.x,e.z,3.5,`#fff0c0`):(e.fuel>0||e.type===`bench`)&&b(e.x,e.z,3,`#ff9f52`);for(let e of o.s.pins?.[o.s.layer]||[])this.flag(m,(e.x+r)*_+g.x,(e.z+r)*_+g.y,v);for(let e of o.all)if(e!==o.me&&e.layer===o.s.layer&&e.player.x!==void 0){let n=this.face(e.who),i=(e.player.x+r)*_+g.x,a=(e.player.z+r)*_+g.y,o=7.5*v;b(e.player.x,e.player.z,8.4,e.dead?`#a9e6ff`:`#7ff0c0`),b(e.player.x,e.player.z,7.2,`#1d2740`),n&&m.drawImage(n,i-o,a-o,o*2,o*2),t&&C(e.player,e.name)}let T=this.face(o.s.who),E=(c.x+r)*_+g.x,D=(c.z+r)*_+g.y,O=9*v;m.save(),m.shadowColor=`#ffcf6b`,m.shadowBlur=14*v,b(c.x,c.z,10,`#ffcf6b`),m.restore(),b(c.x,c.z,8.6,`#1d2740`),T&&m.drawImage(T,E-O,D-O,O*2,O*2),t&&this.gild(m,e)}face(e){let t=this.faces||={};return t[e]||(t[e]=new Image,t[e].src=this.icons[e]||``),t[e].complete&&t[e].naturalWidth?t[e]:null}flag(e,t,n,r){e.lineWidth=1.6*r,e.strokeStyle=`#2a1c22`,e.fillStyle=`#ff6b5a`,e.beginPath(),e.moveTo(t,n),e.lineTo(t,n-13*r),e.lineTo(t+9*r,n-9.5*r),e.lineTo(t,n-6*r),e.stroke(),e.fill()}sketch(e,t,n,r,i){let a=this.sim,o=a.world,s=this.HALF;if(a.deep)return;let c=Math.max(5,2**Math.ceil(Math.log2(34/r))),l=Math.floor((-n.x/r-s)/c),u=Math.floor((-n.y/r-s)/c),d=Math.ceil(t.width/r/c)+1;e.lineWidth=1.7,e.lineCap=`round`,e.lineJoin=`round`;for(let t=u;t<=u+d;t++)for(let a=l;a<=l+d;a++){let l=Math.abs(Math.sin(a*127.1+t*311.7)*43758.5)%1,u={x:(a+.2+l*.6)*c,z:(t+.2+l*7%1*.6)*c};if(Math.abs(u.x)>s-2||Math.abs(u.z)>s-2||!i(u))continue;let d=o.height(u.x,u.z),f=(u.x+s)*r+n.x,p=(u.z+s)*r+n.y;if(d<-3){l<.2&&(e.strokeStyle=`#8fd0d655`,e.beginPath(),e.moveTo(f-9,p),e.quadraticCurveTo(f-5,p-5,f,p),e.quadraticCurveTo(f+5,p-5,f+9,p),e.stroke());continue}if(d<1.5||o.road&&o.road(u.x,u.z)<5/Math.min(1,r)||l>.8)continue;let m=(...t)=>{e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(f+t,p+n):e.moveTo(f+t,p+n)),e.stroke()};switch(e.strokeStyle=`#1f1a26b0`,o.biome(u.x,u.z)){case`bellwood`:e.fillStyle=`#2c6a58`,m([0,6],[0,0]),e.beginPath(),e.arc(f,p-4,5.5,0,7),e.fill(),e.stroke();break;case`scar`:e.fillStyle=`#b9aca8`,e.beginPath(),e.moveTo(f-8,p+5),e.lineTo(f-1,p-8),e.lineTo(f+8,p+5),e.fill(),e.stroke(),m([-1,-8],[1,-2],[-1,2]);break;case`kiln`:e.fillStyle=`#ffb05c`,e.beginPath(),e.moveTo(f,p-9),e.quadraticCurveTo(f+8,p+1,f,p+5),e.quadraticCurveTo(f-8,p+1,f,p-9),e.fill(),e.stroke();break;case`fen`:e.fillStyle=`#9ff0ff`,m([0,5],[0,-2]),e.beginPath(),e.arc(f,p-2,5,Math.PI,0),e.closePath(),e.fill(),e.stroke();break;case`sump`:m([-5,4],[-6,-5]),m([0,5],[0,-7]),m([5,4],[6,-4]);break;case`coral`:e.strokeStyle=`#7a2f4cc0`,m([0,6],[0,-6]),m([0,1],[-5,-4]),m([0,2],[5,-3]);break;case`pearl`:e.fillStyle=`#ffffff`,e.beginPath(),e.arc(f,p,3.2,0,7),e.fill(),e.stroke();break;default:m([-4,4],[-5,-2]),m([0,4],[0,-4]),m([4,4],[5,-2])}}}gild(e,t){let n=t.width,r=e.createRadialGradient(n/2,n/2,n*.42,n/2,n/2,n*.74);r.addColorStop(0,`#0a102000`),r.addColorStop(1,`#0a1020e0`),e.fillStyle=r,e.fillRect(0,0,n,n),e.strokeStyle=`#d9b26a`,e.lineWidth=3,e.strokeRect(12,12,n-24,n-24),e.lineWidth=1,e.strokeRect(20,20,n-40,n-40);for(let[t,r]of[[12,12],[n-12,12],[12,n-12],[n-12,n-12]])e.fillStyle=`#d9b26a`,e.beginPath(),e.moveTo(t,r-9),e.lineTo(t+9,r),e.lineTo(t,r+9),e.lineTo(t-9,r),e.fill();let i=n-92,a=n-92;e.fillStyle=`#0d1426b8`,e.beginPath(),e.arc(i,a,52,0,7),e.fill(),e.stroke(),e.beginPath(),e.arc(i,a,44,0,7),e.stroke();for(let t=0;t<8;t++){let n=t*Math.PI/4,r=t%2?24:40;for(let t of[-1,1])e.fillStyle=t<0?`#f2d393`:`#94713c`,e.beginPath(),e.moveTo(i,a),e.lineTo(i+Math.sin(n)*r,a-Math.cos(n)*r),e.lineTo(i+Math.sin(n+t*.39)*10,a-Math.cos(n+t*.39)*10),e.fill()}e.fillStyle=`#7ff0e4`,e.beginPath(),e.arc(i,a,5,0,7),e.fill(),e.fillStyle=`#0d1426`,e.beginPath(),e.arc(i+2.2,a-1,4,0,7),e.fill()}claws(){let e=document.createElement(`div`);e.className=`claws`,e.innerHTML=`<svg viewBox="0 0 100 60" preserveAspectRatio="xMidYMid slice" aria-hidden="true">`+[0,11,22,33].map((e,t)=>`<path style="--i:${t}" d="M${36+e} ${8+t%2*3}Q${35+e} 30 ${23+e} ${52-t%2*4}Q${31+e} 29 ${36+e} ${8+t%2*3}Z"/>`).join(``)+`</svg>`,document.body.append(e),setTimeout(()=>e.remove(),1100)}menu(e,t,n){Z(`#info`).hidden=!0,Z(`#menu .opts`).hidden=!0,Z(`#menu`).classList.remove(`plain`,`ask`),Z(`#menu h1`).textContent=e,Z(`#menu .text`).textContent=t,Z(`#menu .btns`).innerHTML=``;for(let[e,t,r]of n){let n=document.createElement(`button`);r?(n.className=`who`,n.innerHTML=`<i class="${r.id}"><img src="${this.icons[`portrait-`+r.id]}" alt=""></i><strong>${r.name}</strong><span>${M(r.role)}</span><p>${M(r.story)}</p><em>${M(r.text)}</em><small><b>${M(r.gauge.name)}.</b> ${M(r.gauge.text)}</small><small><b>${M(x[r.id].ability.name)}.</b> ${M(x[r.id].ability.text)}</small>`):n.textContent=e,n.onclick=t,Z(`#menu .btns`).append(n)}Z(`#menu`).hidden=!1}form(e,t,n,r,i=``){this.menu(e,t,r);let a=Z(`#menu .opts`);a.hidden=!1,Z(`#menu`).classList.add(`ask`),a.innerHTML=n.map(([e,t,,r],i)=>`<label class="row"><span>${t}</span><input type="text" id="ask-${e}" maxlength="${r}" autocomplete="off" autocorrect="off" autocapitalize="${e===`code`?`characters`:`words`}" spellcheck="false" enterkeyhint="${i<n.length-1?`next`:`go`}"></label>`).join(``)+(i?`<strong class="code"></strong>`:``),a.onclick=a.oninput=null;for(let[e,,t]of n)Z(`#ask-`+e).value=t;i&&(a.querySelector(`.code`).textContent=i)}typed(e){return Z(`#ask-`+e)?.value.trim()||``}crew(e){let t=t=>t.dead?M(`Ghost`):t.layer===e.s.layer?``:{deep:M(`The Hollows`),far:M(`Outer Isles`),top:M(`The island`)}[t.layer]||``,n=e.all.filter(t=>t!==e.me),r=JSON.stringify(n.map(e=>[e.id,e.name,e.who,Math.ceil(e.player.hp||0),t(e),e.voice,this.quiet?.has(e.id)]));if(this.sig.crew===r)return;this.sig.crew=r;let i=Z(`#crew`);i.hidden=!n.length,i.innerHTML=``;for(let e of n){let n=document.createElement(`button`),r=document.createElement(`strong`),a=document.createElement(`em`),o=document.createElement(`img`),s=document.createElement(`i`),c=document.createElement(`span`),l=!!this.quiet?.has(e.id);n.dataset.id=e.id,n.title=M(l?`Unmute {x}`:`Mute {x}`,{x:e.name}),n.setAttribute(`aria-pressed`,l),c.innerHTML=l?mS:e.voice?pS:``,c.className=!l&&e.voice===2?`now`:``,o.src=this.icons[e.who],o.alt=``,r.textContent=e.name,a.textContent=t(e),s.style.setProperty(`--v`,Math.max(0,(e.player.hp||0)/E[e.who].hp*100)+`%`),n.className=e.dead?`ghost`:``,n.append(o,r,c,a,s),i.append(n)}}close(){Z(`#menu`).hidden=!0,document.activeElement?.blur()}},CS=class{start(){if(this.c)return this.c.resume();let e=this.c=new AudioContext;this.out=e.createGain(),this.out.connect(e.destination);for(let t of[`music`,`effects`,`ambience`])this[t]=e.createGain(),this[t].connect(this.out);this.levels(0);let t=this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;let r=(n,r)=>{let i=e.createBufferSource(),a=e.createBiquadFilter(),o=e.createGain();return i.buffer=t,i.loop=!0,a.type=n,a.frequency.value=r,o.gain.value=0,i.connect(a).connect(o).connect(this.ambience),i.start(),o};this.surf=r(`lowpass`,420),this.rain=r(`highpass`,2600),this.fire=r(`bandpass`,700),this.next=0}mute(){return this.muted=!this.muted,this.levels(),this.muted}volumes({master:e,music:t,effects:n,ambience:r,voices:i}){this.vol={master:e,music:t,effects:n,ambience:r,voices:i},this.levels()}levels(e=.03){let t=this.vol;if(this.onvoices?.(this.muted?0:(t.voices/100)**2*Math.min(1,(t.master/70)**2)),!this.c)return;let n=this.c.currentTime,r=(t,r)=>e?t.gain.setTargetAtTime(r,n,e):t.gain.value=r;r(this.out,this.muted?0:.5*(t.master/70)**2);for(let e of[`music`,`effects`,`ambience`])r(this[e],(t[e]/80)**2)}preview(e){if(e===`voices`)return;let t=performance.now();t-(this.last||0)<140||(this.last=t,e===`ambience`?this.surf&&this.surf.gain.setTargetAtTime(.25,this.c.currentTime,.05):this.tone(e===`music`?392:587,.25,`triangle`,.2,e===`music`?392:700,0,e===`music`?this.music:this.effects))}tone(e,t=.15,n=`triangle`,r=.2,i=e,a=0,o=this.effects){if(!this.c)return;let s=this.c.currentTime+a,c=this.c.createOscillator(),l=this.c.createGain();c.type=n,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(i,s+t),l.gain.setValueAtTime(1e-4,s),l.gain.exponentialRampToValueAtTime(r,s+.012),l.gain.exponentialRampToValueAtTime(1e-4,s+t),c.connect(l).connect(o),c.start(s),c.stop(s+t+.05)}hiss(e,t,n){if(!this.c)return;let r=this.c.currentTime,i=this.c.createBufferSource(),a=this.c.createBiquadFilter(),o=this.c.createGain();i.buffer=this.noise,a.type=`bandpass`,a.frequency.value=e,o.gain.setValueAtTime(n,r),o.gain.exponentialRampToValueAtTime(1e-4,r+t),i.connect(a).connect(o).connect(this.effects),i.start(r,Math.random()*2,t)}on(e){let t=(...e)=>this.tone(...e);({hit:()=>{this.hiss(e.what===`boulder`||e.what===`wreck`?2400:900,.12,.5),t(e.what===`boulder`?520:190,.09,`triangle`,.2,120)},gain:()=>t(520,.09,`sine`,.12,780),craft:()=>{t(392,.12),t(587,.18,`triangle`,.2,587,.09)},build:()=>{this.hiss(300,.2,.7),t(196,.2)},dish:()=>[523,659,880].forEach((e,n)=>t(e,.35,`triangle`,.2,e,n*.11)),eat:()=>{this.hiss(1300,.08,.4),t(260,.12,`sine`,.15,330)},equip:()=>this.hiss(1800,.07,.3),swing:()=>this.hiss(1100,.12,.35),strike:()=>t(170,.12,`square`,.1,70),ouch:()=>t(240,.25,`sawtooth`,.14,90),windup:()=>t(300,.35,`sine`,.13,520),die:()=>t(330,.4,`triangle`,.18,80),ability:()=>{e.id===`breaker`?(this.hiss(160,.6,1),t(110,.5,`square`,.16,40)):[440,660,880].forEach((n,r)=>t(n,.9,`sine`,.17,e.id===`pulse`?n*.5:n*1.2,r*.07))},surge:()=>[392,494,659].forEach((e,n)=>t(e,.5,`sine`,.12,e*1.02,n*.08)),learn:()=>[440,554,659].forEach((e,n)=>t(e,.4,`triangle`,.18,e,n*.09)),blast:()=>{e.what===`bolt`?(this.hiss(2600,.25,.9),t(90,.7,`sawtooth`,.16,38)):e.what===`ice`?(this.hiss(3400,.2,.35),t(1200,.2,`triangle`,.08,700)):(this.hiss(260,.3,.7),t(110,.25,`square`,.1,55))},chime:()=>[523,784,1175].forEach((e,n)=>t(e,1.8,`sine`,.13,e*.98,n*.06)),wake:()=>{this.hiss(420,.4,.9),t(130,.35,`square`,.12,60)},travel:()=>{this.hiss(240,1.1,.6),t(e.to===`deep`?260:130,1,`sine`,.2,e.to===`deep`?90:330)},boss:()=>{this.hiss(180,1.6,.9),t(62,1.8,`sawtooth`,.22,44),t(93,1.6,`triangle`,.2,58,.25)},rise:()=>{this.hiss(500,.7,.5),t(90,.8,`sine`,.25,160)},fuel:()=>this.hiss(800,.35,.5),dig:()=>{this.hiss(420,.16,.7),t(150,.1,`triangle`,.14,90)},pour:()=>{this.hiss(2100,.55,.3),t(620,.3,`sine`,.05,420,.1)},reap:()=>(e.big?[392,523,659,784,1047]:[523,659]).forEach((e,n)=>t(e,.3,`triangle`,.17,e,n*.08)),song:()=>[659,784,880,784].forEach((e,n)=>t(e,.28,`sine`,.05,e*1.01,n*.13)),growl:()=>{this.hiss(120,1.6,.9),t(55,1.6,`sawtooth`,.14,40)},claw:()=>{this.hiss(1500,.2,.9),t(80,.5,`sawtooth`,.2,36)},fireout:()=>this.hiss(3200,.9,.35),break:()=>this.hiss(2e3,.2,.6),dead:()=>[330,262,196,131].forEach((e,n)=>t(e,.7,`triangle`,.22,e,n*.28)),stage:()=>[294,370,440,587].forEach((e,n)=>t(e,.6,`triangle`,.2,e,n*.13)),win:()=>[294,440,587,740,880].forEach((e,n)=>t(e,1.6,`sine`,.18,e,.6+n*.2)),newday:()=>{t(440,.8,`sine`,.12),t(660,1,`sine`,.1,660,.2)}})[e.type]?.()}frame(e,t){if(!this.c)return;let n=this.c.currentTime,r=(e,t)=>e.gain.setTargetAtTime(t,n,.8);if(r(this.surf,(.1+Math.max(0,e.sea)*.14)*(.8+.3*Math.sin(n*.5))),r(this.rain,e.raining?.09:0),r(this.fire,t?.07:0),n>this.next){let t=e.daylight>.5,r=t?[294,330,392,440,494,587]:[147,175,196,233,262],i=r[Math.floor(Math.random()*r.length)];this.tone(i,t?1.8:3.4,t?`triangle`:`sine`,.055,i,0,this.music),Math.random()<.4&&this.tone(i*1.5,2.2,`sine`,.03,i*1.5,.3,this.music),this.next=n+(t?1.1:2)+Math.random()*2.6}}},wS=250,TS=400,ES=6e4,eC=.012,tC=450,nC={audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}},rC=class{constructor(e,t){this.context=e,this.news=t,this.lines=new Map,this.volume=1,this.held=this.kept=this.asking=this.open=!1,this.mic=null,this.quiet=new Set;let n=()=>{for(let e of this.lines.values())e.ear.paused&&e.ear.play().catch(()=>{})};for(let e of[`pointerdown`,`pointerup`,`keydown`])addEventListener(e,n)}meet(e,t=null,n=null){if(!e.talk)return;let r={who:t,deaf:n,sender:e.talk.sender,track:null,until:0,ear:new globalThis.Audio,sound:new MediaStream([e.talk.receiver.track])};if(r.ear.srcObject=r.sound,r.ear.play().catch(()=>{}),t){let e=this.context();r.in=e.createMediaStreamSource(r.sound),r.out=e.createMediaStreamDestination(),r.out.channelCount=1,this.still||(this.still=e.createConstantSource(),this.still.offset.value=0,this.still.start()),this.still.connect(r.out)}this.lines.set(e,r),this.loudness(),this.wire(),this.route(),(this.held||this.kept)&&this.turn()}part(e){let t=this.lines.get(e);t&&(t.ear.srcObject=null,t.out&&(t.in.disconnect(),this.still.disconnect(t.out)),this.lines.delete(e),this.wire(),this.route(),t.who&&!this.lines.size&&this.hush())}wire(){let e=[...this.lines.values()].filter(e=>e.out);this.own?.disconnect(),this.own?.connect(this.meter);for(let t of e)t.in.disconnect();for(let t of e){this.own&&!t.deaf.has(`host`)&&this.own.connect(t.out);for(let n of e)n!==t&&!t.deaf.has(n.who.id)&&n.in.connect(t.out)}}route(e=performance.now()){let t=[...this.lines.values()];for(let n of t){(this.open&&!n.deaf?.has(`host`)||n.who&&t.some(e=>e!==n&&e.who.voice>0&&!n.deaf.has(e.who.id)))&&(n.until=e+TS);let r=e<n.until&&(n.out?n.out.stream:this.mic)?.getAudioTracks()[0]||null;r!==n.track&&(n.track=r,n.sender.replaceTrack(r).catch(()=>{}))}}loudness(e=this.volume){this.volume=e;for(let t of this.lines.values())t.ear.volume=e,t.ear.muted=!e||this.quiet.has(t.who?.id)}hold(e){this.held!==e&&(this.held=e,this.turn())}keep(){this.kept=!this.kept,this.turn()}async turn(){let e=this.held||this.kept;if(clearTimeout(this.tail),!e){this.open&&(this.tail=setTimeout(()=>this.set(!1),wS));return}if(this.mic)return this.set(!0);if(this.asking||!this.lines.size)return;this.asking=!0;let t=null,n=`missing`;try{t=await navigator.mediaDevices.getUserMedia(nC)}catch(e){e?.name===`NotAllowedError`&&(n=`denied`)}if(this.asking=!1,!t)return this.held=this.kept=!1,this.news(n);let r=t.getAudioTracks()[0],i=this.context();if(!this.lines.size)return r.stop();this.mic=t,r.enabled=!1,r.onended=()=>{this.kept=!1,this.release()},this.own=i.createMediaStreamSource(t),this.meter=i.createAnalyser(),this.meter.fftSize=1024,this.wire(),this.held||this.kept?this.set(!0):(this.set(!1),this.news(`ready`))}set(e){this.mic&&(this.open=e,this.mic.getAudioTracks()[0].enabled=e,this.route(),clearTimeout(this.rest),e||(this.rest=setTimeout(()=>this.release(),ES)))}release(){clearTimeout(this.rest),clearTimeout(this.tail),this.open=!1,this.route(),this.own?.disconnect(),this.own=null;for(let e of this.mic?.getTracks()||[])e.onended=null,e.stop();this.mic=null}hush(){this.held=this.kept=!1,this.release()}level(e){if(!this.open)return 0;if(!(e-this.at<60)){this.at=e;let t=this.wave||=new Float32Array(1024);this.meter.getFloatTimeDomainData(t);let n=0;for(let e of t)n+=e*e;Math.sqrt(n/t.length)>eC&&(this.spoke=e)}return e-this.spoke<tC?2:1}},iC=`modulepreload`,aC={},oC={},sC=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},cC=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return sC(aC,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?oC[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:iC,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete oC[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(oC[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},lC=`https://aofwbhltmccnrywwlcnu.supabase.co`,uC=`sb_publishable_gOQ-E9yElZCx_pR1sKZP9A_XcwurgMa`,dC=typeof RTCPeerConnection<`u`,fC=[{urls:[`stun:stun.l.google.com:19302`,`stun:stun.cloudflare.com:3478`]}],pC=`ABCDEFGHJKMNPQRSTUVWXYZ23456789`,mC=12e3,hC=1500,gC=7e3,_C=25e3,vC=e=>String(e||``).toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,6),yC=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(e=>pC[e%31]).join(``),bC=[],xC=0,SC=null;function CC(){return!dC||Date.now()<xC?Promise.resolve():SC||=fetch(lC+`/functions/v1/tide-turn`,{headers:{apikey:uC},signal:AbortSignal.timeout(3e3)}).then(e=>e.ok?e.json():null).catch(()=>null).then(e=>{let t=Array.isArray(e?.iceServers)?e.iceServers:[],n=Date.parse(e?.expiresAt)-Date.now();SC=null,t.length&&n>0?(bC=t,xC=Date.now()+n/2):(bC=[],xC=Date.now()+6e4)})}var wC=null;async function TC(e,t){let{RealtimeClient:n}=await cC(async()=>{let{RealtimeClient:e}=await import(`./module-CRI8lbVs.js`);return{RealtimeClient:e}},[],import.meta.url);wC||=new n(lC.replace(/^http/,`ws`)+`/realtime/v1`,{params:{apikey:uC},worker:!0});let r=wC.channel(`tidewick:`+e,{config:{broadcast:{self:!1}}});return r.on(`broadcast`,{event:`sig`},({payload:e})=>{e&&typeof e==`object`&&t(e)}),await new Promise((e,t)=>{let n=setTimeout(()=>t(Error(`offline`)),12e3);r.subscribe(r=>{r===`SUBSCRIBED`?(clearTimeout(n),e()):(r===`CHANNEL_ERROR`||r===`TIMED_OUT`)&&(clearTimeout(n),t(Error(`offline`)))})}).catch(e=>{throw wC.removeChannel(r),e}),{send:e=>r.send({type:`broadcast`,event:`sig`,payload:e}),close:()=>wC.removeChannel(r)}}var EC=e=>new Promise(t=>{if(e.iceGatheringState===`complete`)return t();let n=setTimeout(t,hC),r=new Set(bC.length?[`srflx`,`relay`]:[`srflx`]);e.addEventListener(`icecandidate`,e=>{if(!e.candidate)return clearTimeout(n),t();r.delete(e.candidate.type)&&!r.size&&setTimeout(t,60)})}),ew=e=>e.replaceAll(`useinbandfec=1`,`useinbandfec=1;usedtx=1`),tw=class{constructor(e,t=!1){let n=this.pc=new RTCPeerConnection({iceServers:[...fC,...bC],bundlePolicy:`max-bundle`});t&&(this.talk=n.addTransceiver(`audio`)),this.at=Date.now(),this.open=this.closed=!1,this.parts=[],this.limit=e,this.early=[],this.fast=n.createDataChannel(`fast`,{negotiated:!0,id:0,ordered:!1,maxRetransmits:0}),this.sure=n.createDataChannel(`sure`,{negotiated:!0,id:1}),this.fast.onmessage=this.sure.onmessage=e=>this.take(e.data),this.sure.onclose=()=>this.close(),this.fast.onopen=this.sure.onopen=()=>{!this.open&&this.fast.readyState===`open`&&this.sure.readyState===`open`&&(this.open=!0,this.onopen?.())},n.onconnectionstatechange=()=>{n.connectionState===`failed`&&this.close()}}take(e){let t;try{t=JSON.parse(e)}catch{return}if(t&&typeof t==`object`){if(typeof t.piece==`string`){if(this.parts.push(t.piece),this.parts.length>this.limit)return this.close();if(t.more)return;let e=this.parts.join(``);return this.parts=[],this.take(e)}this.onmessage?this.onmessage(t):this.early.push(t)}}listen(e){this.onmessage=e;for(let t of this.early.splice(0))e(t)}send(e,t){let n=t?this.sure:this.fast;if(n.readyState!==`open`||!t&&this.sure.bufferedAmount>2e5)return;let r=JSON.stringify(e);try{if(r.length<=mC||!t)n.send(r);else for(let e=0;e<r.length;e+=mC)n.send(JSON.stringify({piece:r.slice(e,e+mC),more:e+mC<r.length}))}catch{this.close()}}close(){this.closed||(this.closed=!0,this.open=!1,this.pc.close(),this.onclose?.())}};async function nw(e,t=yC()){let n=new Map,r=0,i=CC(),a=await TC(t,async t=>{if(t.to!==`host`||typeof t.from!=`string`||t.from.length>40)return;let i=n.get(t.from);if(t.type===`hello`){if(CC(),i&&(i.open||Date.now()-i.at<gC)||n.size>=12&&!i)return;i?.close(),i=new tw(20,!0),i.id=++r,n.set(t.from,i);let o=i;o.onopen=()=>e(o),o.onclose=()=>{n.get(t.from)===o&&n.delete(t.from)},setTimeout(()=>{o.open||o.close()},_C);try{await o.pc.setLocalDescription(await o.pc.createOffer()),await EC(o.pc),o.closed||a.send({to:t.from,type:`offer`,id:o.id,sdp:ew(o.pc.localDescription.sdp)})}catch{o.close()}}else t.type===`answer`&&i&&t.id===i.id&&typeof t.sdp==`string`&&t.sdp.length<2e4&&i.pc.signalingState===`have-local-offer`&&i.pc.setRemoteDescription({type:`answer`,sdp:t.sdp}).catch(()=>i.close())});return await i,{code:t,close(){a.close();for(let e of[...n.values()])e.close()}}}async function rw(e){let t=`g`+crypto.randomUUID(),n=null,r=0,i=!1,a,o,s,c,l=new Promise((e,t)=>{c={yes:e,no:t}}),u=CC();a=await TC(e,async e=>{if(e.to!==t||e.type!==`offer`||typeof e.sdp!=`string`||e.sdp.length>2e4||e.id===r||n?.open)return;i=!0,r=e.id,n&&(n.onclose=null,n.close());let o=n=new tw(4e3);o.onopen=()=>c.yes(o);try{let n=e.sdp.split(/\r?\n/).filter(Boolean),r=n.filter(e=>e.startsWith(`a=candidate:`)),i=n.find(e=>e.startsWith(`a=mid:`))?.slice(6)??`0`;await o.pc.setRemoteDescription({type:`offer`,sdp:n.filter(e=>!e.startsWith(`a=candidate:`)&&e!==`a=end-of-candidates`).join(`\r
`)+`\r
`}),o.talk=o.pc.getTransceivers()[0],o.talk&&(o.talk.direction=`sendrecv`),await o.pc.setLocalDescription(await o.pc.createAnswer()),await EC(o.pc);for(let e of r)await o.pc.addIceCandidate({candidate:e.slice(2),sdpMid:i}).catch(()=>{});o.closed||a.send({to:`host`,from:t,type:`answer`,id:e.id,sdp:ew(o.pc.localDescription.sdp)})}catch{o.close()}}),await u;let d=()=>{n?.open||a.send({to:`host`,from:t,type:`hello`})};d(),o=setInterval(d,1500),s=setTimeout(()=>c.no(Error(i?`blocked`:`nobody`)),_C);let f=setTimeout(()=>{i||c.no(Error(`nobody`))},9e3);try{return await l}catch(e){throw n?.close(),e}finally{clearInterval(o),clearTimeout(s),clearTimeout(f),a.close()}}var iw=`tidewick-settings`,aw=[`master`,`music`,`effects`,`ambience`,`voices`],ow={lang:n(),master:70,music:80,effects:80,ambience:80,voices:100,name:``,key:``};try{let e=JSON.parse(localStorage.getItem(iw))||{};T[e.lang]&&(ow.lang=e.lang),typeof e.name==`string`&&(ow.name=e.name.slice(0,16)),typeof e.key==`string`&&(ow.key=e.key);for(let t of aw)Number.isFinite(e[t])&&(ow[t]=Math.min(100,Math.max(0,e[t])))}catch{}var sw=()=>{try{localStorage.setItem(iw,JSON.stringify(ow))}catch{}},cw=()=>(/^[\w-]{16,64}$/.test(ow.key)||(ow.key=crypto.randomUUID(),sw()),ow.key);A(ow.lang),document.documentElement.lang=ow.lang;var lw=`tidewick-save`,uw=document.querySelector(`#game`),dw=new r9(uw),fw=new CS,Q,pw=!0,mw=null,hw=null,gw=!1,_w=!1,vw=!1,yw=null,bw=null,xw=null,Sw=0,Cw=0,ww=new Set,Tw=null,Ew=null,eT=null,tT=!1,nT=null,rT=!1,iT=!1,aT=()=>!!(Tw||eT),oT=()=>aT()&&Q.all.length>1,sT=(e,...t)=>eT?void eT.line.send({k:`c`,n:e,a:t},!0):y9(Q,Q.me,e,t),cT=()=>{try{let e=JSON.parse(localStorage.getItem(lw));return e?.v===2&&!e.dead?e:null}catch{return null}},lT=()=>{if(!eT)try{$.remember(),localStorage.setItem(lw,Q.store())}catch{}},uT=new rC(()=>(fw.start(),fw.c),e=>$.say({ready:M(`The microphone is ready. Hold V to talk.`),denied:M(`The browser is blocking the microphone. Allow it for this page, then try again.`),missing:M(`No microphone was found.`)}[e])),$=new SS(dw.icons(),{chat:e=>eT?eT.line.send({k:`t`,t:e},!0):Tw?.chat(Q.me,e),mic:()=>uT.keep(),mute:e=>{let t=!uT.quiet.has(e);uT.quiet[t?`add`:`delete`](e),uT.loudness(),eT?.line.send({k:`q`,id:e,on:t},!0)},menu:()=>bT(),key:(e,t)=>{t&&fE()&&gE(dE()),ww[t&&!pw?`add`:`delete`](e)},craft:e=>{pw||sT(`craft`,e)},warp:(e,t)=>{!pw&&!eT&&Q.warp(e,t)&&(hw=mw=null)},settings:()=>{pw||Q.over||tT||(bT(),mT(bT))},atlas:()=>{pw||(vw=!vw)},cheats:()=>{_w=!_w},cheat:e=>{pw||eT||(e===`reveal`?$.reveal():Q.runCheat(e))},skills:()=>{gw=!gw},learn:e=>{pw||sT(`learn`,e)},cast:()=>{pw||sT(`cast`)},use:e=>pw||!hw?fT(e):sT(`stash`,hw.id,e),pot:(e,t)=>{!pw&&hw?.type===`pot`&&sT(`pot`,hw.id,e,t)},unstash:e=>{!pw&&hw&&sT(`unstash`,hw.id,e)},shut:()=>{hw=null},drop:e=>{pw||sT(`drop`,e)},swap:(e,t)=>sT(`swap`,e,t),unequip:e=>sT(`unequip`,e)});$.quiet=uT.quiet,fw.onvoices=e=>uT.loudness(e);var dT=e=>e&&mw&&_[mw.type].wall?{x:Math.round(e.x),z:Math.round(e.z)}:e;function fT(e){if(pw||Q.s.dead)return;let t=Q.s.player,n=t.inv[e]?.id,r=U[n];r&&(r.build&&!r.slot&&!r.eat&&!r.grows?(mw=mw?.type===n?null:{type:n,x:t.x,z:t.z,ok:!1})&&rS.matches&&!iT&&(iT=!0,$.say(M(`Touch the ground where it should go, and lift your finger to place it. Tap the item again to cancel.`))):(mw=null,sT(`use`,e)))}function pT(e,t,n){CT(),tT=!1,Q=new dn(Math.floor(Math.random()*1e9),e,t,n),dw.load(Q),$.load(Q),mw=yw=hw=null,gw=vw=!1,ww.clear(),window.tidewick={sim:Q,view:dw,ui:$,voice:uT}}fw.volumes(ow);function mT(e){$.settings(ow,(t,n)=>{ow[t]=n,sw(),t===`lang`?(A(n),document.documentElement.lang=n,eT?.line.send({k:`l`,lang:n},!0),$.relabel(),mT(e)):(fw.start(),fw.volumes(ow),fw.preview(t))},e)}var hT=()=>$.menu(M(`Who is this tale about?`),M(`Each keeper survives differently.`),Object.entries(E).map(([e,t])=>[t.name,()=>gT(null,e),{id:e,...t}]));function gT(e,t){pT(e,t),pw=!1,$.close(),fw.start(),document.body.classList.add(`playing`)}var _T=e=>rS.matches&&document.fullscreenEnabled?[[document.fullscreenElement?M(`Leave full screen`):M(`Full screen`),()=>(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen({navigationUI:`hide`})).then(e,()=>{})]]:[];function vT(){let e=cT();$.menu(`Tidewick`,M(`Once upon a tide, the star above the castle went out. Now the sea climbs higher every night to look for it.`)+`
`+M(`Gather by day. Keep a light by night. Wake the star.`),[...e?[[M(`Continue`),()=>gT(e)]]:[],[M(`Begin the tale`),hT],...dC?[[M(`Join a friend`),()=>nE()]]:[],[M(`Settings`),()=>mT(vT)],..._T(vT)])}var yT=()=>eT?$.menu(M(`Menu`),M(`The others play on while this is open.`),[[M(`Resume`),bT],[M(`Settings`),()=>mT(yT)],..._T(yT),[M(`Leave`),wT]]):$.menu(M(Tw?`Menu`:`Paused`),M(`Your island is saved.`)+(Tw?`
`+M(`The others play on while this is open.`):``),[[M(`Resume`),bT],...dC?[[M(`Invite friends`),TT]]:[],[M(`Settings`),()=>mT(yT)],..._T(yT),[M(`Begin the tale`),hT]]);function bT(){Q.over||tT||((pw=!pw)?(lT(),yT()):$.close())}var xT={offline:()=>M(`Could not reach the meeting place. Check your connection.`),nobody:()=>M(`No island answers to that code. Is your friend still playing?`),blocked:()=>M(`Found the island, but the two networks will not connect. Try another network, such as home Wi-Fi.`),full:()=>M(`That island is full.`),version:()=>M(`One of you has an older version of the game. Reload the page on both sides.`),bye:()=>M(`Your friend has closed the island.`),lost:()=>M(`The connection was lost.`)},ST=()=>{nT||=function(e){let t=URL.createObjectURL(new Blob([`setInterval(() => postMessage(0), 40)`])),n=new Worker(t);return URL.revokeObjectURL(t),n.onmessage=e,()=>n.terminate()}(()=>{document.hidden&&xE(performance.now())})};function CT(){let e=eT,t=Ew;for(let e of[...uT.lines.keys()])uT.part(e);uT.hush(),uT.quiet.clear(),rT=!1,Tw&&Tw.close(),Tw=Ew=eT=null,e&&(e.left=!0,e.line.close()),t&&setTimeout(()=>t.close(),400),nT?.(),nT=null}function wT(){pT(null,void 0,160),pw=!0,document.body.classList.remove(`playing`),vT()}function TT(){if(Ew)return tE();CC(),$.form(M(`Invite friends`),M(`Up to five friends can join you. They bring their own keeper, and can come and go as they like.`),[[`name`,M(`Your name`),ow.name,16]],[[M(`Open the island`),ET],[M(`Back`),yT]])}async function ET(){ow.name=$.typed(`name`)||Q.keeper.name,sw();let e=Q;e.me.name=ow.name,$.menu(M(`Opening the island`),``,[[M(`Back`),yT]]);try{let t=await nw(eE);if(Q!==e||Ew)return t.close();Ew=t,Tw=new eS(Q),ST(),pw&&tE()}catch{Q===e&&pw&&$.menu(M(`Invite friends`),xT.offline(),[[M(`Try again`),TT],[M(`Back`),yT]])}}function eE(e){let t=Tw,n=e.onclose,r=null,i=null;e.onclose=()=>{n?.(),uT.part(e),r&&t.seats.get(r)===i&&t.leave(r)},e.listen(n=>{if(r)t.read(r,n),n.k===`q`&&uT.wire();else if(n.k===`hello`&&t===Tw){if(r=t.join(n,(t,n)=>e.send(t,n))){i=t.seats.get(r);for(let[e,t]of[...uT.lines])t.who===r&&e.close();uT.meet(e,r,i.deaf)}else setTimeout(()=>e.close(),600)}})}function tE(){let e=`${location.origin}${location.pathname}?join=${Ew.code}`;$.form(M(`Your island is open`),M(`Send your friends this code or the link. Keep this tab open while they play.`),[],[[M(`Copy invite link`),async()=>{try{await navigator.clipboard.writeText(e),$.say(M(`Invite link copied.`)),tE(),document.querySelector(`#menu .text`).textContent=M(`Invite link copied.`)}catch{document.querySelector(`#menu .text`).textContent=e}}],[M(`Resume`),bT]],Ew.code)}function nE(e=``,t=``){CC(),$.form(M(`Join a friend`),t?xT[t]():M(`To host instead, begin a tale and choose Invite friends in the menu.`),[[`name`,M(`Your name`),ow.name,16],[`code`,M(`Island code`),e,6]],[[M(`Next`),()=>{let e=vC($.typed(`code`));if(ow.name=$.typed(`name`),sw(),e.length<6)return nE(e,`nobody`);$.menu(M(`Who is this tale about?`),M(`If you have been on this island before, your old keeper is waiting for you.`),Object.entries(E).map(([t,n])=>[n.name,()=>rE(e,t),{id:t,...n}]))}],[M(`Back`),vT]])}async function rE(e,t,n=0){fw.start();let r={code:e,who:t,left:!1,sim:n?Q:null,line:{send(){},close(){}}};n||CT(),eT=n?eT:null,n||$.menu(M(`Looking for the island`),``,[[M(`Back`),()=>{r.left=!0,nE(e)}]]);let i;try{i=await rw(e)}catch(i){return r.left||n&&eT?.left!==!1?void 0:n&&n<3?rE(e,t,n+1):(n&&wT(),nE(e,xT[i.message]?i.message:`offline`))}if(r.left||n&&!eT)return i.close();r.line=i,eT=r,ST();let a=null;i.onclose=()=>{if(uT.part(i),!(r.left||eT!==r)){if(a||tT)tT||(wT(),nE(e,a));else{if(!r.sim)return wT(),nE(e,`lost`);$.say(M(`The connection was lost. Looking for the island again.`)),r.line={send(){},close(){}},rE(e,t,1)}}},i.listen(e=>{if(eT!==r)return;if(e.k===`no`||e.k===`bye`)return a=e.k===`bye`?`bye`:e.why===`full`?`full`:`version`,i.close();if(e.k!==`snap`){r.sim&&function(e,t){let n=e.s,r=n.player;if(t.k===`f`){if(t.l!==n.layer||t.n<=e.last)return;e.last=t.n,n.time=t.t;let{x:i,z:a,face:o}=r;b9.forEach((e,n)=>{r[e]=t.me[n]});let[s,c]=t.me.slice(b9.length);r.lock=!!s,r.boat=c?{hp:c}:null,e.to={x:r.x,z:r.z,face:r.face},Math.hypot(r.x-i,r.z-a)<4&&Object.assign(r,{x:i,z:a,face:o});for(let[n,r,i,a,o,s,c,l,u,d]of t.folk){let t=e.all.find(e=>e.id===n);t&&(t.layer!==l&&(t.player.x=void 0),t.layer=l,t.dead=!!u,t.voice=d,Object.assign(t.player,{face:a,moving:!!o,boat:s?{hp:s}:null,hp:c,ghost:!!u}),nS(t.player,r,i))}let l=new Set;for(let r of t.mobs){if(e.gone.has(r[0]))continue;l.add(r[0]);let t=n.mobs.find(e=>e.id===r[0]);t||n.mobs.push(t={});let i=Object.fromEntries(x9.map((e,t)=>[e,r[t]])),{x:a,z:o}=i;delete i.x,delete i.z,Object.assign(t,i,{left:0}),nS(t,a,o)}for(let e of n.mobs)l.has(e.id)||(e.left=(e.left||0)+1);n.mobs=n.mobs.filter(e=>e.left<5),n.hazards=t.risk.map(e=>Object.fromEntries(S9.map((t,n)=>[t,e[n]])))}else if(t.k===`d`){if(t.l===n.layer){for(let e of[`builds`,`drops`])if(t[e]){let r=new Set(t[e].cut),i=n[e].filter(e=>!r.has(e.id));for(let n of t[e].set){let e=i.findIndex(e=>e.id===n.id);if(e<0)i.push(n);else{for(let t in i[e])t in n||delete i[e][t];Object.assign(i[e],n)}}n[e]=i}}}else if(t.k===`m`)Object.assign(n,t.m),Object.assign(r,{hand:null,body:null,back:null},t.p);else if(t.k===`w`)Object.assign(n,t.w);else if(t.k===`r`){let n=new Map(e.all.map(e=>[e.id,e])),r=e=>e&&Object.hasOwn(U,e)?{id:e}:null;e.all=[e.me,...t.r.filter(t=>t.id!==e.me.id).map(e=>{let t=n.get(e.id)||{id:e.id,player:{id:e.id},skills:[],dead:!1,layer:``};return Object.assign(t,{name:e.name,who:e.who,skills:e.lit?[`starlit`]:[]}),Object.assign(t.player,{hand:r(e.hand),body:r(e.body),back:r(e.back)}),t})],e.me.name=t.r.find(t=>t.id===e.me.id)?.name||``}else if(t.k===`e`)for(let r of t.e){if(r.type===`node`){let t=e.index.get(r.node);t&&(t.ready=r.ready,t.t=r.t||0,r.ready&&delete t.sown)}r.type===`newtree`&&!e.index.has(r.node.id)&&(n.nodes.push(r.node),e.index.set(r.node.id,r.node)),r.type===`die`&&(e.gone.set(r.id,1),n.mobs=n.mobs.filter(e=>e.id!==r.id)),e.events.push(r)}}(r.sim,e);return}let t=r.sim;Q=r.sim=tS(e,t),hw=yw=mw=null,r.sent=``,dw.load(Q),tT=!1,Q===t?$.travel():($.load(Q),gw=_w=vw=!1,ww.clear(),pw=!1,$.close(),document.body.classList.add(`playing`),window.tidewick={sim:Q,view:dw,ui:$,voice:uT})}),i.send({k:`hello`,v:4,key:cw(),name:ow.name||E[t].name,who:t,lang:ow.lang},!0),uT.meet(i);for(let e of uT.quiet)i.send({k:`q`,id:e,on:!0},!0)}addEventListener(`keydown`,e=>{if(e.target.tagName===`INPUT`&&e.target.type===`text`){if(e.key===`Enter`&&!e.isComposing&&!e.repeat){let t=[...document.querySelectorAll(`#menu .opts input`)],n=t.slice(t.indexOf(e.target)+1).find(e=>!e.value);e.preventDefault(),n?n.focus():document.querySelector(`#menu .btns button`)?.click()}}else e.repeat||e.metaKey||e.ctrlKey||(ww.add(e.code),[`Space`,`Tab`,`ArrowUp`,`ArrowDown`].includes(e.code)&&!pw&&e.preventDefault(),e.code===`KeyN`&&$.say(fw.mute()?M(`Sound off.`):M(`Sound on.`)),document.body.classList.contains(`playing`)&&((e.code===`Escape`||e.code===`KeyP`)&&(mw?mw=null:vw?vw=!1:_w?_w=!1:gw?gw=!1:hw?hw=null:$.crafting?$.crafting=!1:bT()),e.code===`KeyV`&&oT()&&uT.hold(!0),pw||((e.code===`Enter`||e.code===`KeyY`)&&oT()&&(e.preventDefault(),ww.clear(),$.type(!0)),(e.code===`KeyM`||e.code===`Tab`)&&(vw=!vw),e.code===`KeyH`&&document.body.classList.toggle(`bare`),e.code===`KeyT`&&!eT&&(_w=!_w),e.code===`KeyK`&&(gw=!gw),e.code===`KeyR`&&sT(`cast`),e.code===`KeyQ`&&(dw.yawTo-=Math.PI/4),e.code===`KeyE`&&(dw.yawTo+=Math.PI/4),/^Digit[1-9]$/.test(e.code)&&fT(e.code[5]-1))))}),addEventListener(`keyup`,e=>{ww.delete(e.code),(e.code===`KeyV`||e.key===`Meta`)&&uT.hold(!1)}),addEventListener(`blur`,()=>{ww.clear(),xw=null,uT.hold(!1)}),addEventListener(`pointerup`,()=>{fw.c&&fw.c.state!==`running`&&fw.start()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&!eT&&Q&&!Q.over&&document.body.classList.contains(`playing`)&&lT()}),addEventListener(`beforeunload`,()=>{Q&&document.body.classList.contains(`playing`)&&(eT?CT():(Tw?.close(),Q.over?localStorage.removeItem(lw):lT()))}),uw.addEventListener(`pointermove`,e=>{bw={x:e.clientX,y:e.clientY},e.pointerId===xw&&e.pointerType===`touch`&&Math.hypot(e.clientX-cE.x,e.clientY-cE.y)>24&&(lE=!0)}),uw.addEventListener(`pointerleave`,()=>{bw=null});var iE=e=>{dw.zoom=Math.min(34,Math.max(12,e))};uw.addEventListener(`wheel`,e=>{e.preventDefault(),iE(dw.zoom+e.deltaY*.015)},{passive:!1});var aE=!1,oE=null,sE=0,cE=null,lE=!1,uE=null,dE=()=>({kind:`ground`,x:Q.s.player.x,z:Q.s.player.z}),fE=()=>xw!==null&&lE,pE=sS(uw,{start(e){xw=null,aE=!0,!pw&&!mw&&gE(oE&&e.timeStamp-sE<400?oE:dE())},pinch:e=>iE(dw.zoom/e),twist:e=>{dw.yawTo+=e}});uw.addEventListener(`contextmenu`,e=>{e.preventDefault(),$.finger||(mw=null)}),uw.addEventListener(`pointerdown`,e=>{if(e.button||pw||pE.size>1)return;aE=!1,bw=cE={x:e.clientX,y:e.clientY},sE=e.timeStamp,oE=Q.s.player.intent&&{...Q.s.player.intent};let t=_E();mw?e.pointerType!==`touch`&&mE(t):(xw=e.pointerId,lE=!0,t&&(lE=!(t.target&&Q.usable(t.target.kind,t.target.o)),gE(lE?{kind:`ground`,x:t.x,z:t.z}:{kind:t.target.kind,id:t.target.id})))}),uw.addEventListener(`pointerup`,e=>{mw&&e.pointerType===`touch`&&!pw&&!aE&&document.elementFromPoint(e.clientX,e.clientY)===uw&&mE(_E())});function mE(e){let t=dT(e),n=mw.type;t&&(!eT||Q.canPlace(n,t.x,t.z))&&sT(`place`,n,t.x,t.z)!==!1?(!(_[n].wall||_[n].sows)||Q.count(n)<=+!!eT)&&(mw=null):$.say(M(`It will not fit there.`))}var hE=0;function gE(e,t=!1){if(uE=e.kind===`ground`?null:{...e,at:performance.now()},eT){if(t&&performance.now()-hE<100)return;hE=performance.now(),Q.s.player.intent=e.kind===`ground`?e:null}sT(`target`,e.kind,e.id??0,e.x,e.z)}for(let e of[`pointerup`,`pointercancel`])addEventListener(e,e=>{e.pointerId===xw&&(lE&&!pw&&e.timeStamp-sE>250&&gE(dE()),xw=null)});var _E=()=>bw&&dw.pick(bw.x/innerWidth*2-1,1-bw.y/innerHeight*2),vE=1/30,yE=performance.now(),bE={x:0,z:0,act:0,attack:0};function xE(e){let t=Math.min(.1,Math.max(0,e-yE)/1e3),n=pw||document.hidden?bE:function(){let e=(...e)=>+!!e.some(e=>ww.has(e)),t=e(`KeyD`,`ArrowRight`)-e(`KeyA`,`ArrowLeft`),n=e(`KeyW`,`ArrowUp`)-e(`KeyS`,`ArrowDown`),r=Math.sin(dw.yaw),i=Math.cos(dw.yaw);return{x:t*i-n*r,z:-t*r-n*i,act:e(`Space`),attack:e(`KeyF`)}}();yE=e;let r=document.hidden;if(eT){let r=JSON.stringify(n);r!==eT.sent&&e-(eT.at||0)>45&&(eT.sent=r,eT.at=e,eT.line.send({k:`i`,i:n},!0)),eT.sim&&function(e,t,n){let r=e.s,i=r.player,a=Math.hypot(n.x,n.z)>.01;if(r.time+=t,a&&r.dead)e.drift(t,n);else if(a&&i.work?.kind!==`ability`){let r=Math.hypot(n.x,n.z),a=i.boat?0:e.depth(i.x,i.z),o=e.pace(a)*t;i.face=Math.atan2(n.x,n.z),e.move(i,n.x/r*o,n.z/r*o,.35,e.knows(`sealegs`)?1.5:1.05)}if(e.to){let n=e.to.x-i.x,r=e.to.z-i.z,o=Math.hypot(n,r),s=a&&o<1.2?0:Math.min(1,t*(a?3:7));i.x+=n*s,i.z+=r*s,i.moving=a||o>.12,a||(i.face=e.to.face)}let o=e=>{if(!e.to)return;let n=Math.min(1,t*11);e.x+=(e.to.x-e.x)*n,e.z+=(e.to.z-e.z)*n};for(let e of r.mobs)o(e);for(let t of e.all)t!==e.me&&o(t.player)}(Q,t,n)}else if(!pw||Tw)for(Cw+=t;Cw>=vE;)Q.step(vE,n),Cw-=vE;let i=uT.level(e);eT?i!==eT.voice&&(eT.voice=i,eT.line.send({k:`v`,v:i},!0)):Q.me.voice=i,uT.route();let a=Q.drain();Tw?.tick(t,a);for(let e of a)f9(e,Q.me.id,Q.s.layer)&&CE(e,r);return(!pw||Tw)&&(Sw+=t)>15&&!Q.over&&(Sw=0,lT()),t}function SE(e){requestAnimationFrame(SE);let t=xE(e);if(!pw){let t=_E();if(mw){let e=dT(t);e&&Object.assign(mw,{x:e.x,z:e.z,ok:Q.canPlace(mw.type,e.x,e.z)}),yw=null}else if(yw=t?.target||null,fE()&&t&&!ww.has(`Space`)&&!ww.has(`KeyF`)&&gE({kind:`ground`,x:t.x,z:t.z},!0),!yw&&uE&&rS.matches){let t=(eT?e-uE.at<1500:Q.s.player.intent?.id===uE.id)&&Q.find(uE.kind,uE.id);t&&(yw={kind:uE.kind,id:uE.id,o:t})}}hw&&Math.hypot(hw.x-Q.s.player.x,hw.z-Q.s.player.z)>4&&(hw=null),dw.frame(t,yw,mw);let n=yw&&(rS.matches?dw.above(yw.o):bw);$.frame(t,n?{x:n.x,y:n.y,text:Q.label(yw.kind,yw.o)}:null,hw,gw,_w,vw),$.talk(Q,oT(),uT.asking?-1:uT.level(e),e=>dw.spot(e)),fw.frame(Q,Q.station(`fire`)),!rT&&!pw&&oT()&&(rT=!0,$.say(rS.matches?M(`Use the buttons at the bottom left to chat and talk.`):M(`Press Enter to chat, or hold V to talk. The buttons at the bottom left do the same.`))),document.body.classList.contains(`ready`)||(document.body.classList.add(`ready`),setTimeout(()=>document.querySelector(`#loading`)?.remove(),600))}function CE(e,t){let n=!e.by||e.by===Q.me.id,r=Q.s.player,i=n||(e.x===void 0?[`newday`,`win`,`stage`,`dead`].includes(e.type):e.type===`boss`||Math.hypot(e.x-r.x,e.z-r.z)<28);if(t&&e.type!==`node`&&e.type!==`newtree`||dw.onEvent(e),i&&!t&&fw.on(e),e.type===`travel`&&!eT&&(hw=yw=mw=null,dw.load(Q),$.travel(),uw.animate([{opacity:0},{opacity:1}],800)),e.type===`open`&&(hw=Q.find(`builds`,e.id)),e.type===`claw`&&n&&!t&&$.claws(),e.type===`chat`&&!uT.quiet.has(e.by)&&($.heard(e.by,e.name,e.text,n),n||fw.tone(620,.1,`sine`,.09,880)),e.type===`say`&&$.say(e.text),e.type===`gain`&&$.float(e),e.type===`newday`&&$.say(M(`Dawn of day {n}. The flats are open.`,{n:e.day+1})),e.type===`season`&&$.say(M(`The season turns: {x}.`,{x:M(e.name)})),e.type===`dead`){tT=!0;let t=!!eT;t||localStorage.removeItem(lw),setTimeout(()=>$.menu(M(`So ends this telling`),{hunger:M(`Hunger ended your watch on day {n}.`,{n:e.day}),cold:M(`The cold ended your watch on day {n}.`,{n:e.day}),heat:M(`The heat ended your watch on day {n}.`,{n:e.day}),sea:M(`Deep water ended your watch on day {n}.`,{n:e.day}),dark:M(`The Hush took you on day {n}. It never comes near a light.`,{n:e.day}),mob:M(`A creature ended your watch on day {n}.`,{n:e.day})}[e.why],[t?[M(`Back`),wT]:[M(`Begin the tale`),hT]]),1400)}e.type===`win`&&(pw=!0,setTimeout(()=>$.menu(M(`And the star awoke`),M(`You relit it on day {n}. Damplings will keep clear of its light from now on.`,{n:Q.day+1}),[[M(`Stay a while`),()=>{pw=!1,$.close()}],...eT?[]:[[M(`Begin the tale`),hT]]]),1500))}pT(null,void 0,160),vT();{let e=vC(new URLSearchParams(location.search).get(`join`));dC&&e&&nE(e)}requestAnimationFrame(SE);