const fs=require('fs'),vm=require('vm');
const ctx={console};vm.createContext(ctx);
let src='var P={}, E=[], ARTICLES={}, CONTRACTS={}, FINANCE={}, SITES={}, BANNER_SVG={};';
const files=['titles','world','around','births','wcw','wwf','uswa','pp','ajpw','njpw','cmll','asw','twa','fmw','gwf','history','fin_archive','earnings','apuestas','tournaments','ratings','draw_notes','draws','rankings'];
for(const f of files){src+='\n;'+fs.readFileSync('/home/user/tnmworld/data/'+f+'.js','utf8').replace(/^(const|let) /gm,'var ');}
src+='\n;this.out={P,E,ARTICLES,FINANCE,CONTRACTS,RATINGS,TICKER,WORLD_DATE,TEAMS,HIST,DRAWS,EARNINGS:typeof EARNINGS!=="undefined"?EARNINGS:null,RANKINGS:typeof RANKINGS!=="undefined"?RANKINGS:null,tvRatings:typeof tvRatings!=="undefined"?tvRatings:null,FRONT,TITLE_LEDGER,AROUND};';
vm.runInContext(src,ctx);
module.exports=ctx.out;
