export const RELICS=[
{id:'seal',icon:'◈',name:'Keeper’s Seal',text:'Start combat with 8 Block.'},
{id:'spark',icon:'ϟ',name:'Bottled Dawn',text:'+1 energy on the first turn.'},
{id:'lens',icon:'◉',name:'Mothglass Lens',text:'Draw 1 extra card each turn.'},
{id:'heart',icon:'♥',name:'Warm Bell',text:'Heal 12 after elite victories.'},
{id:'barb',icon:'♆',name:'Iron Briar',text:'Start combat with 3 Thorns.'},
{id:'anchor',icon:'⚓',name:'Patient Anchor',text:'Retain Block between turns.'},
{id:'coin',icon:'◎',name:'Split Penny',text:'Earn 25% extra gold.'},
{id:'flask',icon:'⚗',name:'Deep Flask',text:'Potions heal 5 extra HP.'},
{id:'ember',icon:'✦',name:'Living Coal',text:'Start combat with 2 Strength.'},
{id:'fang',icon:'◇',name:'Brine Tooth',text:'Attacks apply 1 Poison.'},
{id:'crown',icon:'♛',name:'Ninth Crown',text:'+1 maximum energy.'},
{id:'bread',icon:'▱',name:'Saltbread',text:'Heal 3 after every battle.'}];
export const POTIONS={heal:{name:'Red Salt',icon:'♥',text:'Heal 20 HP'},energy:{name:'Stormglass',icon:'ϟ',text:'Gain 2 energy'},strength:{name:'Coalwine',icon:'✦',text:'Gain 3 Strength'},block:{name:'Ironwater',icon:'⬡',text:'Gain 16 Block'},bomb:{name:'Fire Bell',icon:'◆',text:'Deal 20 to all enemies'}};
export const hasRelic=(s,id)=>s.relics.includes(id);
export function applyRelicHooks(s,hook){const p=s.player;if(hook==='combat'){if(hasRelic(s,'seal'))p.block+=8;if(hasRelic(s,'barb'))p.thorns=3;if(hasRelic(s,'ember'))p.strength=2;}if(hook==='victory'){if(hasRelic(s,'bread'))p.hp=Math.min(p.maxHP,p.hp+3);if(s.elite&&hasRelic(s,'heart'))p.hp=Math.min(p.maxHP,p.hp+12);}}
