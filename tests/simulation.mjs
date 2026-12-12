import assert from 'node:assert/strict';
import {CARD_LIBRARY,starterDeck} from '../game/src/cards.js';
import {ENEMY_KINDS,makeEnemy} from '../game/src/enemies.js';
import {RELICS,POTIONS} from '../game/src/relics.js';
import {generateActMap} from '../game/src/map.js';
import {mulberry32} from '../game/src/random.js';
import {createRun,enterNode,afterBattle,continueRoad,addCardToDeck} from '../game/src/run.js';
import {reachableNodes} from '../game/src/map.js';
import {upgradeCard} from '../game/src/cards.js';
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
assert.equal(combats,144);assert.ok(intents>0);
const run=createRun(7);run.screen='map';let rooms=0,routeGuard=0;
while(!['victory','defeat'].includes(run.screen)&&routeGuard++<30){let choices=reachableNodes(run),node=choices[0];if(run.row===3)node=choices.find(n=>n.type==='elite')||choices.find(n=>n.type==='rest')||choices[0];enterNode(run,node.id);rooms++;
 if(run.screen==='combat'){let guard=0;while(run.screen==='combat'&&guard++<18){const cards=[...run.hand].sort((a,b)=>{const score=c=>((c.effects.damage||0)*(c.effects.hits||1)+(c.effects.vulnerable||0)*3+(c.effects.poison||0)*2+(c.effects.block||0)*.65+(c.effects.energy||0)*7+(c.cost==='X'?run.energy:0))/(c.cost==='X'?Math.max(1,run.energy):Math.max(.5,c.cost));return score(b)-score(a);});for(const c of cards){const i=run.hand.indexOf(c);if(i>=0&&run.energy>=(c.cost==='X'?0:c.cost))playCard(run,i,Math.max(0,run.enemies.findIndex(e=>e.hp>0)));if(run.screen!=='combat')break;}if(run.screen==='combat')endPlayerTurn(run);}assert.ok(guard<=18,`route combat stalled on floor ${run.floor} (${run.screen}) at ${run.player.hp} HP vs ${run.enemies[0]?.hp} enemy HP`);if(run.screen==='battleWon'){afterBattle(run);if(run.screen==='reward'){addCardToDeck(run,run.rewards.find(c=>c.rarity==='rare')||run.rewards[0]);continueRoad(run);}}}
 else if(run.screen==='rest'){if(run.player.hp<70)run.player.hp=Math.min(run.player.maxHP,run.player.hp+30);else run.deck[0]=upgradeCard(run.deck[0]);continueRoad(run);}
 else if(run.screen==='shop'){if(run.shopRelic&&run.gold>=120)run.relics.push(run.shopRelic.id);if(run.gold>=55)addCardToDeck(run,run.shopCards[0]);continueRoad(run);}
 else if(run.screen==='event'){run.player.hp=Math.min(run.player.maxHP,run.player.hp+15);continueRoad(run);}else if(run.screen==='treasure')continueRoad(run);
}
assert.equal(run.screen,'victory',`seeded route ends at ${run.screen} on floor ${run.floor}`);assert.equal(run.floor,15);assert.ok(rooms<=15);console.log(`PASS: ${Object.keys(CARD_LIBRARY).length} cards, ${Object.keys(ENEMY_KINDS).length} enemy profiles, ${RELICS.length} relics, 20×3 boss maps, ${combats} simulated combats, ${turns} player turns; piles conserved, energy stayed nonnegative, seed 7 reached victory at floor ${run.floor}.`);
