# Programming Journey

Moje cesta programováním. Kurzy C++, Python a Git a GitHub, později přibudou další.

## Struktura

| Složka | Co v ní je |
|---|---|
| `cpp/cppdex/` | C++dex, moje výuková stránka na C++ ve stylu Codédexu (lekce, XP, levely). Podrobnosti jsou v [README](cpp/cppdex/README.md). |
| `app/` | Server pro TrueNAS, který web servíruje a spouští kód přes skutečný g++, Python a git. Instalace je v [app/README.md](app/README.md). |
| `Dockerfile` | Sestavení obrazu `ghcr.io/cpt-raccoon/programming-journey` (dělá GitHub Actions). |

Další složky (`cpp/exercises/`, `cpp/projects/`, později `python/` a další jazyky) přibudou podle osnovy.

## Osnova C++

### Hotovo

Světy 1–4 a 6–8 běží i v samostatném souboru (JSCPP v prohlížeči). Ostatní potřebují server se skutečným g++.

1. **První kroky:** cout, endl, komentáře, oprava chyb
2. **Proměnné:** int, / a %, double, char, bool, cin, const
3. **Rozhodování:** if/else, else if, && a ||, switch
4. **Cykly:** for, while, break/continue, vnořené cykly, 🏁 projekt Hádání čísla
5. **Náhoda a malé programy:** vzorce, escape sekvence, rand a srand, PIN na tři pokusy, 🏁 projekt Kvíz
6. **Funkce:** parametry, return, bool funkce, rekurze
7. **Pole:** 1D pole, maximum a minimum, char pole, 2D pole
8. **Ukazatele:** & a *, prohození, ukazatelová aritmetika
9. **Texty – string:** spojování, getline, délka a znaky, find a substr, palindrom
10. **Seznamy – vector:** push_back, procházení, filtrování, sort, vector&lt;string&gt;
11. **Seznamy a funkce v praxi:** dva seznamy vedle sebe, pop_back, funkce s textem, setprecision, 🏁 projekty Kontrola hesla a Kalkulačka
12. **Vlastní typy:** struct, vector struktur, enum class
13. **Reference:** kopie vs. reference, prohození, const&
14. **Třídy a objekty:** metody, konstruktor, private, objekty ve vectoru, 🏁 projekt Zvířecí útulek
15. **Ukazatele a objekty:** nullptr, šipka ->, objekt ve funkci, 🏁 projekt Banka
16. **Dynamická paměť:** new a delete, dynamické pole, unique_ptr
17. **Soubory:** ofstream a ifstream, čísla ze souboru, připisování (deník)
18. **Dědičnost:** rodič a potomek, virtual a override, polymorfismus
19. **STL:** map (počítání slov), set, sort s lambdou
20. **Výjimky, šablony a finále:** try/catch, throw, šablona funkce, 🏁 projekt Piškvorky

Každý svět končí krátkým opakovacím kvízem (jedna otázka naráz). Kvíz neblokuje další lekce.

### Dál (návrh)

- Pak kurzy Git a GitHub, GenAI, Machine Learning, UI/UX

Zdroje: osnovy kurzů C++, Python a Intermediate Python na Codédexu (témata, zadání jsou vlastní) a kniha *Mistrovství v C++* (Stephen Prata).

## Jak sestavit C++dex

```
cd cpp/cppdex
python3 build.py   # sestaví cppdex.html
node check.js      # ověří řešení světů bez g++ v JSCPP
node check-server.js http://localhost:8080   # ověří všechna řešení proti g++ na serveru
```

## Osnova Python

Kurz běží jen na serveru (skutečný Python 3). Lekce jsou v `cpp/cppdex/lessons-py.js`.

### Hotovo

1. **První kroky:** print, sep a end, komentáře, oprava chyb
2. **Proměnné:** počítání, input, int a float, f-stringy
3. **Rozhodování:** if, else, elif, and/or, porovnání textů
4. **Cykly:** for a range, odpočet, while, break/continue, vnořené cykly, 🏁 projekt Hádání čísla
5. **Náhoda a malé programy:** typy a type, random, PIN na tři pokusy, FizzBuzz, 🏁 projekt Jaké jsi zvíře?
6. **Seznamy:** indexy, append, split, sum/max/min, řazení a výřezy, filtrování
7. **Texty:** znaky, pozpátku a palindrom, metody, split a join, in a endswith
8. **Funkce:** def, return, výchozí parametry, True/False, víc výsledků, rekurze
9. **Seznamy a funkce v praxi:** remove, pop, insert, random.choices, funkce volá funkci, 🏁 projekt Bistro
10. **Slovníky a množiny:** dict, items a sorted, počítání slov, set, tuple, 🏁 projekt Sklad
11. **Data uvnitř dat:** keys a values, vnořené slovníky, rozdíl množin, 🏁 projekt Statistiky po zápase
12. **Chyby a soubory:** try/except, víc výjimek, raise, zápis, připisování, chybějící soubor
13. **Tabulky v souborech:** r+ a seek, čtení a zápis CSV, 🏁 projekt Kniha výdajů
14. **Třídy a objekty:** class a __init__, metody, __str__, dědičnost, super(), 🏁 projekt Knihovna
15. **Moduly a finále:** import math, from datetime, list comprehension, lambda, enumerate a zip, 🏁 finále Rozbor textu
16. **Funkcionální programování:** čisté funkce, closure, map, filter, reduce, 🏁 projekt Generátor přezdívek
17. **Moduly a testování:** vlastní modul a pip, assert, unittest, assertRaises, setUp, 🏁 projekt Kavárna pod testy

### Dál (návrh)

Bonusové lekce podle kódu projektu Quentin, až bude hotový.

## Osnova Git a GitHub

Kurz běží jen na serveru (skutečný git). Lekce jsou v `cpp/cppdex/lessons-git.js`. Píšou se příkazy pro terminál a kontroluje se výsledný stav složky, ne výpis.

| Svět | Téma |
|---|---|
| 1 | Příkazová řádka: pwd, ls, mkdir, cd, echo, cp, mv, rm |
| 2 | První repozitář: config, init, status, add, commit, diff, log, .gitignore, README |
| 3 | Vracení změn: restore, amend, revert, starší verze |
| 4 | Větve: switch, merge, konflikt, stash |
| 5 | Vzdálený repozitář: remote, push, clone, pull, odmítnutý push |
| 6 | GitHub doopravdy: repozitář na webu, přihlášení, pull request, fork, issue, tag |

GitHub v úkolech nahrazuje složka `~/github` na serveru. Práci na opravdovém GitHubu aplikace neověřuje, proto jsou ve světě 6 kvízy.
