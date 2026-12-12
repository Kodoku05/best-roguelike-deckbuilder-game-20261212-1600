import assert from 'node:assert/strict';
import {CARD_LIBRARY,starterDeck} from '../game/src/cards.js';
import {ENEMY_KINDS,makeEnemy} from '../game/src/enemies.js';
import {RELICS,POTIONS} from '../game/src/relics.js';
import {generateActMap} from '../game/src/map.js';
import {mulberry32} from '../game/src/random.js';
import {createRun} from '../game/src/run.js';
import {startCombat,playCard,endPlayerTurn} from '../game/src/combat.js';
assert.equal(Object.keys(CARD_LIBRARY).length,36);
assert.equal(starterDeck().length,10);
assert.equal(Object.keys(ENEMY_KINDS).filter(id=>!['elite','bellwarden','furnace','prime'].includes(id)).length,9);
assert.equal(RELICS.length,12);assert.equal(Object.keys(POTIONS).length,5);
for(let seed=1;seed<=20;seed++)for(let act=0;act<3;act++){let map=generateActMap(mulberry32(seed*97+act),act);assert.equal(map[4][0].type,'boss');assert.equal(map.flat().length,13);let reachable=[map[0][0]];for(let row=1;row<5;row++)reachable=map[row];assert.ok(reachable[0].type==='boss');}
let combats=0,intents=0,turns=0;
for(let seed=1;seed<=24;seed++){
 const s=createRun(seed);s.screen='map';
 for(let act=0;act<3;act++){
  for(let encounter=0;encounter<2;encounter++){
   s.player.hp=s.player.maxHP;s.gold=100;
   const enemy=makeEnemy(encounter===1?'bell':'moth',act,act*5+encounter+1);enemy.hp+=35;enemy.maxHP+=35;
   startCombat(s,[enemy],false,encounter===1);let guard=0;
   while(s.screen==='combat'&&guard++<18){
    let sorted=s.hand.map((c,i)=>({c,i})).filter(x=>s.energy>=(x.c.cost==='X'?0:x.c.cost)).sort((a,b)=>Number(Boolean(b.c.effects.damage))-Number(Boolean(a.c.effects.damage))||(a.c.cost==='X'?0:a.c.cost)-(b.c.cost==='X'?0:b.c.cost));
    let progressed=false;
    for(const {c} of sorted){const i=s.hand.indexOf(c);if(i<0||s.energy<(c.cost==='X'?0:c.cost))continue;if(playCard(s,i,0)){progressed=true;assert.ok(s.energy>=0);let cards=s.draw.length+s.hand.length+s.discard.length+s.exhaust.length;assert.equal(cards,s.deck.length,`pile conservation seed ${seed}`);if(s.screen!=='combat')break;}}
    if(s.screen!=='combat')break;endPlayerTurn(s);turns++;assert.ok(s.energy>=0);let cards=s.draw.length+s.hand.length+s.discard.length+s.exhaust.length;assert.equal(cards,s.deck.length,`turn conservation seed ${seed}`);if(!progressed&&s.screen==='combat'&&s.enemies[0].hp<1)break;
   }
   assert.ok(guard<=18,'combat must terminate');assert.ok(s.stats.intentsExecuted>0,`intent must execute: seed ${seed} act ${act} encounter ${encounter} (${s.screen})`);combats++;intents+=s.stats.intentsExecuted;
  }
 }
}
assert.equal(combats,144);assert.ok(intents>0);console.log(`PASS: ${Object.keys(CARD_LIBRARY).length} cards, ${Object.keys(ENEMY_KINDS).length} enemy profiles, ${RELICS.length} relics, 20×3 boss maps, ${combats} simulated combats, ${turns} player turns; piles conserved and energy stayed nonnegative.`);
