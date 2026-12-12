import {mkdirSync,cpSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {buildDossier,DossierError} from './vendor/makefun-game.ts';
const output=resolve(process.env.MAKEFUN_OUTPUT_DIR||'/output');
try{mkdirSync(output,{recursive:true});cpSync('game',resolve(output,'game'),{recursive:true});cpSync('screenshots',resolve(output,'screenshots'),{recursive:true});const dossier=buildDossier(output,{text_max_bytes:163840,screenshots:{max:4,max_bytes:262144},game_max_files:993,game_max_bytes:50331648,game_path_max_bytes:1000});writeFileSync(resolve(output,'dossier.json'),dossier);console.log(`dossier.json: ${dossier.length} bytes`);}catch(error){if(error instanceof DossierError){console.error(error.message);process.exit(1);}throw error;}
