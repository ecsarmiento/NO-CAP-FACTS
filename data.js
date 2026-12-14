const CATS=["Weird Animals","History Fails","Shower Thoughts","Gaming Lore"];
const FACTS=[
["Weird Animals","Wombats poop **cubes**. They're the only animal on Earth that does, and they use them to mark territory. Absolute geometry gods."],
["Weird Animals","Octopuses have **three hearts** and blue blood. Two hearts for the gills, one for everything else. Main character energy."],
["Weird Animals","Sea otters hold hands while sleeping so they don't **drift apart**. Your group chat could never."],
["Weird Animals","A group of flamingos is called a **flamboyance**. Yes, really. Yes, it's perfect."],
["Weird Animals","Cows have **best friends** and get stressed when they're separated from them. Besties for life, moo."],
["Weird Animals","Koala fingerprints are so similar to human ones they could **confuse a crime scene**. Sus."],
["Weird Animals","Sloths can hold their breath for up to **40 minutes**, way longer than dolphins. Slow, but built different."],
["History Fails","Cleopatra lived **closer in time to the Moon landing** than to the building of the Great Pyramid. Time is fake."],
["History Fails","Oxford University is **older than the Aztec Empire**. Teaching started there before Tenochtitlan existed."],
["History Fails","In 1932 Australia declared war on emus and **lost**. The Great Emu War: birds 1, army 0."],
["History Fails","Vikings never wore **horned helmets**. That was a costume designer's glow-up in the 1870s."],
["History Fails","The shortest war ever, Britain vs Zanzibar in 1896, lasted **about 40 minutes**. Shorter than most lessons."],
["History Fails","Napoleon once got chased by a **swarm of bunnies** after a rabbit hunt went wrong. The bunnies were tame and hungry."],
["History Fails","In 1518 people in Strasbourg **danced for days** and nobody knows why. The Dancing Plague was real."],
["Shower Thoughts","You've **never seen your own face**. Only mirrors, photos and screens. Everyone else gets the original."],
["Shower Thoughts","Bananas are **berries**, but strawberries aren't. Botany is just vibes with a PhD."],
["Shower Thoughts","Your phone at 1% is the **only time** you've ever sprinted for a charger. Peak cardio."],
["Shower Thoughts","Nobody has ever read the **terms and conditions**, but billions have agreed to them. Respect the commitment."],
["Shower Thoughts","Every 'oldest person alive' was once **the youngest in the room**. Plot twist."],
["Shower Thoughts","Honey never spoils. Jars found in **ancient Egyptian tombs** were still edible. Your snack game has no excuse."],
["Gaming Lore","Mario was first called **Jumpman**, and he was a carpenter, not a plumber. Career change arc."],
["Gaming Lore","Nintendo started in 1889 making **playing cards**. They've been in the game business for 130+ years."],
["Gaming Lore","Minecraft's first prototype was made in about **six days** by one person, Notch. Now it's the best-selling game ever."],
["Gaming Lore","Pac-Man's ghosts have names: **Blinky, Pinky, Inky and Clyde**. Each one chases you in a different way."],
["Gaming Lore","Tetris was created in 1984 by a Soviet engineer, Alexey Pajitnov. It's now been on **200+ platforms**."],
["Gaming Lore","The PlayStation startup sound is so iconic **millions** can hum it. It's basically a core memory."]
].map((f,i)=>({id:"f"+i,cat:f[0],text:f[1]}));
// No Cap or Cap: [statement, isReal, explanation]
const CAPQ=[
["Wombats poop cubes.",1,"Real! Cube-shaped poop helps it stay put as a territory marker."],
["Goldfish have a 3-second memory.",0,"Cap! Goldfish can remember things for months."],
["A day on Venus is longer than a year on Venus.",1,"No cap. Venus spins so slowly its day outlasts its trip around the Sun."],
["Humans only use 10% of their brains.",0,"Cap! Brain scans show we use basically all of it."],
["Octopuses have three hearts.",1,"Real! Two for the gills and one for the body."],
["Lightning never strikes the same place twice.",0,"Cap! The Empire State Building gets hit about 20 times a year."],
["Honey never really spoils.",1,"No cap. Edible honey was found in ancient Egyptian tombs."],
["Bats are blind.",0,"Cap! They can see fine; they also use echolocation."],
["Bananas grow on trees.",0,"Cap! They grow on giant herbs. Botany is wild."],
["Sharks are older than trees.",1,"Real! Sharks are about 450 million years old; trees are around 350 million."],
["Mario's original name was Jumpman.",1,"No cap. He debuted in Donkey Kong as Jumpman."],
["Chewing gum stays in your stomach for 7 years.",0,"Cap! It passes through you like other food."],
["A group of crows is called a murder.",1,"Real! A murder of crows is the official term."],
["The Great Wall of China is visible from the Moon with the naked eye.",0,"Cap! It's too thin to see from that far."],
["Cows have best friends.",1,"No cap. Studies show they get stressed when split up."],
["Humans have five senses and only five.",0,"Cap! Balance, temperature and pain are senses too."]
];
// Blitz True/False
const BLITZ=[
["Octopuses have three hearts.",1],["The Sun is a planet.",0],["Honey can last thousands of years.",1],["Sloths are fast sprinters.",0],
["A group of flamingos is a flamboyance.",1],["Bananas are berries.",1],["Vikings wore horned helmets.",0],["Mario was once called Jumpman.",1],
["Sharks are mammals.",0],["Oxford University is older than the Aztec Empire.",1],["Lightning is hotter than the surface of the Sun.",1],["Humans have 3 lungs.",0],
["Pac-Man has a ghost named Clyde.",1],["Penguins can fly.",0],["Wombat poop is cube-shaped.",1],["The Great Emu War was won by the army.",0],
["Nintendo started as a playing card company.",1],["Cleopatra lived closer to the Moon landing than the pyramids.",1],["Goldfish forget everything in 3 seconds.",0],["Tomatoes are botanically fruits.",1],
["Sea otters hold hands when sleeping.",1],["Spiders are insects.",0],["Water boils at a lower temperature on mountaintops.",1],["Tetris was invented in Japan.",0],
["Koalas have fingerprints.",1],["Napoleon was super short.",0],["Minecraft is the best-selling video game.",1],["Cows can't have friends.",0]
];
const WYR=[
["Be able to hold your breath for 40 minutes like a sloth","Have three hearts like an octopus",62],
["Sleep holding hands with your bestie like an otter","Have fingerprints that match a koala's",71],
["Fight in a war that lasts 40 minutes","Join a dance that lasts for days",44],
["Only poop perfect cubes","Only ever speak in one-word answers",35],
["Have to wear a Viking horned helmet every day","Have to pay for everything in playing cards",58],
["Live in Cleopatra's time","Live in Aztec times, right when Oxford opens",49],
["Never see your own face again","Never see your phone battery again",67],
["Be chased by tame bunnies like Napoleon","Be attacked by emus like the Australian army",53]
];
const POLLS=[
["Can you roll your tongue into a tube?","Yes, easy","Nope",74],
["Can you wiggle your ears on purpose?","Yes, ear gang","No way",18],
["Can you touch your nose with your tongue?","Yes","Not even close",10],
["Do you sneeze when you look at a bright light?","Yes, it's a thing","No",24],
["Can you raise just one eyebrow?","Yes, dramatic","No, both go up",64],
["Is your second toe longer than your big toe?","Yes","No",22],
["Can you bend your thumb way back?","Yes, bendy","No",32]
];
const FAKENAMES=[["PixelPanda","🐼",980],["ToastGoblin","🥑",760],["xX_Lag_Xx","🦖",610],["NoCapNina","👾",450],["SnackLord","🍕",330],["CtrlAltDefeat","🤖",210],["MemeWizard","🧙",120],["ByteBestie","🦊",60]];
const AVATARS=["😎","🤠","👽","🦖","🐸","🤖","👻","🦄","🐙","🔥","🧢","🍕","🥑","🐼","💀","🧠"];
const SHOP=[
{id:"cyberpunk",type:"theme",name:"Cyberpunk",price:100,desc:"Neon cyan, acid yellow, hot red.",sw:["#070d17","#00f0ff","#fcee0a","#ff2a6d"]},
{id:"retro",type:"theme",name:"Retro 90s",price:150,desc:"Arcade carpet and Saturday cartoons.",sw:["#1a1033","#00e0c0","#ff9f1c","#ff4fa3"]},
{id:"vapor",type:"theme",name:"Vaporwave",price:200,desc:"Sunset grids and lo-fi dreams.",sw:["#1b0e2e","#01cdfe","#b967ff","#ff71ce"]},
{id:"capdet",type:"badge",name:"Cap Detector",price:80,icon:"🕵️",desc:"For people who smell cap from a mile away."},
{id:"goblin",type:"badge",name:"Fact Goblin",price:120,icon:"🧌",desc:"Hoards weird facts. Will not share."}
];

