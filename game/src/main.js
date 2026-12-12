import {createRun} from './run.js';
import {renderHUD,renderCombat} from './render.js';
import * as screens from './screens.js';
import {bindInput} from './input.js';
import {applyShotMode} from './shots.js';
import {sound,audioState} from './audio.js';
const params=new URLSearchParams(location.search);let state=createRun(Number(params.get('seed'))||7);applyShotMode(state,params.get('shot'));
function render(){const routes={title:screens.renderTitle,combat:renderCombat,map:screens.renderMapScreen,reward:screens.renderReward,rest:screens.renderRest,shop:screens.renderShop,event:screens.renderEvent,treasure:screens.renderTreasure,victory:screens.renderVictory,defeat:screens.renderDefeat};const oldEvents=state.events.splice(0);state.events=oldEvents;document.getElementById('app').innerHTML=(state.screen==='title'?'':renderHUD(state))+(routes[state.screen]||screens.renderTitle)(state)+(state.overlay?(state.overlay==='map'?`<div class="map-overlay">${screens.renderMapScreen(state)}</div>`:screens.renderDeckViewer(state)):'');for(const event of oldEvents)sound(event.kind);state.events=[];}
bindInput(()=>state,s=>state=s,render);globalThis.ashfall={get state(){return state;},render,audioState};render();
