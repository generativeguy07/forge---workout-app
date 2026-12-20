fetch('./plan.json').then(r=>r.json()).then(p=>{window.FORGE_PLAN=p;return import('./main.js')}).catch(()=>{});
