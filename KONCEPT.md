# Kolkretsloppet

**Mål:** en sak – att kolatomen cirkulerar. Barnet följer en kolatom från luften genom växt, djur,
mark och hav tillbaka, och ser att samma kolatom är i maten, i andningen och i bensinen.

**Målgrupp:** kemi åk 7–9.

**Kärnmekanik:** bild + fråga + tre kort. Bilden är antingen kolatomen med sina fyra bindningar,
diamantens bygge, en eld med koldioxid, en cell – eller kretsloppsringen där den nod kolet befinner
sig pulserar. Ett tryck väljer svar; rätt svar ger en förklaring som sägs högt, fel svar kostar
ingenting och efter två fel pulserar rätt kort.

**Session:** 15 uppgifter i tre nivåer (kolatomens egenskaper, kretsloppet i naturen, kolet i
samhället och kroppen), cirka 5 minuter. Stjärna bara när första svaret är rätt.

**Belöning:** "★ 15 av 15" och en rad barnet kan berätta: kolet försvinner aldrig, det byter plats.

**Lgr22 (kemi åk 7–9):** "Kolatomens egenskaper och kretslopp i naturen, i samhället och i
människokroppen." (KE.7-9.1.5)

**Varför iPad:** en bild, tre stora kort, inget att scrolla, ingen text att läsa utöver frågan som
också läses upp.

## Testplan (mätbara krav)
- Spelbart med bara fingrar: alla kort ≥ 44 px, hela sessionen med touch-events.
- 0 px scroll i 1024×768, 768×1024, 390×844, 1440×900.
- Alla 15 repliker har mp3 (röst omni, attribution i appen), 0 speechSynthesis.
- Rätt svar finns alltid, fel ger ny chans, efter två fel pulserar rätt kort.
- Kottens hörn tomt i alla tre storlekar, alla skärmar.
- Kortbild 1200×900 från ett spelmoment.

## Validering (annan agent)
Go: mekaniken är igenkänd och snabb, kunskapskravet är ett riktigt förhörskrav, och risken är låg
eftersom appen är statisk HTML/SVG utan fysik. Invändning som togs om hand: kretsloppsbilden måste
markera *var* kolet är, annars blir den bara dekoration – därför pulserar en nod per fråga.