/* ============ RANKING STORAGE (for GitHub Pages) ============
   Works out of the box on this device only.
   For a REAL online ranking shared by everyone, make a free Supabase project
   and paste its two values below (steps are in README).            */

const SUPABASE_URL="";   // e.g. "https://abcd1234.supabase.co"
const SUPABASE_KEY="";   // the "anon public" key
if(!window.dataSdk){
  let handler=null,cache=[];
  const online=!!(SUPABASE_URL&&SUPABASE_KEY);
  const H={apikey:SUPABASE_KEY,Authorization:"Bearer "+SUPABASE_KEY,"Content-Type":"application/json"};
  const T=SUPABASE_URL+"/rest/v1/players";
  const push=()=>handler&&handler.onDataChanged(cache.map(r=>({...r,__backendId:r.pid})));
  async function pull(){
    if(online){const r=await fetch(T+"?select=*&order=xp.desc&limit=200",{headers:H});if(!r.ok)throw new Error("read");cache=await r.json()}
    else{cache=JSON.parse(localStorage.getItem("nocap_board")||"[]")}
    push()}
  async function upsert(rec){
    const row={pid:rec.pid,name:rec.name,avatar:rec.avatar,xp:rec.xp,updated_at:rec.updated_at};
    try{
      if(online){const r=await fetch(T+"?on_conflict=pid",{method:"POST",headers:{...H,Prefer:"resolution=merge-duplicates,return=minimal"},body:JSON.stringify(row)});if(!r.ok)throw new Error("write")}
      else{const i=cache.findIndex(x=>x.pid===row.pid);if(i<0)cache.push(row);else cache[i]=row;localStorage.setItem("nocap_board",JSON.stringify(cache))}
      const i=cache.findIndex(x=>x.pid===row.pid);if(i<0)cache.push(row);else cache[i]=row;push();
      return{isOk:true,isError:false}
    }catch(e){return{isOk:false,isError:true,error:e}}}
  window.dataSdk={
    async init(h){handler=h;try{await pull()}catch(e){return{isOk:false,isError:true,error:e}}if(online)setInterval(()=>pull().catch(()=>{}),10000);return{isOk:true,isError:false}},
    create:upsert,update:upsert,
    async delete(rec){try{if(online)await fetch(T+"?pid=eq."+encodeURIComponent(rec.pid),{method:"DELETE",headers:H});cache=cache.filter(x=>x.pid!==rec.pid);if(!online)localStorage.setItem("nocap_board",JSON.stringify(cache));push();return{isOk:true,isError:false}}catch(e){return{isOk:false,isError:true,error:e}}}
  };
}
