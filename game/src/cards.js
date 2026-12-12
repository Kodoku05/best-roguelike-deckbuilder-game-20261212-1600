import {pick} from './random.js';
const raw=[
['ember','Ember Toll','ATTACK',1,'common',{damage:9},'flame'],
['salt','Salt Ward','SKILL',1,'common',{block:8},'salt'],
['chain','Chain of Debts','ATTACK',1,'common',{damage:6,vulnerable:2},'chain'],
['twice','Bell Tolls Twice','ATTACK',1,'common',{damage:5,hits:2},'bell'],
['ledger','Ledger of Ash','SKILL',1,'uncommon',{draw:3,exhaust:1},'book'],
['lantern','Drowned Lantern','SKILL',1,'common',{block:5,draw:1},'lamp'],
['key','Tollhouse Key','SKILL',0,'uncommon',{energy:2,exhaust:1},'key'],
['veil','Mothwing Veil','SKILL',1,'common',{block:6,weak:2},'wing'],
['cinder','Cinder Receipt','ATTACK',0,'common',{damage:4},'flame'],
['brine','Brine Ink','SKILL',1,'common',{poison:5},'drop'],
['anchor','Anchor Writ','ATTACK',2,'common',{damage:18},'chain'],
['chime','Ashen Chime','SKILL',0,'common',{draw:1},'bell'],
['tithe','Blood Tithe','ATTACK',0,'uncommon',{damage:14,hp:3},'drop'],
['debtor','Debtor’s Mercy','SKILL',1,'common',{block:12,discard:1},'book'],
['storm','Saltstorm','ATTACK',2,'uncommon',{damage:8,all:1,weak:1},'salt'],
['interest','Compound Interest','POWER',1,'uncommon',{strength:2},'coin'],
['pyre','Receipt Pyre','ATTACK',1,'uncommon',{damage:8,ash:4},'flame'],
['lock','Floodgate Lock','SKILL',2,'uncommon',{block:20,retainBlock:1},'key'],
['echo','Echo Collection','ATTACK',1,'uncommon',{damage:5,hits:3},'bell'],
['thorns','Barbed Chain','POWER',1,'uncommon',{thorns:3},'chain'],
['writ','Unpaid Writ','ATTACK',1,'common',{damage:8,gold:8},'coin'],
['memory','Keeper’s Memory','SKILL',1,'uncommon',{draw:2,retain:1},'book'],
['venom','Blackwater Tax','ATTACK',1,'uncommon',{damage:5,poison:4},'drop'],
['reserve','Emergency Reserve','SKILL',0,'common',{block:4,retain:1},'salt'],
['specter','Spectral Seal','SKILL',0,'uncommon',{block:10,ethereal:1},'wing'],
['reckon','Final Reckoning','ATTACK','X','rare',{damage:8,hits:1},'bell'],
['sun','Sunken Sun','ATTACK',3,'rare',{damage:32,all:1},'flame'],
['rebate','Ash Rebate','SKILL',1,'uncommon',{block:6,discardBonus:3},'coin'],
['crown','Crown of Cinders','POWER',2,'rare',{strength:4,thorns:2},'flame'],
['clean','Clean Slate','SKILL',1,'rare',{draw:4,exhaust:1,heal:4},'book'],
['contract','Burning Contract','POWER',1,'rare',{ashPower:3},'book'],
['siphon','Lantern Siphon','ATTACK',2,'rare',{damage:15,heal:5},'lamp'],
['ferry','Last Ferry','SKILL',2,'rare',{block:18,energy:1},'wing'],
['gavel','Drowned Gavel','ATTACK',2,'uncommon',{damage:16,weak:2},'chain'],
['alms','Salt Alms','SKILL',1,'common',{block:7,heal:2,exhaust:1},'salt'],
['decree','Ninth Decree','ATTACK',2,'rare',{damage:12,hits:2,vulnerable:2},'key']];
export const CARD_LIBRARY=Object.fromEntries(raw.map(([id,name,type,cost,rarity,effects,motif])=>[id,{id,name,type,cost,rarity,effects,motif}]));
let serial=0;
export function makeCard(id,upgraded=false){const base=CARD_LIBRARY[id];const c={...base,uid:++serial,upgraded,effects:{...base.effects}};if(upgraded){for(const k of ['damage','block'])if(c.effects[k])c.effects[k]+=k==='damage'?3:4;for(const k of ['poison','strength','draw','heal'])if(c.effects[k])c.effects[k]+=1;c.name+=' +';}return c;}
export function upgradeCard(c){return makeCard(c.id,true);}
export function starterDeck(){return ['ember','ember','ember','salt','salt','salt','chain','twice','lantern','brine'].map(id=>makeCard(id));}
export function rewardChoices(rng){const ids=Object.keys(CARD_LIBRARY),result=[];while(result.length<3){let rarity=rng()<.12?'rare':rng()<.4?'uncommon':'common';let id=pick(rng,ids.filter(id=>CARD_LIBRARY[id].rarity===rarity));if(!result.includes(id))result.push(id);}return result.map(id=>makeCard(id));}
export function cardText(c){let e=c.effects,a=[];if(e.damage)a.push(`Deal ${e.damage}${c.cost==='X'?' × energy':e.hits>1?' × '+e.hits:''} damage${e.all?' to ALL':''}.`);if(e.block)a.push(`Gain ${e.block} Block.`);for(const [k,label]of [['poison','Poison'],['vulnerable','Vulnerable'],['weak','Weak']])if(e[k])a.push(`Apply ${e[k]} ${label}.`);if(e.draw)a.push(`Draw ${e.draw}.`);if(e.energy)a.push(`Gain ${e.energy} energy.`);if(e.strength)a.push(`Gain ${e.strength} Strength.`);if(e.thorns)a.push(`Gain ${e.thorns} Thorns.`);if(e.heal)a.push(`Heal ${e.heal} HP.`);if(e.hp)a.push(`Pay ${e.hp} HP.`);if(e.ash)a.push(`+${e.ash} damage per exhausted card.`);if(e.ashPower)a.push(`Exhausting grants ${e.ashPower} Block.`);if(e.discard)a.push('Discard 1.');if(e.discardBonus)a.push(`+${e.discardBonus} Block per discard this turn.`);if(e.gold)a.push(`Kill: gain ${e.gold} gold.`);if(e.retainBlock)a.push('Keep Block next turn.');for(const k of ['retain','ethereal','exhaust'])if(e[k])a.push(k[0].toUpperCase()+k.slice(1)+'.');return a.join(' ');}
