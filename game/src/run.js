import {mulberry32,pick} from './random.js';
import {starterDeck,rewardChoices,makeCard} from './cards.js';
import {generateActMap} from './map.js';
import {ACTS,ENCOUNTERS} from './config.js';
import {makeEnemy} from './enemies.js';
import {startCombat} from './combat.js';
import {RELICS,hasRelic} from './relics.js';
export function createRun(seed=7){let s={seed,rng:mulberry32(seed),screen:'title',act:0,row:-1,floor:0,gold:80,deck:starterDeck(),relics:['seal'],potions:['heal',null,null],player:{hp:90,maxHP:90},stats:{floorsCleared:0,fightsWon:0,cardsPlayed:0,damageDealt:0,damageTaken:0,goldEarned:0,intentsExecuted:0},started:Date.now(),log:[],events:[],selected:null,overlay:null};s.map=generateActMap(s.rng,0);s.maps=[s.map];return s;}
export function gainGold(s,n){n=Math.floor(n*(hasRelic(s,'coin')?1.25:1));s.gold+=n;s.stats.goldEarned+=n;return n;}
export function addCardToDeck(s,c){s.deck.push(c);}
export function grantRelic(s){const r=pick(s.rng,RELICS.filter(r=>!s.relics.includes(r.id)));if(r)s.relics.push(r.id);return r;}
export function enterNode(s,id){const node=s.map.flat().find(n=>n.id===id);if(!node||node.row!==s.row+1)return;s.row=node.row;s.floor=node.floor;node.visited=true;s.stats.floorsCleared=s.floor;s.currentNode=node;s.selected=null;if(['fight','elite','boss'].includes(node.type)){const elite=node.type==='elite',boss=node.type==='boss';let ids=boss?[ACTS[s.act].boss]:elite?['elite']:[pick(s.rng,ENCOUNTERS[s.act])];if(!elite&&!boss&&s.floor>1&&s.rng()>.32)ids.push(pick(s.rng,ENCOUNTERS[s.act]));startCombat(s,ids.map(id=>makeEnemy(id,s.act,s.floor)),elite,boss);}else{s.screen=node.type;if(node.type==='shop'){s.shopCards=rewardChoices(s.rng);s.shopRelic=pick(s.rng,RELICS.filter(r=>!s.relics.includes(r.id)));s.shopPotion=pick(s.rng,['heal','energy','strength','bomb','block']);}if(node.type==='treasure')s.treasure=grantRelic(s);if(node.type==='event')s.eventKind=Math.floor(s.rng()*3);}}
export function afterBattle(s){if(s.screen!=='battleWon')return;s.rewardGold=gainGold(s,s.boss?65:s.elite?45:25);s.rewardRelic=s.elite||s.boss?grantRelic(s):null;if(s.rng()<.3){const i=s.potions.indexOf(null);if(i>=0)s.potions[i]=pick(s.rng,['heal','block','energy']);}s.rewards=rewardChoices(s.rng);if(s.boss&&s.act===2){s.screen='victory';return;}s.screen='reward';}
export function continueRoad(s){if(s.row===4){s.act++;s.row=-1;s.map=generateActMap(s.rng,s.act);s.maps.push(s.map);s.player.hp=Math.min(s.player.maxHP,s.player.hp+20);}s.screen='map';s.overlay=null;}
export function runStats(s){const score=s.stats.floorsCleared*100+s.stats.fightsWon*80+s.player.hp*5+s.gold+s.stats.damageDealt;return {...s.stats,time:Math.floor((Date.now()-s.started)/1000),score,grade:score>4000?'S':score>3000?'A':score>2000?'B':'C'};}
