// Igre u jednom ekranu: polja se rastegnu ili smanje na visinu okvira. Koriste solo.html i igra2.html (igra.html se ne mijenja).
// Pravila važe u okviru igra.html kad <body> ima klase:
//   u    = igra iz Slagalice je u toku,  o = prikaz rješenja te igre,  asoc = asocijacija
export const UKLOPI = `
  /* točenje piva crta čašu u prostoru koji ostane; okvir nikad niži od 300 px (npr. telefon položen), jer bi
     čaša bila visoka 0 px, a natoci-pivo.html tada zamrzne stranicu */
  #pivoOkvir{min-height:300px}
  body.u main{box-sizing:border-box;min-height:100vh;display:flex;flex-direction:column;padding:8px 10px!important}
  body.u #sadrzaj{flex:1 1 auto;display:flex;flex-direction:column;padding:10px 12px}
  body.u .info{margin-bottom:5px}
  body.u .traka-vremena{height:6px;flex:none}
  body.u .pitanje-tekst{font-size:clamp(14px,3.6vh,1.1rem);line-height:1.2;margin:7px 0 3px}
  body.u .sl{flex:1 1 auto;display:flex;flex-direction:column}
  body.u .sl>p.sivo{font-size:clamp(11px,2.6vh,.8rem);line-height:1.25;margin:0 0 7px} /* uputa iznad igre: na niskom ekranu ne veća od obične */
  body.u .sl-p{padding-top:2px;padding-bottom:2px;line-height:1.1}
  body.u .as2{flex:1 1 auto;display:flex;flex-direction:column;gap:min(7px,1.1vh)}
  body.u .as2-g{flex:5 1 0;grid-auto-rows:minmax(min(25px,4vh),1fr);gap:min(5px,.8vh) 8px}
  /* krupna slova ili nizak ekran: slova u poljima se smanje (vh) tek kad tabla inače ne bi stala;
     ne ispod 11 px (otvorena tastatura smanji okvir, a s njim i vh) */
  body.u .as2-g .sl-p,body.u .as2-g .rj{min-height:0;font-size:clamp(11px,2.9vh,1rem)}
  body.u .as2-k{flex:1 1 0;margin:0;min-height:min(32px,5.5vh);max-height:56px}
  body.u .as2-k .sl-p{min-height:0;font-size:clamp(12px,3.3vh,1.1rem)}
  body.u .as-cilj{display:none} /* isto piše u polju za upis */
  body.u.asoc .pitanje-tekst{display:none}
  body.u.asoc .sl>p.sivo{margin-top:7px!important}
  body.u .sl:has(.as-lock)>p.sivo,body.u .sl:has(.as-info)>p.sivo{display:none}
  body.u .as-lock,body.u .as-info{margin-top:7px}
  /* uvijek na dnu vidljivog dijela: tastatura (i traka s ključem i karticom iznad nje) ne može ga prekriti */
  body.u .as-forma{position:sticky;bottom:0;z-index:5;margin:7px -12px -10px;padding:0 12px 10px;background:#123826}
  body.u .as-forma input{padding:min(9px,1.5vh) 12px}
  body.u .as-lock,body.u .as-info{padding:6px;margin-bottom:6px;font-size:.9rem}
  body.u .sp{flex:1 1 auto;margin:0}
  body.u .sp>div{gap:min(6px,.9vh);align-content:stretch;grid-auto-rows:minmax(min(32px,5.6vh),1fr)}
  body.u .sp button{min-height:0;max-height:64px;height:100%;align-self:center}
  body.u .sp .sl-p{font-size:clamp(11px,min(4.6vw,2.6vh),1.02rem)}
  body.u .sp small{margin-top:0;font-size:.68rem}
  body.u .sl-legenda{display:none}
  body.u .sl>p.centar{margin:6px 0 0;font-size:.9rem}
  body.u .sef{--sef-p:clamp(16px,min(calc((100vw - 150px)/4),calc((100vh - 9rem - 148px)/6 - 9px)),58px);gap:3px;padding:6px;margin:0 0 8px;flex:1 1 auto;align-content:space-evenly}
  body.u .sef-red{padding-top:2px;padding-bottom:2px}
  body.u .sef-l{grid-template-columns:repeat(2,12px);gap:4px}
  body.u .sef-l i{width:12px;height:12px}
  body.u .sef-paleta{margin-bottom:8px}
  body.u .sef-paleta button{height:clamp(32px,7vh,44px)}
  body.u #sefProbaj,body.u #mbSalji{padding:min(11px,1.7vh) 11px;flex:none}
  body.u .mb-cilj-k{margin:2px 0 8px}
  body.u .mb-cilj{font-size:clamp(min(2rem,6vh),7.5vh,3.4rem)}
  body.u .mb-izraz{font-size:min(1.5rem,4.4vh);min-height:1.3em}
  body.u .mb-brojevi{flex:3 1 0;grid-auto-rows:minmax(38px,1fr);max-height:max(150px,25vh)}
  body.u .mb-brojevi button{height:auto;font-size:min(1.7rem,5vh)}
  body.u .mb-op{flex:2.4 1 0;grid-auto-rows:minmax(34px,1fr);max-height:max(118px,19vh);margin-bottom:8px}
  body.u .mb-op button{height:auto;font-size:min(1.4rem,4vh)}
  body.u .mb .sl-ekran{padding:6px 12px;margin-bottom:8px}
  body.o main{padding-top:10px!important}
  body.o header{margin-bottom:8px}
  body.o #sadrzaj{padding:12px 14px}
  body.o .pitanje-tekst{font-size:1.1rem;margin:8px 0}
  body.o .rezultat{font-size:2.2rem;margin:4px 0}
  body.o .sef-red.prazan{display:none}
  body.o .sef{--sef-p:28px;gap:2px;padding:4px}
  body.o .sef-red{padding:1px 4px}
  body.o .sef-sifra span{width:46px;height:46px;font-size:30px}
  body.o p{margin:6px 0}`;
