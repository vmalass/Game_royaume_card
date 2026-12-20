const C=require('/home/user/game_royaume_card/core.js');const V=process.argv[2];
const K={bat:'Bâtiments militaires',tour:'Tours',aura:'Soutien (bonus aux cases voisines, en croix)',eco:'Économie',sort:'Sorts',destr:'Destruction : sorts qui frappent l\'armée ennemie au prochain combat (force qui suit l\'année)',demo:'Démolition : détruisent un de vos bâtiments (pas le château) contre un avantage',tome:'Tomes',ench:'Enchantements (sur le champion d\'un bâtiment militaire, cumulables jusqu\'à 5)'};
const KN={bat:'Militaire',eco:'Économie',aura:'Soutien',tour:'Défense',sort:'Sort',ench:'Enchantement',tome:'Tome',destr:'Destruction'};
const kof=c=>c.demo?'demo':c.kind;
const line=(c)=>{let o='- **'+c.name+'** : '+c.desc;const sk=c.unit&&C.SKILLS[c.unit];if(sk)o+=' *Compétence « '+sk.name+' » : '+sk.desc+'*';return o+'\n'};
const all=Object.values(C.CARDS);const base=all.filter(c=>!c.sig&&!c.leg);
let o='# Couronnes de Braise : liste des cartes (version '+V+')\n\n'+all.length+' cartes : '+base.length+' de base, '+all.filter(c=>c.sig).length+' exclusives aux armées rivales, '+all.filter(c=>c.leg).length+' légendaires. Les effets sont ceux du code du jeu. Le niveau d\'un bâtiment monte quand on pose la même carte dessus.\n';
for(const k of Object.keys(K)){const l=base.filter(c=>kof(c)===k);o+='\n## '+K[k]+' ('+l.length+')\n\n'+l.map(line).join('')}
o+='\n## Cartes exclusives (butin d\'une seule armée)\n';for(const r of C.RIVALS.concat([C.HORDE])){o+='\n### '+r.name+'\n\n'+r.sig.map(id=>{const c=C.CARDS[id];return line(c).replace('** : ','** ('+KN[c.kind]+') : ')}).join('')}
o+='\n## Cartes légendaires multicolores (1 au choix parmi 3 après un boss)\n\n'+C.LEGENDS.map(id=>{const c=C.CARDS[id];return line(c).replace('** : ','** ('+c.kinds.map(k=>KN[k]).join(' + ')+') : ')}).join('');
o+='\n## Boss (tous les 10 ans)\n\n'+C.BOSSES.map(b=>'- **'+b.name+'** (an '+b.year+', puis tous les 30 ans) : '+C.UNITS[b.boss].hp+' PV de base, accompagné de '+Object.keys(b.mix).map(t=>C.UNITS[t].name.toLowerCase()+'s').join(', ')+(b.necro?' ; ses troupes tombées peuvent se relever en squelettes':'')+'.\n').join('');
require('fs').writeFileSync('/mnt/project-files/couronnes-de-braise/liste-des-cartes.md',o); console.log(all.length);
