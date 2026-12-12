export const ENEMY_KINDS={
moth:{name:'Cinder Moth',hp:28,art:'moth',moves:[['attack',9],['weak',2],['multi',5,2]]},
dredger:{name:'Silt Dredger',hp:38,art:'dredger',moves:[['block',10],['attack',12],['attack',8]]},
crab:{name:'Toll Crab',hp:33,art:'crab',moves:[['multi',4,3],['block',12],['attack',12]]},
bell:{name:'Hollow Bell',hp:44,art:'bell',moves:[['charge',24],['attack',24],['block',12]]},
wraith:{name:'Brine Widow',hp:35,art:'wraith',moves:[['poison',3],['attack',11],['weak',2]]},
chain:{name:'Chainbound',hp:48,art:'chain',moves:[['buff',3],['multi',5,3],['attack',16]]},
collector:{name:'Debt Collector',hp:55,art:'dredger',moves:[['attack',16],['block',16],['buff',3]]},
knight:{name:'Drowned Knight',hp:62,art:'knight',moves:[['multi',6,3],['block',18],['attack',20]]},
candle:{name:'Last Candle',hp:42,art:'candle',moves:[['poison',4],['buff',3],['attack',18]]},
elite:{name:'The Unpaid',hp:83,art:'knight',moves:[['charge',26],['attack',26],['multi',7,3],['buff',3]]},
bellwarden:{name:'The Bellwarden',hp:110,art:'bell',moves:[['charge',22],['attack',22],['multi',5,3],['block',16]]},
furnace:{name:'Furnace of Names',hp:155,art:'candle',moves:[['poison',3],['charge',30],['attack',30],['multi',7,3]]},
prime:{name:'Tollkeeper Prime',hp:210,art:'prime',moves:[['charge',36],['attack',36],['multi',8,3],['buff',4],['block',24]]}};
export function makeEnemy(id,act=0,floor=1){const b=ENEMY_KINDS[id];return {...b,id,hp:b.hp+act*8+Math.floor(floor/3),maxHP:b.hp+act*8+Math.floor(floor/3),block:0,strength:0,poison:0,weak:0,vulnerable:0,step:0,intent:null};}
export function chooseIntent(e){const [type,value,hits=1]=e.moves[e.step%e.moves.length];e.intent={type,value,hits};return e.intent;}
export function executeIntent(e,s,damage){const i=e.intent;if(i.type==='attack'||i.type==='multi')for(let j=0;j<i.hits;j++)damage(s.player,i.value+e.strength,e);if(i.type==='block')e.block+=i.value;if(i.type==='buff')e.strength+=i.value;if(i.type==='poison')s.player.poison+=i.value;if(i.type==='weak')s.player.weak+=i.value;e.step++;}
