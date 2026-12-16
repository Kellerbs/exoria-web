var f=document.getElementById("f"),fm=document.getElementById("fm");
if(f){f.addEventListener("submit",function(e){e.preventDefault();
var d=new FormData(f),L=[["In-game name","ign"],["Player tag","tag"],["Rank","rank"],["Age","age"],["Continent","cont"],["Weekly availability","av"],["Short intro","intro"]];
var b=L.map(function(x){return x[0]+": "+d.get(x[1])}).join("\n");
var a=document.createElement("a");
a.href="mailto:ExoriaPrimeEsports@gmail.com?subject="+encodeURIComponent("Exoria player application")+"&body="+encodeURIComponent(b);
a.click();
fm.textContent=tr("Your email app should open with your application ready to send. If it doesn’t, email us at ExoriaPrimeEsports@gmail.com.");});}

(function(){
var D={"__title":"Exoria Esports | Wo Potenzial zu Gold wird",
"__desc":"Exoria ist eine Brawl-Stars-Esports-Organisation. Tritt unserer Community bei, lerne das Team kennen und bewirb dich.",
"Matches":"Spiele","FAQ":"FAQ","Join us":"Mitmachen","Join our Discord":"Tritt unserem Discord bei",
"Where potential becomes gold.":"Wo Potenzial zu Gold wird.",
"Exoria is a Swiss-founded Brawl Stars esports organisation by Kellerbs. We strive to become the best and achieve glory. Built by players, for players.":"Exoria ist eine in der Schweiz gegründete Brawl-Stars-Esports-Organisation von Kellerbs. Wir streben danach, die Besten zu werden und Ruhm zu erreichen. Von Spielern, für Spieler.",
"Meet the team":"Lerne das Team kennen","Next official match: Soon":"Nächstes offizielles Match: Bald","Dates are announced on Discord first.":"Termine geben wir zuerst auf Discord bekannt.",
"The team":"Das Team","Our main roster. Three players working toward the highest level we can reach together.":"Unser Hauptkader. Drei Spieler, die gemeinsam das höchste Niveau anstreben.",
"Academy":"Akademie","Developing talent. Future main-roster candidates.":"Talentförderung. Künftige Kandidaten für den Hauptkader.",
"Staff":"Staff","The people who build and run Exoria.":"Die Menschen, die Exoria aufbauen und leiten.",
"Player":"Spieler","Flex":"Flex","Aggro":"Aggro","Filler":"Filler",
"Founder and owner":"Gründer und Eigentümer","Coach and manager":"Coach und Manager","Analyst":"Analyst","CEO":"CEO","Founder":"Gründer",
"Sweden":"Schweden","Austria":"Österreich","Ukraine":"Ukraine","Germany":"Deutschland","France":"Frankreich","Spain":"Spanien","Kosovo":"Kosovo","Greece":"Griechenland",
"From Singapore, based in Switzerland":"Aus Singapur, lebt in der Schweiz","Germany / France":"Deutschland / Frankreich",
"Exoria is built around the people who cheer us on. Come chat, watch and grow with us.":"Exoria lebt von den Menschen, die uns anfeuern. Chatte, schau zu und wachse mit uns.",
"Join the Exoria community":"Werde Teil der Exoria-Community","Talk with the team, get announcements first and be there for our first official matches.":"Sprich mit dem Team, erfahre Neuigkeiten zuerst und sei bei unseren ersten offiziellen Matches dabei.",
"Follow us":"Folge uns","Highlights and streams: Soon":"Highlights und Streams: Bald","News":"Neuigkeiten","News and roadmap":"Neuigkeiten und Fahrplan","Done":"Erledigt","Next":"Als Nächstes","1 Nov 2026":"1. Nov. 2026","Exoria is founded.":"Exoria wird gegründet.","First official matches.":"Erste offizielle Matches.","First merch collection.":"Erste Merch-Kollektion.","Two to three partners confirmed.":"Zwei bis drei Partner bestätigt.","Soon":"Bald",
"Our first official fixtures will appear here as soon as they are confirmed.":"Unsere ersten offiziellen Spiele erscheinen hier, sobald sie bestätigt sind.","Date TBA":"Datum folgt","First official match":"Erstes offizielles Match","Opponent and tournament to be announced":"Gegner und Turnier werden noch bekannt gegeben","Upcoming":"Bevorstehend","Current":"Aktuell","Scrim season":"Scrim-Saison","Official records will be published after matches are confirmed":"Offizielle Ergebnisse werden veröffentlicht, sobald Matches bestätigt sind","In progress":"Laufend","Winning":"Siegreich",
"Our first collection is in design and will ship across Europe when our Shopify store opens. Choose anything you’d wear and we’ll email you when it drops.":"Unsere erste Kollektion ist in Arbeit und wird in ganz Europa versendet, sobald unser Shopify-Shop öffnet. Wähle, was du tragen würdest, und wir melden uns per E-Mail, sobald es erscheint.",
"Pro jersey":"Pro-Trikot","Black match jersey with a gold crest on the chest.":"Schwarzes Match-Trikot mit goldenem Wappen auf der Brust.","Crest hoodie":"Wappen-Hoodie","Heavyweight black hoodie with a large gold crest.":"Schwerer schwarzer Hoodie mit großem goldenem Wappen.","Crest tee":"Wappen-T-Shirt","Charcoal cotton tee with a small gold crest.":"Anthrazitfarbenes Baumwoll-Shirt mit kleinem goldenem Wappen.","Bronze cap":"Bronze-Cap","Adjustable cap with an embroidered gold crest.":"Verstellbare Cap mit gesticktem goldenem Wappen.","Finger sleeves":"Fingerhüllen","Breathable black sleeves for sweat-free, smooth swipes.":"Atmungsaktive schwarze Hüllen für schweißfreies, flüssiges Wischen.","Sticker pack":"Sticker-Set","Six gold crest stickers for your gear and setup.":"Sechs goldene Wappen-Sticker für dein Equipment und Setup.","Notify me":"Benachrichtige mich",
"Play for Exoria":"Spiele für Exoria","Tell us about yourself. The button below opens an email in your own email app, so you can check it before you send it. Applicants under 18 need a parent or guardian’s permission.":"Erzähl uns von dir. Der Button unten öffnet eine E-Mail in deiner eigenen E-Mail-App, damit du sie vor dem Senden prüfen kannst. Bewerber unter 18 brauchen die Erlaubnis eines Elternteils oder Erziehungsberechtigten.",
"In-game name":"Ingame-Name","Player tag":"Spieler-Tag","Rank":"Rang","Age":"Alter","Continent":"Kontinent","Choose one":"Bitte wählen","Europe":"Europa","Asia":"Asien","North America":"Nordamerika","South America":"Südamerika","Africa":"Afrika","Oceania":"Ozeanien","Weekly availability":"Wöchentliche Verfügbarkeit","Short intro":"Kurze Vorstellung","For example, Masters":"Zum Beispiel Masters","For example, 15 hours, evenings":"Zum Beispiel 15 Stunden, abends",
"I’m 18 or older, or a parent or guardian has agreed to my application. I have read the":"Ich bin mindestens 18 Jahre alt oder ein Elternteil bzw. Erziehungsberechtigter hat meiner Bewerbung zugestimmt. Ich habe die","privacy policy":"Datenschutzerklärung",". ":" gelesen. ","Prepare my application":"Bewerbung vorbereiten",
"Your email app should open with your application ready to send. If it doesn’t, email us at ExoriaPrimeEsports@gmail.com.":"Deine E-Mail-App sollte sich mit deiner fertigen Bewerbung öffnen. Falls nicht, schreib uns an ExoriaPrimeEsports@gmail.com.",
"Partner with us":"Werde Partner","We expect to confirm two to three partners soon. Here is what we can offer.":"Wir erwarten, bald zwei bis drei Partner zu bestätigen. Das können wir bieten.","Social reach":"Social-Media-Reichweite","Features across our YouTube, Instagram, X and TikTok.":"Präsenz auf unserem YouTube, Instagram, X und TikTok.","Stream viewers":"Stream-Zuschauer","Your brand in front of our live audience on match days.":"Deine Marke vor unserem Live-Publikum an Spieltagen.","Event visibility":"Sichtbarkeit bei Events","Presence at the tournaments and events we play.":"Präsenz bei den Turnieren und Events, an denen wir teilnehmen.","Get in touch":"Kontakt aufnehmen",
"Privacy and security":"Datenschutz und Sicherheit","Last updated 16 December 2026.":"Zuletzt aktualisiert am 16. Dezember 2026.",
"Who we are":"Wer wir sind","Exoria is an esports team and is not yet a registered organisation. Contact us at ExoriaPrimeEsports@gmail.com.":"Exoria ist ein Esports-Team und noch keine eingetragene Organisation. Kontakt: ExoriaPrimeEsports@gmail.com.",
"What this website collects":"Was diese Website erfasst","Nothing automatically. There are no cookies, analytics, ads, embedded videos, external fonts or external scripts.":"Automatisch nichts. Es gibt keine Cookies, Analysen, Werbung, eingebetteten Videos, externen Schriftarten oder externen Skripte.",
"Applications":"Bewerbungen","The application form sends nothing to a server. It opens an email in your own email app, and you decide whether to send it. If you do, we use your details only to assess your application and reply to you, and we delete unsuccessful applications within 6 months. Applicants under 18 need a parent or guardian’s permission.":"Das Bewerbungsformular sendet nichts an einen Server. Es öffnet eine E-Mail in deiner eigenen E-Mail-App, und du entscheidest, ob du sie abschickst. Wenn ja, nutzen wir deine Angaben nur, um deine Bewerbung zu prüfen und dir zu antworten, und wir löschen erfolglose Bewerbungen innerhalb von 6 Monaten. Bewerber unter 18 brauchen die Erlaubnis eines Elternteils oder Erziehungsberechtigten.",
"Our players":"Unsere Spieler","Our players are under 18, so we show only handles, countries and avatars. We never publish their real names, photos or exact locations. Please don’t ask for them on our channels.":"Unsere Spieler sind unter 18, deshalb zeigen wir nur Spielernamen, Länder und Profilbilder. Wir veröffentlichen nie ihre echten Namen, Fotos oder genauen Standorte. Bitte frage auf unseren Kanälen nicht danach.",
"Your rights":"Deine Rechte","You can ask us to show, correct or delete your information at any time by email. If you live in the EU, the EEA, Switzerland or the UK, you can also complain to your local data protection authority.":"Du kannst uns jederzeit per E-Mail bitten, deine Daten anzuzeigen, zu berichtigen oder zu löschen. Wenn du in der EU, im EWR, in der Schweiz oder im Vereinigten Königreich lebst, kannst du dich außerdem bei deiner örtlichen Datenschutzbehörde beschweren.",
"Other websites":"Andere Websites","Discord, YouTube, Instagram, X, TikTok and Shopify have their own privacy policies, which we don’t control.":"Discord, YouTube, Instagram, X, TikTok und Shopify haben eigene Datenschutzerklärungen, auf die wir keinen Einfluss haben.",
"Security":"Sicherheit","This site has no logins, database or payments. When our store opens, payments will be handled by secure checkout. Exoria staff will never ask for your password or payment details, and real announcements only come from the channels linked on this page. If someone pretends to be Exoria elsewhere, tell us.":"Diese Website hat weder Logins noch Datenbank oder Zahlungen. Wenn unser Shop öffnet, laufen Zahlungen über einen sicheren Checkout. Das Exoria-Team fragt nie nach deinem Passwort oder deinen Zahlungsdaten, und echte Ankündigungen kommen nur über die auf dieser Seite verlinkten Kanäle. Wenn sich jemand anderswo als Exoria ausgibt, sag uns Bescheid.",
"© 2026 Exoria Esports. Brawl Stars is a trademark of Supercell. Exoria Esports is not affiliated with or endorsed by Supercell.":"© 2026 Exoria Esports. Brawl Stars ist eine Marke von Supercell. Exoria Esports ist weder mit Supercell verbunden noch von Supercell unterstützt.",
"Announcements first on our own channels":"Neuigkeiten zuerst auf unseren eigenen Kanälen","No real names or photos of our players":"Keine echten Namen oder Fotos unserer Spieler","No cookies and no tracking":"Keine Cookies und kein Tracking","Guardian permission for under-18 applicants":"Zustimmung der Eltern bei Bewerbern unter 18","Founded":"Gegründet","Players and academy":"Spieler und Akademie","Our story":"Unsere Geschichte","Team":"Team","Community":"Community","Merch":"Merch","Staff":"Staff","Academy":"Akademie",
"Frequently asked questions":"Häufig gestellte Fragen","Quick answers for players, supporters and partners.":"Kurze Antworten für Spieler, Fans und Partner.",
"How can I apply to Exoria?":"Wie kann ich mich bei Exoria bewerben?","Complete the player application form. It prepares an email in your own email app so you can review it before sending. Applicants under 18 need guardian permission.":"Fülle das Spielerbewerbungsformular aus. Es erstellt eine E-Mail in deiner eigenen E-Mail-App, damit du sie vor dem Senden prüfen kannst. Bewerber unter 18 brauchen die Zustimmung eines Erziehungsberechtigten.",
"Can under-18 players join?":"Können Spieler unter 18 beitreten?","Applications are considered with guardian permission. Exoria only publishes player handles, countries and approved avatars—not private identities or exact locations.":"Bewerbungen werden mit Zustimmung eines Erziehungsberechtigten geprüft. Exoria veröffentlicht nur Spielernamen, Länder und freigegebene Profilbilder – keine privaten Identitäten oder genauen Standorte.",
"Where are match announcements published?":"Wo werden Match-Ankündigungen veröffentlicht?","Match dates and updates are announced on Exoria Discord first, with verified results and fixtures added to this website afterwards.":"Match-Termine und Neuigkeiten werden zuerst auf dem Exoria-Discord angekündigt. Danach werden bestätigte Ergebnisse und Spiele auf dieser Website ergänzt.",
"When will the merch store open?":"Wann öffnet der Merch-Shop?","The first collection is in design. Use the Notify me buttons to prepare an email for the launch update; no payment or checkout is available on this website yet.":"Die erste Kollektion befindet sich in der Entwicklung. Verwende die Buttons „Benachrichtige mich“, um eine E-Mail für die Startmeldung vorzubereiten. Auf dieser Website gibt es noch keinen Zahlungsvorgang oder Checkout.",
"How can a brand partner with Exoria?":"Wie kann eine Marke Partner von Exoria werden?","Email Exoria with your brand, campaign goals and proposed budget. Partnership enquiries can include social reach, match-day visibility and event presence.":"Schreibe Exoria mit deiner Marke, deinen Kampagnenzielen und deinem vorgeschlagenen Budget. Partnerschaften können Social-Media-Reichweite, Sichtbarkeit an Spieltagen und Präsenz bei Events umfassen."};
var cur="en",M=new Map(),lg=document.getElementById("lg"),T0=document.title,MD0=document.querySelector('meta[name="description"]'),OG0=document.querySelector('meta[property="og:title"]'),OGD0=document.querySelector('meta[property="og:description"]'),TW0=document.querySelector('meta[name="twitter:title"]'),TWD0=document.querySelector('meta[name="twitter:description"]');
window.tr=function(s){return cur==="de"&&D[s]||s};
function set(l){cur=l;document.documentElement.lang=l;if(fm)fm.textContent="";
var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,L=[];
while(n=w.nextNode())L.push(n);
L.forEach(function(n){var p=n.parentNode;if(!p||p.tagName==="SCRIPT"||p.id==="lg"||p.tagName==="text"||p.closest("svg"))return;
var o=M.get(n);if(o===undefined){o=n.nodeValue;M.set(n,o)}
var t=o.replace(/\s+/g," ").trim();if(!t)return;
if(l==="en"){n.nodeValue=o;return}
var r=D[t]||(t.indexOf("Favourite brawler: ")===0?"Lieblingsbrawler: "+t.slice(19):t);
n.nodeValue=o.match(/^\s*/)[0]+r+o.match(/\s*$/)[0]});
document.querySelectorAll("[placeholder]").forEach(function(e){if(!e.dataset.en)e.dataset.en=e.placeholder;e.placeholder=l==="de"&&D[e.dataset.en]||e.dataset.en});
document.title=l==="de"?D.__title:T0;
if(MD0)MD0.content=l==="de"?D.__desc:MD0.dataset.en||MD0.content;
if(OG0)OG0.content=l==="de"?D.__title:OG0.dataset.en||OG0.content;
if(OGD0)OGD0.content=l==="de"?D.__desc:OGD0.dataset.en||OGD0.content;
if(TW0)TW0.content=l==="de"?D.__title:TW0.dataset.en||TW0.content;
if(TWD0)TWD0.content=l==="de"?D.__desc:TWD0.dataset.en||TWD0.content;
lg.textContent=l==="de"?"English":"Deutsch";
lg.setAttribute("aria-label",l==="de"?"Switch language to English":"Switch language to German");
lg.setAttribute("aria-pressed",l==="de"?"true":"false");
try{localStorage.setItem("xl",l)}catch(e){}}
lg.onclick=function(){set(cur==="de"?"en":"de")};
if(MD0&&!MD0.dataset.en)MD0.dataset.en=MD0.content;
if(OG0&&!OG0.dataset.en)OG0.dataset.en=OG0.content;
if(OGD0&&!OGD0.dataset.en)OGD0.dataset.en=OGD0.content;
if(TW0&&!TW0.dataset.en)TW0.dataset.en=TW0.content;
if(TWD0&&!TWD0.dataset.en)TWD0.dataset.en=TWD0.content;
var s="en";try{s=localStorage.getItem("xl")||"en"}catch(e){}
var q=/[?&]lang=(de|en)\b/.exec(location.search);if(q)s=q[1];
if(s==="de")set("de");
else{lg.setAttribute("aria-label","Switch language to German");lg.setAttribute("aria-pressed","false")}
})();

(function(){
if(!("IntersectionObserver" in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
document.documentElement.classList.add("motion-ready");
var items=document.querySelectorAll(".pl,.st,.it,.pn,.rows li,.faq details");
items.forEach(function(item){item.setAttribute("data-reveal","")});
var motion=new IntersectionObserver(function(entries){
entries.forEach(function(entry){
if(entry.isIntersecting){entry.target.classList.add("is-visible");motion.unobserve(entry.target)}
});
},{threshold:.12,rootMargin:"0px 0px -8% 0px"});
items.forEach(function(item){motion.observe(item)});
})();
