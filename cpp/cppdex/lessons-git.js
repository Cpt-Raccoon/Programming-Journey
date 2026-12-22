// Kurz Git a GitHub. Lekce jsou příkazy pro terminál, běží na serveru ve skutečném gitu.
// setup: připraví složku, check: vypíše výsledný stav, tests[0].out: jak má stav vypadat.
// Opravdový GitHub v testech nahrazuje složka ~/github s "holými" repozitáři.
const G_JA = `git config --global user.name "Tom"
git config --global user.email "tom@example.com"
uloz() { git add -A && git commit -qm "$1"; }
`;
const G_REPO = G_JA + `git init -q\n`;
// Pomocné funkce pro check
const G_CH = `
commitu() { echo "Commitů: $(git rev-list --count HEAD 2>/dev/null || echo 0)"; }
cisto() { if ! git rev-parse 2>/dev/null; then echo "Repozitář: není"; elif [ -z "$(git status --porcelain)" ]; then echo "Neuložené změny: žádné"; else echo "Neuložené změny: jsou"; fi; }
vetev() { echo "Větev: $(git branch --show-current 2>/dev/null)"; }
posledni() { echo "Poslední commit: $(git log -1 --format=%s 2>/dev/null)"; }
obsah() { if [ -f "$1" ]; then echo "$1: $(cat "$1")"; else echo "$1: není"; fi; }
je() { if [ -e "$1" ]; then echo "$1: je"; else echo "$1: není"; fi; }
`;
const COURSE_GIT = [
{
  id:'g1', title:'Příkazová řádka', icon:'⌨️', color:'#ff6b6b',
  desc:'Pohyb po složkách a práce se soubory. Bez toho se s gitem neobejdeš.',
  lessons:[
  { id:'g1l1', title:'Kde jsem a co tu je',
    theory:`<p>V <b>příkazové řádce</b> (terminálu) počítač ovládáš psaním. Jeden řádek je jeden příkaz.</p>
<pre>pwd                  # kde právě jsem
ls                   # co je v téhle složce
touch dopis.txt      # vytvoří prázdný soubor</pre>
<p>Text za <code>#</code> je poznámka, terminál ho přeskočí.</p>
<p><b>Jak to funguje tady:</b> příkazy napíšeš do editoru a spustíš je najednou. Každé spuštění začíná znovu ve stejné připravené složce. Nic tedy nemůžeš pokazit.</p>`,
    task:'Vypiš, kde jsi. Pak vytvoř prázdný soubor <b>poznamky.txt</b> a vypiš, co ve složce je.',
    starter:'pwd\n',
    solution:'pwd\ntouch poznamky.txt\nls\n',
    check:G_CH+'je poznamky.txt',
    tests:[{in:'',out:'poznamky.txt: je'}], must:['pwd','touch','\\bls\\b'],
    hint:'Tři řádky: pwd, touch poznamky.txt a ls.'},
  { id:'g1l2', title:'Složky: mkdir a cd',
    theory:`<p>Novou složku vytvoříš přes <code>mkdir</code> a přejdeš do ní přes <code>cd</code>:</p>
<pre>mkdir hudba      # vytvoří složku
cd hudba         # vejde do ní
cd ..            # vrátí se o úroveň výš</pre>
<p>Dvě tečky znamenají „složka nade mnou“. Jméno složky, ve které jsi, vidíš v terminálu před znakem <code>$</code>.</p>`,
    task:'Vytvoř složku <b>web</b>, vejdi do ní a vytvoř v ní soubor <b>index.html</b>. Pak se vrať zpátky a vedle složky web vytvoř složku <b>obrazky</b>.',
    starter:'mkdir web\n',
    solution:'mkdir web\ncd web\ntouch index.html\ncd ..\nmkdir obrazky\n',
    check:G_CH+'je web/index.html\nje obrazky',
    tests:[{in:'',out:'web/index.html: je\nobrazky: je'}], must:['cd\\s+web','cd\\s+\\.\\.'],
    hint:'Pořadí: mkdir web, cd web, touch index.html, cd .., mkdir obrazky.'},
  { id:'g1l3', title:'Zápis do souboru',
    theory:`<p><code>echo</code> vypíše text. Šipkou ho místo na obrazovku pošleš do souboru:</p>
<pre>echo "Ahoj" &gt; dopis.txt      # přepíše celý soubor
echo "Tome" &gt;&gt; dopis.txt     # připíše řádek na konec
cat dopis.txt                # ukáže obsah</pre>
<p><b>Pozor na rozdíl.</b> Jedna šipka starý obsah smaže. Dvě šipky ho nechají a přidají další řádek.</p>
<p>Na svém počítači budeš soubory psát v editoru. Tady nám stačí <code>echo</code>.</p>`,
    task:'Vytvoř soubor <b>nakup.txt</b> se dvěma řádky: <b>chleba</b> a <b>mléko</b>. Pak jeho obsah vypiš.',
    starter:'echo "chleba"\n',
    solution:'echo "chleba" > nakup.txt\necho "mléko" >> nakup.txt\ncat nakup.txt\n',
    check:'cat nakup.txt 2>/dev/null || echo "nakup.txt: není"',
    tests:[{in:'',out:'chleba\nmléko'}], must:['>>','cat\\s'],
    hint:'První řádek zapiš přes >, druhý přes >>. Nakonec cat nakup.txt.'},
  { id:'g1l4', title:'Kopírování, přesun a mazání',
    theory:`<pre>cp a.txt b.txt       # zkopíruje a.txt do b.txt
mv a.txt novy.txt    # přejmenuje
mv a.txt slozka/     # přesune do složky
rm a.txt             # smaže</pre>
<p><code>mv</code> umí obojí, přesun i přejmenování.</p>
<p><b>Pozor:</b> <code>rm</code> maže natrvalo, žádný koš tu není. Právě proto se hodí git. Co v něm máš uložené, to umíš vrátit.</p>`,
    task:'Ve složce je <b>navrh.txt</b>, <b>stary.txt</b> a složka <b>zaloha</b>. Zkopíruj návrh do <b>zaloha/navrh.txt</b>, pak <b>navrh.txt</b> přejmenuj na <b>hotovo.txt</b> a <b>stary.txt</b> smaž.',
    setup:'echo "můj plán" > navrh.txt\necho "nic" > stary.txt\nmkdir zaloha\n',
    starter:'ls\n',
    solution:'cp navrh.txt zaloha/navrh.txt\nmv navrh.txt hotovo.txt\nrm stary.txt\nls\n',
    check:G_CH+'obsah zaloha/navrh.txt\nobsah hotovo.txt\nje navrh.txt\nje stary.txt',
    tests:[{in:'',out:'zaloha/navrh.txt: můj plán\nhotovo.txt: můj plán\nnavrh.txt: není\nstary.txt: není'}], must:['\\bcp\\b','\\bmv\\b','\\brm\\b'],
    hint:'Kopírovat musíš dřív, než soubor přejmenuješ. Potom už navrh.txt neexistuje.'},
  ]
},
{
  id:'g2', title:'První repozitář', icon:'📦', color:'#ffa94d',
  desc:'Uložení verze projektu: init, status, add, commit a log.',
  lessons:[
  { id:'g2l1', title:'Představ se gitu',
    theory:`<p><b>Git</b> si pamatuje verze tvého projektu. Můžeš se vrátit k tomu, co fungovalo včera, a vidíš, co se kdy změnilo.</p>
<p><b>GitHub</b> je web, kam si tyhle verze ukládáš a sdílíš je s ostatními. Git tedy funguje i bez GitHubu.</p>
<p>Ke každé verzi git zapíše, kdo ji udělal. Proto se mu na začátku jednou představíš:</p>
<pre>git config --global user.name "Jana"
git config --global user.email "jana@example.com"</pre>
<p><code>--global</code> znamená „pro všechny projekty na tomhle počítači“. E-mail bývá ve verzích vidět, proto GitHub nabízí i skrytou adresu.</p>`,
    task:'Vypiš verzi gitu (<code>git --version</code>) a nastav jméno <b>Tom</b> a e-mail <b>tom@example.com</b>.',
    starter:'git --version\n',
    solution:'git --version\ngit config --global user.name "Tom"\ngit config --global user.email "tom@example.com"\n',
    check:'echo "Jméno: $(git config --global user.name)"\necho "E-mail: $(git config --global user.email)"',
    tests:[{in:'',out:'Jméno: Tom\nE-mail: tom@example.com'}], must:['--version'],
    hint:'Zkopíruj oba příkazy git config z teorie a změň hodnoty v uvozovkách.'},
  { id:'g2l2', title:'git init a git status',
    theory:`<p><b>Repozitář</b> (zkráceně repo) je složka, kterou git sleduje. Z obyčejné složky ho uděláš jedním příkazem:</p>
<pre>cd moje-hra
git init</pre>
<p>Git si v ní založí skrytou složku <code>.git</code> a do té ukládá historii. Nesahej do ní.</p>
<p>Tvůj nejdůležitější pomocník je <code>git status</code>. Řekne ti, co se děje, a často i poradí další příkaz. Když nevíš, napiš ho.</p>`,
    task:'Vytvoř složku <b>hra</b>, vejdi do ní, udělej z ní repozitář a podívej se na jeho stav.',
    setup:G_JA,
    starter:'mkdir hra\n',
    solution:'mkdir hra\ncd hra\ngit init\ngit status\n',
    check:'[ -d hra/.git ] && echo "hra: je repozitář" || echo "hra: není repozitář"\n[ -d .git ] && echo "prace: je repozitář" || echo "prace: není repozitář"',
    tests:[{in:'',out:'hra: je repozitář\nprace: není repozitář'}], must:['git\\s+status'],
    hint:'Nejdřív cd hra, teprve potom git init. Jinak bys sledoval špatnou složku.'},
  { id:'g2l3', title:'První commit',
    theory:`<p>Uložené verzi se říká <b>commit</b>. Vzniká ve dvou krocích, podobně jako když posíláš balík:</p>
<ol><li><code>git add</code> dá soubor do krabice,</li>
<li><code>git commit</code> krabici zalepí a popíše.</li></ol>
<pre>git add dopis.txt
git commit -m "Napsat dopis babičce"</pre>
<p>Text za <code>-m</code> je zpráva. Piš krátce, <b>co</b> se změnilo. Za měsíc podle ní poznáš, co hledáš. „Změny“ ti nepomůže, „Opravit přihlášení“ ano.</p>`,
    task:'Repozitář je připravený a je v něm soubor <b>hra.py</b>. Ulož ho do commitu se zprávou <b>Přidat hru</b>.',
    setup:G_REPO+'echo "print(\'Start\')" > hra.py\n',
    starter:'git status\n',
    solution:'git status\ngit add hra.py\ngit commit -m "Přidat hru"\ngit status\n',
    check:G_CH+'commitu\nposledni\ncisto',
    tests:[{in:'',out:'Commitů: 1\nPoslední commit: Přidat hru\nNeuložené změny: žádné'}], must:['git\\s+add','git\\s+commit'],
    hint:'git add hra.py a pak git commit -m "Přidat hru". Zpráva musí být v uvozovkách.'},
  { id:'g2l4', title:'Jen to, co chceš',
    theory:`<p>Proč má uložení dva kroky? Můžeš si vybrat, co do commitu patří.</p>
<p>Místu mezi složkou a commitem se říká <b>staging</b> (příprava):</p>
<pre>složka  --git add--&gt;  staging  --git commit--&gt;  historie</pre>
<pre>git add a.txt b.txt    # jen tyhle dva
git add .              # všechno v téhle složce</pre>
<p>Tečka je pohodlná, ale před ní se vždy podívej na <code>git status</code>. Snadno tak přibalíš i něco, co jsi nechtěl.</p>`,
    task:'Ve složce jsou <b>index.html</b>, <b>styl.css</b> a <b>napady.txt</b>. Do commitu <b>Přidat web</b> ulož jen první dva. Nápady nech neuložené.',
    setup:G_REPO+'echo "<h1>Ahoj</h1>" > index.html\necho "h1 { color: red }" > styl.css\necho "co dál" > napady.txt\n',
    starter:'git status\n',
    solution:'git status\ngit add index.html styl.css\ngit commit -m "Přidat web"\ngit status\n',
    check:G_CH+'commitu\nposledni\necho "V commitu: $(git ls-tree --name-only HEAD 2>/dev/null | tr \'\\n\' \' \')"\necho "Neuložené: $(git status --porcelain | cut -c4- | tr \'\\n\' \' \')"',
    tests:[{in:'',out:'Commitů: 1\nPoslední commit: Přidat web\nV commitu: index.html styl.css\nNeuložené: napady.txt'}],
    hint:'Tečku tu nepoužívej. Napiš oba soubory: git add index.html styl.css.'},
  { id:'g2l5', title:'Co se změnilo: diff a log',
    theory:`<p>Dva příkazy na prohlížení. Nic nemění, takže je zkoušej, kdy chceš:</p>
<pre>git diff             # co jsem změnil od posledního uložení
git log              # seznam commitů
git log --oneline    # totéž, každý na jednom řádku</pre>
<p>V <code>git diff</code> začíná smazaný řádek znakem <code>-</code> a přidaný znakem <code>+</code>.</p>
<p>Každý commit má svoje číslo, třeba <code>a3f91c2</code>. Říká se mu <b>hash</b> a je jedinečné.</p>`,
    task:'V repozitáři už jeden commit je a soubor <b>skore.txt</b> se od té doby změnil. Podívej se, co se změnilo, ulož to jako <b>Zvýšit skóre</b> a vypiš historii na jednotlivých řádcích.',
    setup:G_REPO+'echo "10" > skore.txt\nuloz "Založit skóre"\necho "25" > skore.txt\n',
    starter:'git diff\n',
    solution:'git diff\ngit add skore.txt\ngit commit -m "Zvýšit skóre"\ngit log --oneline\n',
    check:G_CH+'git log --format=%s\ncisto',
    tests:[{in:'',out:'Zvýšit skóre\nZaložit skóre\nNeuložené změny: žádné'}], must:['git\\s+diff','git\\s+log\\s+--oneline'],
    hint:'Změněný soubor musíš znovu přidat přes git add. Pak commit a git log --oneline.'},
  { id:'g2l6', title:'Co git ukládat nemá: .gitignore',
    theory:`<p>Některé soubory do historie nepatří: hesla, dočasné soubory nebo velká data. Vypiš je do souboru <code>.gitignore</code>:</p>
<pre>heslo.txt        # jeden konkrétní soubor
*.log            # všechno, co končí na .log
__pycache__/     # celá složka</pre>
<p>Git je pak přestane nabízet. Samotný <code>.gitignore</code> ale do commitu <b>patří</b>.</p>
<p><b>Důležité:</b> přidej ho dřív než první commit. Heslo, které se už jednou uložilo, zůstane v historii, i když ho pak smažeš.</p>`,
    task:'Ve složce je <b>app.py</b>, <b>heslo.txt</b> a <b>chyby.log</b>. Vytvoř <b>.gitignore</b>, který vynechá heslo a všechny soubory <b>.log</b>. Zbytek ulož přes <code>git add .</code> do commitu <b>Začátek</b>.',
    setup:G_REPO+'echo "print(1)" > app.py\necho "tajne123" > heslo.txt\necho "chyba" > chyby.log\n',
    starter:'git status\n',
    solution:'echo "heslo.txt" > .gitignore\necho "*.log" >> .gitignore\ngit status\ngit add .\ngit commit -m "Začátek"\n',
    check:G_CH+'echo "V commitu: $(git ls-tree --name-only HEAD 2>/dev/null | tr \'\\n\' \' \')"\ntouch dalsi.log\ngit check-ignore -q dalsi.log && echo "Nové .log: ignorované" || echo "Nové .log: sledované"\nje heslo.txt',
    tests:[{in:'',out:'V commitu: .gitignore app.py\nNové .log: ignorované\nheslo.txt: je'}], must:['\\.gitignore','git\\s+add\\s+(\\.|-A)'],
    hint:'První řádek zapiš přes >, druhý přes >>. Hvězdičku dej do uvozovek: echo "*.log" >> .gitignore.'},
  { id:'g2p1', title:'Projekt: Repo s README', project:true,
    theory:`<p>🏁 <b>Projekt.</b> Založíš repozitář úplně od začátku, tak jak to budeš dělat u svých projektů.</p>
<p>Každý dobrý projekt má soubor <code>README.md</code>. GitHub ho ukáže hned na hlavní stránce. Píše se v <b>Markdownu</b>:</p>
<pre># Velký nadpis
## Menší nadpis
Obyčejný text, **tučně**.
- položka seznamu</pre>`,
    task:`Založ složku <b>kalkulacka</b> a v ní repozitář. Udělej <b>tři</b> commity, v tomhle pořadí:
<ol><li><code>README.md</code> s jediným řádkem <b># Kalkulačka</b>, zpráva <b>Přidat README</b>,</li>
<li><code>main.py</code> s řádkem <b>print(1 + 1)</b>, zpráva <b>Přidat program</b>,</li>
<li>do README připiš řádek <b>Spuštění: python main.py</b>, zpráva <b>Popsat spuštění</b>.</li></ol>`,
    setup:G_JA,
    starter:'mkdir kalkulacka\n',
    solution:'mkdir kalkulacka\ncd kalkulacka\ngit init\necho "# Kalkulačka" > README.md\ngit add README.md\ngit commit -m "Přidat README"\necho "print(1 + 1)" > main.py\ngit add main.py\ngit commit -m "Přidat program"\necho "Spuštění: python main.py" >> README.md\ngit add README.md\ngit commit -m "Popsat spuštění"\ngit log --oneline\n',
    check:G_CH+'cd kalkulacka 2>/dev/null || { echo "Složka kalkulacka: není"; exit; }\n[ -d .git ] || { echo "Repozitář: není"; exit; }\ngit log --reverse --format=%s\necho "---"\ncat README.md\ncat main.py\ncisto',
    tests:[{in:'',out:'Přidat README\nPřidat program\nPopsat spuštění\n---\n# Kalkulačka\nSpuštění: python main.py\nprint(1 + 1)\nNeuložené změny: žádné'}],
    hint:'Třikrát se opakuje totéž: změň soubor, git add, git commit -m. U druhého řádku v README použij >>.'},
  ]
},
{
  id:'g3', title:'Vracení změn', icon:'⏪', color:'#ffd43b',
  desc:'Zahození úprav, oprava commitu a návrat ke starší verzi.',
  lessons:[
  { id:'g3l1', title:'Zahodit úpravy: restore',
    theory:`<p>Něco jsi pokazil a ještě jsi to neuložil? Soubor vrátíš do podoby z posledního commitu:</p>
<pre>git restore hra.py</pre>
<p>Funguje to i na soubor, který jsi omylem <b>smazal</b>.</p>
<p><b>Pozor:</b> neuložené úpravy tím zmizí natrvalo. Nejdřív se proto podívej přes <code>git diff</code>, jestli o ně opravdu nestojíš.</p>`,
    task:'Soubor <b>hra.py</b> někdo rozbil a <b>data.txt</b> omylem smazal. Podívej se na stav a oba soubory vrať.',
    setup:G_REPO+'echo "print(\'funguje\')" > hra.py\necho "100" > data.txt\nuloz "Funkční verze"\necho "asdfgh" > hra.py\nrm data.txt\n',
    starter:'git status\n',
    solution:'git status\ngit restore hra.py\ngit restore data.txt\ngit status\n',
    check:G_CH+'obsah hra.py\nobsah data.txt\ncommitu\ncisto',
    tests:[{in:'',out:'hra.py: print(\'funguje\')\ndata.txt: 100\nCommitů: 1\nNeuložené změny: žádné'}], must:['git\\s+(restore|checkout)'],
    hint:'git restore hra.py a git restore data.txt. Jde to i najednou: git restore hra.py data.txt.'},
  { id:'g3l2', title:'Vyndat ze stagingu',
    theory:`<p>Přidal jsi přes <code>git add</code> něco, co do commitu nepatří? Vyndej to zase ven:</p>
<pre>git restore --staged tajne.txt</pre>
<p>Soubor zůstane ve složce i se všemi úpravami, jen nebude v připravovaném commitu.</p>
<p>Porovnej: <code>restore</code> mění soubor, <code>restore --staged</code> mění jen to, co je připravené.</p>`,
    task:'Někdo přidal přes <code>git add .</code> i soubor <b>denik.txt</b>. Vyndej ho ze stagingu a commitni jen <b>web.html</b> se zprávou <b>Upravit web</b>. Deník musí ve složce zůstat.',
    setup:G_REPO+'echo "v1" > web.html\nuloz "Začátek"\necho "v2" > web.html\necho "milý deníčku" > denik.txt\ngit add .\n',
    starter:'git status\n',
    solution:'git status\ngit restore --staged denik.txt\ngit commit -m "Upravit web"\ngit status\n',
    check:G_CH+'posledni\necho "V commitu: $(git show --name-only --format= HEAD | tr \'\\n\' \' \')"\nobsah denik.txt',
    tests:[{in:'',out:'Poslední commit: Upravit web\nV commitu: web.html\ndenik.txt: milý deníčku'}], must:['--staged|git\\s+reset|--cached'],
    hint:'git restore --staged denik.txt a pak rovnou commit. web.html je už připravený.'},
  { id:'g3l3', title:'Opravit poslední commit: amend',
    theory:`<p>Překlep ve zprávě nebo zapomenutý soubor? Poslední commit můžeš <b>přepsat</b>:</p>
<pre>git add zapomenuty.txt
git commit --amend -m "Lepší zpráva"</pre>
<p>Nevznikne nový commit, ale nahradí se ten poslední.</p>
<p><b>Pravidlo:</b> používej to jen u commitu, který jsi ještě neposlal na GitHub. Jinak by se tvoje historie rozešla s historií ostatních.</p>`,
    task:'Poslední commit má zprávu <b>Pridat obrzaky</b> a chybí v něm soubor <b>pes.png</b>. Oprav ho tak, aby obsahoval oba obrázky a jmenoval se <b>Přidat obrázky</b>.',
    setup:G_REPO+'echo "web" > index.html\nuloz "Začátek"\necho "kočka" > kocka.png\nuloz "Pridat obrzaky"\necho "pes" > pes.png\n',
    starter:'git log --oneline\n',
    solution:'git add pes.png\ngit commit --amend -m "Přidat obrázky"\ngit log --oneline\n',
    check:G_CH+'git log --format=%s\necho "V posledním: $(git show --name-only --format= HEAD | tr \'\\n\' \' \')"',
    tests:[{in:'',out:'Přidat obrázky\nZačátek\nV posledním: kocka.png pes.png'}], must:['--amend'],
    hint:'Nejdřív git add pes.png, pak git commit --amend -m "Přidat obrázky".'},
  { id:'g3l4', title:'Bezpečný krok zpět: revert',
    theory:`<p>Chyba je už uložená v commitu. <code>git revert</code> vytvoří <b>nový</b> commit, který ten starý přesně obrátí:</p>
<pre>git revert --no-edit HEAD</pre>
<ul><li><code>HEAD</code> znamená poslední commit. Můžeš napsat i jeho hash.</li>
<li><code>--no-edit</code> použije hotovou zprávu a neotevře editor.</li></ul>
<p>Z historie nic nezmizí. Proto je revert bezpečný i u commitů, které už jsou na GitHubu.</p>`,
    task:'Poslední commit rozbil soubor <b>cena.txt</b>. Vrať ho přes <code>git revert</code> a vypiš historii.',
    setup:G_REPO+'echo "100" > cena.txt\nuloz "Nastavit cenu"\necho "-5" > cena.txt\nuloz "Změnit cenu"\n',
    starter:'git log --oneline\n',
    solution:'git revert --no-edit HEAD\ngit log --oneline\n',
    check:G_CH+'obsah cena.txt\ngit log --format=%s\ncisto',
    tests:[{in:'',out:'cena.txt: 100\nRevert "Změnit cenu"\nZměnit cenu\nNastavit cenu\nNeuložené změny: žádné'}], must:['git\\s+revert'],
    hint:'git revert --no-edit HEAD. Ruční oprava souboru nestačí, historie musí obsahovat revert.'},
  { id:'g3l5', title:'Soubor ze staré verze',
    theory:`<p>Můžeš se podívat, jak soubor vypadal dřív, a vzít si ho zpátky:</p>
<pre>git show HEAD~1:recept.txt               # jen ukáže
git restore --source=HEAD~1 recept.txt   # vrátí do složky</pre>
<p><code>HEAD~1</code> je jeden commit před posledním, <code>HEAD~2</code> dva a tak dál. Místo toho jde napsat hash z <code>git log</code>.</p>
<p>Obnovený soubor je pak obyčejná změna. Musíš ji zase uložit commitem.</p>`,
    task:'Soubor <b>recept.txt</b> má tři verze. Nejlepší byla ta <b>první</b> (dva commity zpátky). Obnov ji a ulož jako <b>Vrátit původní recept</b>. Soubor <b>nakup.txt</b> musí zůstat, jak je.',
    setup:G_REPO+'echo "vajíčka a slanina" > recept.txt\necho "chleba" > nakup.txt\nuloz "První recept"\necho "vajíčka" > recept.txt\necho "sýr" > nakup.txt\nuloz "Druhý recept"\necho "voda" > recept.txt\nuloz "Třetí recept"\n',
    starter:'git log --oneline\n',
    solution:'git show HEAD~2:recept.txt\ngit restore --source=HEAD~2 recept.txt\ngit add recept.txt\ngit commit -m "Vrátit původní recept"\n',
    check:G_CH+'obsah recept.txt\nobsah nakup.txt\ncommitu\nposledni\ncisto',
    tests:[{in:'',out:'recept.txt: vajíčka a slanina\nnakup.txt: sýr\nCommitů: 4\nPoslední commit: Vrátit původní recept\nNeuložené změny: žádné'}], must:['HEAD~2|HEAD\\^\\^|checkout|--source'],
    hint:'První verze je HEAD~2. Po restore nezapomeň na git add a git commit.'},
  { id:'g3p1', title:'Projekt: Záchrana projektu', project:true,
    theory:`<p>🏁 <b>Projekt.</b> Kolega ti nechal repozitář v nepořádku. Dej ho do pořádku po jednotlivých krocích.</p>
<p>Začni příkazy <code>git status</code> a <code>git log --oneline</code>. Teprve až víš, co se děje, něco měň.</p>`,
    task:`Oprav tohle:
<ol><li>Poslední commit <b>Smazat menu</b> byl omyl. Vrať ho přes <code>revert</code>.</li>
<li><b>hra.py</b> má neuložené nesmysly. Zahoď je.</li>
<li><b>klic.txt</b> je tajný a připravený ve stagingu. Vyndej ho a přidej do <b>.gitignore</b>.</li>
<li><b>.gitignore</b> ulož jako <b>Ignorovat klíč</b>.</li></ol>`,
    setup:G_REPO+'echo "start" > hra.py\necho "nová hra" > menu.txt\nuloz "Přidat hru a menu"\nrm menu.txt\nuloz "Smazat menu"\necho "%%%" > hra.py\necho "abc123" > klic.txt\ngit add klic.txt\n',
    starter:'git status\ngit log --oneline\n',
    solution:'git status\ngit log --oneline\ngit restore --staged klic.txt\ngit restore hra.py\ngit revert --no-edit HEAD\necho "klic.txt" > .gitignore\ngit add .gitignore\ngit commit -m "Ignorovat klíč"\ngit status\n',
    check:G_CH+'git log --format=%s\nobsah hra.py\nobsah menu.txt\nobsah klic.txt\ngit log --all --format= --name-only | grep -q klic.txt && echo "Klíč v historii: ano" || echo "Klíč v historii: ne"\ncisto',
    tests:[{in:'',out:'Ignorovat klíč\nRevert "Smazat menu"\nSmazat menu\nPřidat hru a menu\nhra.py: start\nmenu.txt: nová hra\nklic.txt: abc123\nKlíč v historii: ne\nNeuložené změny: žádné'}],
    must:['git\\s+revert'],
    hint:'Nejdřív ukliď staging (git restore --staged klic.txt) a neuložené úpravy (git restore hra.py). Revert potřebuje čistý stav.'},
  ]
},
{
  id:'g4', title:'Větve', icon:'🌳', color:'#69db7c',
  desc:'Zkoušení nových věcí bokem, slučování a konflikty.',
  lessons:[
  { id:'g4l1', title:'Nová větev',
    theory:`<p><b>Větev</b> je samostatná linie práce. Zkoušíš v ní novou věc a hlavní verze mezitím dál funguje.</p>
<pre>git switch -c nove-menu    # vytvoří větev a přepne do ní
git branch                 # seznam větví, * je ta aktuální
git switch main            # zpátky na hlavní</pre>
<p>Hlavní větev se jmenuje <code>main</code>. Písmeno <code>-c</code> znamená <i>create</i>, tedy vytvořit.</p>
<p>Ve starších návodech uvidíš <code>git checkout -b nove-menu</code>. Dělá totéž.</p>`,
    task:'Vytvoř větev <b>barvy</b>, přepni se do ní a ulož v ní soubor <b>barvy.txt</b> s textem <b>modrá</b> jako commit <b>Přidat barvy</b>. Pak se vrať na <b>main</b> a přes <code>ls</code> se podívej, že tam soubor není.',
    setup:G_REPO+'echo "web" > index.html\nuloz "Začátek"\n',
    starter:'git branch\n',
    solution:'git switch -c barvy\necho "modrá" > barvy.txt\ngit add barvy.txt\ngit commit -m "Přidat barvy"\ngit switch main\nls\n',
    check:G_CH+'vetev\nje barvy.txt\necho "Ve větvi barvy: $(git log -1 --format=%s barvy 2>/dev/null || echo "větev není")"',
    tests:[{in:'',out:'Větev: main\nbarvy.txt: není\nVe větvi barvy: Přidat barvy'}], must:['\\bls\\b'],
    hint:'Commit musí vzniknout až po git switch -c barvy. Nakonec git switch main a ls.'},
  { id:'g4l2', title:'Sloučení: merge',
    theory:`<p>Novinka je hotová a funguje. Dostaneš ji do hlavní větve ve dvou krocích:</p>
<pre>git switch main       # 1. jdi tam, KAM to chceš
git merge nove-menu   # 2. přitáhni, CO chceš</pre>
<p>Pořadí je důležité. <code>merge</code> vždycky mění tu větev, ve které právě jsi.</p>
<p>Sloučenou větev už nepotřebuješ, tak ji ukliď: <code>git branch -d nove-menu</code>. Commity zůstanou v main.</p>`,
    task:'Větev <b>hudba</b> je hotová. Slouč ji do <b>main</b> a pak ji smaž.',
    setup:G_REPO+'echo "hra" > hra.py\nuloz "Začátek"\ngit switch -qc hudba\necho "la la" > hudba.txt\nuloz "Přidat hudbu"\n',
    starter:'git branch\n',
    solution:'git switch main\ngit merge hudba\ngit branch -d hudba\ngit log --oneline\n',
    check:G_CH+'vetev\nobsah hudba.txt\necho "Větve: $(git branch --format="%(refname:short)" | tr \'\\n\' \' \')"\ncommitu',
    tests:[{in:'',out:'Větev: main\nhudba.txt: la la\nVětve: main\nCommitů: 2'}], must:['git\\s+merge\\s+hudba'],
    hint:'Teď jsi ve větvi hudba. Nejdřív git switch main, pak git merge hudba a git branch -d hudba.'},
  { id:'g4l3', title:'Když se změnily obě větve',
    theory:`<p>Zatímco jsi pracoval ve větvi, přibyl commit i v <code>main</code>. Git obě linie spojí zvláštním commitem, kterému se říká <b>merge commit</b>:</p>
<pre>A---B---C---M   main
     \\     /
      D---E     vetev</pre>
<p>Dokud každá větev měnila jiné soubory nebo jiná místa, zvládne to git sám. Obrázek větví ti nakreslí:</p>
<pre>git log --oneline --graph --all</pre>`,
    task:'Slouč větev <b>obchod</b> do <b>main</b>. V main mezitím přibyl jiný commit. Pak vypiš historii i s obrázkem větví.',
    setup:G_REPO+'echo "hra" > hra.py\nuloz "Začátek"\ngit switch -qc obchod\necho "meč 50" > obchod.txt\nuloz "Přidat obchod"\ngit switch -q main\necho "životy 3" > zivoty.txt\nuloz "Přidat životy"\n',
    starter:'git log --oneline --graph --all\n',
    solution:'git merge --no-edit obchod\ngit log --oneline --graph --all\n',
    check:G_CH+'vetev\nobsah obchod.txt\nobsah zivoty.txt\ncommitu\necho "Rodičů posledního commitu: $(git show -s --format=%p HEAD | wc -w)"',
    tests:[{in:'',out:'Větev: main\nobchod.txt: meč 50\nzivoty.txt: životy 3\nCommitů: 4\nRodičů posledního commitu: 2'}], must:['git\\s+merge','--graph'],
    hint:'Už jsi v main, stačí git merge obchod. Na svém počítači by se mohl otevřít editor se zprávou, --no-edit ho přeskočí.'},
  { id:'g4l4', title:'Konflikt',
    theory:`<p><b>Konflikt</b> nastane, když obě větve změnily <b>stejné místo</b>. Git neví, co je správně, a zeptá se tě. Není to chyba.</p>
<p>V souboru najdeš značky:</p>
<pre>&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD
modrá              (verze v main)
=======
zelená             (verze z větve)
&gt;&gt;&gt;&gt;&gt;&gt;&gt; zelena</pre>
<p>Postup:</p>
<ol><li>uprav soubor, aby v něm byl správný text <b>bez značek</b>,</li>
<li><code>git add</code> řekne „tohle je vyřešené“,</li>
<li><code>git commit</code> slučování dokončí.</li></ol>
<p>Když se v tom ztratíš, <code>git merge --abort</code> vrátí všechno před slučování.</p>`,
    task:'Slouč větev <b>zelena</b> do main. Vznikne konflikt v <b>barva.txt</b>. Prohlédni si ho přes <code>cat</code>, zapiš do souboru jediný řádek <b>tyrkysová</b> a slučování dokonči se zprávou <b>Sloučit barvy</b>.',
    setup:G_REPO+'echo "bílá" > barva.txt\nuloz "Začátek"\ngit switch -qc zelena\necho "zelená" > barva.txt\nuloz "Zelená barva"\ngit switch -q main\necho "modrá" > barva.txt\nuloz "Modrá barva"\n',
    starter:'git merge zelena\ncat barva.txt\n',
    solution:'git merge zelena\ncat barva.txt\necho "tyrkysová" > barva.txt\ngit add barva.txt\ngit commit -m "Sloučit barvy"\n',
    check:G_CH+'obsah barva.txt\nposledni\necho "Rodičů posledního commitu: $(git show -s --format=%p HEAD | wc -w)"\ncisto',
    tests:[{in:'',out:'barva.txt: tyrkysová\nPoslední commit: Sloučit barvy\nRodičů posledního commitu: 2\nNeuložené změny: žádné'}], must:['git\\s+merge\\s+zelena'],
    hint:'echo "tyrkysová" > barva.txt přepíše celý soubor i se značkami. Pak git add barva.txt a git commit -m.'},
  { id:'g4l5', title:'Odložit rozdělanou práci: stash',
    theory:`<p>Máš něco rozdělaného a potřebuješ rychle opravit jinou věc. Rozdělanou práci si na chvíli <b>odlož</b>:</p>
<pre>git stash        # schová neuložené změny
git stash pop    # vrátí je zpátky</pre>
<p>Mezi tím je složka čistá, jako po posledním commitu.</p>
<p>Nové soubory, které git ještě nezná, schová jen <code>git stash -u</code>.</p>`,
    task:'V <b>hra.py</b> máš rozdělanou úpravu. Odlož ji, oprav <b>web.txt</b> na text <b>opraveno</b>, ulož to jako <b>Opravit web</b> a pak si rozdělanou práci vrať.',
    setup:G_REPO+'echo "hra v1" > hra.py\necho "rozbito" > web.txt\nuloz "Začátek"\necho "hra v2 rozdělaná" > hra.py\n',
    starter:'git status\n',
    solution:'git stash\necho "opraveno" > web.txt\ngit add web.txt\ngit commit -m "Opravit web"\ngit stash pop\ngit status\n',
    check:G_CH+'posledni\necho "V commitu: $(git show --name-only --format= HEAD | tr \'\\n\' \' \')"\nobsah hra.py\necho "Odložených: $(git stash list | wc -l)"',
    tests:[{in:'',out:'Poslední commit: Opravit web\nV commitu: web.txt\nhra.py: hra v2 rozdělaná\nOdložených: 0'}], must:['git\\s+stash'],
    hint:'git stash, oprava a commit, potom git stash pop.'},
  { id:'g4p1', title:'Projekt: Dvě novinky najednou', project:true,
    theory:`<p>🏁 <b>Projekt.</b> Připravíš dvě novinky, každou ve vlastní větvi, a obě dostaneš do hry.</p>
<p>Obě větve musí začínat z <code>main</code>. Před vytvořením druhé se tam proto vrať. Obě upraví stejný řádek, takže tě čeká jeden konflikt.</p>`,
    task:`V <b>hra.txt</b> je řádek <b>životy 3</b>.
<ol><li>Větev <b>lehka</b>: změň řádek na <b>životy 5</b>, commit <b>Lehká verze</b>.</li>
<li>Zpátky na main a z něj větev <b>tezka</b>: změň řádek na <b>životy 1</b>, commit <b>Těžká verze</b>.</li>
<li>Do main slouč nejdřív <b>lehka</b>, potom <b>tezka</b>.</li>
<li>Konflikt vyřeš jako <b>životy 5 nebo 1</b>, zpráva <b>Přidat obtížnosti</b>.</li>
<li>Obě větve smaž.</li></ol>`,
    setup:G_REPO+'echo "životy 3" > hra.txt\nuloz "Začátek"\n',
    starter:'git switch -c lehka\n',
    solution:'git switch -c lehka\necho "životy 5" > hra.txt\ngit add hra.txt\ngit commit -m "Lehká verze"\ngit switch main\ngit switch -c tezka\necho "životy 1" > hra.txt\ngit add hra.txt\ngit commit -m "Těžká verze"\ngit switch main\ngit merge lehka\ngit merge tezka\necho "životy 5 nebo 1" > hra.txt\ngit add hra.txt\ngit commit -m "Přidat obtížnosti"\ngit branch -d lehka\ngit branch -d tezka\ngit log --oneline --graph\n',
    check:G_CH+'vetev\nobsah hra.txt\nposledni\ncommitu\necho "Větve: $(git branch --format="%(refname:short)" | tr \'\\n\' \' \')"\necho "Sloučené: $(git log --format=%s | grep -c verze)"\ncisto',
    tests:[{in:'',out:'Větev: main\nhra.txt: životy 5 nebo 1\nPoslední commit: Přidat obtížnosti\nCommitů: 4\nVětve: main\nSloučené: 2\nNeuložené změny: žádné'}],
    must:['git\\s+merge'],
    hint:'Před git switch -c tezka musí být git switch main. První merge projde hladce, konflikt přijde až u druhého.'},
  ]
},
{
  id:'g5', title:'Vzdálený repozitář', icon:'☁️', color:'#4dabf7',
  desc:'Posílání a stahování: remote, push, clone a pull.',
  lessons:[
  { id:'g5l1', title:'Připojit a poslat: remote a push',
    theory:`<p>Zatím máš historii jen u sebe. <b>Vzdálený repozitář</b> je její kopie jinde, většinou na GitHubu.</p>
<pre>git remote add origin https://github.com/tom/web.git
git push -u origin main</pre>
<ul><li><code>origin</code> je přezdívka té adresy, používá ji skoro každý,</li>
<li><code>push</code> odešle commity,</li>
<li><code>-u</code> stačí napoprvé. Příště napíšeš jen <code>git push</code>.</li></ul>
<p><b>Jak je to tady:</b> aplikace na opravdový GitHub nesahá. Nahrazuje ho složka <code>~/github</code>. Příkazy jsou úplně stejné, jen adresa vypadá jinak.</p>`,
    task:'Připoj repozitář k adrese <b>~/github/web.git</b> pod jménem <b>origin</b>, ověř to přes <code>git remote -v</code> a odešli větev <b>main</b>.',
    setup:G_REPO+'git init -q --bare ~/github/web.git\necho "web" > index.html\nuloz "Přidat web"\n',
    starter:'git remote -v\n',
    solution:'git remote add origin ~/github/web.git\ngit remote -v\ngit push -u origin main\n',
    check:G_CH+'echo "Adresa origin: $(git remote get-url origin 2>/dev/null)"\necho "Na GitHubu: $(git -C ~/github/web.git log -1 --format=%s main 2>/dev/null || echo nic)"\necho "Sleduje: $(git rev-parse --abbrev-ref main@{u} 2>/dev/null)"',
    tests:[{in:'',out:'Adresa origin: ~/github/web.git\nNa GitHubu: Přidat web\nSleduje: origin/main'}], must:['git\\s+remote\\s+-v'],
    hint:'git remote add origin ~/github/web.git a pak git push -u origin main.'},
  { id:'g5l2', title:'Stáhnout projekt: clone',
    theory:`<p>Projekt, který už na GitHubu je, si stáhneš celý i s historií:</p>
<pre>git clone https://github.com/tom/web.git
cd web</pre>
<p>Vznikne nová složka se jménem projektu a <code>origin</code> už je v ní nastavený. <code>git init</code> tu tedy nepoužíváš.</p>
<p>Pak pracuješ jako obvykle: změna, <code>add</code>, <code>commit</code>, <code>push</code>.</p>`,
    task:'Naklonuj <b>~/github/recepty.git</b>, vejdi do složky <b>recepty</b>, přidej soubor <b>palacinky.txt</b> s textem <b>mouka, mléko, vejce</b>, ulož ho jako <b>Přidat palačinky</b> a odešli.',
    setup:G_JA+'git init -q --bare ~/github/recepty.git\ngit clone -q ~/github/recepty.git ~/jiny 2>/dev/null\ncd ~/jiny\necho "voda, sůl" > caj.txt\nuloz "Přidat čaj"\ngit push -q origin main\nrm -rf ~/jiny\n',
    starter:'git clone ~/github/recepty.git\n',
    solution:'git clone ~/github/recepty.git\ncd recepty\necho "mouka, mléko, vejce" > palacinky.txt\ngit add palacinky.txt\ngit commit -m "Přidat palačinky"\ngit push\n',
    check:G_CH+'je recepty/caj.txt\necho "Na GitHubu:"\ngit -C ~/github/recepty.git log --format="- %s" main\necho "Obsah: $(git -C ~/github/recepty.git show main:palacinky.txt 2>/dev/null)"',
    tests:[{in:'',out:'recepty/caj.txt: je\nNa GitHubu:\n- Přidat palačinky\n- Přidat čaj\nObsah: mouka, mléko, vejce'}], must:['git\\s+clone'],
    hint:'Po klonování nezapomeň na cd recepty. Pak add, commit a git push.'},
  { id:'g5l3', title:'Stáhnout novinky: pull',
    theory:`<p>Na projektu dělá i někdo jiný, nebo ty na druhém počítači. Nové commity si stáhneš:</p>
<pre>git pull</pre>
<p>Jsou to vlastně dva kroky v jednom: <code>git fetch</code> novinky stáhne a <code>git merge</code> je sloučí do tvé větve.</p>
<p><b>Dobrý zvyk:</b> než začneš pracovat, napiš <code>git pull</code>. Ušetříš si spoustu konfliktů.</p>`,
    task:'Kolegyně Eva poslala na GitHub nový soubor. Stáhni si ho, do souboru <b>ukoly.txt</b> připiš druhý řádek <b>otestovat hru</b>, ulož jako <b>Přidat úkol</b> a odešli.',
    setup:G_JA+'git init -q --bare ~/github/tym.git\ngit clone -q ~/github/tym.git . 2>/dev/null\necho "tým" > README.md\nuloz "Začátek"\ngit push -q origin main\ngit clone -q ~/github/tym.git ~/eva\ncd ~/eva\necho "nakreslit mapu" > ukoly.txt\ngit add -A\ngit -c user.name=Eva commit -qm "Založit úkoly"\ngit push -q\nrm -rf ~/eva\n',
    starter:'ls\n',
    solution:'git pull\ncat ukoly.txt\necho "otestovat hru" >> ukoly.txt\ngit add ukoly.txt\ngit commit -m "Přidat úkol"\ngit push\n',
    check:G_CH+'echo "Na GitHubu:"\ngit -C ~/github/tym.git log --format="- %an: %s" main\necho "ukoly.txt:"\ngit -C ~/github/tym.git show main:ukoly.txt',
    tests:[{in:'',out:'Na GitHubu:\n- Tom: Přidat úkol\n- Eva: Založit úkoly\n- Tom: Začátek\nukoly.txt:\nnakreslit mapu\notestovat hru'}], must:['git\\s+(pull|fetch)','>>'],
    hint:'Začni git pull. Druhý řádek připiš přes >>, jinak Evin úkol smažeš.'},
  { id:'g5l4', title:'Push odmítnut',
    theory:`<p>Tohle potká každého. Ty máš nový commit, ale na GitHubu mezitím přibyl jiný:</p>
<pre> ! [rejected]   main -&gt; main (fetch first)</pre>
<p>Git tě chrání, abys cizí práci nepřepsal. Řešení je vždycky stejné: nejdřív stáhni, pak pošli.</p>
<pre>git pull --no-rebase    # stáhne a sloučí
git push</pre>
<p><code>--no-rebase</code> říká, že chceš obyčejné sloučení. Bez něj se git u rozdělené historie zeptá, co má dělat.</p>
<p><b>Nikdy</b> to neřeš přes <code>git push --force</code>. Smazal bys práci ostatních.</p>`,
    task:'Máš hotový commit <b>Moje úprava</b>. Zkus <code>git push</code>, podívej se na odmítnutí a pak to vyřeš. Na GitHubu musí být Evin i tvůj commit.',
    setup:G_JA+'git init -q --bare ~/github/tym.git\ngit clone -q ~/github/tym.git . 2>/dev/null\necho "tým" > README.md\nuloz "Začátek"\ngit push -q origin main\ngit clone -q ~/github/tym.git ~/eva\ncd ~/eva\necho "mapa" > mapa.txt\ngit add -A\ngit -c user.name=Eva commit -qm "Evina mapa"\ngit push -q\ncd ~/prace\necho "zvuky" > zvuky.txt\nuloz "Moje úprava"\nrm -rf ~/eva\n',
    starter:'git push\n',
    solution:'git push\ngit pull --no-rebase --no-edit\ngit push\n',
    check:G_CH+'g() { git -C ~/github/tym.git "$@"; }\necho "Soubory na GitHubu: $(g ls-tree --name-only main | tr \'\\n\' \' \')"\ng log --format=%s main | grep -q "Evina mapa" && echo "Evin commit: je" || echo "Evin commit: ztracený"\ng log --format=%s main | grep -q "Moje úprava" && echo "Tvůj commit: je" || echo "Tvůj commit: chybí"',
    tests:[{in:'',out:'Soubory na GitHubu: README.md mapa.txt zvuky.txt\nEvin commit: je\nTvůj commit: je'}], must:['git\\s+pull|git\\s+fetch'],
    hint:'Tři řádky: git push (odmítne se), git pull --no-rebase, git push.'},
  { id:'g5l5', title:'Poslat větev',
    theory:`<p>Na společném projektu se do <code>main</code> obvykle neposílá přímo. Pošleš svoji větev a ostatní se na ni podívají:</p>
<pre>git switch -c oprava-textu
# změny, add, commit
git push -u origin oprava-textu</pre>
<p>Na GitHubu z ní pak uděláš <b>pull request</b>, tedy žádost o sloučení. O tom je další svět.</p>
<p>Jméno větve piš bez mezer a diakritiky a ať je z něj jasné, co v ní je.</p>`,
    task:'V nové větvi <b>oprava-nadpisu</b> změň <b>nadpis.txt</b> na <b>Vítejte</b>, ulož jako <b>Opravit nadpis</b> a větev odešli. Na <b>main</b> se nic změnit nesmí.',
    setup:G_JA+'git init -q --bare ~/github/web.git\ngit clone -q ~/github/web.git . 2>/dev/null\necho "Vytejte" > nadpis.txt\nuloz "Začátek"\ngit push -q origin main\n',
    starter:'git status\n',
    solution:'git switch -c oprava-nadpisu\necho "Vítejte" > nadpis.txt\ngit add nadpis.txt\ngit commit -m "Opravit nadpis"\ngit push -u origin oprava-nadpisu\n',
    check:G_CH+'g() { git -C ~/github/web.git "$@"; }\necho "Větve na GitHubu: $(g branch --format="%(refname:short)" | tr \'\\n\' \' \')"\necho "main: $(g show main:nadpis.txt)"\necho "oprava-nadpisu: $(g show oprava-nadpisu:nadpis.txt 2>/dev/null)"',
    tests:[{in:'',out:'Větve na GitHubu: main oprava-nadpisu\nmain: Vytejte\noprava-nadpisu: Vítejte'}],
    hint:'Nejdřív git switch -c oprava-nadpisu, pak změna a commit. Nakonec git push -u origin oprava-nadpisu.'},
  { id:'g5p1', title:'Projekt: Den v týmu', project:true,
    theory:`<p>🏁 <b>Projekt.</b> Celý pracovní den od stažení projektu po odeslání hotové práce.</p>
<p>Tohle je postup, který se používá skoro všude:</p>
<ol><li>stáhnout projekt,</li><li>udělat si větev,</li><li>pracovat a ukládat,</li><li>stáhnout, co mezitím přibylo v main,</li><li>odeslat větev.</li></ol>`,
    task:`<ol><li>Naklonuj <b>~/github/hra.git</b> a vejdi do složky <b>hra</b>.</li>
<li>Větev <b>zvuky</b>: přidej <b>zvuky.txt</b> s textem <b>bum</b>, commit <b>Přidat zvuky</b>.</li>
<li>Slouč do ní větev <b>origin/novinky</b>, kterou poslala Eva.</li>
<li>Větev <b>zvuky</b> odešli.</li>
<li>Přepni se na <b>main</b>, slouč do něj <b>zvuky</b> a odešli i main.</li></ol>`,
    setup:G_JA+'git init -q --bare ~/github/hra.git\ngit clone -q ~/github/hra.git ~/eva 2>/dev/null\ncd ~/eva\necho "hra" > README.md\nuloz "Začátek"\ngit push -q origin main\ngit switch -qc novinky\necho "drak" > drak.txt\ngit add -A\ngit -c user.name=Eva commit -qm "Přidat draka"\ngit push -q origin novinky\nrm -rf ~/eva\n',
    starter:'git clone ~/github/hra.git\n',
    solution:'git clone ~/github/hra.git\ncd hra\ngit switch -c zvuky\necho "bum" > zvuky.txt\ngit add zvuky.txt\ngit commit -m "Přidat zvuky"\ngit merge --no-edit origin/novinky\ngit push -u origin zvuky\ngit switch main\ngit merge zvuky\ngit push\n',
    check:G_CH+'g() { git -C ~/github/hra.git "$@"; }\necho "Větve na GitHubu: $(g branch --format="%(refname:short)" | tr \'\\n\' \' \')"\necho "Soubory v main: $(g ls-tree --name-only main | tr \'\\n\' \' \')"\necho "Soubory ve zvuky: $(g ls-tree --name-only zvuky 2>/dev/null | tr \'\\n\' \' \')"\ng log --format=%s main | grep -q "Přidat zvuky" && echo "Zvuky v main: ano" || echo "Zvuky v main: ne"',
    tests:[{in:'',out:'Větve na GitHubu: main novinky zvuky\nSoubory v main: README.md drak.txt zvuky.txt\nSoubory ve zvuky: README.md drak.txt zvuky.txt\nZvuky v main: ano'}],
    must:['git\\s+clone','origin/novinky'],
    hint:'Evina větev se po klonování jmenuje origin/novinky, takže git merge --no-edit origin/novinky. Jdi krok po kroku a po každém spusť.'},
  ]
},
{
  id:'g6', title:'GitHub doopravdy', icon:'🐙', color:'#b197fc',
  desc:'Repozitář na webu, přihlášení, pull request a spolupráce. Zkoušíš na svém účtu.',
  lessons:[
  { id:'g6l1', title:'Repozitář na webu', type:'quiz',
    theory:`<p>Tady už aplikace nic spustit nemůže. Postup si vyzkoušej na svém <b>GitHubu</b> a pak odpověz na otázky.</p>
<p><b>Nový repozitář:</b></p>
<ol><li>Vpravo nahoře klikni na <b>+</b> a <b>New repository</b>.</li>
<li>Napiš jméno, třeba <code>pokus</code>.</li>
<li>Vyber <b>Private</b> (vidíš ho jen ty) nebo <b>Public</b> (vidí ho všichni).</li>
<li>Zaškrtni přidání <b>README</b> a klikni na <b>Create repository</b>.</li></ol>
<p>Pak si ho naklonuj na počítač. Adresu najdeš pod zeleným tlačítkem <b>Code</b>.</p>
<p>Když už projekt na počítači máš, založ repozitář <b>prázdný</b>, bez README. Jinak budou mít obě strany jinou historii a první <code>push</code> se odmítne.</p>`,
    questions:[
      {q:`Kdo uvidí repozitář nastavený jako Public?`, o:[`Jen ty`,`Jen lidé, které pozveš`,`Kdokoliv na internetu`], a:2, e:`Proto do něj nikdy nedávej hesla a klíče.`},
      {q:`Hotový projekt už máš v počítači. Jaký repozitář na GitHubu založíš?`, o:[`Prázdný, bez README`,`S README`,`Je to jedno`], a:0, e:`S README by na GitHubu vznikl commit, který doma nemáš, a push by se odmítl.`},
      {q:`Repozitář je na GitHubu a chceš ho do nového počítače. Co napíšeš?`, o:[`git init`,`git clone adresa`,`git push adresa`], a:1, e:`Clone stáhne soubory, historii i nastavený origin.`},
      {q:`Omylem jsi poslal heslo do veřejného repozitáře. Co uděláš jako první?`, o:[`Smažu soubor dalším commitem`,`Heslo hned změním`,`Nic, nikdo si toho nevšimne`], a:1, e:`V historii heslo zůstane i po smazání souboru. Ber ho jako prozrazené.`},
    ]},
  { id:'g6l2', title:'Přihlášení', type:'quiz',
    theory:`<p>Při prvním <code>git push</code> se GitHub zeptá, kdo jsi. Heslo k účtu v terminálu <b>nefunguje</b>. Máš tři cesty:</p>
<ul><li><b>Git pro Windows</b> má v sobě Git Credential Manager. Otevře prohlížeč, přihlásíš se a hotovo. To je pro tebe nejjednodušší.</li>
<li><b>GitHub CLI:</b> nainstaluješ program <code>gh</code> a napíšeš <code>gh auth login</code>.</li>
<li><b>SSH klíč:</b> dvojice souborů. Veřejný (<code>.pub</code>) nahraješ na GitHub, soukromý zůstává jen u tebe.</li></ul>
<p>Přihlášení si počítač zapamatuje, takže to uděláš jen jednou.</p>`,
    questions:[
      {q:`Terminál po tobě chce heslo ke GitHubu. Co je pravda?`, o:[`Napíšu heslo k účtu`,`Heslo k účtu tu nefunguje, použiju prohlížeč, gh nebo SSH klíč`,`Bez hesla git nejde používat`], a:1, e:`Na Windows se většinou samo otevře okno prohlížeče.`},
      {q:`Který soubor SSH klíče smíš nahrát na GitHub?`, o:[`Ten s příponou .pub`,`Ten bez přípony`,`Oba`], a:0, e:`Soukromý klíč nikdy nikomu nedávej. Funguje jako klíč od domu.`},
      {q:`Co udělá <code>gh auth login</code>?`, o:[`Založí nový repozitář`,`Přihlásí tě ke GitHubu z terminálu`,`Smaže uložené heslo`], a:1, e:`Provede tě několika otázkami a pak umí přihlásit i git.`},
    ]},
  { id:'g6l3', title:'Pull request', type:'quiz',
    theory:`<p><b>Pull request</b> (zkráceně PR) říká: „Tady je moje větev, podívejte se a slučte ji.“ Dělá se na webu.</p>
<ol><li>Odešli větev: <code>git push -u origin moje-vetev</code>.</li>
<li>Na GitHubu otevři záložku <b>Pull requests</b> a klikni na <b>New pull request</b>.</li>
<li>Vyber svoji větev a zkontroluj změny.</li>
<li>Klikni na <b>Create pull request</b>, napiš název a popis a potvrď.</li>
<li>Po kontrole klikni na <b>Merge pull request</b> a <b>Confirm merge</b>.</li>
<li>Větev ukliď přes <b>Delete branch</b> a doma napiš <code>git switch main</code> a <code>git pull</code>.</li></ol>
<p>PR se hodí, i když pracuješ sám. Vidíš celou změnu pohromadě, než ji pustíš do main. Tahle aplikace takhle vzniká.</p>`,
    questions:[
      {q:`Co je pull request?`, o:[`Příkaz na stažení novinek`,`Žádost o sloučení tvojí větve`,`Kopie celého repozitáře`], a:1, e:`Jméno plete. Stahování je git pull, pull request je žádost na GitHubu.`},
      {q:`Co musíš udělat, než PR otevřeš?`, o:[`Odeslat větev přes git push`,`Smazat main`,`Nic`], a:0, e:`GitHub vidí jen to, co jsi poslal.`},
      {q:`PR je otevřený a našel jsi v něm chybu. Co teď?`, o:[`Zavřu ho a založím nový`,`Opravím ji ve stejné větvi a pošlu další commit`,`Už to nejde změnit`], a:1, e:`PR se po dalším push sám aktualizuje.`},
      {q:`PR jsi na webu sloučil. Proč doma v main změny nevidíš?`, o:[`Něco se pokazilo`,`Musím přejít na main a napsat git pull`,`Musím projekt znovu naklonovat`], a:1, e:`Sloučení proběhlo na GitHubu. Domů se dostane až přes pull.`},
    ]},
  { id:'g6l4', title:'Cizí projekty: fork a issue', type:'quiz',
    theory:`<p>Do cizího repozitáře posílat nemůžeš. Přispět jde takhle:</p>
<ol><li><b>Fork</b> udělá kopii projektu na tvém účtu.</li>
<li>Svůj fork si naklonuješ, uděláš větev a změnu.</li>
<li>Pošleš ji do svého forku.</li>
<li>Otevřeš pull request do původního projektu.</li></ol>
<p><b>Issue</b> je lísteček s úkolem, chybou nebo nápadem. Hodí se i na tvé vlastní projekty jako seznam věcí, co zbývá.</p>
<p>Když do popisu PR napíšeš <code>Closes #12</code>, issue číslo 12 se po sloučení do hlavní větve samo zavře.</p>`,
    questions:[
      {q:`Jaký je rozdíl mezi fork a clone?`, o:[`Žádný`,`Fork je kopie na GitHubu, clone je kopie v počítači`,`Fork je kopie v počítači, clone na GitHubu`], a:1, e:`U cizích projektů použiješ obojí: nejdřív fork, pak clone.`},
      {q:`Našel jsi v cizím projektu chybu, ale neumíš ji opravit. Co uděláš?`, o:[`Založím issue a chybu popíšu`,`Udělám fork a nechám ho být`,`Pošlu git push`], a:0, e:`Napiš, co jsi dělal, co jsi čekal a co se stalo.`},
      {q:`Co udělá <code>Closes #12</code> v popisu PR?`, o:[`Zavře PR číslo 12 hned`,`Po sloučení zavře issue číslo 12`,`Smaže 12 commitů`], a:1, e:`Díky tomu nemusíš issue zavírat ručně.`},
    ]},
  { id:'g6p1', title:'Finále: Verze 1.0', project:true,
    theory:`<p>🏁 <b>Finále kurzu.</b> Připravíš vydání verze 1.0. Použiješ skoro všechno, co umíš.</p>
<p>Jedna novinka: <b>tag</b> je trvalá jmenovka na commitu. Značí se tak vydané verze.</p>
<pre>git tag v0.9              # označí poslední commit
git push origin v0.9      # tag se posílá zvlášť</pre>
<p>Na GitHubu pak z tagu můžeš udělat <b>Release</b> se soubory ke stažení.</p>`,
    task:`<ol><li>Naklonuj <b>~/github/apka.git</b> a vejdi do složky <b>apka</b>.</li>
<li>Poslední commit <b>Smazat návod</b> byl omyl. Vrať ho přes <code>revert</code>.</li>
<li>Ve větvi <b>vydani</b> vytvoř <b>verze.txt</b> s textem <b>1.0</b> a <b>.gitignore</b> s řádkem <b>*.log</b>. Obojí ulož jako <b>Připravit verzi 1.0</b>.</li>
<li>Slouč <b>vydani</b> do <b>main</b> a větev smaž.</li>
<li>Přidej tag <b>v1.0</b> a odešli main i tag.</li></ol>`,
    setup:G_JA+'git init -q --bare ~/github/apka.git\ngit clone -q ~/github/apka.git ~/jiny 2>/dev/null\ncd ~/jiny\necho "print(1)" > app.py\necho "Spusť app.py" > navod.txt\nuloz "Přidat aplikaci"\nrm navod.txt\nuloz "Smazat návod"\ngit push -q origin main\nrm -rf ~/jiny\n',
    starter:'git clone ~/github/apka.git\n',
    solution:'git clone ~/github/apka.git\ncd apka\ngit log --oneline\ngit revert --no-edit HEAD\ngit switch -c vydani\necho "1.0" > verze.txt\necho "*.log" > .gitignore\ngit add verze.txt .gitignore\ngit commit -m "Připravit verzi 1.0"\ngit switch main\ngit merge vydani\ngit branch -d vydani\ngit tag v1.0\ngit push\ngit push origin v1.0\n',
    check:G_CH+'g() { git -C ~/github/apka.git "$@"; }\necho "Commity na GitHubu:"\ng log --reverse --format="- %s" main\necho "Soubory: $(g ls-tree --name-only main | tr \'\\n\' \' \')"\necho "Verze: $(g show main:verze.txt 2>/dev/null)"\nt=$(g rev-parse -q --verify "v1.0^{commit}" 2>/dev/null)\n[ -n "$t" ] && [ "$t" = "$(g rev-parse main)" ] && echo "Tag v1.0: na posledním commitu" || echo "Tag v1.0: chybí"\necho "Větve doma: $(git -C apka branch --format="%(refname:short)" 2>/dev/null | tr \'\\n\' \' \')"',
    tests:[{in:'',out:'Commity na GitHubu:\n- Přidat aplikaci\n- Smazat návod\n- Revert "Smazat návod"\n- Připravit verzi 1.0\nSoubory: .gitignore app.py navod.txt verze.txt\nVerze: 1.0\nTag v1.0: na posledním commitu\nVětve doma: main'}],
    must:['git\\s+revert','git\\s+tag'],
    hint:'Revert udělej ještě v main, teprve pak vytvoř větev. Na konci jsou dva příkazy push: jeden pro main a jeden pro tag.'},
  ]
}
];

