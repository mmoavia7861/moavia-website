import {rmSync,readdirSync} from 'node:fs';import {join} from 'node:path';
const dist=join(process.cwd(),'dist');let removed=0;
const walk=d=>{for(const e of readdirSync(d,{withFileTypes:true})){const f=join(d,e.name);if(e.isDirectory())walk(f);else if(e.name.endsWith('.map')){rmSync(f);removed++;}}};
walk(dist);
// 2.4MB AI-studio PNG is only referenced by dead Founder/Admin code, never rendered publicly.
rmSync(join(dist,'assets/aistudio/ChatGPT_Image_Apr_12__2026__04_13_21_PM_7c49c572.png'),{force:true});
console.log('Cleaned dist: removed '+removed+' sourcemaps + unused 2.4MB PNG.');