const REVIEW_GIT = {
g1: [
  {q:`Co udělá <code>cd ..</code>?`, o:[`Smaže složku`,`Přejde o složku výš`,`Vypíše obsah složky`], a:1, e:`Dvě tečky znamenají nadřazenou složku.`},
  {q:`V souboru je text. Co s ním udělá <code>echo "nový" > soubor.txt</code>?`, o:[`Přepíše ho`,`Připíše na konec`,`Nic`], a:0, e:`Na připsání jsou dvě šipky: <code>&gt;&gt;</code>.`},
  {q:`Jak přejmenuješ <code>a.txt</code> na <code>b.txt</code>?`, o:[`cp a.txt b.txt`,`rm a.txt b.txt`,`mv a.txt b.txt`], a:2, e:`<code>cp</code> by udělal kopii a původní soubor by zůstal.`},
],
g2: [
  {q:`V jakém pořadí se ukládá verze?`, o:[`commit a pak add`,`add a pak commit`,`Stačí commit`], a:1, e:`<code>add</code> vybere, co se uloží, <code>commit</code> to uloží.`},
  {q:`Nevíš, co se v repozitáři děje. Který příkaz napíšeš první?`, o:[`git status`,`git init`,`rm -rf .git`], a:0, e:`Nic nezmění a často i poradí, co dál.`},
  {q:`Která zpráva commitu je nejlepší?`, o:[`změny`,`Opravit výpočet slevy`,`asdf`], a:1, e:`Za měsíc podle ní poznáš, co se změnilo.`},
  {q:`K čemu je <code>.gitignore</code>?`, o:[`Seznam souborů, které git nemá sledovat`,`Seznam smazaných souborů`,`Nastavení GitHubu`], a:0, e:`Patří do něj hesla, dočasné soubory a velká data.`},
],
g3: [
  {q:`Soubor jsi pokazil, ale ještě necommitnul. Co pomůže?`, o:[`git restore soubor`,`git revert HEAD`,`git push`], a:0, e:`Vrátí soubor do podoby z posledního commitu.`},
  {q:`Chybný commit už je na GitHubu. Jak ho bezpečně vrátíš?`, o:[`git commit --amend`,`git revert`,`Smažu repozitář`], a:1, e:`Revert přidá nový commit a historii nepřepisuje.`},
  {q:`Co znamená <code>HEAD~1</code>?`, o:[`První commit v historii`,`Commit před posledním`,`Další větev`], a:1, e:`Číslo říká, o kolik commitů jdeš zpátky.`},
],
g4: [
  {q:`Chceš dostat větev <code>menu</code> do <code>main</code>. Kde musíš být?`, o:[`Ve větvi menu`,`Ve větvi main`,`Je to jedno`], a:1, e:`<code>merge</code> mění větev, ve které právě jsi.`},
  {q:`Kdy vznikne konflikt?`, o:[`Když obě větve změní stejné místo`,`Když je větví moc`,`Při každém merge`], a:0, e:`Git neví, která verze je správná, a nechá to na tobě.`},
  {q:`Konflikt jsi v souboru opravil. Co dál?`, o:[`git add a git commit`,`git merge --abort`,`git init`], a:0, e:`Tím slučování dokončíš. <code>--abort</code> by ho naopak zrušil.`},
  {q:`Co udělá <code>git switch -c pokus</code>?`, o:[`Smaže větev pokus`,`Vytvoří větev pokus a přepne do ní`,`Sloučí větev pokus`], a:1, e:`<code>-c</code> je create. Starší zápis je <code>git checkout -b pokus</code>.`},
],
g5: [
  {q:`Co je <code>origin</code>?`, o:[`Hlavní větev`,`Přezdívka adresy vzdáleného repozitáře`,`První commit`], a:1, e:`Adresu ukáže <code>git remote -v</code>.`},
  {q:`Push byl odmítnutý, protože na GitHubu jsou novější commity. Co uděláš?`, o:[`git push --force`,`git pull --no-rebase a pak git push`,`Smažu složku`], a:1, e:`Force by smazal cizí práci.`},
  {q:`Jaký je rozdíl mezi <code>git clone</code> a <code>git pull</code>?`, o:[`Clone stáhne celý projekt poprvé, pull jen novinky`,`Pull stáhne celý projekt, clone jen novinky`,`Žádný`], a:0, e:`Clone děláš jednou, pull pořád.`},
],
g6: [
  {q:`Kde se dělá pull request?`, o:[`Na GitHubu`,`Příkazem git pull`,`V souboru README`], a:0, e:`Je to věc GitHubu, samotný git ho nezná.`},
  {q:`Co je fork?`, o:[`Nová větev`,`Tvoje kopie cizího repozitáře na GitHubu`,`Záloha na disku`], a:1, e:`Do forku můžeš posílat, do cizího projektu ne.`},
  {q:`K čemu je tag <code>v1.0</code>?`, o:[`Označí vydanou verzi`,`Vytvoří větev`,`Spustí program`], a:0, e:`Zůstane na svém commitu, i když vývoj pokračuje.`},
],
};
COURSE_GIT.forEach(w => {
  const q = REVIEW_GIT[w.id];
  if (q) w.lessons.push({id: w.id + 'q', type: 'quiz', title: 'Opakování', questions: q,
    theory: `<p>Pár rychlých otázek z tohoto světa. Vidíš vždy jen jednu.</p><p>Když netrefíš, nic se neděje, zkus jinou možnost. Po správné odpovědi uvidíš krátké vysvětlení.</p>`});
});
if (typeof module !== 'undefined') module.exports = COURSE_GIT;
